/* ================== BỘ CHỮ THIÊN LÝ (Chữ thảo thanh đậm) ==================
   Font riêng của dự án, nghiêng 37°, sinh từ tools/font/thien-ly/. Dữ liệu ở data/thien-ly.js, font nhúng PDF ở data/pdff-tl.js.
   Sau o ô ơ b v w, nét nối đi trên cao: chữ trước dùng hình "ra", chữ sau dùng hình "vao". Mỗi hình có mã riêng từ U+E000;
   hinhChu() chọn hình rồi mới vẽ và đo, nên màn hình, mũi tên và PDF luôn ra giống nhau. */
const TL_VAO=new Map([...THIEN_LY.vao].map((c,i)=>[c,i])),TL_RA=new Map([...THIEN_LY.ra].map((c,i)=>[c,i])),TL_NET=Object.keys(THIEN_LY.rong);
const TL_E=0xE000,TL_E_RA=TL_E+TL_VAO.size,TL_E_NET=0xE800;
function laTL(fam){return (fam||SC.font)==="TL"}
function hinhChu(s,fam){
  if(!laTL(fam)||!s)return s;
  const c=[...s.normalize("NFC")];
  return c.map((k,i)=>{const v=i>0&&TL_RA.has(c[i-1])&&TL_VAO.has(k),r=TL_RA.has(k)&&i+1<c.length&&TL_VAO.has(c[i+1]);
    return r?String.fromCharCode(TL_E_RA+2*TL_RA.get(k)+(v?1:0)):v?String.fromCharCode(TL_E+TL_VAO.get(k)):k}).join("")}
/* Mã hình -> ký tự thật, để chép chữ từ PDF ra đúng tiếng Việt */
const TL_THAT=(()=>{const o=new Map();for(const [c,i] of TL_VAO)o.set(String.fromCharCode(TL_E+i),c);
  for(const [c,i] of TL_RA){o.set(String.fromCharCode(TL_E_RA+2*i),c);o.set(String.fromCharCode(TL_E_RA+2*i+1),c)}
  TL_NET.forEach((k,i)=>o.set(String.fromCharCode(TL_E_NET+i)," "));return o})();
function chuThat(c){return TL_THAT.get(c)||c}
/* Mở dữ liệu đường tâm nét về khuôn DUCTUS chung: { chữ: [{ r:[[[x,y],…]], s:[bên đặt mũi tên], mark }] } */
function moNetThienLy(){
  const ra={};
  for(const ch in THIEN_LY.chu)ra[ch]=THIEN_LY.chu[ch].map(n=>{const o={r:[],s:[]};if(n[0])o.mark=1;
    for(let i=1;i<n.length;i+=4){let x=n[i+1],y=n[i+2];const d=THIEN_LY.net[n[i]],p=[[x/1000,y/1000]];
      for(let k=0;k<d.length;k+=2){x+=d[k];y+=d[k+1];p.push([x/1000,y/1000])}o.r.push(p);o.s.push(n[i+3])}
    return o});
  return ra}
/* Chỗ xa nhất nét chữ vươn tới [trái, phải, dưới, trên], đơn vị thân chữ, tính cả nửa bề dày nét */
const _tamTL=new Map();
function tamChuTL(ch){
  if(_tamTL.has(ch))return _tamTL.get(ch);
  const t=[9,-9,9,-9];for(const n of DUCTUS[ch]||[])for(const r of n.r)for(const [x,y] of r){if(x<t[0])t[0]=x;if(x>t[1])t[1]=x;if(y<t[2])t[2]=y;if(y>t[3])t[3]=y}
  const k=t[0]>t[1]?null:[t[0]-.1,t[1]+.1,t[2]-.06,t[3]+.06];_tamTL.set(ch,k);return k}
/* Số đo dòng theo chữ thật có trong bài, đơn vị thân chữ: tren, duoi (từ đường chân), trai (nét đầu dòng vươn qua trái), them (khe giữa hai dòng).
   Bài chỉ có chữ thường thì dòng thấp hơn; bài có chữ hoa mang hai dấu thì dòng cao hơn. */
function soDongTL(rows){
  let tren=2.72,duoi=1.64,trai=.35;
  const xet=(ch,dau)=>{const t=tamChuTL(ch);if(!t)return;tren=Math.max(tren,t[3]+.04);duoi=Math.max(duoi,-t[2]+.03);if(dau)trai=Math.max(trai,-t[0])};
  for(const r of rows||[]){if(typeof r[1]!=="string")continue;
    if(r[0]==="stroke"){const t=tamChuTL("~"+r[1]);if(t)trai=Math.max(trai,-t[0]-.4);continue}
    const ds=[r[1]];if(r[0]==="rep"&&[...r[1]].length===1)ds.push(...(WORDS[r[1]]||[]));
    for(const s of ds)for(const tu of s.normalize("NFC").split(/\s+/))[...tu].forEach((c,i)=>xet(c,i===0))}
  return {tren,duoi,trai,them:Math.max(.08,.3-(tren-2.72))}}
/* Chữ cao cuối dòng ngả qua phải: chừa thêm chỗ này (đơn vị thân chữ) ngoài bề ngang chữ */
const TL_PHAI=1.15;
/* Nét mảnh tối thiểu: cỡ chữ nhỏ thì nét mảnh của font chỉ còn nửa điểm ảnh, viền thêm cho dễ thấy. MM_PDF: số điểm ảnh của 1 mm khi xuất PDF */
let MM_PDF=0;
function vienManhTL(xh){const can=MM_PDF?(themeName()==="eink"?.11:.09)*MM_PDF:themeName()==="eink"?1.15:.85;return Math.max(0,Math.min(can,.06*xh)-.03*xh)}
function mauTron(mau,a){if(a>=1)return mau;const c=pdfColor(mau),p=pdfColor(T.paper);return "#"+[0,1,2].map(i=>Math.round((c[i]*a+p[i]*(1-a))*255).toString(16).padStart(2,"0")).join("")}
function veChuTL(ctx,s,x,b,fs,color){
  const d=color[0]==="#"?vienManhTL(fs*FONTS.TL.x):0;
  ctx.font=fnt(fs,"TL");ctx.textBaseline="alphabetic";
  if(d<.04){ctx.fillStyle=color;ctx.fillText(s,x,b);return}
  /* chữ mờ: trộn sẵn màu, vì viền chồng lên chữ mà còn trong suốt thì chỗ chồng bị đậm */
  ctx.save();const m=mauTron(color,ctx.globalAlpha);ctx.globalAlpha=1;ctx.fillStyle=ctx.strokeStyle=m;ctx.lineWidth=d;ctx.lineJoin="round";
  if(ctx instanceof PdfCtx){ctx.vienChu=d;ctx.fillText(s,x,b);ctx.vienChu=0}else{ctx.fillText(s,x,b);ctx.strokeText(s,x,b)}
  ctx.restore()}
function veNetCoBanTL(ctx,kind,x,b,xh,color){const i=TL_NET.indexOf(kind);if(i>=0)veChuTL(ctx,String.fromCharCode(TL_E_NET+i),x,b,xh/FONTS.TL.x,color)}
