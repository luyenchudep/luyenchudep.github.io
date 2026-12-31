/* ================== ĐO NÉT VIẾT (công thức hình học, không dùng AI) ================== */
let lastMetrics=null;
function resamplePts(pts,N=24){
  if(!pts||pts.length<2)return [];
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const tot=cum[cum.length-1]||1,out=[];
  for(let k=0;k<N;k++){
    const d=(k/(N-1))*tot;let j=1;while(j<cum.length-1&&cum[j]<d)j++;
    const seg=cum[j]-cum[j-1]||1,t=(d-cum[j-1])/seg;
    out.push([pts[j-1][0]+(pts[j][0]-pts[j-1][0])*t,pts[j-1][1]+(pts[j][1]-pts[j-1][1])*t]);
  }
  return out;
}
/* ---- Cách chấm (bản 0.19) ----
   Mọi phép đo làm hai lần bằng cùng một công thức: một lần trên nét người viết, một lần trên chính chữ mẫu (DUCTUS), rồi so hai kết quả.
   Nhờ vậy nét trùng khít mẫu luôn được điểm cao, dù chữ đó có nét cong hay nét xiên riêng.
   Tọa độ dùng đơn vị thân chữ: x qua phải, y hướng lên, y = 0 là đường chân. Nét được rải điểm cách đều nên bản đã nén vẫn chấm đúng. */
const CHAM={buoc:.07,buocRung:.1,huong:.16,trung:.035,nangTB:260,doan:6,xa:.13,nangXa:150};
function raiDiem(p,buoc){const l=aLen(p);return l<buoc?[p[0]]:resamplePts(p,Math.max(2,Math.round(l/buoc)+1))}
/* Điểm kèm hướng nét [x, y, hx, hy]; chấm (VD chấm chữ i) không có hướng */
function diemHuong(ds){const o=[];for(const p of ds){const q=raiDiem(p,CHAM.buoc),n=q.length;
  for(let i=0;i<n;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);o.push(L?[q[i][0],q[i][1],dx/L,dy/L]:[q[i][0],q[i][1],0,0])}}return o}
/* Các đoạn kéo xuống dài hơn nửa thân chữ: [góc, độ dài]; 90 độ là thẳng đứng, nhỏ hơn 90 là ngả phải */
function gocKeoXuong(ds){const o=[];
  for(const p of ds){const q=raiDiem(p,CHAM.buoc);let k=0;
    const chot=j=>{const a=q[k],b=q[j],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(j>k&&L>.55){const g=Math.atan2(a[1]-b[1],a[0]-b[0])*180/Math.PI;if(g>20&&g<160)o.push([g,L])}};
    for(let i=1;i<q.length;i++)if(q[i][1]>=q[i-1][1]-.004){chot(i-1);k=i}
    chot(q.length-1)}
  return o}
function thongKeGoc(g){const w=g.reduce((a,x)=>a+x[1],0);if(!w)return null;const tb=g.reduce((a,x)=>a+x[0]*x[1],0)/w;return {w,tb,ps:g.reduce((a,x)=>a+x[1]*(x[0]-tb)**2,0)/w}}
/* Độ rung: chỗ nét đổi độ cong đột ngột (sai phân bậc ba), đường cong đều của chữ không bị tính */
function doRung(ds){let t=0,n=0;for(const p of ds){const q=raiDiem(p,CHAM.buocRung);
  for(let i=3;i<q.length;i++){t+=Math.hypot(q[i][0]-3*q[i-1][0]+3*q[i-2][0]-q[i-3][0],q[i][1]-3*q[i-1][1]+3*q[i-2][1]-q[i-3][1]);n++}}return n?t/n:null}
