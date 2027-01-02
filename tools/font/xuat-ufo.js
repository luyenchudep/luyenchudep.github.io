/*
  Xuất nguồn UFO cho repo font (https://github.com/luyenchudep/tap-viet-fonts) từ font opentype.js mà hai bộ sinh
  (sinh-font.js, sinh-font-vd.js) đã dựng trong bộ nhớ:
    - đường viền đa giác của Clipper đổi thành đường cong Bézier bậc ba gọn, có điểm ở cực trị (duong-cong.js);
    - chiều viền theo quy ước PostScript của UFO (viền ngoài ngược chiều kim đồng hồ); fontmake tự đảo khi dựng TrueType;
    - bảng ghép dấu tổ hợp (ccmp) ghi thành features.fea;
    - thông số dọc, tên, bản quyền ghi vào fontinfo.plist;
    - ghi thư mục <ps>.ufo bằng ufo.js.
  Gọi từ bộ sinh khi chạy với --ufo <thư mục> (VD --ufo ../tap-viet-fonts/sources).
*/
'use strict';

const path = require('path');
const { vietUfo } = require('./ufo');
const { lamCong, doLech } = require('./duong-cong');
const { PHIEN_BAN, REPO, thongTin } = require('./chung');

const SAI_SO = 1.5;      // sai số cho phép khi làm đường cong (đơn vị font)
const GOC_GAY = 40;      // góc đổi hướng coi là góc gãy (độ)

/* Thư mục ghi UFO: --ufo <thư mục>; không có thì trả null */
function thuMucUfo() {
  const i = process.argv.indexOf('--ufo');
  return i > 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : null;
}

/* Tên glyph sản xuất: uniXXXX (uXXXXX ngoài BMP), giữ .notdef và space */
function tenGlyph(g) {
  if (g.name === '.notdef' || g.name === 'space') return g.name;
  if (g.unicode === undefined) return g.name;
  const h = g.unicode.toString(16).toUpperCase();
  return g.unicode > 0xFFFF ? 'u' + h : 'uni' + h.padStart(4, '0');
}

/* Các vòng đa giác của một opentype.Path (chỉ có M, L, Z), đảo lại chiều PostScript */
function cacVong(p) {
  const ds = []; let v = null;
  for (const c of p.commands) {
    if (c.type === 'M') { v = [[c.x, c.y]]; ds.push(v); }
    else if (c.type === 'L') v.push([c.x, c.y]);
    else if (c.type === 'Z') v = null;
    else throw new Error('Đường viền có lệnh ' + c.type + ', chỉ nhận M, L, Z.');
  }
  return ds.filter(x => x.length >= 3).map(x => x.reverse());
}

/* Khung dọc lớn nhất của một font (cho usWinAscent/usWinDescent cả họ) */
function khungDoc(font) {
  let tren = 0, duoi = 0;
  for (const g of dsGlyph(font)) {
    if (!g.path || !g.path.commands.length) continue;
    const b = g.path.getBoundingBox();
    tren = Math.max(tren, b.y2); duoi = Math.min(duoi, b.y1);
  }
  return { tren: Math.ceil(tren), duoi: Math.ceil(-duoi) };
}

/* Lấy mảng glyph của opentype.Font */
function dsGlyph(font) {
  const out = [];
  for (let i = 0; i < font.glyphs.length; i++) out.push(font.glyphs.get(i));
  return out;
}

/* Dấu trên (tổ hợp) dùng để bỏ chấm i, j; dấu chồng tiếng Việt khi không có chữ dựng sẵn */
const DAU_TREN = [0x300, 0x301, 0x302, 0x303, 0x304, 0x306, 0x307, 0x308, 0x309, 0x30A, 0x30B, 0x30C];
const DAU_CHONG_DUOI = { brevecomb: 0x306, circumflexcomb: 0x302 };
const DAU_CHONG_TREN = { acutecomb: 0x301, gravecomb: 0x300, hookabovecomb: 0x309, tildecomb: 0x303 };

