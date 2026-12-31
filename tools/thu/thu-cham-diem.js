/* Chấm điểm: máy viết đúng khít chữ mẫu phải được từ 95 điểm, viết sang chữ khác phải dưới 60:
   node tools/thu/thu-cham-diem.js [td | qs | th | vd]   (không ghi thì chạy cả bốn kiểu chữ) */
'use strict';
(async () => {
  const M = await require('./trinh-duyet.js')(), { js, ngu } = M; let dat = 0, tong = 0;
  const la = (t, ok, x) => { tong++; if (ok) dat++; console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + t, ok ? '' : JSON.stringify(x)); };
  /* viet(chữ, dòng): viết chữ vào mọi chỗ của dòng tô đang có trên trang, nén nét như khi viết thật */
  const chung = `S.measure=true;const vietDong=(sym,ri,doi=q=>q)=>{const {m,padT,unit,up,padL}=layout,b=padT+ri*unit+up*m.fs,row=pages[cur.page][ri],k=row.k==='stroke'?'~'+row.s:row.s,
    x0=padL+(k[0]==='~'?.4*m.xh:0),buoc=k[0]==='~'?STROKES[row.s].w*m.xh+Math.max(m.xh*.9,14):mw(row.s,m.fs,m.fam)+repGap(m.fs);
    for(let n=0;n<2;n++)for(const st of DUCTUS[sym]){const p=st.r.flatMap(r=>aCatmull(r,8)).map(q=>doi(q)).map(q=>[Math.round((x0+n*buoc+q[0]*m.xh)*10)/10,Math.round((b-q[1]*m.xh)*10)/10,.35,0]);strokes.push({tp:'gel',c:'k',w:2,pr:false,pf:.38,p:simplifyStroke(p,.32)})}};
    const cham=(sym,doi)=>{strokes=[];vietDong(sym,0,doi);measure();const r=lastMetrics;strokes=[];return r};
    const moMuc=k=>{const li=LESSONS.findIndex((l,i)=>i<NREAL&&!l.f&&itemsOf(l).includes(k));cur={li,page:0,mode:'to'};buildPages();const pi=pages.findIndex(p=>p[0]&&rowItemKey(p[0])===k);if(pi>=0)cur.page=pi;else{const q=pages.findIndex(p=>p.some(r=>rowItemKey(r)===k));cur.page=q;const i=pages[q].findIndex(r=>rowItemKey(r)===k);pages[q]=pages[q].slice(i)}};
    const muc=[...new Set(LESSONS.slice(0,NREAL).filter(l=>!l.f).flatMap(itemsOf))].filter(k=>DUCTUS[k]&&(k[0]==='~'||[...k].length===1));`;
  await M.kho(820, 1180, 2); await M.donDep();
  for (const kc of process.argv[2] ? [process.argv[2]] : ['td', 'qs', 'th', 'vd']) {
    await js(`setScript('${kc}')`); await ngu(1800); await js('closeSheets()');
    const a = await js(chung + `return muc.map(k=>{moMuc(k);const r=cham(k);return [k,r&&r.totalScore,r&&r.geo.shapeScore,r&&r.fluency,r&&r.diff]})`);
    la(`${kc}: ${a.length} chữ và nét viết khít mẫu đều từ 95 điểm`, a.length > 60 && a.every(x => x[1] >= 95), a.filter(x => !(x[1] >= 95)));
    const s = await js(chung + `const ds=${JSON.stringify({ td: 'on no an ca ng lb', qs: 'on no nc lo mv', th: 'on no an ca lb eo', vd: 'on no an ca lb eo' }[kc])}.split(' ');return ds.map(([v,m])=>{moMuc(m);const r=cham(v);return [v+' vào dòng '+m,r&&r.totalScore]})`);
    la(`${kc}: viết sai chữ dưới 60 điểm`, s.every(x => x[1] != null && x[1] < 60), s);
    const n = await js(chung + `moMuc('n');const r=cham('n',q=>[q[0]+q[1]*.21,q[1]]),t=cham('n',q=>[q[0]-q[1]*.21,q[1]]);return [r.diff,t.diff]`);
    la(`${kc}: chữ ngả thêm khoảng 10 độ thì báo ngả, bớt đi thì báo đứng`, n[0] <= -6 && n[1] >= 6, n);
    const v = await js(chung + `moMuc('o');const r=cham('o',q=>[q[0],q[1]+.35]);return [r.geo.baseDrift,r.totalScore]`);
    la(`${kc}: viết cao hơn đường chân thì báo lệch chân chữ`, v[0] > 25 && v[0] < 45, v);
    const g = await js(chung + `const t0=performance.now();moMuc('n');for(let i=0;i<pages[cur.page].length;i++){const r=pages[cur.page][i];if(r.k==='rep'&&r.s==='n')for(let j=0;j<6;j++)vietDong('n',i)}const t1=performance.now();measure();const t2=performance.now();strokes.push({...strokes[0],p:strokes[0].p.slice()});measure();const t3=performance.now(),n=strokes.length;strokes=[];return [n,Math.round(t2-t1),Math.round(t3-t2)]`);
    la(`${kc}: viết thêm một nét trên trang ${g[0]} nét thì chấm lại nhanh (dưới 150 mili giây)`, g[2] < 150, g);
  }
  /* Nén nét: vòng khép kín và nét rê ngược thẳng hàng phải còn đủ */
  const nen = await js(`const v=Array.from({length:41},(_,i)=>[50+20*Math.cos(i*Math.PI/20),50+20*Math.sin(i*Math.PI/20),.4,0]);v[40]=v[0].slice();const x=Array.from({length:21},(_,i)=>[50,i<=12?i*5:60-(i-12)*4,.4,0]);const a=simplifyStroke(v,.32),b=simplifyStroke(x,.32);return [a.length,Math.max(...b.map(q=>q[1]))]`);
  la('nén nét: vòng khép kín còn hình, nét rê ngược còn chỗ xa nhất', nen[0] > 10 && nen[1] === 60, nen);
  la('không lỗi JavaScript', !M.loi.length, M.loi.slice(0, 3)); console.log(dat + '/' + tong); await M.dong(); process.exit(dat === tong ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
