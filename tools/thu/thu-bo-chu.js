/* Hai bộ chữ mẫu của Chữ thảo thanh đậm: trang viết theo chữ cũ còn nguyên, nút Chữ cũ / Chữ mới chỉ hiện khi máy có trang cũ,
   sao lưu và khôi phục giữ cả hai, số và mũi tên không đè lên nhau: node tools/thu/thu-bo-chu.js */
'use strict';
(async () => {
  const M = await require('./trinh-duyet.js')(), { js, ngu } = M; let dat = 0, tong = 0;
  const la = (t, ok, x) => { tong++; if (ok) dat++; console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + t, ok ? '' : JSON.stringify(x)); };
  const mo = () => js(`closeSheets();openLesson(LESSONS.findIndex(l=>l.id==="c1"),"to");for(let i=0;i<60&&inkLoading;i++)await new Promise(r=>setTimeout(r,50));return [SC.font,BO_CHU,key(),strokes.length]`);
  const viet = async n => { for (let i = 0; i < n; i++) { await M.viet(120 + i * 150, 420); await ngu(120); } await js('flushSave();await new Promise(r=>setTimeout(r,400))'); return js('return strokes.length'); };
  const nut = () => js(`closeSheets();HANH_DONG.moKhu({dataset:{khu:"hoso"}});await new Promise(r=>setTimeout(r,200));const a=[...document.querySelectorAll('[data-action=chonBoChu]')].map(b=>b.textContent+(b.classList.contains('on')?'*':''));closeSheets();return a`);
  const taiLai = async () => { await M.mo(); await ngu(900); };
  await M.kho(820, 1180, 2); await M.donDep(); await js(`GS.set("chaoXong",true)`); await taiLai();
  let r = await mo(); la('máy mới dùng bộ chữ mới', r[0] === 'TL' && r[1] === 'moi' && /~tl:/.test(r[2]), r);
  la('máy mới không có nút Chữ cũ', !(await nut()).length, await nut());
  await js('datBoChu("cu")'); await ngu(2500); r = await mo();
  la('bộ chữ cũ dùng khóa nét của bản trước', r[0] === 'PS' && !/~tl/.test(r[2]), r);
  const a = await viet(3); la('viết được 3 nét theo chữ cũ', a === 3, a);
  /* giả máy vừa lên bản mới: có nét cũ, chưa chọn bộ chữ */
  await js(`flushSave();localStorage.removeItem("td1:boChu");localStorage.removeItem("td1:baoChuMoi")`); await taiLai();
  la('có trang cũ thì báo cho biết một lần', await js('return GS.get("baoChuMoi",false)') === true);
  r = await mo(); la('lên bản mới: chữ mới, trang trống, không lẫn nét cũ', r[0] === 'TL' && r[3] === 0, r);
  la('có trang cũ thì hiện nút, đang chọn Chữ mới', (await nut()).join() === 'Chữ cũ,Chữ mới*', await nut());
  await mo(); const b = await viet(2); la('viết được 2 nét theo chữ mới', b === 2, b);
  const sl = await js('flushSave();await new Promise(r=>setTimeout(r,300));const ink=await idbDumpStore("ink");return Object.keys(ink).filter(k=>/:c1/.test(k)).sort()');
  la('sao lưu gồm cả nét cũ và nét mới', sl.length === 2 && /~tl/.test(sl.join()), sl);
  const file = await js('const o={};for(const k of Object.keys(localStorage))o[k]=localStorage.getItem(k);return chiaSaoLuu(o,{},await idbDumpStore("ink"))[0]');
  await js('datBoChu("cu")'); await ngu(2500); r = await mo(); la('bấm Chữ cũ: đủ 3 nét cũ', r[0] === 'PS' && r[3] === 3, r);
  await js('datBoChu("moi")'); await ngu(2500); r = await mo(); la('bấm Chữ mới: đủ 2 nét mới', r[0] === 'TL' && r[3] === 2, r);
  await M.donDep(); await js(`await ghiKhoiPhuc(kiemSaoLuu(JSON.parse(${JSON.stringify(file)})))`); await ngu(3000);
  r = await mo(); la('khôi phục trên máy khác: đủ nét mới và có nút', r[3] === 2 && (await nut()).length === 2, r);
  await js('datBoChu("cu")'); await ngu(2500); r = await mo(); la('khôi phục trên máy khác: đủ nét cũ', r[3] === 3, r);
  /* Số thứ tự nét: không đè nét chữ, mũi tên hay số khác */
  for (const kc of ['td', 'qs', 'th', 'vd']) {
    await js(`GS.set("boChu","moi")`); if (kc !== 'td') await js(`setScript('${kc}')`); else await js('location.reload()'); await ngu(2200);
    const s = await js(`const r=.12,o=[];let n=0;for(const ch of Object.keys(DUCTUS)){const ds=simpleMarks(ch,r),net=DUCTUS[ch].flatMap(s=>s.r.flatMap(q=>aCatmull(q,8)));n++;
      const g=(P,p)=>Math.min(9,...P.map(q=>Math.hypot(q[0]-p[0],q[1]-p[1])));
      ds.forEach((d,i)=>{const a=g(net,d.cho),b=g(ds.filter((_,j)=>j!==i).map(x=>x.cho),d.cho),c=g(ds.flatMap(x=>x.arrows.flat()),d.cho),e=Math.hypot(d.cho[0]-d.st.r[0][0][0],d.cho[1]-d.st.r[0][0][1]);if(a<r*.9||b<r*1.9||c<r*.8||e>1.3)o.push([ch,d.so,+a.toFixed(2),+b.toFixed(2),+c.toFixed(2),+e.toFixed(2)])})}return [n,o]`);
    la(`${kc}: số thứ tự nét của ${s[0]} chữ và nét nằm ở chỗ trống`, s[0] > 60 && !s[1].length, s[1]);
  }
  la('không lỗi JavaScript', !M.loi.length, M.loi.slice(0, 3)); console.log(dat + '/' + tong); await M.dong(); process.exit(dat === tong ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
