#!/usr/bin/env node
/* Vẽ biểu tượng ứng dụng: chữ a Sao Mai trên 4 ô li, lấy từ đúng đường tâm nét của app.
   Chạy khi muốn đổi biểu tượng (cần Chrome hoặc Edge): node tools/ve-bieu-tuong.js   → ghi vào bieu-tuong/ */
'use strict';
const fs = require('fs'), path = require('path'), RA = path.join(__dirname, '../bieu-tuong');
/* co: bề cao thân chữ trên khung 512; tron: bán kính góc (0 = phủ kín, để máy tự cắt) */
function svg(net, { co, tron, luoi = true }) {
  const xs = net.flat().map(p => p[0]), giua = (Math.min(...xs) + Math.max(...xs)) / 2, chan = 256 + co / 2, o = co / 2, X = x => (256 + (x - giua) * co).toFixed(1), Y = y => (chan - y * co).toFixed(1);
  let ke = '';
  if (luoi) for (let i = -8; i <= 8; i++) {
    const y = chan - i * o, x = 256 + (i + .5) * o; if (y > 0 && y < 512) ke += `<path d="M0 ${y.toFixed(1)}H512" stroke="${i === 0 ? '#184E9E' : '#9DB8DC'}" stroke-width="${i === 0 ? 9 : 5}"/>`;
    if (x > 0 && x < 512) ke = `<path d="M${x.toFixed(1)} 0V512" stroke="#C9D8EA" stroke-width="4"/>` + ke;
  }
  const chu = net.map(p => `<path d="M${p.map(q => X(q[0]) + ' ' + Y(q[1])).join('L')}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><clipPath id="k"><rect width="512" height="512" rx="${tron}"/></clipPath><g clip-path="url(#k)"><path fill="#F7F2E7" d="M0 0H512V512H0z"/>${ke}<g fill="none" stroke="#184E9E" stroke-width="${luoi ? 44 : 54}" stroke-linecap="round" stroke-linejoin="round">${chu}</g></g></svg>\n`;
}
(async () => {
  const M = await require('./thu/trinh-duyet.js')();
  await M.donDep(); await M.js(`setScript('th')`); await M.ngu(1800);
  const net = await M.js(`return DUCTUS.a.map(s=>simplifyStroke(s.r.flatMap(r=>aCatmull(r,8)).map(q=>[q[0]*512,q[1]*512,.5,0]),.12).map(q=>[q[0]/512,q[1]/512]))`);
  fs.mkdirSync(RA, { recursive: true });
  const thuong = svg(net, { co: 270, tron: 104 }), phu = svg(net, { co: 216, tron: 0 });
  fs.writeFileSync(path.join(RA, 'bieu-tuong.svg'), svg(net, { co: 330, tron: 104, luoi: false }));   /* thẻ trình duyệt: rất nhỏ nên bỏ dòng kẻ */
  for (const [ten, s, co] of [['192.png', thuong, 192], ['512.png', thuong, 512], ['phu-kin-512.png', phu, 512], ['apple-180.png', svg(net, { co: 260, tron: 0 }), 180]]) {
    await M.gui('Page.navigate', { url: 'about:blank' }); await M.ngu(300);
    const b64 = await M.js(`const i=new Image();i.src='data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}';await i.decode();const c=document.createElement('canvas');c.width=c.height=${co};c.getContext('2d').drawImage(i,0,0,${co},${co});return c.toDataURL('image/png').split(',')[1]`);
    fs.writeFileSync(path.join(RA, ten), Buffer.from(b64, 'base64'));
  }
  if (M.loi.length) { console.error(M.loi); process.exitCode = 1; } console.log('Đã vẽ vào bieu-tuong/'); await M.dong(); process.exit();
})().catch(e => { console.error(e); process.exit(1); });
