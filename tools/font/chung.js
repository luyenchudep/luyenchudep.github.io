/*
  Phần dùng chung của hai bộ sinh font (sinh-font.js, sinh-font-vd.js):
    - thông tin bản quyền, phiên bản, đường dẫn repo font;
    - đọc tham số --ra <thư mục> (nơi ghi file .ttf, thường là fonts/ttf/ trong bản sao repo tap-viet-fonts);
    - hình .notdef;
    - hậu kỳ trên file opentype.js đã xuất: sửa các bảng opentype.js 2.0.0 không cho đặt
      (head.fontRevision, OS/2 bản 4 và cờ USE_TYPO_METRICS, usWinAscent/usWinDescent đồng nhất cả họ,
      độ nghiêng con trỏ trong hhea, bỏ tên ID 7, 16, 17 trong bảng name), rồi tính lại checksum.
*/
'use strict';

const path = require('path');

const PHIEN_BAN = '1.000';                 // Version X.YYY, khớp head.fontRevision
const REPO = 'https://github.com/luyenchudep/tap-viet-fonts';
const TAC_GIA = 'The Tap Viet Fonts Project Authors';
const BAN_QUYEN = `Copyright 2026 ${TAC_GIA} (${REPO})`;
const GIAY_PHEP = 'This Font Software is licensed under the SIL Open Font License, Version 1.1. This license is available with a FAQ at: https://openfontlicense.org';

/* Thông tin chung đưa vào new opentype.Font({...}) */
function thongTin(moTa) {
  return {
    designer: TAC_GIA,
    designerURL: REPO,
    manufacturer: TAC_GIA,
    manufacturerURL: REPO,
    license: GIAY_PHEP,
    licenseURL: 'https://openfontlicense.org',
    version: 'Version ' + PHIEN_BAN,
    description: moTa,
    copyright: BAN_QUYEN,
  };
}

/* Thư mục ghi font: bắt buộc có --ra <thư mục> */
function thuMucRa() {
  const i = process.argv.indexOf('--ra');
  const d = i > 0 ? process.argv[i + 1] : null;
  if (!d) {
    console.error('Thiếu thư mục ghi font. Cách chạy: node ' + path.relative(process.cwd(), process.argv[1]) + ' --ra <thư mục>, VD --ra ../tap-viet-fonts/fonts/ttf');
    process.exit(1);
  }
  return path.resolve(d);
}

/* .notdef: khung chữ nhật rỗng ruột (cao 2 đơn vị chữ), viền ngoài theo chiều kim đồng hồ, viền trong ngược lại */
function hinhNotdef(opentype, U) {
  const p = new opentype.Path();
  const x0 = Math.round(0.1 * U), x1 = Math.round(0.7 * U), y0 = 0, y1 = Math.round(2 * U), d = Math.round(0.08 * U);
  p.moveTo(x0, y0); p.lineTo(x0, y1); p.lineTo(x1, y1); p.lineTo(x1, y0); p.close();
  p.moveTo(x0 + d, y0 + d); p.lineTo(x1 - d, y0 + d); p.lineTo(x1 - d, y1 - d); p.lineTo(x0 + d, y1 - d); p.close();
  return new opentype.Glyph({ name: '.notdef', advanceWidth: Math.round(0.8 * U), leftSideBearing: x0, path: p });
}

/* ---------- Đọc, ghi lại file sfnt ---------- */
function checksum(b) {
  let s = 0;
  for (let i = 0; i < b.length; i += 4) s = (s + (((b[i] << 24) | ((b[i + 1] || 0) << 16) | ((b[i + 2] || 0) << 8) | (b[i + 3] || 0)) >>> 0)) >>> 0;
  return s;
}

function docBang(ab) {
  const u = new Uint8Array(ab), dv = new DataView(ab);
  const so = dv.getUint16(4), bang = new Map();
  for (let i = 0; i < so; i++) {
    const r = 12 + i * 16;
    const tag = String.fromCharCode(u[r], u[r + 1], u[r + 2], u[r + 3]);
    const off = dv.getUint32(r + 8), len = dv.getUint32(r + 12);
    bang.set(tag, u.slice(off, off + len));
  }
  return { sfntVersion: dv.getUint32(0), bang };
}

