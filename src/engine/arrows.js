/* Mũi tên đỏ chỉ hướng viết — cùng thuật toán với vở PDF (arrows_pdf.py) */
const ARROW={red:"#c91c17",redDark:"#ff7870",off:.27};
function aCatmull(p,n=14){
  if(p.length<3){const[a,b]=[p[0],p[p.length-1]];return Array.from({length:n+1},(_,t)=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n])}
  const P=[p[0],...p,p[p.length-1]],o=[];
  for(let i=1;i<P.length-2;i++){const[p0,p1,p2,p3]=[P[i-1],P[i],P[i+1],P[i+2]];
    for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;
      o.push([0,1].map(j=>.5*(2*p1[j]+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)))}}
  o.push(p[p.length-1]);return o}
function aOffset(p,s){return p.map((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)];
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return[q[0]-s*dy/L*ARROW.off,q[1]+s*dx/L*ARROW.off]})}
function aTrim(p,st,en){
  const cut=(p,d)=>{let acc=0;for(let i=1;i<p.length;i++){const sg=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(sg<1e-9)continue;
    if(acc+sg>=d){const t=(d-acc)/sg;return[[p[i-1][0]+(p[i][0]-p[i-1][0])*t,p[i-1][1]+(p[i][1]-p[i-1][1])*t],...p.slice(i)]}acc+=sg}return p.slice(-1)};
  let q=st?cut(p,st):p;if(en)q=cut(q.slice().reverse(),en).reverse();return q}
function arrowRuns(ch){return(DUCTUS[ch]||[]).map((st,k)=>[k+1,st.r.map((run,j)=>{
  const side=Array.isArray(st.s)?st.s[j]:st.s;return aTrim(aOffset(aCatmull(run),side),j?.06:.22,.06)})])}
