/* ================== BUỔI TẬP 15 PHÚT ================== */
let sess=store.get("session",null);
/* Bảo mật: buổi tập lưu trong máy có thể bị sửa; sai cấu trúc thì bỏ */
if(sess&&(typeof sess!=="object"||!Number.isInteger(sess.i)||sess.i<0||sess.i>9||!Array.isArray(sess.steps)||!Number.isFinite(sess.start)))sess=null;
/* Thứ tự bài có thể đổi giữa các bản: tìm lại bài của buổi tập theo mã bài; không có mã (bản cũ) hay không còn bài thì bỏ buổi tập dở */
if(sess)for(const x of sess.steps){const i=x&&typeof x.id==="string"?LESSONS.findIndex(l=>l.id===x.id):-1;if(i<0){sess=null;break}x.li=i}
function sessStart(){
  const real=LESSONS.slice(0,NREAL).filter(l=>l.id!=="free"&&l.rows&&l.rows.some(r=>r[0]!=="blank"));
  const rnd=seeded(today()+"s"),moi=real.find(l=>!done.has(l.id)),coChu=real.filter(l=>l.rows.some(r=>r[0]!=="stroke"&&r[0]!=="blank"));
  /* Đã tập hết giáo trình: mỗi ngày tập lại một bài cũ có chữ */
  const next=moi||coChu[Math.floor(rnd()*coChu.length)]||real[0];
  /* Khởi động bằng một bài nét đã tập; chưa tập bài nét nào thì vào thẳng bài mới. Chưa có gì để ôn thì bước cuối là chép bài mới. */
  const warm=real.filter(l=>done.has(l.id)&&l!==next&&l.rows.some(r=>r[0]==="stroke"));
  const coOn=real.some(l=>done.has(l.id))||dueItems().length;
  const steps=[{li:LESSONS.indexOf(next),mode:"to",label:moi?"Bài mới":"Tập lại bài cũ"},coOn?{li:REVIEW_I,mode:"nho",label:"Bài ôn"}:{li:LESSONS.indexOf(next),mode:"nho",label:"Chép lại bài mới"}];
  if(warm.length)steps.unshift({li:LESSONS.indexOf(warm[Math.floor(rnd()*warm.length)]),mode:"to",label:"Khởi động 2 phút"});
  for(const x of steps)x.id=LESSONS[x.li].id;
  sess={steps,i:0,start:Date.now()};store.set("session",sess);closeSheets();
  openLesson(steps[0].li,steps[0].mode);
}
function sessNext(){if(!sess)return;sess.i++;
  if(sess.i>=sess.steps.length){const mins=Math.round((Date.now()-sess.start)/60000);sessEnd();toast(`Xong buổi tập rồi · ${mins} phút. Mai tập tiếp nha!`);
    const lg=store.get("sessions",[]);lg.push({d:today(),m:mins});store.set("sessions",lg.slice(-200));return}
  store.set("session",sess);const s=sess.steps[sess.i];openLesson(s.li,s.mode)}
function sessEnd(){sess=null;store.set("session",null);sessUpdate()}
function sessUpdate(){const el=document.getElementById("session");
  if(sess&&(!sess.steps||!sess.steps[sess.i]||Date.now()-sess.start>6*3600e3)){sessEnd();return}
  if(!sess){el.classList.remove("on");return}
  const s=sess.steps[sess.i],mins=Math.floor((Date.now()-sess.start)/60000);
  document.getElementById("sessTxt").innerHTML=`<b>Buổi tập ${sess.i+1}/${sess.steps.length}</b> · ${escHtml(s&&s.label||"")} · ${mins}/15 phút`;el.classList.add("on")}
setInterval(sessUpdate,30000);

/* ================== VỞ KHÔNG XÉ (nhật ký) ================== */
let idb=null;
function openIDB(){return new Promise(res=>{try{const r=indexedDB.open("tapviet-td",2);
  r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains("j"))db.createObjectStore("j");if(!db.objectStoreNames.contains("ink"))db.createObjectStore("ink")};
  r.onsuccess=()=>{idb=r.result;const kho=idb;
    /* Trình duyệt tự đóng kho, hoặc thẻ khác cần nâng cấp kho: bỏ kết nối cũ, lần dùng sau mở lại */
    kho.onclose=()=>{if(idb===kho)idb=null};kho.onversionchange=()=>{kho.close();if(idb===kho)idb=null};res(idb)};r.onerror=()=>res(null)}catch(e){res(null)}})}
