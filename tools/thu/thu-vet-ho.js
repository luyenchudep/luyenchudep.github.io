/* Xem viết chậm và Tự tô từng nét: phần mực đã hiện không được hở ở chỗ hai nét cắt nhau.
   Vệt hở là điểm mực chưa hiện mà bị mực đã hiện kẹp kín xung quanh; bỏ qua vùng sát đầu viết vì chỗ đó sắp được tô tới.
   Xem ở 6 thời điểm của từng nét, mọi chữ của một kiểu:
   node tools/thu/thu-vet-ho.js [td | qs | th | vd]   (không ghi thì chạy cả bốn kiểu chữ) */
'use strict';
(async () => {
  const M = await require('./trinh-duyet.js')(), { js, ngu } = M; let dat = 0, tong = 0;
  const la = (t, ok, x) => { tong++; if (ok) dat++; console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + t, ok ? '' : JSON.stringify(x)); };
  /* Chữ thảo thanh đậm: nét mảnh băng qua thân đậm chưa viết, chỗ kẹp giữa là phần thân đậm chứ không phải vệt hở (đã xem hình từng chữ) */
  const MUC = 12, RIENG = { td: { Y: 20, Ý: 20, Ỳ: 20, Ỷ: 20, Ỹ: 20, Ỵ: 20, Ÿ: 20, L: 17, Æ: 14, '&': 13 } };
  await M.kho(820, 1180, 1); await M.donDep();
  for (const kc of process.argv[2] ? [process.argv[2]] : ['td', 'qs', 'th', 'vd']) {
    if (kc !== 'td') { await js(`setScript('${kc}')`); await ngu(1800); }
    const r = await js(`await document.fonts.ready;const xh=60,F=FONTS[SC.font],W=420,H=400,x=90,b=250,o=[],cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true}),Tp=q=>[x+q[0]*xh,b-q[1]*xh];
      for(const ch of Object.keys(DUCTUS)){c.clearRect(0,0,W,H);if(ch[0]==='~')drawBasic(c,ch.slice(1),x,b,xh,'#000',Math.tan(F.slant*Math.PI/180));else text(c,ch,x,b,xh/F.x,'#000',F.fam);
        const all=buildAnimData(ch).list;revealOwn=null;const O=revealOwnerMap(cv,Tp,1,all),w=O.bw,h=O.bh,N=O.pix.length;let nang=0,luc='';
        all.forEach((s,k)=>{for(const f of [.2,.35,.5,.65,.8,1]){const lim=s.totalLen*f,R=new Uint8Array(w*h),D=new Uint8Array(w*h);let tip=[0,0];
          for(const run of s.runs)if(lim>=run.startAt){const q=sliceRun(run,Math.min(run.len,lim-run.startAt));if(q.length)tip=Tp(q[q.length-1])}
          for(let n=0;n<N;n++)if(O.sk[n]<k||O.sk[n]===k&&O.st[n]<=lim+1e-6){const p=O.pix[n],X=p%w,y=p/w|0;R[p]=1;for(let j=Math.max(0,y-2);j<=Math.min(h-1,y+2);j++)for(let i=Math.max(0,X-2);i<=Math.min(w-1,X+2);i++)D[j*w+i]=1}
          let g=0;for(let n=0;n<N;n++){const p=O.pix[n],X=p%w,y=p/w|0;if(R[p]||X<2||y<2||X>=w-2||y>=h-2||f<1&&Math.hypot(X+O.bx-tip[0],y+O.by-tip[1])<15)continue;
            let kin=1;for(let j=-2;j<=2&&kin;j++)for(let i=-2;i<=2;i++)if(!D[(y+j)*w+X+i]){kin=0;break}g+=kin}
          if(g>nang){nang=g;luc='nét '+(k+1)+', '+f*100+'%'}}});
        o.push([ch,nang,luc])}revealOwn=null;return o`);
    la(`${kc}: ${r.length} chữ và nét không bị hở khi tô dần`, r.length > 150 && r.every(x => x[1] <= ((RIENG[kc] || {})[x[0]] || MUC)), r.filter(x => x[1] > ((RIENG[kc] || {})[x[0]] || MUC)));
  }
  la('không lỗi JavaScript', !M.loi.length, M.loi.slice(0, 3)); console.log(dat + '/' + tong); await M.dong(); process.exit(dat === tong ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
