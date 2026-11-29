/* ================== BẢNG NỔI (Aa, bút nhanh) ================== */
let popKind="";
function closePop(){const L=document.getElementById("popLayer");if(L)L.classList.remove("open");popKind=""}
function openPop(kind,html,anchor,dir){
  const L=document.getElementById("popLayer"),B=document.getElementById("popBox");
  B.innerHTML=html;L.classList.add("open");popKind=kind;
  anToast();
  const r=anchor.getBoundingClientRect(),bw=B.offsetWidth,bh=B.offsetHeight,vw=innerWidth,vh=innerHeight;
  let x,y;
  const trongRail=document.body.classList.contains("congCuRail")&&anchor.closest&&anchor.closest("#navKhu");
  if(dir==="up"&&trongRail&&!document.body.classList.contains("lefthand")){x=r.right+8;y=r.top+r.height/2-bh/2}
  else if(dir==="up"&&trongRail){x=r.left-bw-8;y=r.top+r.height/2-bh/2}
  else{x=dir==="down"?r.right-bw:r.left+r.width/2-bw/2;y=dir==="down"?r.bottom+8:r.top-bh-8}
  x=Math.max(8,Math.min(vw-bw-8,x));y=Math.max(8,Math.min(vh-bh-8,y));
  B.style.left=x+"px";B.style.top=y+"px";
}
function openAa(){
  const th=themeName(),acc=S.accent==="black"?"black":"blue";
  const papers=[["sepia","Ấm","#F7F2E7"],["light","Sáng","#FFFFFF"],["dark","Tối","#1B1E23"],["eink","Trắng đen","#FFFFFF"]];
  let h=`<div class="popT">Cỡ dòng kẻ</div>
  <div class="stepRow"><button data-action="aaCoDong" data-buoc="-0.15" aria-label="Thu nhỏ cỡ dòng">${ic("minus")}</button><b>${Math.round(S.scale*100)}%</b><button data-action="aaCoDong" data-buoc="0.15" aria-label="Phóng to cỡ dòng">${ic("plus")}</button></div>
  <div class="popT" style="margin-top:12px">Màu giấy</div>
  <div class="papers4">${papers.map(([v,t,c])=>`<button class="${th===v?"on":""}" data-action="aaMauGiay" data-mau="${escHtml(v)}"><span style="background-color:${c};${v==="eink"?"box-shadow:0 0 0 2px #000":""}"></span>${t}</button>`).join("")}</div>
  <div class="popT" style="margin-top:10px">Màu nhấn</div>
  <div class="popSeg">${[["blue","Xanh mực"],["black","Đen"]].map(([v,t])=>`<button class="${acc===v?"on":""}" data-action="aaMauNhan" data-mau="${escHtml(v)}">${t}</button>`).join("")}</div>`;
  if(isTablet())h+=`<div class="popT" style="margin-top:10px">Chia đôi màn hình (mẫu bên ${S.leftHand?"phải":"trái"})</div>
  <div class="popSeg">${[[true,"Bật"],[false,"Tắt"]].map(([v,t])=>`<button class="${!!S.split===v?"on":""}" data-action="aaChiaDoi" data-bat="${v?"1":"0"}">${t}</button>`).join("")}</div>`;
  openPop("aa",h,document.getElementById("bAa"),"down");
}
/* Hành động cho bảng nổi cỡ dòng và màu giấy */
HANH_DONG.aaCoDong=el=>{stepScale(+el.dataset.buoc);openAa()};
HANH_DONG.aaMauGiay=el=>{setTheme(el.dataset.mau);openAa()};
HANH_DONG.aaMauNhan=el=>{S.accent=el.dataset.mau;saveS();applyTheme();openAa()};
HANH_DONG.aaChiaDoi=el=>{const b=el.dataset.bat==="1";if(!!S.split!==b)toggleSplit();setTimeout(openAa,120)};
function openFavPop(){
  const h=`<div class="popT">Viết yêu thích</div><div class="favPick">${S.favs.map((f,idx)=>{const p=PEN_MAP[f.penType]||PEN_TYPES[0];
    return `<button class="${tool==="pen"&&S.activeFav===idx?"on":""}" data-action="popVietYeuThich" data-i="${idx}"><span class="fc">${ic(p.ic)}<em style="background:${inkColor(f.color)}"></em></span>${f.name}</button>`}).join("")}</div>
  <button class="popBtn" data-action="popChinhViet">${ic("sliders")}Chỉnh viết, màu mực, cỡ nét</button>`;
  openPop("fav",h,document.getElementById("bPen"),"up");
}
/* Hành động cho bảng nổi chọn nhanh viết yêu thích */
HANH_DONG.popVietYeuThich=el=>{closePop();useFav(+el.dataset.i)};
HANH_DONG.popChinhViet=()=>{closePop();penTap(true)};
(function(){const b=document.getElementById("bPen");let t=0,lp=false;
  b.addEventListener("pointerdown",()=>{lp=false;clearTimeout(t);t=setTimeout(()=>{lp=true;if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}openFavPop()},450)});
  for(const ev of["pointerup","pointerleave","pointercancel"])b.addEventListener(ev,()=>clearTimeout(t));
  b.addEventListener("click",()=>{if(lp){lp=false;return}penTap()});
})();
window.addEventListener("resize",closePop);

/* Thông báo nằm ở cạnh dưới: không che tiêu đề, nút góc trên hay dòng đầu; phía trên thanh công cụ nổi, thanh 4 khu */
function anToast(){const t=document.getElementById("toast");if(t){t.style.opacity=0;clearTimeout(tT)}}
function placeToast(t){try{
  const b=document.body,bang=!!document.querySelector(".sheet.open"),r=document.getElementById("canvasWrap").getBoundingClientRect();
  let day=innerHeight-r.bottom+10,trai=r.left,rong=r.width;
  if(bang){day=b.classList.contains("coTrang")&&DT_DOC.matches?76:20;trai=0;rong=innerWidth}
  else if(b.classList.contains("congCuNoi"))day+=72;
  t.style.top="auto";t.style.right="auto";t.style.transform="translateX(-50%)";
  t.style.bottom="calc("+Math.max(10,day)+"px + env(safe-area-inset-bottom))";
  t.style.left=(trai+rong/2)+"px";t.style.maxWidth=Math.min(520,rong-24)+"px";t.style.width="max-content"}catch(_){}}