/* features.fea: ccmp (chữ + dấu tổ hợp thành chữ dựng sẵn, dấu chồng, i và j bỏ chấm khi có dấu trên), locl tiếng Catalan.
   ghep: [[mã thành phần...], mã kết quả]; tenTheoMa: mã → tên glyph; coTen: tập tên glyph có trong font. */
function vietFea(ghep, tenTheoMa, coTen) {
  if (!ghep.length) return '';
  const t = m => tenTheoMa.get(m);
  const dong = ['languagesystem DFLT dflt;', 'languagesystem latn dflt;'];
  const coCat = coTen.has('periodcentered.loclCAT') && tenTheoMa.has(0xB7);
  if (coCat) dong.push('languagesystem latn CAT;');
  const tren = DAU_TREN.filter(m => tenTheoMa.has(m)).map(t);
  const boCham = tren.length > 0 && tenTheoMa.has(0x131) && tenTheoMa.has(0x237);
  if (boCham) dong.push('', `@DAU_TREN = [${tren.join(' ')}];`);
  /* į, ị có dấu trên: tách thành ı + dấu dưới để chấm biến mất (tiếng Litva) */
  const tach = boCham ? [[0x12F, 0x328], [0x1ECB, 0x323]].filter(([c, d]) => tenTheoMa.has(c) && tenTheoMa.has(d)) : [];
  if (tach.length) dong.push('', 'lookup tach_cham {', ...tach.map(([c, d]) => `    sub ${t(c)} by ${t(0x131)} ${t(d)};`), '} tach_cham;');
  dong.push('', 'feature ccmp {', '    # Chữ + dấu tổ hợp (Unicode dựng sau) thay bằng chữ dựng sẵn', '    lookup ghep_dau {');
  for (const [tp, kq] of ghep) dong.push(`        sub ${tp.map(t).join(' ')} by ${t(kq)};`);
  dong.push('    } ghep_dau;');
  const chong = [];
  for (const [duoi, md] of Object.entries(DAU_CHONG_DUOI)) {
    for (const [tren1, mt] of Object.entries(DAU_CHONG_TREN)) {
      const ten = duoi + '_' + tren1;
      if (coTen.has(ten) && tenTheoMa.has(md) && tenTheoMa.has(mt)) chong.push(`        sub ${t(md)} ${t(mt)} by ${ten};`);
    }
  }
  if (chong.length) dong.push('    # Dấu mũ, trăng chồng dấu thanh khi chữ gốc không có bản dựng sẵn', '    lookup dau_chong {', ...chong, '    } dau_chong;');
  if (boCham) dong.push('    # i, j có dấu trên thì bỏ chấm', '    lookup bo_cham {', `        sub [${t(0x69)} ${t(0x6A)}]' @DAU_TREN by [${t(0x131)} ${t(0x237)}];`, '    } bo_cham;');
  if (tach.length) dong.push('    lookup bo_cham_dau_duoi {', `        sub [${tach.map(([c]) => t(c)).join(' ')}]' lookup tach_cham @DAU_TREN;`, '    } bo_cham_dau_duoi;');
  dong.push('} ccmp;');
  if (coCat) {
    dong.push('', 'feature locl {', '    script latn;', '    language CAT;', '    # Chấm giữa tiếng Catalan (l·l, L·L)');
    dong.push(`    sub ${t(0x6C)} ${t(0xB7)}' ${t(0x6C)} by periodcentered.loclCAT;`);
    if (coTen.has('periodcentered.loclCAT.case')) dong.push(`    sub ${t(0x4C)} ${t(0xB7)}' ${t(0x4C)} by periodcentered.loclCAT.case;`);
    dong.push('} locl;');
  }
  dong.push('');
  return dong.join('\n');
}

