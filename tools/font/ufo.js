/*
  Mô-đun ghi nguồn font chuẩn UFO 3 (Unified Font Object, phiên bản 3)
  từ đối tượng JavaScript mô tả font, chỉ dùng fs và path của Node.js.

  Cách gọi:
    const { vietUfo } = require('./ufo');
    vietUfo('duong/dan/TenFont-Regular.ufo', { info, glyphs, features, lib });

  Quy ước chiều đường viền:
    UFO theo quy ước PostScript (viền ngoài ngược chiều kim đồng hồ, viền trong
    cùng chiều kim đồng hồ). Khi dựng TrueType, fontmake tự đảo chiều, nên nơi
    gọi KHÔNG đảo chiều đường viền trước khi đưa vào đây.
*/
'use strict';

const fs = require('fs');
const path = require('path');

const NGUOI_TAO = 'org.luyenchudep.tapviet';
const DUOI_GLIF = '.glif';
const DAI_TOI_DA = 255;
const SO_CHU_SO_TRUNG = 15;
const KY_TU_CAM = new Set('"*+/:<>?[\\]|');
const TEN_CAM_WIN = new Set([
  'con', 'prn', 'aux', 'clock$', 'nul',
  'com1', 'com2', 'com3', 'com4', 'com5', 'com6', 'com7', 'com8', 'com9',
  'lpt1', 'lpt2', 'lpt3',
]);

/* ---------- Thoát XML, làm tròn và ghi plist ---------- */
function thoatXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function thoatThuocTinh(s) {
  return thoatXml(s).replace(/"/g, '&quot;');
}

function tron(v) {
  return Math.round(v) || 0;
}

function plistGiaTri(v, cap) {
  const thut = '\t'.repeat(cap);
  if (typeof v === 'string') return `${thut}<string>${thoatXml(v)}</string>`;
  if (typeof v === 'boolean') return `${thut}${v ? '<true/>' : '<false/>'}`;
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) throw new Error(`Giá trị số không hợp lệ khi ghi plist: ${v}.`);
    return Number.isInteger(v) ? `${thut}<integer>${v || 0}</integer>` : `${thut}<real>${v}</real>`;
  }
  if (Array.isArray(v)) {
    if (v.length === 0) return `${thut}<array/>`;
    return `${thut}<array>\n${v.map(x => plistGiaTri(x, cap + 1)).join('\n')}\n${thut}</array>`;
  }
  if (v && typeof v === 'object') {
    const khoa = Object.keys(v).filter(k => v[k] !== undefined).sort();
    if (khoa.length === 0) return `${thut}<dict/>`;
    const thutCon = '\t'.repeat(cap + 1);
    const con = khoa.map(k => `${thutCon}<key>${thoatXml(k)}</key>\n${plistGiaTri(v[k], cap + 1)}`).join('\n');
    return `${thut}<dict>\n${con}\n${thut}</dict>`;
  }
  throw new Error(`Kiểu dữ liệu không hỗ trợ khi ghi plist: ${v === null ? 'null' : typeof v}.`);
}

function plist(giaTri) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    plistGiaTri(giaTri, 0),
    '</plist>',
    '',
  ].join('\n');
}

/* ---------- Đổi tên glyph sang tên file .glif chuẩn UFO 3 ---------- */
function tenFile(tenGlyph, daDung) {
  let goc = '';
  for (let i = 0; i < tenGlyph.length; i++) {
    const c = tenGlyph[i], ma = tenGlyph.charCodeAt(i);
    if (ma < 32 || ma === 127 || KY_TU_CAM.has(c) || (i === 0 && c === '.')) goc += '_';
    else if (ma >= 65 && ma <= 90) goc += c + '_';
    else goc += c;
  }
  goc = goc.split('.').map(p => (TEN_CAM_WIN.has(p.toLowerCase()) ? '_' + p : p)).join('.');
  const daiCoBan = DAI_TOI_DA - DUOI_GLIF.length;
  if (goc.length > daiCoBan) goc = goc.slice(0, daiCoBan);

  let kq = goc + DUOI_GLIF;
  if (!daDung.has(kq.toLowerCase())) { daDung.add(kq.toLowerCase()); return kq; }

  const gocTrung = goc.slice(0, daiCoBan - SO_CHU_SO_TRUNG);
  for (let n = 1; ; n++) {
    kq = gocTrung + String(n).padStart(SO_CHU_SO_TRUNG, '0') + DUOI_GLIF;
    if (!daDung.has(kq.toLowerCase())) { daDung.add(kq.toLowerCase()); return kq; }
  }
}

