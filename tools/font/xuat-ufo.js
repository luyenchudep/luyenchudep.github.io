/*
  Xuáº¥t nguá»“n UFO cho repo font (https://github.com/luyenchudep/tap-viet-fonts) tá»« font opentype.js mÃ  hai bá»™ sinh
  (sinh-font.js, sinh-font-vd.js) Ä‘Ã£ dá»±ng trong bá»™ nhá»›:
    - Ä‘Æ°á»ng viá»n Ä‘a giÃ¡c cá»§a Clipper Ä‘á»•i thÃ nh Ä‘Æ°á»ng cong BÃ©zier báº­c ba gá»n, cÃ³ Ä‘iá»ƒm á»Ÿ cá»±c trá»‹ (duong-cong.js);
    - chiá»u viá»n theo quy Æ°á»›c PostScript cá»§a UFO (viá»n ngoÃ i ngÆ°á»£c chiá»u kim Ä‘á»“ng há»“); fontmake tá»± Ä‘áº£o khi dá»±ng TrueType;
    - báº£ng ghÃ©p dáº¥u tá»• há»£p (ccmp) ghi thÃ nh features.fea;
    - thÃ´ng sá»‘ dá»c, tÃªn, báº£n quyá»n ghi vÃ o fontinfo.plist;
    - ghi thÆ° má»¥c <ps>.ufo báº±ng ufo.js.
  Gá»i tá»« bá»™ sinh khi cháº¡y vá»›i --ufo <thÆ° má»¥c> (VD --ufo ../tap-viet-fonts/sources).
*/
'use strict';

const path = require('path');
const { vietUfo } = require('./ufo');
const { lamCong, doLech } = require('./duong-cong');
const { PHIEN_BAN, REPO, thongTin } = require('./chung');

const SAI_SO = 1.5;      // sai sá»‘ cho phÃ©p khi lÃ m Ä‘Æ°á»ng cong (Ä‘Æ¡n vá»‹ font)
const GOC_GAY = 40;      // gÃ³c Ä‘á»•i hÆ°á»›ng coi lÃ  gÃ³c gÃ£y (Ä‘á»™)

/* ThÆ° má»¥c ghi UFO: --ufo <thÆ° má»¥c>; khÃ´ng cÃ³ thÃ¬ tráº£ null */
function thuMucUfo() {
  const i = process.argv.indexOf('--ufo');
  return i > 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : null;
}

/* TÃªn glyph sáº£n xuáº¥t: uniXXXX (uXXXXX ngoÃ i BMP), giá»¯ .notdef vÃ  space */
function tenGlyph(g) {
  if (g.name === '.notdef' || g.name === 'space') return g.name;
  if (g.unicode === undefined) return g.name;
  const h = g.unicode.toString(16).toUpperCase();
  return g.unicode > 0xFFFF ? 'u' + h : 'uni' + h.padStart(4, '0');
}

/* CÃ¡c vÃ²ng Ä‘a giÃ¡c cá»§a má»™t opentype.Path (chá»‰ cÃ³ M, L, Z), Ä‘áº£o láº¡i chiá»u PostScript */
function cacVong(p) {
  const ds = []; let v = null;
  for (const c of p.commands) {
    if (c.type === 'M') { v = [[c.x, c.y]]; ds.push(v); }
    else if (c.type === 'L') v.push([c.x, c.y]);
    else if (c.type === 'Z') v = null;
    else throw new Error('ÄÆ°á»ng viá»n cÃ³ lá»‡nh ' + c.type + ', chá»‰ nháº­n M, L, Z.');
  }
  return ds.filter(x => x.length >= 3).map(x => x.reverse());
}

/* Khung dá»c lá»›n nháº¥t cá»§a má»™t font (cho usWinAscent/usWinDescent cáº£ há») */
function khungDoc(font) {
  let tren = 0, duoi = 0;
  for (const g of dsGlyph(font)) {
    if (!g.path || !g.path.commands.length) continue;
    const b = g.path.getBoundingBox();
    tren = Math.max(tren, b.y2); duoi = Math.min(duoi, b.y1);
  }
  return { tren: Math.ceil(tren), duoi: Math.ceil(-duoi) };
}

/* Láº¥y máº£ng glyph cá»§a opentype.Font */
function dsGlyph(font) {
  const out = [];
  for (let i = 0; i < font.glyphs.length; i++) out.push(font.glyphs.get(i));
  return out;
}

/* features.fea tá»« danh sÃ¡ch ghÃ©p [[mÃ£ thÃ nh pháº§n...], mÃ£ káº¿t quáº£] */
function vietFea(ghep, tenTheoMa) {
  if (!ghep.length) return '';
  const dong = ghep.map(([tp, kq]) => `    sub ${tp.map(m => tenTheoMa.get(m)).join(' ')} by ${tenTheoMa.get(kq)};`);
  return [
    'languagesystem DFLT dflt;',
    'languagesystem latn dflt;',
    '',
    '# Chá»¯ + dáº¥u tá»• há»£p (Unicode dá»±ng sau) thay báº±ng chá»¯ dá»±ng sáºµn',
    'feature ccmp {',
    ...dong,
    '} ccmp;',
    '',
  ].join('\n');
}

/*
  xuatUfo(thuMuc, font, kieu, ghep, win, moTa)
    font: opentype.Font Ä‘Ã£ dá»±ng; kieu: má»™t má»¥c KIEU cá»§a bá»™ sinh (ten, style, ps, weightClass, italicAngle);
    ghep: [[mÃ£ thÃ nh pháº§n...], mÃ£ káº¿t quáº£] cá»§a báº£ng ccmp; win: { asc, desc } chung cáº£ há»; moTa: mÃ´ táº£ tiáº¿ng Anh.
  Tráº£ vá» { duongDan, soGlyph, soDiemTruoc, soDiemSau, lechLonNhat }.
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
    features: vietFea(ghep, tenTheoMa),
    lib: { 'com.github.googlei18n.ufo2ft.keepGlyphNames': true, 'org.luyenchudep.tapviet.nguon': REPO },
  });
  return { duongDan, soGlyph: glyphs.length, soDiemTruoc, soDiemSau, lechLonNhat };
}

module.exports = { thuMucUfo, xuatUfo, khungDoc };