/* Số đo của chữ mẫu, tính một lần cho mỗi chữ */
const _mauCham=new Map();
function mauCham(sym){
  if(_mauCham.has(sym))return _mauCham.get(sym);
  let k=null;const d=DUCTUS[sym];
  if(d){const ds=d.map(st=>st.r.flatMap(r=>aCatmull(r,8))).filter(p=>p.length),diem=diemHuong(ds),tan=Math.tan(fontOf({}).slant*Math.PI/180);
    /* khe ngang lớn nhất giữa các nét của chữ, để biết nét nào còn thuộc cùng một chữ */
    const kh=ds.map(p=>{const x=p.map(q=>q[0]-q[1]*tan);return [Math.min(...x),Math.max(...x)]}).sort((a,b)=>a[0]-b[0]);
    let khe=0,het=kh[0][1];for(const [a,b] of kh){khe=Math.max(khe,a-het);het=Math.max(het,b)}
    k={ds,diem,khe,rong:het-kh[0][0],goc:gocKeoXuong(ds),rung:doRung(ds)}}
  _mauCham.set(sym,k);return k}
function lechDiem(A,B,s,dx,dy,ra){   /* mỗi điểm của A (đã co s, dời dx dy) tới điểm gần nhất của B, tính cả lệch hướng nét */
  let tong=0,mx=0,my=0;const h2=CHAM.huong*CHAM.huong;
  for(const p of A){const x=p[0]*s+dx,y=p[1]*s+dy;let mn=1e9,g=null;
    for(const q of B){const ex=q[0]-x,ey=q[1]-y,c=p[2]*q[3]-p[3]*q[2],d=ex*ex+ey*ey+h2*c*c;if(d<mn){mn=d;g=q}}
    const d=Math.sqrt(mn);tong+=d;mx+=g[0]-x;my+=g[1]-y;if(ra)ra.push(d)}
  return [tong/A.length,mx/A.length,my/A.length]}
/* Chấm một chữ: ds là các nét (đơn vị thân chữ). Trả về điểm hình chữ 0..100 và độ lệch cao thấp so với đường chân */
function chamChu(ds,sym){
  const M=mauCham(sym);if(!M)return null;
  const U=diemHuong(ds),R=M.diem;if(!U.length)return null;
  const tam=P=>{let x=0,y=0;for(const p of P){x+=p[0];y+=p[1]}x/=P.length;y/=P.length;let r=0;for(const p of P)r+=(p[0]-x)**2+(p[1]-y)**2;return [x,y,Math.sqrt(r/P.length)]};
  const u=tam(U),r=tam(R),co=u[2]>.02?r[2]/u[2]:1,s=Math.max(.8,Math.min(1.25,co));   /* viết lớn nhỏ hơn mẫu một chút thì chỉnh lại rồi mới so hình */
  let dx=r[0]-u[0]*s,dy=r[1]-u[1]*s;
  for(let i=0;i<4;i++){const a=lechDiem(U,R,s,dx,dy),b=lechDiem(R,U,1/s,-dx/s,-dy/s);dx+=(a[1]-b[1]*s)/2;dy+=(a[2]-b[2]*s)/2}
  const lech=-dy;dy=Math.max(-.4,Math.min(.4,dy));
  const da=[],db=[],a=lechDiem(U,R,s,dx,dy,da)[0],b=lechDiem(R,U,1/s,-dx/s,-dy/s,db)[0]*s;
  /* chỗ lệch nhất: trung bình của vài điểm xa nhất (dài chừng 0,4 thân chữ), để thiếu một nét hay thừa một nét đều lộ ra */
  const xa=L=>{L.sort((p,q)=>q-p);const v=L.slice(0,CHAM.doan);return v.reduce((x,y)=>x+y,0)/v.length},q=Math.max(xa(da),xa(db)*s),tb=Math.max(a,b)*.7+(a+b)*.15;
  const phatCo=Math.max(0,Math.abs(Math.log(co))-.08)*70,phatCao=Math.max(0,Math.abs(lech)-.08)*45;
  return {diem:Math.max(0,Math.min(100,100-Math.max(0,tb-CHAM.trung)*CHAM.nangTB-Math.max(0,q-CHAM.xa)*CHAM.nangXa-phatCo-phatCao)),lech,tb,q,co}}