/* ---------- Đổi đường viền và ghi file .glif (định dạng 2) ---------- */
function docDiem(pt, tenGlyph) {
  if (!Array.isArray(pt) || pt.length < 2 || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) {
    throw new Error(`Glyph "${tenGlyph}" có tọa độ điểm không hợp lệ.`);
  }
  return [tron(pt[0]), tron(pt[1])];
}

function doiDuongVien(vien, tenGlyph) {
  if (!vien || !Array.isArray(vien.start) || !Array.isArray(vien.segs)) {
    throw new Error(`Đường viền của glyph "${tenGlyph}" thiếu điểm đầu hoặc danh sách đoạn.`);
  }
  const dau = docDiem(vien.start, tenGlyph);
  let truoc = dau;
  const dsSmooth = Array.isArray(vien.smooth) ? vien.smooth : null;
  const dsDoan = [];

  for (let i = 0; i < vien.segs.length; i++) {
    const s = vien.segs[i];
    if (!s || (s.type !== 'L' && s.type !== 'C')) {
      throw new Error(`Glyph "${tenGlyph}" có đoạn mang kiểu không hỗ trợ: "${s ? s.type : s}".`);
    }
    const p = docDiem(s.p, tenGlyph);
    const tronMin = Boolean(dsSmooth && dsSmooth[i] === true);
    if (s.type === 'L') {
      if (p[0] === truoc[0] && p[1] === truoc[1]) continue;
      dsDoan.push({ type: 'L', p, smooth: tronMin });
    } else {
      dsDoan.push({ type: 'C', c1: docDiem(s.c1, tenGlyph), c2: docDiem(s.c2, tenGlyph), p, smooth: tronMin });
    }
    truoc = p;
  }

  if (dsDoan.length > 0 && (truoc[0] !== dau[0] || truoc[1] !== dau[1])) {
    dsDoan.push({ type: 'L', p: dau, smooth: false });
  }
  if (dsDoan.length < 2) return null;

  const dsDiem = [];
  for (const d of dsDoan) {
    if (d.type === 'L') {
      dsDiem.push({ x: d.p[0], y: d.p[1], type: 'line', smooth: d.smooth });
    } else {
      dsDiem.push({ x: d.c1[0], y: d.c1[1] }, { x: d.c2[0], y: d.c2[1] });
      dsDiem.push({ x: d.p[0], y: d.p[1], type: 'curve', smooth: d.smooth });
    }
  }
  return dsDiem;
}

