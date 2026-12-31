/* Thử độ an toàn của dữ liệu: kho bị đóng, hai thẻ cùng bài, đóng trang đột ngột, dữ liệu hỏng, sao lưu, đoạn văn dài:
   node tools/thu/thu-du-lieu.js [net | khac]   (không ghi thì chạy cả hai phần) */
'use strict';
(async () => {
  const M = await require('./trinh-duyet.js')(), { js, ngu } = M; let dat = 0, tong = 0;
  const la = (t, ok, x) => { tong++; if (ok) dat++; console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + t, ok ? '' : JSON.stringify(x)); };
  const net = (...ys) => ys.map(y => `strokes.push({tp:'gel',c:'k',w:2,pr:false,pf:.38,p:[[120,${y},.4,0],[150,${y + 4},.4,0],[180,${y},.4,0]]});`).join('') + 'saveInk();';
  const trongKho = () => js(`return ((await idbGetInk(key()))||[]).length`), tren = () => js('return strokes.length+inkOthers.length');
  const moBai = async (i = 3) => { await js(`openLesson(${i},'to')`); await ngu(700); };
  await M.kho(820, 1180, 2); const phan1 = process.argv[2] !== 'khac', phan2 = process.argv[2] !== 'net';
  if (phan1) {

  /* 1. Kho bị trình duyệt đóng giữa chừng */
  await M.donDep(); await moBai(); await js(net(200)); await ngu(600);
  await js('idb.close();' + net(240)); await ngu(700); await js(net(280)); await ngu(700);
  la('kho bị đóng: tự mở lại, đủ 3 nét trong kho', await trongKho() === 3, await trongKho());
  await M.mo(); await moBai(); la('kho bị đóng: mở lại app còn đủ 3 nét', await tren() === 3, await tren());

  /* 2. Không mở được kho: nét nằm ở bản tạm, lần mở sau gộp lại */
  await js(`window._mo=openIDB;openIDB=async()=>{idb=null;return null};idb.close();idb=null;` + net(320)); await ngu(700);
  la('không mở được kho: có bản tạm', await js(`return !!localStorage.getItem(PFX+'tam:'+key())`));
  await M.mo(); await moBai(); await ngu(400);
  la('lần mở sau: đủ 4 nét, bản tạm đã dọn', await tren() === 4 && await trongKho() === 4 && !(await js(`return localStorage.getItem(PFX+'tam:'+key())`)), [await tren(), await trongKho()]);

  /* 3. Đóng trang ngay sau khi viết (chưa tới lượt lưu) */
  await js(net(360) + `window.dispatchEvent(new Event('pagehide'))`); await M.mo('/trang.html'); await M.mo(); await moBai();
  la('đóng trang ngay sau khi viết: đủ 5 nét', await tren() === 5, await tren());

  /* 4. Xóa nét rồi mở lại: nét đã xóa không sống lại; hoàn tác thì có lại */
  await js('strokes.splice(0,2);saveInk()'); await ngu(700); await M.mo(); await moBai();
  la('nét đã xóa không sống lại', await tren() === 3, await tren());
  await js('strokes=[];saveInk()'); await ngu(700); await M.mo(); await moBai();
  la('xóa hết trang: trang trống', await tren() === 0, await tren());

  /* 5. Bản dự phòng do bản 0.18.1 để lại trong localStorage khi kho lỗi */
  await js(net(200)); await ngu(600); await js(`const n=await idbGetInk(key());store.set(key(),n.concat([{...n[0],i:undefined,p:n[0].p.map(q=>[q[0]+1,q[1],q[2],q[3]])}]).map(({i,...s})=>s))`);
  await js(`const n=(await idbGetInk(key())).map(({i,...s})=>s);await new Promise(r=>{const t=idb.transaction('ink','readwrite');t.objectStore('ink').put(n,PFX+key());t.oncomplete=r})`);
  await M.mo(); await moBai(); await ngu(400); la('nét kẹt lại từ bản cũ được gộp vào, không nhân đôi', await tren() === 2 && await js('return localStorage.getItem(PFX+key())===null'), await tren());

  /* 6. Hai thẻ cùng mở một bài */
  await M.donDep(); await moBai();
  const t = (await M.gui('Target.createTarget', { url: M.goc + '/index.html' })).result.targetId; await ngu(2500);
  const s = (await M.gui('Target.attachToTarget', { targetId: t, flatten: false })).result.sessionId; let n = 0;
  const js2 = async x => { await M.gui('Target.sendMessageToTarget', { sessionId: s, message: JSON.stringify({ id: ++n, method: 'Runtime.evaluate', params: { expression: `(async()=>{${x}})()`, awaitPromise: true } }) }); await ngu(900); };
  await js2(`closeSheets();openLesson(3,'to')`);
  await js(net(200, 230)); await ngu(600); await js2(net(300)); await js(net(330) + 'flushSave()'); await ngu(600);   /* thẻ nằm phía sau bị trình duyệt làm chậm đồng hồ nên gọi lưu ngay */
  la('hai thẻ: thẻ 1 viết 2, thẻ 2 viết 1, thẻ 1 viết 1, kho đủ 4 nét', await trongKho() === 4, await trongKho());
  await js('strokes=strokes.filter(s=>s.i.startsWith(DAU_MA_NET)?false:true);saveInk();flushSave()'); await ngu(600); await js(`await xemNetTheKhac()`); await ngu(600);
  la('quay lại thẻ 1: thấy nét của thẻ 2', await tren() === 1, await tren());
  await M.gui('Target.closeTarget', { targetId: t });

  }
  if (phan2) {
  /* 7. Dữ liệu trong máy bị hỏng: app vẫn mở được */
  for (const [k, v] of [['done', '5'], ['done', '{}'], ['pos', 'null'], ['custom', '5'], ['last', '[]'], ['sr', '7'], ['weak', '{}'], ['session', '3'], ['pen', '"x"'], ['done', '{hỏng']]) {
    await M.donDep(); const truoc = M.loi.length; await js(`localStorage.setItem(PFX+${JSON.stringify(k)},${JSON.stringify(v)})`); await M.mo();
    const ok = await js(`openLesson(LESSONS.findIndex(l=>l.id==='free'),'to');openLesson(3,'to');return strokes.length===0&&pages.length>0`);
    la(`dữ liệu hỏng ${k} = ${v}`, ok && M.loi.length === truoc, M.loi.slice(truoc, truoc + 1)); M.loi.length = truoc;
  }

  /* 8. Sao lưu rồi khôi phục: hỏi trước, Hủy thì không đổi, đồng ý thì đủ nét */
  await M.donDep(); await moBai(); await js(net(200, 240)); await ngu(700);
  const file = await js(`flushSave();const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(KIEU_CHU.some(s=>k.startsWith(s+"1:")))o[k]=localStorage.getItem(k)}return chiaSaoLuu(o,await idbDumpStore('j'),await idbDumpStore('ink'))[0]`);
  await M.donDep(); await moBai(); const nap = `restoreBackup({files:[new File([${JSON.stringify(file)}],'a.json')],value:''})`;
  await js(nap); await ngu(500); la('khôi phục: có hỏi trước', await js(`return !!document.querySelector('.sheet.open [data-action=dongYKhoiPhuc]')`) && await trongKho() === 0);
  await M.chup(process.env.HINH || require('path').join(require('os').tmpdir(), 'khoi-phuc.jpg'), 820, 1180);
  await js('closeSheets()'); await ngu(300); la('khôi phục: Hủy thì giữ nguyên', await trongKho() === 0);
  await js(nap); await ngu(500); await js('HANH_DONG.dongYKhoiPhuc()'); await ngu(2500); await moBai(); la('khôi phục: đồng ý thì đủ 2 nét', await tren() === 2, await tren());
  const phan = await js(`const j={};for(let i=0;i<9100;i++)j['k'+i]={d:'2026-01-01'};const p=chiaSaoLuu({a:'1'},j,{b:[1]}).map(x=>JSON.parse(x));return {n:p.length,muc:p.reduce((a,x)=>a+Object.keys(x.idb.j).length,0),max:Math.max(...p.map(x=>Object.keys(x.idb.j).length)),dau:p[0].data.a==='1'&&p.some(x=>x.idb.ink.b),so:p.every(x=>x.soPhan===p.length)}`);
  la('Nhật ký dài: chia nhiều file, không rớt mục nào', phan && phan.n === 3 && phan.muc === 9100 && phan.max <= 4500 && phan.dau && phan.so, phan);

  /* 9. Đoạn văn dài ở Bài tự do */
  for (const kc of ['th', 'vd', 'td']) {
    await js(`GS.set('script','${kc}')`); await M.mo(); await js('closeSheets()');
    const ms = await js(`openLesson(LESSONS.findIndex(l=>l.id==='free'),'to');store.set('custom','Tập viết chữ đẹp mỗi ngày cho quen tay. '.repeat(200).slice(0,4000));const t=performance.now();show();const m=Math.round(performance.now()-t);store.set('custom','');show();return m`);
    la(`4.000 ký tự, kiểu ${kc}: ${ms} ms`, ms !== null && ms < (process.env.CI ? 1500 : 500), ms);
  }
  await js(`GS.set('script','td')`);

  /* 10. Học hết giáo trình: không gọi bài cũ là bài mới */
  await M.mo(); const buoi = await js(`closeSheets();done=new Set(LESSONS.slice(0,NREAL).map(l=>l.id));sessStart();const r=sess.steps.map(x=>x.label);sessEnd();return r`);
  la('học hết: buổi tập ghi Tập lại bài cũ', buoi && buoi.includes('Tập lại bài cũ') && !buoi.includes('Bài mới'), buoi);

  /* 11. Bảng phân tích có điểm trang và điểm độ mượt; trang chưa chấm được chữ nào thì không ghi điểm */
  const bang = await js(`lastMetrics={ang:75,target:75,diff:0,sd:2,ratio:2,avgP:.6,fluency:40,geo:{shapeScore:90},slantScore:90,totalScore:50};openScoreReport();return document.getElementById('genBox').textContent`);
  la('bảng phân tích: có điểm trang, điểm độ mượt, điểm khớp mẫu', bang && /50\/100Điểm trang này/.test(bang) && /40\/100Độ mượt/.test(bang) && /Khớp đường nét mẫu/.test(bang), bang);
  const bangTu = await js(`lastMetrics={ang:75,target:75,diff:0,sd:2,ratio:2,avgP:.6,fluency:90,geo:{shapeScore:null,matchedCount:0,baseDrift:null},slantScore:90,totalScore:null};openScoreReport();return document.getElementById('genBox').textContent`);
  la('trang chỉ có từ và câu: ghi rõ chưa tính điểm', bangTu && /—Điểm trang này/.test(bangTu) && /chưa tính điểm/.test(bangTu) && !/null|undefined|NaN/.test(bangTu), bangTu);

  }
  la('không lỗi JavaScript', !M.loi.length, M.loi.slice(0, 3)); console.log(dat + '/' + tong); await M.dong(); process.exit(dat === tong ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
