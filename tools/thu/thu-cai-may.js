/* Cài lên máy, chạy không cần mạng, đổi bản: node tools/thu/thu-cai-may.js */
'use strict';
const fs = require('fs'), path = require('path'), REPO = path.join(__dirname, '../..'), { gopSw } = require('../build.js');
(async () => {
  const trang1 = fs.readFileSync(path.join(REPO, 'index.html'), 'utf8').replace(/\r\n/g, '\n'), trang = n => n === 1 ? trang1 : trang1 + `<!-- @@thu-${n}@@ -->\n`;
  let banTrang = 1, banSw = 1; const kieu = { '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
  const phucVu = u => {
    if (u === '/' || u === '/index.html') return { kieu: 'text/html; charset=utf-8', noi: trang(banTrang) };
    if (u === '/sw.js') return { kieu: 'text/javascript; charset=utf-8', noi: gopSw(trang(banSw)) };
    if (u === '/trang.html') return null;
    if (u.startsWith('/tap-viet-fonts/')) return { kieu: 'text/html; charset=utf-8', noi: '<p id="font">trang font</p>' };
    const f = path.join(REPO, u); return kieu[path.extname(u)] && fs.existsSync(f) ? { kieu: kieu[path.extname(u)], noi: fs.readFileSync(f) } : { ma: 404, kieu: 'text/plain', noi: 'không có' };
  };
  const M = await require('./trinh-duyet.js')({ phucVu }), { js, ngu } = M; let dat = 0, tong = 0;
  const la = (t, ok, x) => { tong++; if (ok) dat++; console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + t, ok ? '' : JSON.stringify(x)); };
  const cho = async (lenh, ms = 12000) => { const het = Date.now() + ms; let v; do { v = await js(lenh); if (v) return v; await ngu(200); } while (Date.now() < het); return v; };
  const ban = () => js(`const w=document.createTreeWalker(document,NodeFilter.SHOW_COMMENT);while(w.nextNode())if(/^ @@thu-/.test(w.currentNode.data))return true;return false`);
  const kho = () => js(`return (await caches.keys()).sort()`), hienBao = `return document.getElementById('banMoi').classList.contains('on')`;
  await M.kho(412, 891); await M.donDep('/');

  /* 1. Cất vào máy lần đầu, không báo nhầm là có bản mới */
  la('mở lần đầu: ứng dụng cất xong vào máy', await cho(`return !!(swDK&&swDK.active&&swDK.active.state==='activated')`) && (await kho()).length === 1, await kho());
  await ngu(1800); la('lần đầu không báo có bản mới', !await js(hienBao));
  const mf = (await M.gui('Page.getAppManifest')).result, cai = (await M.gui('Page.getInstallabilityErrors')).result.installabilityErrors;
  la('file khai báo đúng, trình duyệt cho cài', !mf.errors.length && !cai.length, [mf.errors, cai]);
  la('biểu tượng đủ cỡ như khai báo', await js(`const m=await (new Promise((r,j)=>{const x=${JSON.stringify(JSON.parse(fs.readFileSync(path.join(REPO, 'manifest.webmanifest'), 'utf8')).icons)};r(x)}));return m.length`) === 3 && ['192', '512', 'phu-kin-512', 'apple-180'].every(t => { const b = fs.readFileSync(path.join(REPO, `bieu-tuong/${t}.png`)); const c = +t.match(/\d+$/)[0]; return b.readUInt32BE(16) === c && b.readUInt32BE(20) === c; }));

  /* 2. Tắt hẳn máy chủ */
  await M.mo('/'); await M.viet(150, 400); await ngu(500); await M.tatMang();
  await M.mo('/'); la('không có mạng: mở được, nét cũ còn', await cho('return strokes.length===1'), await js('return strokes.length'));
  await M.viet(150, 520); await ngu(500); await M.mo('/index.html'); la('không có mạng: viết thêm, mở lại vẫn còn', await cho('return strokes.length===2'), await js('return strokes.length'));
  await js(`HANH_DONG.moKhu({dataset:{khu:'hoso'}});document.querySelectorAll('#menuBox details').forEach(d=>d.open=true)`);
  la('Hồ sơ ghi đã cất trong máy, có nút Cài lên máy', await js(`const t=document.getElementById('menuBox').textContent;return /không có mạng vẫn mở/.test(t)&&/Cài lên máy/.test(t)`));
  await js(`await HANH_DONG.kiemBanMoi()`); la('kiểm bản mới khi không có mạng: báo thử lại', await js(`return /khi có mạng/.test(document.getElementById('toast').textContent)`)); await js('closeSheets()');
  await M.moMang();

  /* 3. Máy chủ còn trả trang cũ trong khi sw.js đã mới: bỏ, bản cũ vẫn chạy */
  banSw = 2; const cu = await kho(); await js(`try{await swDK.update()}catch(e){}`); await ngu(2500);
  la('trang chưa khớp bản: không đổi, không báo', !await js(hienBao) && JSON.stringify(await kho()) === JSON.stringify(cu), await kho());

  /* 4. Bản mới: báo, Để sau thì không đổi, Cập nhật thì đổi và giữ nét vừa viết */
  banTrang = 2; await M.mo('/'); la('có bản mới: hiện thanh báo, vẫn chạy bản cũ', await cho(hienBao) && !await ban());
  const o = await js(`const r=document.getElementById('banMoi').getBoundingClientRect();return [r.left,r.right,innerWidth]`); la('thanh báo không tràn màn hình', o[0] >= 0 && o[1] <= o[2], o);
  await M.bam('[data-action=deSauBanMoi]'); la('Để sau: thanh tắt, trang không tải lại', !await js(hienBao) && !await ban());
  await js(`HANH_DONG.moKhu({dataset:{khu:'hoso'}})`); la('Hồ sơ vẫn có nút Cập nhật', await js(`return !!document.querySelector('#menuBox [data-action=capNhatBan]')`)); await js('closeSheets()');
  await M.mo('/'); await cho(hienBao); await M.viet(150, 640); await M.bam('[data-action=capNhatBan]'); await ngu(2500);
  la('Cập nhật: qua bản mới', await ban()); la('nét viết ngay trước khi cập nhật còn đủ', await cho('return strokes.length===3'), await js('return strokes.length'));
  la('kho của bản cũ đã dọn', (await kho()).length === 1 && (await kho())[0] !== cu[0], await kho());
  await M.tatMang(); await M.mo('/'); la('không có mạng sau khi cập nhật: mở đúng bản mới', await ban() && await cho('return strokes.length===3')); await M.moMang();

  /* 5. Không đụng tới trang khác cùng địa chỉ; hướng dẫn cài */
  await M.gui('Page.navigate', { url: M.goc + '/tap-viet-fonts/' }); await ngu(700); la('trang font đi thẳng ra mạng', await js(`return document.getElementById('font').textContent`) === 'trang font');
  await M.mo('/'); await js(`moiCai=null;HANH_DONG.moKhu({dataset:{khu:'hoso'}})`); await js(`HANH_DONG.caiLenMay()`); await ngu(400);
  la('không có hộp cài của trình duyệt thì mở hướng dẫn', await js(`return document.getElementById('gen').classList.contains('open')&&/màn hình chính/.test(document.getElementById('genBox').textContent)`));
  la('không lỗi JavaScript', !M.loi.length, M.loi.slice(0, 3)); console.log(dat + '/' + tong); await M.dong(); process.exit(dat === tong ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