function ghiGlif(g) {
  const dong = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<glyph name="${thoatThuocTinh(g.name)}" format="2">`,
    `\t<advance width="${tron(g.width)}"/>`,
  ];
  for (const ma of g.unicodes || []) {
    if (!Number.isInteger(ma) || ma < 0) {
      throw new Error(`Glyph "${g.name}" có mã Unicode không hợp lệ: ${ma}.`);
    }
    dong.push(`\t<unicode hex="${ma.toString(16).toUpperCase().padStart(4, '0')}"/>`);
  }
  for (const a of g.anchors || []) dong.push(`\t<anchor x="${tron(a.x)}" y="${tron(a.y)}" name="${thoatThuocTinh(a.name)}"/>`);
  const dsVien = [];
  for (const vien of g.contours || []) {
    const dsDiem = doiDuongVien(vien, g.name);
    if (dsDiem) dsVien.push(dsDiem);
  }
  if (dsVien.length > 0) {
    dong.push('\t<outline>');
    for (const dsDiem of dsVien) {
      dong.push('\t\t<contour>');
      for (const p of dsDiem) {
        let tt = `x="${p.x}" y="${p.y}"`;
        if (p.type) tt += ` type="${p.type}"` + (p.smooth ? ' smooth="yes"' : '');
        dong.push(`\t\t\t<point ${tt}/>`);
      }
      dong.push('\t\t</contour>');
    }
    dong.push('\t</outline>');
  }
  dong.push('</glyph>', '');
  return dong.join('\n');
}

/* ---------- Ghi toàn bộ thư mục UFO 3 ---------- */
function vietUfo(thuMuc, font) {
  if (typeof thuMuc !== 'string' || !thuMuc) throw new Error('Đường dẫn thư mục UFO không hợp lệ.');
  if (!font || typeof font !== 'object' || !Array.isArray(font.glyphs)) {
    throw new Error('Đối tượng mô tả font thiếu danh sách glyph.');
  }
  if (font.info !== undefined && (!font.info || typeof font.info !== 'object' || Array.isArray(font.info))) {
    throw new Error('Thông tin font (info) phải là đối tượng.');
  }
  if (font.lib !== undefined && (!font.lib || typeof font.lib !== 'object' || Array.isArray(font.lib))) {
    throw new Error('Dữ liệu mở rộng (lib) phải là đối tượng.');
  }

  const daCoTen = new Set(), daDungFile = new Set();
  const mucLucGlyph = Object.create(null);
  const dsFileGlif = [];

  for (const g of font.glyphs) {
    if (!g || typeof g.name !== 'string' || !g.name) {
      throw new Error('Có glyph thiếu tên hoặc tên không phải chuỗi hợp lệ.');
    }
    if (daCoTen.has(g.name)) throw new Error(`Tên glyph bị trùng: "${g.name}".`);
    if (typeof g.width !== 'number' || !Number.isFinite(g.width)) {
      throw new Error(`Độ rộng (width) của glyph "${g.name}" không phải là số hợp lệ.`);
    }
    daCoTen.add(g.name);
    const file = tenFile(g.name, daDungFile);
    mucLucGlyph[g.name] = file;
    dsFileGlif.push({ file, xml: ghiGlif(g) });
  }

  const duLieuLib = Object.assign({}, font.lib || {}, {
    'public.glyphOrder': font.glyphs.map(g => g.name),
  });
  const xmlMetainfo = plist({ creator: NGUOI_TAO, formatVersion: 3 });
  const xmlFontinfo = plist(font.info || {});
  const xmlLayer = plist([['public.default', 'glyphs']]);
  const xmlLib = plist(duLieuLib);
  const xmlMucLuc = plist(mucLucGlyph);

  fs.rmSync(thuMuc, { recursive: true, force: true });
  const thuMucGlyph = path.join(thuMuc, 'glyphs');
  fs.mkdirSync(thuMucGlyph, { recursive: true });

  fs.writeFileSync(path.join(thuMuc, 'metainfo.plist'), xmlMetainfo, 'utf8');
  fs.writeFileSync(path.join(thuMuc, 'fontinfo.plist'), xmlFontinfo, 'utf8');
  fs.writeFileSync(path.join(thuMuc, 'layercontents.plist'), xmlLayer, 'utf8');
  fs.writeFileSync(path.join(thuMuc, 'lib.plist'), xmlLib, 'utf8');
  if (typeof font.features === 'string' && font.features.trim().length > 0) {
    fs.writeFileSync(path.join(thuMuc, 'features.fea'), font.features, 'utf8');
  }
  fs.writeFileSync(path.join(thuMucGlyph, 'contents.plist'), xmlMucLuc, 'utf8');
  for (const { file, xml } of dsFileGlif) {
    fs.writeFileSync(path.join(thuMucGlyph, file), xml, 'utf8');
  }
}

module.exports = { vietUfo };