function drawArrows(ctx,ch,x0,b,xh,dark){
  if(!DUCTUS[ch])return;const col=themeName()==="eink"?"#000000":dark?ARROW.redDark:ARROW.red;
  const T=p=>[x0+p[0]*xh,b-p[1]*xh],lw=Math.max(1.4,.055*xh);
  ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;ctx.lineCap="round";ctx.lineJoin="round";
  const all=arrowRuns(ch);
  for(const[,runs]of all)for(const pts of runs){
    let groups=[],cur=[pts[0]],mode=null;
    for(let i=1;i<pts.length;i++){const down=pts[i][1]<pts[i-1][1]-1e-4;if(mode===null)mode=down;
      if(down!==mode&&cur.length>1){groups.push([mode,cur]);cur=[cur[cur.length-1]];mode=down}cur.push(pts[i])}
    groups.push([mode,cur]);
    for(const[down,g]of groups){ctx.setLineDash(down?[]:[lw*2.2,lw*2.2]);ctx.beginPath();const s=T(g[0]);ctx.moveTo(s[0],s[1]);
      for(const q of g.slice(1)){const t=T(q);ctx.lineTo(t[0],t[1])}ctx.stroke()}
    ctx.setLineDash([]);
    const A=T(pts.length>2?pts[pts.length-3]:pts[0]),B=T(pts[pts.length-1]);const L=Math.hypot(B[0]-A[0],B[1]-A[1])||1;
    const ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L,h=Math.max(6,.22*xh),w=h*.55;
    ctx.beginPath();ctx.moveTo(B[0]+ux*h*.35,B[1]+uy*h*.35);ctx.lineTo(B[0]-ux*h*.65-uy*w,B[1]-uy*h*.65+ux*w);
    ctx.lineTo(B[0]-ux*h*.65+uy*w,B[1]-uy*h*.65-ux*w);ctx.closePath();ctx.fill()}
  const r=Math.max(7,.19*xh),placed=[];
  for(const[num,runs]of all){const r0=runs[0],p0=T(r0[0]),p1=T(r0[Math.min(3,r0.length-1)]);
    const dx=p1[0]-p0[0],dy=p1[1]-p0[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;let cx=p0[0]-ux*r*1.25,cy=p0[1]-uy*r*1.25;
    for(let it=0;it<30;it++){const q=placed.find(q=>Math.hypot(cx-q[0],cy-q[1])<r*2.15);if(!q)break;
      let vx=cx-q[0],vy=cy-q[1],d=Math.hypot(vx,vy);if(d<1e-3){vx=-uy;vy=ux;d=1}cx+=vx/d*r*.5;cy+=vy/d*r*.5}
    placed.push([cx,cy]);ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();
    ctx.fillStyle="#fff";ctx.font=`700 ${r*1.38}px 'QS',sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(num,cx,cy+r*.05)}
  ctx.restore()}
/* Kiểu đơn giản: mũi tên mảnh chạy dọc ngoài nét chữ và một con số nhỏ đặt ở chỗ trống gần đầu mũi tên, không có chấm tròn che chữ */
function aLen(p){let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s}
function aHead(p,maxl){const o=[p[0]];let acc=0;for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<1e-9)continue;
  if(acc+d>=maxl){const t=(maxl-acc)/d;o.push([p[i-1][0]+(p[i][0]-p[i-1][0])*t,p[i-1][1]+(p[i][1]-p[i-1][1])*t]);return o}acc+=d;o.push(p[i])}return o}
/* Chọn chỗ thoáng nhất cho mũi tên và số của từng nét: thử cả hai bên nét, xa gần và sớm muộn khác nhau, chấm điểm theo khoảng cách
   tới nét chữ, mũi tên và số đã đặt. Nét dài có thêm mũi tên không số cho đoạn sau nếu còn chỗ trống; dấu nhỏ chỉ ghi số.
   r: nửa cỡ số (đơn vị thân chữ). Nhớ kết quả theo từng chữ nên chỉ tính một lần. */
const _choSo=new WeakMap();
function simpleMarks(ch,r=.13){
  const D=DUCTUS[ch];if(!D)return[];const khoa=r.toFixed(2);let nho=_choSo.get(D);if(!nho)_choSo.set(D,nho={});if(nho[khoa])return nho[khoa];
  const net=D.flatMap(st=>st.r.flatMap(q=>aCatmull(q,8))),ten=[],da=[],nua=CO_DAM?.11:.05,K=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const gan=(P,x,y)=>{let m=9;for(const p of P){const d=(p[0]-x)**2+(p[1]-y)**2;if(d<m*m)m=Math.sqrt(d)}return m};
  const timTen=(run,dau)=>{const cl=aCatmull(run),L=aLen(cl);if(L<.3)return null;let tot=null,ng=-1e9;
    for(const l of [.55,.42,.3])for(let a=0;a<=Math.min(L-l,dau?.95:L*.6);a+=.08){const q=aHead(aTrim(cl,a,0),l),m=q.length-1;if(m<2)continue;
      let quay=0;for(let n=1;n<m;n++){let g=Math.atan2(q[n+1][1]-q[n][1],q[n+1][0]-q[n][0])-Math.atan2(q[n][1]-q[n-1][1],q[n][0]-q[n-1][0]);if(g>Math.PI)g-=2*Math.PI;if(g<-Math.PI)g+=2*Math.PI;quay+=Math.abs(g)}
      if(quay>1.9)continue;
      for(const ben of [1,-1])for(const xa of [nua+.1,nua+.16,nua+.24]){const o=aOffset(q,ben*xa/ARROW.off);if(aLen(o)<.24)continue;
        let hoNet=9,hoTen=9;for(let n=0;n<o.length;n+=2){hoNet=Math.min(hoNet,gan(net,o[n][0],o[n][1]));hoTen=Math.min(hoTen,gan(ten,o[n][0],o[n][1]),gan(da,o[n][0],o[n][1])-r)}
        const ho=Math.min(0,hoNet-nua-.08),diem=ho*14+Math.min(0,hoTen-.14)*8-a*(dau?.9:.2)-Math.max(0,.5-aLen(o))*1.6-quay*.12-(xa-nua)*.6;
        if(diem>ng){ng=diem;tot={o,thoang:ho>-.045&&hoTen>.08}}}}
    return tot&&tot.thoang?tot.o:null};
  const timSo=neo=>{let tot=null,ng=-1e9;
    for(const R of [r+.05,r+.1,r+.18,r+.28,r+.42,r+.6])for(let g=0;g<24;g++){const x=neo[0]+R*Math.cos(g*Math.PI/12),y=neo[1]+R*Math.sin(g*Math.PI/12);
      const a=Math.min(0,gan(net,x,y)-r-nua-.02),b=Math.min(0,gan(ten,x,y)-r-.03),c=da.length?Math.min(0,gan(da,x,y)-2*r-.06):0,diem=a*8+b*8+c*9-R*.5;
      if(diem>ng){ng=diem;tot=[x,y]}}
    return tot};
  const ds=D.map((st,k)=>({so:k+1,st,arrows:[]}));
  for(const d of ds){const{st}=d,dai=st.r.reduce((a,q)=>a+aLen(aCatmull(q)),0),o=dai<.62?null:timTen(st.r[0],true);
    if(o){ten.push(...o);d.arrows.push(o)}da.push(d.cho=timSo(o?o[0]:aCatmull(st.r[0])[0]))}
  for(const d of ds){let dem=0;for(const run of d.st.r.slice(1)){if(dem>1||aLen(aCatmull(run))<.9)continue;const o=timTen(run,false);if(o){ten.push(...o);d.arrows.push(o);dem++}}}
  return nho[khoa]=ds}
function drawSimple(ctx,ch,x0,b,xh,dark){
  if(!DUCTUS[ch])return;const eink=themeName()==="eink";
  const red=eink?(exporting?"#5A5A5A":"#000000"):dark?ARROW.redDark:ARROW.red;
  const co=Math.max(exporting?.3*xh:10.5,Math.min(.34*xh,15)),T=p=>[x0+p[0]*xh,b-p[1]*xh],lw=Math.max(1,.028*xh),marks=simpleMarks(ch,co*.4/xh);
  ctx.save();ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle=ctx.fillStyle=red;ctx.lineWidth=lw;
  for(const{arrows}of marks)for(const seg of arrows){ctx.beginPath();const s=T(seg[0]);ctx.moveTo(s[0],s[1]);for(const q of seg.slice(1)){const t=T(q);ctx.lineTo(t[0],t[1])}ctx.stroke();
    const A=T(seg[Math.max(0,seg.length-4)]),B=T(seg[seg.length-1]),L=Math.hypot(B[0]-A[0],B[1]-A[1])||1,ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L,h=Math.max(4,.14*xh),w=h*.38;
    ctx.beginPath();ctx.moveTo(B[0]+ux*h*.5,B[1]+uy*h*.5);ctx.lineTo(B[0]-ux*h*.5-uy*w,B[1]-uy*h*.5+ux*w);ctx.lineTo(B[0]-ux*h*.5+uy*w,B[1]-uy*h*.5-ux*w);ctx.closePath();ctx.fill()}
  ctx.font=`700 ${co}px 'QS',sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=eink?"#000000":red;
  if(marks.length>1||marks[0].arrows.length)for(const{so,cho}of marks){const c=T(cho);ctx.fillText(so,c[0],c[1]+co*.04)}
  ctx.restore()}