/* Các chữ dễ lẫn với chữ này (nhìn gần giống theo mẫu). Nét giống một chữ khác hơn hẳn chữ cần viết thì là viết sai chữ. */
const _deLan=new Map();
function chuDeLan(sym){
  if(_deLan.has(sym))return _deLan.get(sym);
  const net=sym[0]==="~",ds=[];
  for(const k in DUCTUS)if(k!==sym&&k.toLowerCase()!==sym.toLowerCase()&&(k[0]==="~")===net&&(net||/^[\p{L}\d]$/u.test(k))){const M=mauCham(k);if(!M)continue;const c=chamChu(M.ds,sym);if(c&&c.diem>50&&c.diem<97)ds.push([c.diem,k])}
  const r=ds.sort((a,b)=>b[0]-a[0]).slice(0,30).map(x=>x[1]);_deLan.set(sym,r);return r}
function chamCoSoSanh(ds,sym){
  const c=chamChu(ds,sym);if(!c||c.diem>=97)return c;
  if(c.diem>40){let hon=c.diem+Math.min(8,Math.max(3,(100-c.diem)*.7)),giong=null;for(const k of chuDeLan(sym)){const d=chamChu(ds,k);if(d&&d.diem>hon){hon=d.diem;giong=k}}
    if(giong){c.giong=giong;c.diem=Math.min(c.diem,55)}}
  return c}
/*CHO*/
/* Nội dung mẫu của một dòng: sym là chữ hay nét đơn để chấm hình; chu là mọi chữ trên dòng để so độ nghiêng */
function mauDong(row){
  const g=row.src||row,net=row.k==="stroke"||row.k==="sdots"||(row.src&&row.src.k==="stroke");
  const s=net?"~"+g.s:typeof g.s==="string"?g.s:null;if(!s)return {sym:null,chu:[]};
  if(net)return {sym:DUCTUS[s]?s:null,chu:DUCTUS[s]?[s]:[]};
  const chu=[...s].filter(c=>DUCTUS[c]);return {sym:[...s].length===1&&chu.length?s:null,chu}}
const _daCham=new WeakMap();   /* nét đầu của chữ -> kết quả đã chấm, để viết thêm một nét không phải chấm lại cả trang */
function chamNho(cum,sym,b){
  const n=_daCham.get(cum[0].s);
  if(n&&n.sym===sym&&n.b===b&&n.cum.length===cum.length&&n.cum.every((s,i)=>s===cum[i].s&&n.p[i]===s.p))return n.kq;
  const kq=chamCoSoSanh(cum.map(x=>x.q),sym);_daCham.set(cum[0].s,{sym,b,cum:cum.map(x=>x.s),p:cum.map(x=>x.s.p),kq});return kq}
/* Tách nét trên một dòng thành từng chữ. Tô: biết trước chỗ của từng chữ mẫu; Chép: tách theo khe ngang */
function tachChu(ds,row,sym,m,tan){
  const M=mauCham(sym),net=sym[0]==="~";
  for(const x of ds){const u=x.q.map(q=>q[0]-q[1]*tan);x.a=Math.min(...u);x.z=Math.max(...u)}
  if(cur.mode==="to"&&row.k!=="blank"){
    const x0=net?.4:0,buoc=net?STROKES[sym.slice(1)].w+Math.max(.9,14/m.xh):(mw(sym,m.fs,m.fam)+repGap(m.fs))/m.xh;
    const u=M.ds.flatMap(p=>p.map(q=>q[0]-q[1]*tan)),giua=(Math.min(...u)+Math.max(...u))/2,nhom=new Map();
    for(const x of ds){const k=Math.round(((x.a+x.z)/2-x0-giua)/buoc);if(!nhom.has(k))nhom.set(k,[]);nhom.get(k).push(x)}
    return [...nhom.values()]}
  const ra=[];let het=-1e9;
  for(const x of ds.slice().sort((p,q)=>p.a-q.a)){if(ra.length&&x.a<=het+M.khe+.18){ra[ra.length-1].push(x);het=Math.max(het,x.z)}else{ra.push([x]);het=x.z}}
  return ra}
