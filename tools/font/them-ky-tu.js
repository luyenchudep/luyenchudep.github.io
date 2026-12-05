/*
  Ký tự thêm cho đủ bộ Latin của Google Fonts (GF Latin Core) và dấu chồng tiếng Việt, dùng chung cho hai bộ sinh font.
    - kyTuThem(SC): đọc net-them/th.js rồi gọi ghepThem (ghep-them.js), trả { chu, toHop, khongMa, nen, ghep }.
    - netThemVd(): bảng bề rộng nét thanh đậm của ký tự thêm cho Xoan (net-them/vd.js).
    - hinhMau(mau): đổi một mẫu ({ rong, cach } hoặc { net }) thành hình { rong, nets } như hinhChuTH của app.
    - deuRongToan(glyphs): dấu so sánh < > rộng bằng dấu + (dời hình vào giữa), cho các dấu toán thẳng cột.
*/
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ghepThem } = require('./ghep-them');

function napNetThem(ten) {
  const c = vm.createContext({ NET_THEM: {} });
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'net-them', ten + '.js'), 'utf8'), c);
  return c.NET_THEM[ten];
}

function kyTuThem(SC) {
  return ghepThem(SC, napNetThem('th'));
}

function netThemVd() {
  return napNetThem('vd');
}

function hinhMau(mau) {
  const net = mau.cach ? mau.cach[0].net : mau.net;
  return { rong: mau.rong || 0, nets: net.map(n => ({ d: n.d, dau: !!n.dau, lien: !!n.lien, loai: n.loai })) };
}

function deuRongToan(glyphs) {
  const theoMa = ma => glyphs.find(g => g.unicode === ma);
  const cong = theoMa(0x2B);
  if (!cong) return;
  for (const ma of [0x3C, 0x3E]) {
    const g = theoMa(ma);
    if (!g || g.advanceWidth === cong.advanceWidth) continue;
    const dx = Math.round((cong.advanceWidth - g.advanceWidth) / 2);
    for (const c of g.path.commands) {
      for (const k of ['x', 'x1', 'x2']) if (c[k] !== undefined) c[k] += dx;
    }
    g.advanceWidth = cong.advanceWidth;
    if (g.leftSideBearing !== undefined) g.leftSideBearing += dx;
  }
}

module.exports = { kyTuThem, netThemVd, hinhMau, deuRongToan };