function ghiSfnt({ sfntVersion, bang }) {
  const tags = [...bang.keys()].sort();
  const n = tags.length;
  let p2 = 1, mu = 0; while (p2 * 2 <= n) { p2 *= 2; mu++; }
  let off = 12 + 16 * n;
  const viTri = tags.map(t => { const o = off; off += (bang.get(t).length + 3) & ~3; return o; });
  const out = new Uint8Array(off), dv = new DataView(out.buffer);
  dv.setUint32(0, sfntVersion); dv.setUint16(4, n); dv.setUint16(6, p2 * 16); dv.setUint16(8, mu); dv.setUint16(10, n * 16 - p2 * 16);
  const head = bang.get('head');
  new DataView(head.buffer, head.byteOffset).setUint32(8, 0);
  tags.forEach((t, i) => {
    const b = bang.get(t), r = 12 + i * 16;
    for (let k = 0; k < 4; k++) out[r + k] = t.charCodeAt(k);
    dv.setUint32(r + 4, checksum(b)); dv.setUint32(r + 8, viTri[i]); dv.setUint32(r + 12, b.length);
    out.set(b, viTri[i]);
  });
  const iHead = viTri[tags.indexOf('head')];
  dv.setUint32(iHead + 8, (0xB1B0AFBA - checksum(out)) >>> 0);
  return out;
}

/* Bảng name mới, bỏ các bản ghi có nameID trong danh sách bo */
function locBangName(b, bo) {
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const so = dv.getUint16(2), goc = dv.getUint16(4);
  const ghi = [];
  for (let i = 0; i < so; i++) {
    const r = 6 + i * 12;
    const rec = [0, 2, 4, 6, 8, 10].map(k => dv.getUint16(r + k));
    if (!bo.includes(rec[3])) ghi.push({ rec, chu: b.slice(goc + rec[5], goc + rec[5] + rec[4]) });
  }
  const dauChu = 6 + ghi.length * 12;
  const tong = ghi.reduce((s, g) => s + g.chu.length, 0);
  const out = new Uint8Array(dauChu + tong), o = new DataView(out.buffer);
  o.setUint16(0, 0); o.setUint16(2, ghi.length); o.setUint16(4, dauChu);
  let vt = 0;
  ghi.forEach((g, i) => {
    const r = 6 + i * 12;
    [g.rec[0], g.rec[1], g.rec[2], g.rec[3], g.chu.length, vt].forEach((v, k) => o.setUint16(r + k * 2, v));
    out.set(g.chu, dauChu + vt); vt += g.chu.length;
  });
  return out;
}

/* Khung chữ của file (head.yMax, head.yMin) và hhea.ascender/descender */
function khung(ab) {
  const { bang } = docBang(ab);
  const h = bang.get('head'), hh = bang.get('hhea');
  const dh = new DataView(h.buffer, h.byteOffset), dhh = new DataView(hh.buffer, hh.byteOffset);
  return { yMax: dh.getInt16(42), yMin: dh.getInt16(38), asc: dhh.getInt16(4), desc: dhh.getInt16(6) };
}

/* usWinAscent/usWinDescent cho từng họ: không nhỏ hơn đỉnh, đáy lớn nhất của cả họ, cũng không nhỏ hơn hhea */
function winTheoHo(ds) {
  const ho = {};
  for (const { ten, ab } of ds) {
    const k = khung(ab), h = ho[ten] || (ho[ten] = { asc: 0, desc: 0 });
    h.asc = Math.max(h.asc, k.yMax, k.asc);
    h.desc = Math.max(h.desc, -k.yMin, -k.desc);
  }
  return ho;
}

function hauKy(ab, { winAscent, winDescent, caretSlopeRise, caretSlopeRun }) {
  const f = docBang(ab);
  const head = f.bang.get('head'), os2 = f.bang.get('OS/2'), hhea = f.bang.get('hhea');
  const dh = new DataView(head.buffer, head.byteOffset);
  dh.setUint32(4, Math.round(parseFloat(PHIEN_BAN) * 65536));      // fontRevision
  if (os2.length < 96) throw new Error('Bảng OS/2 ngắn hơn 96 byte, không nâng lên bản 4 được.');
  const d2 = new DataView(os2.buffer, os2.byteOffset);
  d2.setUint16(0, 4);                                               // OS/2 bản 4 (cùng bố cục bản 3)
  d2.setUint16(62, d2.getUint16(62) | 0x80);                        // fsSelection bit 7: USE_TYPO_METRICS
  d2.setUint16(74, winAscent); d2.setUint16(76, winDescent);
  if (caretSlopeRise !== undefined) {
    /* opentype.js 2.0.0 ghi cứng caretSlopeRise = 1, caretSlopeRun = 0 */
    const dhh = new DataView(hhea.buffer, hhea.byteOffset);
    dhh.setInt16(18, caretSlopeRise); dhh.setInt16(20, caretSlopeRun);
  }
  /* Bỏ trademark (7) đang là dấu cách, và tên họ ưu tiên (16, 17) lặp lại ID 1, 2 trong họ RIBBI */
  f.bang.set('name', locBangName(f.bang.get('name'), [7, 16, 17]));
  return ghiSfnt(f);
}

module.exports = { PHIEN_BAN, REPO, thongTin, thuMucRa, hinhNotdef, winTheoHo, hauKy };