/*
  xuatUfo(thuMuc, font, kieu, ghep, win, moTa)
    font: opentype.Font đã dựng; kieu: một mục KIEU của bộ sinh (ten, style, ps, weightClass, italicAngle);
    ghep: [[mã thành phần...], mã kết quả] của bảng ccmp; win: { asc, desc } chung cả họ; moTa: mô tả tiếng Anh.
  Trả về { duongDan, soGlyph, soDiemTruoc, soDiemSau, lechLonNhat }.
*/
function xuatUfo(thuMuc, font, kieu, ghep, win, moTa) {
  const ds = dsGlyph(font);
  const tenTheoMa = new Map();
  for (const g of ds) if (g.unicode !== undefined) tenTheoMa.set(g.unicode, tenGlyph(g));
  let soDiemTruoc = 0, soDiemSau = 0, lechLonNhat = 0;
  const glyphs = ds.map(g => {
    const contours = [];
    for (const v of cacVong(g.path)) {
      const c = lamCong(v, { saiSo: SAI_SO, gocGay: GOC_GAY });
      soDiemTruoc += v.length;
      soDiemSau += c.segs.reduce((s, x) => s + (x.type === 'C' ? 3 : 1), 0);
      lechLonNhat = Math.max(lechLonNhat, doLech(v, c));
      contours.push(c);
    }
    return { name: tenGlyph(g), unicodes: g.unicode !== undefined ? [g.unicode] : [], width: g.advanceWidth, contours };
  });

  const [chinh, phu] = PHIEN_BAN.split('.').map(Number);
  const bold = kieu.weightClass >= 700, nghieng = !!kieu.italicAngle;
  const tt = thongTin(moTa);
  const U = font.tables.os2.sxHeight;
  const info = {
    familyName: kieu.ten,
    styleName: kieu.style,
    styleMapFamilyName: kieu.ten,
    styleMapStyleName: bold && nghieng ? 'bold italic' : bold ? 'bold' : nghieng ? 'italic' : 'regular',
    versionMajor: chinh,
    versionMinor: phu,
    copyright: tt.copyright,
    unitsPerEm: font.unitsPerEm,
    ascender: font.ascender,
    descender: font.descender,
    xHeight: U,
    capHeight: font.tables.os2.sCapHeight,
    italicAngle: kieu.italicAngle || 0,
    postscriptFontName: kieu.ps,
    postscriptUnderlinePosition: -Math.round(0.4 * U),
    postscriptUnderlineThickness: Math.round(0.15 * U),
    openTypeHheaAscender: font.ascender,
    openTypeHheaDescender: font.descender,
    openTypeHheaLineGap: 0,
    openTypeOS2TypoAscender: font.ascender,
    openTypeOS2TypoDescender: font.descender,
    openTypeOS2TypoLineGap: 0,
    openTypeOS2WinAscent: win.asc,
    openTypeOS2WinDescent: win.desc,
    openTypeOS2WeightClass: kieu.weightClass,
    openTypeOS2WidthClass: 5,
    openTypeOS2Selection: [7],
    openTypeOS2Type: [],
    openTypeOS2VendorID: 'TVFP',
    openTypeOS2CodePageRanges: [0, 8],
    openTypeNameDesigner: tt.designer,
    openTypeNameDesignerURL: tt.designerURL,
    openTypeNameManufacturer: tt.manufacturer,
    openTypeNameManufacturerURL: tt.manufacturerURL,
    openTypeNameLicense: tt.license,
    openTypeNameLicenseURL: tt.licenseURL,
    openTypeNameDescription: moTa,
    openTypeHeadCreated: '2026/11/27 00:00:00',
  };
  const duongDan = path.join(thuMuc, kieu.ps + '.ufo');
  vietUfo(duongDan, {
    info,
    glyphs,
    features: vietFea(ghep, tenTheoMa, new Set(glyphs.map(g => g.name))),
    lib: { 'com.github.googlei18n.ufo2ft.keepGlyphNames': true, 'org.luyenchudep.tapviet.nguon': REPO },
  });
  return { duongDan, soGlyph: glyphs.length, soDiemTruoc, soDiemSau, lechLonNhat };
}

module.exports = { thuMucUfo, xuatUfo, khungDoc, vietFea };