/* Chấm cả trang đang mở. Trả về null khi chưa có nét nào */
function chamTrang(){
  if(!layout||!pages[cur.page])return null;
  const {m,padT,unit,up,padL}=layout,xh=m.xh,tan=m.tan||0,target=90-fontOf(LESSONS[cur.li]).slant;
  const net=strokes.filter(s=>strokeType(s)!=="marker"&&s.p&&s.p.length);if(!net.length)return null;
  const cuoi=net[net.length-1],nhomGoc=[],chan=[],rung=[],sai=[];let tongHinh=0,soChu=0;
  pages[cur.page].forEach((row,ri)=>{
    const b=padT+ri*unit+up*m.fs,tamY=VE_NET?b-thTamDong(up,unit,m.fs):b-xh*.5,ds=[];
    for(const s of net){let y0=1e9,y1=-1e9;for(const q of s.p){if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1]}
      if(Math.abs((y0+y1)/2-tamY)<unit*.5)ds.push({s,q:s.p.map(q=>[(q[0]-padL)/xh,(b-q[1])/xh])})}
    if(!ds.length)return;
    const {sym,chu}=mauDong(row),mau=chu.map(mauCham).filter(Boolean);
    /* độ nghiêng: so với chính các chữ trên dòng */
    const gu=thongKeGoc(gocKeoXuong(ds.map(x=>x.q))),gm=thongKeGoc(mau.flatMap(M=>M.goc));
    if(gu&&(gm||!mau.length))nhomGoc.push({w:gu.w,lech:gu.tb-(gm?gm.tb:target),ps:Math.max(0,gu.ps-(gm?gm.ps*1.15:36))});
    const ru=doRung(ds.map(x=>x.q)),rm=mau.map(M=>M.rung).filter(x=>x!=null);
    if(ru!=null&&rm.length)rung.push([Math.max(0,ru-rm.reduce((x,y)=>x+y,0)/rm.length),ds.reduce((x,y)=>x+aLen(y.q),0)]);
    if(!sym){for(const x of ds){const day=Math.min(...x.q.map(q=>q[1]));if(day<.35&&day>-.35)chan.push(Math.abs(day))}return}
    const M=mauCham(sym),dai=M.ds.reduce((x,p)=>x+aLen(p),0);
    for(const cum of tachChu(ds,row,sym,m,tan)){
      const d=cum.reduce((x,c)=>x+aLen(c.q),0),rong=Math.max(...cum.map(c=>c.z))-Math.min(...cum.map(c=>c.a));
      if(dai>.23&&(d<dai*.25||(d<dai*.75&&cum.some(c=>c.s===cuoi))))continue;   /* vệt lạc, hoặc chữ đang viết dở */
      if(rong>M.rong*2.2+.5)continue;   /* nhiều chữ dính liền trong một nét, không tách được */
      const c=chamNho(cum,sym,b);if(!c)continue;
      tongHinh+=c.diem;soChu++;chan.push(Math.abs(c.lech));if(c.giong)sai.push([sym,c.giong])}
  });
  const tb=(L,f)=>{const w=L.reduce((x,y)=>x+y[1],0);return w?L.reduce((x,y)=>x+f(y[0])*y[1],0)/w:null};
  let goc=null;const wg=nhomGoc.reduce((x,y)=>x+y.w,0);
  if(wg>.5){const lech=nhomGoc.reduce((x,y)=>x+y.lech*y.w,0)/wg;goc={lech,sd:Math.sqrt(nhomGoc.reduce((x,y)=>x+(y.ps+(y.lech-lech)**2)*y.w,0)/wg),w:wg}}
  const r=tb(rung,x=>x);
  return {goc,target,rung:r,soChu,hinh:soChu?Math.round(tongHinh/soChu):null,lechChan:chan.length?Math.round(chan.reduce((x,y)=>x+y,0)/chan.length*100):null,sai}}