function renderFullExport(){
  const c=document.createElement("canvas");c.width=W*DPR;c.height=H*DPR;
  const x=c.getContext("2d");x.drawImage(bg,0,0);x.setTransform(DPR,0,0,DPR,0,0);
  for(const s of strokes)drawStroke(x,s);
  if(comparing)drawCompare(x);
  return c;
}
async function journalSnap(snap){
  if(!strokes.length)return;if(!idb)await openIDB();if(!idb||exporting)return;
  const li=snap?snap.li:cur.li,pg=snap?snap.page:cur.page,md=snap?snap.mode:cur.mode,k=snap?snap.k:key();
  if(li!==cur.li||pg!==cur.page||md!==cur.mode)return;
  const l=LESSONS[li],w=360,h=Math.max(120,Math.round(H/Math.max(1,W)*w)),c=document.createElement("canvas");c.width=w;c.height=h;
  const full=renderFullExport();
  c.getContext("2d").drawImage(full,0,0,w,h);
  const rec={d:today(),t:(SCRIPT==="td"?"":SC.name+" · ")+(li>=NREAL?l.t:`Bài ${li+1} · ${l.t}`),p:pg+1,m:md,img:c.toDataURL("image/jpeg",.62)};
  try{idb.transaction("j","readwrite").objectStore("j").put(rec,`${rec.d}|${SCRIPT}|${k}`)}catch(e){}
}
async function openJournal(){
  const luot=++luotBang;
  if(!idb)await openIDB();const box=document.getElementById("genBox");
  if(luot!==luotBang)return;
  if(!idb){box.innerHTML=`${dauBang("Nhật ký luyện chữ")}<p>Trình duyệt này không cho lưu nhật ký.</p><button class="btn" data-action="dongBang">Đóng</button>`;openSheet("gen");return}
  const all=[];await new Promise(res=>{const r=idb.transaction("j").objectStore("j").openCursor();
    r.onsuccess=()=>{const c=r.result;if(c){all.push(c.value);c.continue()}else res()};r.onerror=res});
  if(luot!==luotBang)return;
  const days=[...new Set(all.filter(laBanGhiNhatKy).map(r=>r.d))].sort().reverse();
  let h=`${dauBang("Nhật ký luyện chữ")}<div class="prog">Mỗi ngày tập tự lưu thành một trang. Trang cũ không bị ghi đè — xem lại để thấy mình tiến bộ.</div>`;
  if(!days.length)h+=`<p>Chưa có trang nào. Cứ viết vài nét là nhật ký tự lưu.</p>`;
  for(const d of days){const [y,mo,da]=d.split("-");h+=`<div class="ph">${da}/${mo}/${y}</div><div class="jl">`;
    for(const r of all.filter(r=>r.d===d&&laBanGhiNhatKy(r)))h+=`<figure><img src="${r.img}" alt="" loading="lazy" decoding="async"><figcaption>${escHtml(r.t)}${r.p?" · trang "+(r.p|0):""}${r.m==="nho"?" · Chép":""}</figcaption></figure>`;h+=`</div>`}
  h+=`<button class="btn" data-action="dongBang">Đóng</button>`;box.innerHTML=h;openSheet("gen")}

/* Bảo mật: bản ghi nhật ký có thể đến từ file sao lưu; chỉ nhận ngày đúng dạng và hình nhúng (data:image) */
const laNgay=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d);
const laHinhNhung=s=>typeof s==="string"&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
function laBanGhiNhatKy(r){return r&&typeof r==="object"&&laNgay(r.d)&&laHinhNhung(r.img)&&typeof r.t==="string"}

