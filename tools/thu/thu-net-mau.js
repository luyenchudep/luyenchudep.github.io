/* Đường nét mẫu (DUCTUS) phải đi qua hết chữ mẫu: mọi điểm mực nằm cách đường nét không quá 0,2 thân chữ với chữ hoa Chữ thảo thanh đậm,
   0,35 với các chữ còn lại; và đường nét không đi ra ngoài nét mực quá 0,12 (chữ hoa Chữ thảo thanh đậm). Nhờ vậy lộ ra ngay chữ bị thiếu nét hay thiếu móc:
   node tools/thu/thu-net-mau.js */
'use strict';
(async () => {
  const M = await require('./trinh-duyet.js')(), { js, ngu } = M; let dat = 0, tong = 0;
  const la = (t, ok, x) => { tong++; if (ok) dat++; console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + t, ok ? '' : JSON.stringify(x)); };
  await M.kho(820, 1180, 1); await M.donDep();
  for (const kc of ['td', 'qs']) {
    if (kc !== 'td') { await js(`setScript('${kc}')`); await ngu(1800); }
    const r = await js(`await document.fonts.ready;const xh=60,F=FONTS[SC.font],W=460,H=420,NGUONG=SC.font==='TL'?40:128,/* nét mảnh của Thiên Lý chưa phủ kín một điểm ảnh ở cỡ này */x=110,b=270,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true}),o=[];
      for(const ch of Object.keys(DUCTUS)){if(ch[0]==='~')continue;c.clearRect(0,0,W,H);text(c,ch,x,b,xh/F.x,'#000',F.fam);const im=c.getImageData(0,0,W,H).data,muc=[],P=buildAnimData(ch).list.flatMap(s=>s.runs.flatMap(r=>r.pts)).map(q=>[x+q[0]*xh,b-q[1]*xh]);
        for(let Y=0;Y<H;Y+=2)for(let X=0;X<W;X+=2)if(im[(Y*W+X)*4+3]>NGUONG)muc.push([X,Y]);
        const xa=(A,B)=>{let mx=0;for(const p of A){let m=1e9;for(const q of B){const d=(p[0]-q[0])**2+(p[1]-q[1])**2;if(d<m)m=d}if(m>mx)mx=m}return Math.sqrt(mx)/xh};
        const day=[];for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++)if(im[(Y*W+X)*4+3]>NGUONG)day.push([X,Y]);   /* dấu nhỏ nên đo đủ mọi điểm ảnh */
        const D=buildAnimData(ch).list.filter((s,i)=>DUCTUS[ch][i].mark).flatMap(s=>s.runs.flatMap(r=>r.pts)).map(q=>[x+q[0]*xh,b-q[1]*xh]);
        o.push([ch,+xa(muc,P).toFixed(3),+xa(P,muc).toFixed(3),D.length?+xa(D,day).toFixed(3):null])}return o`);
    const hoa = r.filter(x => kc === 'td' && /\p{Lu}/u.test(x[0]) && x[0].normalize('NFD').length === 1 && x[0] !== 'Đ');
    if (kc === 'td') la(`td: ${hoa.length} chữ hoa có đường nét khít chữ mẫu`, hoa.length >= 26 && hoa.every(x => x[1] <= .2 && x[2] <= .12), hoa.filter(x => !(x[1] <= .2 && x[2] <= .12)));
    const thuong = r.filter(x => kc === 'td' && 'bfghjklnpqwyýỳỷỹỵ'.includes(x[0]));
    if (kc === 'td') la('td: b, f, g, h, j, k, l, n, p, q, w, y và y có dấu có đường nét khít chữ mẫu', thuong.length === 17 && thuong.every(x => x[1] <= .2 && x[2] <= .04), thuong);
    const dau = r.filter(x => kc === 'td' && x[3] !== null);
    if (kc === 'td') la(`td: dấu của ${dau.length} chữ có đường nét khít chữ mẫu`, dau.length > 130 && dau.every(x => x[3] <= .03), dau.filter(x => !(x[3] <= .03)));
    la(`${kc}: ${r.length} chữ không thiếu nét`, r.length > 150 && r.every(x => x[1] <= .35), r.filter(x => !(x[1] <= .35)));
  }
  la('không lỗi JavaScript', !M.loi.length, M.loi.slice(0, 3)); console.log(dat + '/' + tong); await M.dong(); process.exit(dat === tong ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