function measure(){
  const el=document.getElementById("meas"),l=LESSONS[cur.li];
  const tat=()=>{el.classList.remove("on");lastMetrics=null};
  if(!S.measure||!layout||l.f==="AL"){tat();return}
  const k=chamTrang();if(!k||!(k.goc&&k.goc.w>=1.8)&&!k.soChu){tat();return}
  let dW=0,dN=0,uW=0,uN=0,pSum=0,pCnt=0;
  for(const s of strokes){
    if(strokeType(s)==="marker")continue;const p=s.p;
    for(let i=0;i<p.length;i++){pSum+=(p[i][2]||.5)/(s.pf||.72);pCnt++}
    if(s.pr)for(let i=1;i<p.length;i++){const w=segW(s,(p[i][2]+p[i-1][2])/2,((p[i][3]||0)+(p[i-1][3]||0))/2),d=p[i][1]-p[i-1][1];if(d>.2){dW+=w;dN++}else if(d<-.2){uW+=w;uN++}}
  }
  const target=Math.round(k.target),co=!!k.goc,diff=co?Math.round(k.goc.lech):0,sd=co?k.goc.sd:0,ang=co?target+diff:null;
  const ratio=uN&&dN?(dW/dN)/(uW/uN):0,avgP=pCnt?pSum/pCnt:.5;
  const fluency=k.rung==null?null:Math.max(30,Math.min(100,Math.round(100-Math.max(0,k.rung-.012)*1000)));
  const slantScore=co?Math.max(20,Math.min(100,Math.round(100-Math.max(0,Math.abs(k.goc.lech)-1)*3-Math.max(0,sd-1.5)*2.5))):null;
  /* Điểm trang: hình chữ 60%, độ nghiêng 25%, độ mượt 15%. Hình chữ sai thì hai phần kia không kéo điểm lên được. */
  let totalScore=null;
  if(k.hinh!=null){let t=0,w=0;for(const [d,h] of [[k.hinh,.6],[slantScore,.25],[fluency,.15]])if(d!=null){t+=d*h;w+=h}
    totalScore=Math.round(t/w);if(k.hinh<60)totalScore=Math.min(totalScore,k.hinh+4)}
  lastMetrics={ang,target,diff,sd:Math.round(sd*10)/10,ratio,avgP,fluency,geo:{shapeScore:k.hinh,matchedCount:k.soChu,baseDrift:k.lechChan},slantScore,totalScore,sai:k.sai};
  const phan=[];if(totalScore!=null)phan.push(`<b>${totalScore} điểm</b>`);
  if(co)phan.push(`Nghiêng ${ang}° (±${lastMetrics.sd}°)${Math.abs(diff)<=5&&sd<=6?" ✓":diff>5?(laChuDung()?" · ngả trái":" · đứng"):diff<-5?(laChuDung()?" · ngả phải":" · ngả"):" · chưa đều"}`);
  if(ratio&&CO_DAM)phan.push(`${ratio.toFixed(1).replace(".",",")}×`);
  el.innerHTML=ic("chart")+phan.join(" · ");
  el.classList.add("on");
}
function openScoreReport(){
  if(!lastMetrics){toast("Bạn viết vài chữ trước để ứng dụng phân tích nha");return}
  const m=lastMetrics,box=document.getElementById("genBox");
  const tips=[],coGoc=m.ang!=null;
  for(const [muon,giong] of (m.sai||[]).filter((x,i,a)=>a.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i).slice(0,2))tips.push(`${charLabel(muon)} đang giống ${charLabel(giong).replace(/^Chữ /,"chữ ")} hơn: bạn mở ① Xem để coi lại từng nét.`);
  if(Math.abs(m.diff)>5&&laChuDung())tips.push(m.diff>0?`Nét đang ngả qua trái (${m.ang}° so với ${m.target}°): giữ thân chữ thẳng đứng theo đường kẻ dọc.`:`Nét đang ngả qua phải (${m.ang}° so với ${m.target}°): giữ thân chữ thẳng đứng theo đường kẻ dọc.`);
  else if(Math.abs(m.diff)>5)tips.push(m.diff>0?`Độ nghiêng trung bình đang đứng hơn mẫu (${m.ang}° so với ${m.target}°) — thử xoay nhẹ máy qua trái.`:`Nét đang nghiêng nhiều hơn mẫu (${m.ang}° so với ${m.target}°).`);
  if(m.sd>6.5)tips.push(`Góc nghiêng các nét chênh nhau ±${m.sd}° (nên trong khoảng 5°): có nét đứng, có nét nghiêng. ${laChuDung()?"Bạn canh thân chữ theo các đường kẻ dọc.":"Bạn để mắt canh theo các đường xiên mờ."}`);
  if(m.avgP>1)tips.push(`Bạn đang nhấn mạnh hơn mức cần${CO_DAM?" để ra nét đậm":""} (${Math.round(m.avgP*100)}% mức vừa tay). Nhấn nhẹ lại cho đỡ mỏi tay và đỡ mòn ngòi viết.`);
  if(m.fluency!=null&&m.fluency<70)tips.push("Nét còn run: bạn thả lỏng cổ tay, kéo một hơi hết nét thay vì vẽ từng đoạn ngắn.");
  if(m.geo&&m.geo.baseDrift!=null&&m.geo.baseDrift>18)tips.push(`Chân chữ lệch đường chân trung bình ${m.geo.baseDrift}% thân chữ — chú ý chạm đúng đường chân đậm.`);
  if(!tips.length)tips.push(m.totalScore!=null&&m.totalScore<80?"Bạn so lại với chữ mẫu: chú ý bề rộng, chiều cao và chỗ bắt đầu, chỗ dừng của từng nét.":"Nét đều, góc nghiêng chuẩn và lực nhấn vừa tay. Cứ giữ nhịp này nha!");
  box.innerHTML=`${dauBang(ic("chart")+" Phân tích nét viết và dáng chữ")}
  <div class="scoreGrid">
    <div class="scCard"><b>${m.totalScore!=null?m.totalScore+"/100":"—"}</b><span>Điểm trang này</span></div>
    <div class="scCard"><b>${m.fluency!=null?m.fluency+"/100":"—"}</b><span>Độ mượt nét viết</span></div>
    <div class="scCard"><b>${coGoc?`${m.ang}° <small style="font-size:14px">±${m.sd}°</small>`:"—"}</b><span>Độ nghiêng (mẫu ${m.target}°)</span></div>
    <div class="scCard"><b>${m.geo&&m.geo.shapeScore?m.geo.shapeScore+"/100":"—"}</b><span>Khớp đường nét mẫu</span></div>
  </div>
  ${m.totalScore==null?`<div class="prog">Trang này chưa có dòng chữ đơn hay nét đơn nào viết xong nên chưa tính điểm. Từ và câu chỉ đo độ nghiêng, độ mượt.</div>`:""}
  <div class="kv">
    <b>Độ đều góc nghiêng</b>${!coGoc?"Chưa đủ dữ liệu":m.sd<=5?"Rất đều ✓":m.sd<=8?"Khá đều":(laChuDung()?"Chưa đều (cần bám đường kẻ dọc)":"Chưa đều (cần bám đường xiên)")}<br>
    ${CO_DAM?`<b>Tỉ lệ đậm / mảnh</b>${m.ratio?m.ratio.toFixed(2).replace(".",",")+"×":"(Viết nét đều)"}<br>`:""}
    <b>Lực nhấn trung bình</b>${Math.round(m.avgP*100)}% mức vừa tay ${m.avgP>1?"(Hơi gồng tay)":"(Thả lỏng tốt ✓)"}<br>
    <b>Bám đường chân</b>${m.geo&&m.geo.baseDrift!=null?`Lệch ${m.geo.baseDrift}% thân chữ`:"Chưa đủ dữ liệu"}
  </div>
  <h4>Gợi ý điều chỉnh tay viết</h4><ul>${tips.map(t=>`<li>${t}</li>`).join("")}</ul>
  <button class="btn primary" data-action="dongBang">Tiếp tục tập</button>`;
  openSheet("gen");
}