/* ================== KIỂM TRA TRÊN GIẤY (mỗi 2 tuần) ================== */
/* Câu kiểm tra hợp với từng kiểu chữ; bé chưa học chữ hoa thì dùng câu chỉ có chữ thường */
function cauKiemTra(){return SC.cauKiemTra?SC.cauKiemTra:SCRIPT==="td"?"Trăm năm trong cõi người ta, chữ tài chữ mệnh khéo là ghét nhau.":SCRIPT==="qs"?"Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.":done.has("th-h12")?"Có công mài sắt, có ngày nên kim.":"mẹ nấu cơm, bà kể chuyện, bé đi học"}
function paperDue(){const l0=store.get("paperLast",null),last=laNgay(l0)?l0:null;if(!last)return SCRIPT==="th"?done.has("th-c13"):done.size>=10;return(new Date(today())-new Date(last))/864e5>=14}
async function papers(){if(!idb)await openIDB();if(!idb)return[];const all=[];
  await new Promise(res=>{const r=idb.transaction("j").objectStore("j").openCursor();r.onsuccess=()=>{const c=r.result;if(c){if(c.value&&c.value.m==="paper"&&c.value.s===SCRIPT&&laBanGhiNhatKy(c.value))all.push(c.value);c.continue()}else res()};r.onerror=res});
  return all.sort((a,b)=>a.d<b.d?1:-1)}
async function openPaper(){const luot=++luotBang,box=document.getElementById("genBox"),list=await papers(),l0=store.get("paperLast",null),last=laNgay(l0)?l0:null;
  if(luot!==luotBang)return;
  let h=`${dauBang("Kiểm tra trên giấy")}<div class="prog">Cứ 2 tuần một lần, bạn viết câu dưới đây <b>bằng viết thật lên giấy</b> theo kiểu chữ ${SC.name}, rồi chụp hình lưu lại.</div>
  <div class="goal">${cauKiemTra()}</div>
  <div class="prog">${last?`Lần gần nhất: ${last.split("-").reverse().join("/")}`:"Chưa có lần kiểm tra nào."}${paperDue()?` · <span class="due">đã tới hạn</span>`:""}</div>
  <button class="btn primary" data-action="chupHinhGiay">Chụp hình trang giấy</button><div class="papers" style="margin-top:14px">`;
  for(const r of list)h+=`<figure><img src="${r.img}" alt="" loading="lazy" decoding="async"><figcaption>${r.d.split("-").reverse().join("/")}</figcaption></figure>`;
  h+=`</div><button class="btn ghost" data-action="dongBang">Đóng</button>`;box.innerHTML=h;openSheet("gen")}
/* Hành động chụp hình trang giấy kiểm tra */
HANH_DONG.chupHinhGiay=()=>document.getElementById("paperFile").click();
function savePaper(inp){const luot=luotBang,f=inp.files[0];inp.value="";if(!f)return;const img=new Image(),u=URL.createObjectURL(f);
  img.onload=async()=>{const w=Math.min(1100,img.width),h=Math.round(img.height*w/img.width),c=document.createElement("canvas");c.width=w;c.height=h;
    c.getContext("2d").drawImage(img,0,0,w,h);URL.revokeObjectURL(u);if(!idb)await openIDB();
    if(!idb){toast("Trình duyệt này không cho lưu hình");return}
    const rec={d:today(),t:`Kiểm tra trên giấy · ${SC.name}`,p:0,m:"paper",s:SCRIPT,img:c.toDataURL("image/jpeg",.72)};
    try{const tx=idb.transaction("j","readwrite");tx.objectStore("j").put(rec,`${rec.d}|paper|${SCRIPT}`);
      await new Promise((res,rej)=>{tx.oncomplete=res;tx.onerror=tx.onabort=()=>rej(tx.error)});
      store.set("paperLast",today());toast("Đã lưu hình kiểm tra");if(luot===luotBang)openPaper()}
    catch(e){toast("Không lưu được hình — bộ nhớ trình duyệt có thể đã đầy")}};
  img.onerror=()=>{URL.revokeObjectURL(u);toast("Không đọc được hình")};img.src=u}

/* ================== SAO LƯU ================== */
async function idbDumpStore(name){
  if(!idb)await openIDB();if(!idb||!idb.objectStoreNames.contains(name))return {};
  const out={};
  await new Promise(res=>{try{const r=idb.transaction(name).objectStore(name).openCursor();
    r.onsuccess=()=>{const c=r.result;if(c){out[c.key]=c.value;c.continue()}else res()};r.onerror=res}catch(_){res()}});
  return out;
}
async function backup(){
  flushSave();toast("Đang gom dữ liệu sao lưu đầy đủ…");
  const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(KIEU_CHU.some(s=>k.startsWith(s+"1:")))o[k]=localStorage.getItem(k)}
  const jData=await idbDumpStore("j"),inkData=await idbDumpStore("ink");
  const phan=chiaSaoLuu(o,jData,inkData),n=phan.length;
  for(let i=0;i<n;i++){
    const a=document.createElement("a"),u=URL.createObjectURL(new Blob([phan[i]],{type:"application/json"}));
    a.href=u;a.download=`tap-viet-saoluu-${today()}${n>1?`-phan${i+1}`:""}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),30000);
    if(i<n-1)await new Promise(r=>setTimeout(r,900));
  }
  toast(n>1?`Dữ liệu nhiều nên chia thành ${n} file. Khi khôi phục, bạn nạp lần lượt từng file.`:"Đã sao lưu trọn bộ (bài viết, nhật ký và hình chụp giấy)")}
/* Chia dữ liệu sao lưu thành các file nằm trong mức app nạp lại được. File đầu có tiến độ và nét viết; Nhật ký dài thì qua các file sau. */
const SAO_LUU_MOI_FILE=60*1024*1024,SO_MUC_MOI_FILE=4500;
function chiaSaoLuu(data,j,ink,toiDa=SAO_LUU_MOI_FILE,soMuc=SO_MUC_MOI_FILE){
  const doDai=(k,v)=>JSON.stringify(k).length+JSON.stringify(v).length+2,nhom=[];let ds={data:{},j:{},ink:{}},co=0,nj=0,ni=0;
  const dong=()=>{nhom.push(ds);ds={data:{},j:{},ink:{}};co=nj=ni=0};
  for(const[loai,o]of[["data",data],["ink",ink],["j",j]])for(const[k,v]of Object.entries(o)){
    const d=doDai(k,v);if(co&&(co+d>toiDa||loai==="j"&&nj>=soMuc||loai==="ink"&&ni>=soMuc))dong();
    ds[loai][k]=v;co+=d;if(loai==="j")nj++;if(loai==="ink")ni++}
  if(co||!nhom.length)dong();
  return nhom.map((p,i)=>JSON.stringify({app:"tap-viet",v:4,date:today(),phan:i+1,soPhan:nhom.length,data:p.data,idb:{j:p.j,ink:p.ink}}));
}
/* Bảo mật: file sao lưu có thể bị sửa hoặc là file giả. Chỉ nhận khóa của app (td1:, qs1:, th1:, vd1:; ~ và @ có trong khóa nét dự phòng), giá trị là chuỗi,
   bản ghi nhật ký đúng dạng; kiểm hết rồi mới ghi; giới hạn dung lượng để không treo máy. */
const SAO_LUU_TOI_DA=80*1024*1024;
const laKhoaApp=k=>typeof k==="string"&&k.length<=160&&/^(td|qs|th|vd)1:[A-Za-z0-9_:.|~@-]+$/.test(k);
const laKhoaIdb=k=>typeof k==="string"&&k.length<=200&&!/^(__proto__|constructor|prototype)$/.test(k);
function kiemSaoLuu(j){
  if(!j||typeof j!=="object"||Array.isArray(j)||(j.app!=="tap-viet"&&j.app!=="tap-viet-thanh-dam"))throw 0;
  const data={},idbOk={j:{},ink:{}};
  if(j.data&&typeof j.data==="object"&&!Array.isArray(j.data))
    for(const[k,v]of Object.entries(j.data)){if(laKhoaApp(k)&&typeof v==="string"&&v.length<=20e6)data[k]=v}
  if(j.idb&&typeof j.idb==="object"){
    if(j.idb.j&&typeof j.idb.j==="object")for(const[k,v]of Object.entries(j.idb.j).slice(0,5000)){if(laKhoaIdb(k)&&laBanGhiNhatKy(v))idbOk.j[k]=v}
    if(j.idb.ink&&typeof j.idb.ink==="object")for(const[k,v]of Object.entries(j.idb.ink).slice(0,5000)){if(laKhoaIdb(k)&&v&&typeof v==="object")idbOk.ink[k]=v}
  }
  return {data,idb:idbOk,date:laNgay(j.date)?j.date:"",phan:Number.isInteger(j.phan)?j.phan:1,soPhan:Number.isInteger(j.soPhan)?j.soPhan:1};
}
/* Khôi phục ghi đè dữ liệu cùng tên nên phải hỏi trước; bấm Hủy hay đóng bảng thì không đổi gì */
let choKhoiPhuc=null;
function hoiKhoiPhuc(j){
  choKhoiPhuc=j;const ng=j.date?j.date.split("-").reverse().join("/"):"không rõ ngày",box=document.getElementById("genBox");
  box.innerHTML=`${dauBang("Khôi phục từ file sao lưu")}
  <div class="prog">File sao lưu ngày <b>${ng}</b>${j.soPhan>1?` (phần ${j.phan} trong ${j.soPhan} phần)`:""}, có ${Object.keys(j.idb.ink).length} trang nét viết và ${Object.keys(j.idb.j).length} trang nhật ký.</div>
  <p>Bài viết, tiến độ học và cài đặt có trong file sẽ <b>thay phần đang có trên máy</b>. Nét viết sau ngày sao lưu ở các bài đó sẽ mất. Bài không có trong file thì giữ nguyên.</p>
  <button class="btn primary" data-action="dongYKhoiPhuc">Khôi phục</button>
  <button class="btn" data-action="saoLuuFile">Sao lưu bài đang có trước</button>
  <button class="btn ghost" data-action="dongBang">Hủy</button>`;openSheet("gen")}
HANH_DONG.dongYKhoiPhuc=()=>{const j=choKhoiPhuc;choKhoiPhuc=null;if(j)ghiKhoiPhuc(j)};
function restoreBackup(inp){const f=inp.files[0];if(!f)return;
  if(f.size>SAO_LUU_TOI_DA){inp.value="";toast("File sao lưu lớn quá (trên 80 MB), không nạp");return}
  const r=new FileReader();
  r.onload=()=>{let j;try{j=kiemSaoLuu(JSON.parse(r.result,(k,v)=>k==="__proto__"||k==="constructor"||k==="prototype"?undefined:v))}catch(e){toast("File này không phải file sao lưu hợp lệ");return}
    hoiKhoiPhuc(j)};r.onerror=()=>toast("Không đọc được file");r.readAsText(f);inp.value=""}
async function ghiKhoiPhuc(j){try{
    restoring=true;clearTimeout(saveT);clearTimeout(jT);inkDirty=false;journalDirty=false;
    for(const[k,v]of Object.entries(j.data))localStorage.setItem(k,v);
    if(j.idb){
      if(!idb)await openIDB();
      if(idb){
        for(const sn of ["j","ink"]){
          if(j.idb[sn]&&idb.objectStoreNames.contains(sn)){
            const tx=idb.transaction(sn,"readwrite"),st=tx.objectStore(sn);
            /* File sao lưu của bản 0.14 trở về trước: bỏ bản gộp hiện có của bài đó để lần mở bài tới gộp lại từ file */
            if(sn==="ink")for(const k of Object.keys(j.idb.ink)){const m=k.match(/^(.*)ink5(:.*):[PL]$/);if(m&&!j.idb.ink[m[1]+"ink6"+m[2]])st.delete(m[1]+"ink6"+m[2])}
            for(const[k,v]of Object.entries(j.idb[sn])){st.put(v,k);
              /* Bài lấy từ file: bỏ bản tạm và bản dự phòng cũ trên máy để không trộn vào */
              if(sn==="ink"){const m=k.match(/^((?:td|qs|th|vd)1:)(.+)$/);if(m)for(const x of [m[1]+"tam:"+m[2],k])if(!(x in j.data))localStorage.removeItem(x)}}
            await new Promise((res,rej)=>{tx.oncomplete=res;tx.onerror=tx.onabort=()=>rej(tx.error||new Error("IDB"))});
          }
        }
      }
    }
    toast("Đã khôi phục đầy đủ — đang tải lại");setTimeout(()=>location.reload(),700)}
    catch(e){restoring=false;toast("Không khôi phục được — bộ nhớ trình duyệt có thể đã đầy")}}

