/* ================== SỔ TAY, HOẠT ẢNH BÚT VIẾT MẪU & NHẬP MÔN ================== */
const LEGEND_FULL=`<div class="leg"><span><i class="dot">1</i>đặt viết, thứ tự nét</span><span><i class="ln"></i>kéo xuống, nhấn</span><span><i class="ln d"></i>đưa lên, nhẹ tay</span></div>`;
const LEGEND_SIMPLE=`<div class="leg"><span><b class="so">1</b>thứ tự nét</span><span><i class="ln manh"></i>chỗ bắt đầu và hướng viết</span></div>`;
let LEGEND=LEGEND_SIMPLE;
function cardItems(l){
  const out=[],rows=lessonRows(l);if(!rows)return out;
  for(const r of rows){if(out.length>=8)break;
    if(r[0]==="stroke"){if(!out.includes("~"+r[1]))out.push("~"+r[1])}
    else if(r[0]==="rep"){for(const w of r[1].split(" ")){if(w&&!out.includes(w)&&out.length<8)out.push(w)}}}
  const single=out.filter(x=>[...x].length===1||x[0]==="~");if(single.length)return single.slice(0,8);if(out.length)return out.slice(0,4);
  for(const r of rows)if(r[0]==="pair"){
    const w=r[1].split(" ").filter(Boolean).sort((a,b)=>b.length-a.length)[0];
    if(w){const cl=w.replace(/[,.?!;:]/g,"");if(cl&&!out.includes(cl))out.push(cl)}
    if(out.length>=3)break}
  return out}
const coChuDon=ds=>ds.some(x=>x[0]==="~"||[...x].length===1);   /* chỉ chữ đơn và nét đơn mới có số, mũi tên */
function drawCard(cv,items,fam){
  if(!cv.parentElement||cv.parentElement.clientWidth<80)return;   /* khung đang ẩn hoặc quá hẹp: không vẽ */
  const Wc=cv.parentElement.clientWidth-2,d=Math.min(devicePixelRatio||1,3),F=FONTS[fam||SC.font],th=VE_NET;
  let xh=Math.min(44,Wc/7.5);
  /* Tiểu học: từ dài (tên riêng) thì thu nhỏ cho vừa khung; có chữ hoa thì dòng cao hơn cho dấu mũ, dấu thanh */
  const hoa=th&&items.some(it=>it[0]!=="~"&&/\p{Lu}/u.test(it)),coTH=th?thCoBaiDangMo()||2:0;
  if(th){const r=Math.max(0,...items.filter(it=>it[0]!=="~").map(doRongTH));if(r)xh=Math.min(xh,(Wc-24)/(r+1.6))}
  const fs=xh/F.x,dTH=th?thDongOLi(coTH,hoa):null;
  const dTL=laTL(F.fam)?soDongTL(items.map(it=>it[0]==="~"?["stroke",it.slice(1)]:["pair",it])):null;
  const them=th&&coTH===1&&!hoa?.5:0,up=(th?dTH.tren/coTH+them:dTL?dTL.tren:2.3)*xh,dn=(th?(dTH.cao-dTH.tren)/coTH+them:dTL?dTL.duoi:1.3)*xh,pitch=up+dn+(th?12:10),ctx=cv.getContext("2d");
  ctx.font=fnt(fs,F.fam);
  const widths=items.map(it=>it[0]==="~"?(STROKES[it.slice(1)].w+1.3)*xh:mw(it,fs,F.fam)+xh*1.2);
  const rows=[];let row=[],x=0;
  items.forEach((it,i)=>{const w=widths[i]+xh*.8;if(x+w>Wc-xh*.6&&row.length){rows.push(row);row=[];x=0}row.push([it,x]);x+=w});if(row.length)rows.push(row);
  const Hc=rows.length*pitch+12;cv.width=Wc*d;cv.height=Hc*d;cv.style.height=Hc+"px";ctx.setTransform(d,0,0,d,0,0);
  const dark=themeName()==="dark";
  const cardTheme=THEMES[themeName()]||THEMES.sepia;
  ctx.fillStyle=cardTheme.paper;ctx.fillRect(0,0,Wc,Hc);
  const m={xh,fs,asc:fs*F.asc,desc:fs*F.desc,tan:Math.tan(F.slant*Math.PI/180),co:thCoBaiDangMo(),hoa},save=T,saveL=layout;T=cardTheme;layout={padL:12,safeSide:12};
  rows.forEach((r,i)=>{const b=6+up+i*pitch;guides(ctx,b,m,6,Wc-6);
    for(const[it,x0]of r){const x=x0+(dTL?Math.max(.9,Math.min(1.5,dTL.trai+.1)):.9+(it==="g"||it[0]==="j"?.5:0))*xh;
      if(it[0]==="~"){drawBasic(ctx,it.slice(1),x,b,xh,cardTheme.model,m.tan);drawGuide(ctx,it,x,b,xh,dark)}
      else{text(ctx,it,x,b,fs,cardTheme.model,F.fam);arrowsOnText(ctx,it,x,b,fs,xh,F.fam)}}});
  T=save;layout=saveL}

/* Hoạt ảnh bút viết chậm & Tự tô từng nét tương tác kiểu Hanzi Writer */
let animState={ch:null,mode:"watch",list:[],playing:false,slow:true,big:false,progress:0,t:0,dur:0,tl:[],strokes:[],bounds:null,mem:false,memStrokes:[],memLive:null,memGeom:null};
let quiz={idx:0,misses:0,live:null,failPts:null,failUntil:0,hint:null,geom:null,timer:0,doneSet:new Set(),msg:"",msgKind:""};
function animableItems(items){
  const res=[];
  for(const it of items){
    if(DUCTUS[it]){if(!res.includes(it))res.push(it)}
    else if(it[0]!=="~"){for(const ch of [...it])if(DUCTUS[ch]&&!res.includes(ch))res.push(ch)}
  }
  return res.slice(0,8);
}
function buildAnimData(ch){
  const list=[];
  let minX=99,maxX=-99,minY=99,maxY=-99;
  for(const st of (DUCTUS[ch]||[])){
    const runs=[];let totalLen=0;
    for(const raw of st.r){
      const pts=aCatmull(raw,20);
      if(pts.length<2)continue;
      const cum=[0];
      for(let i=0;i<pts.length;i++){
        if(pts[i][0]<minX)minX=pts[i][0];if(pts[i][0]>maxX)maxX=pts[i][0];
        if(pts[i][1]<minY)minY=pts[i][1];if(pts[i][1]>maxY)maxY=pts[i][1];
        if(i>0)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
      }
      const len=cum[cum.length-1]||0.001;
      runs.push({pts,cum,len,startAt:totalLen});
      totalLen+=len;
    }
    const side=Array.isArray(st.s)?st.s[0]:(st.s||1);
    if(runs.length)list.push({runs,totalLen:totalLen||0.001,mark:!!st.mark,side});
  }
  const F=FONTS[SC.font];
  /* Tiểu học: khung bám sát chữ (tối thiểu thân chữ và một chút trên dưới) để chữ thấp như a, o không bị nhỏ; hai kiểu kia giữ khung theo phông */
  minY=Math.min(minY,VE_NET?-0.3:-F.desc/F.x);
  maxY=Math.max(maxY,VE_NET?1.3:F.asc/F.x);
  if(minX>maxX){minX=0;maxX=1}
  return {list,bounds:{minX,maxX,minY,maxY}};
}
function sliceRun(run,dist){
  const {pts,cum,len}=run;
  if(dist<=0)return [pts[0]];
  if(dist>=len)return pts;
  const out=[pts[0]];
  for(let i=1;i<pts.length;i++){
    if(cum[i]<=dist){out.push(pts[i])}
    else{
      const seg=cum[i]-cum[i-1]||1,t=(dist-cum[i-1])/seg;
      out.push([pts[i-1][0]+(pts[i][0]-pts[i-1][0])*t,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*t]);
      break;
    }
  }
  return out;
}
/* Bút viết chậm: tốc độ đều theo chiều dài nét; cọ thu hẹp nét lên để giảm lem tại giao điểm */
const ANIM_V={slow:1.5,mid:2.7};
const ANIM_PAUSE=.4,ANIM_HOLD_DEF=1.8,ANIM_MEM_HOLD=2;let ANIM_HOLD=ANIM_HOLD_DEF;
function animTimeline(){
  const v=animState.slow?ANIM_V.slow:ANIM_V.mid;let t=0;const tl=[];
  for(const st of animState.strokes){const d=Math.max(.3,st.totalLen/v);tl.push({s:t,e:t+d});t+=d+ANIM_PAUSE}
  animState.tl=tl;animState.dur=Math.max(0,t-ANIM_PAUSE);
}
function animProgressAt(t){const tl=animState.tl||[];
  for(let i=0;i<tl.length;i++){if(t<tl[i].s)return i;if(t<tl[i].e)return i+(t-tl[i].s)/(tl[i].e-tl[i].s)}
  return tl.length}
function animTimeOf(p){const tl=animState.tl||[];if(!tl.length)return 0;const i=Math.min(tl.length-1,Math.floor(p));
  if(p>=tl.length)return animState.dur;return tl[i].s+(p-i)*(tl[i].e-tl[i].s)}
function charLabel(ch){return ch[0]==="~"?(STROKE_NAME[ch.slice(1)]||ch.slice(1)):`Chữ “${ch}”`}
function updAnimChips(){
  document.querySelectorAll(".animChip").forEach(b=>{
    b.classList.toggle("on",b.dataset.ch===animState.ch);
    b.classList.toggle("done",quiz.doneSet.has(b.dataset.ch));
  });
}
function renderAnimCtrl(){
  const box=document.getElementById("animCtrl");if(!box)return;
  if(animState.mode==="quiz"){
    const total=animState.strokes.length,doneAll=quiz.idx>=total&&total>0;
    const curI=animState.list.indexOf(animState.ch),hasNext=curI>=0&&curI<animState.list.length-1;
    let h="";
    if(doneAll&&hasNext){
      h+=`<button class="play" data-action="toChuTiep">Chữ tiếp theo ›</button>`;
    }else{
      h+=`<button class="play" data-action="goiYNet">${ic("play")}Gợi ý nét</button>`;
    }
    h+=`<button data-action="toLaiChu">${ic("replay")}Tô lại</button>`;
    h+=`<button id="animZoomBtn" data-action="phongToVietCham">${animState.big?ic("collapse")+"Thu gọn":ic("zbox")+"Phóng to"}</button>`;
    box.innerHTML=h;return;
  }
  const memOn=!!animState.mem;
  box.innerHTML=`<button class="${memOn?"":"play"}" id="animPlayBtn" data-action="chayDungVietCham">${animState.playing?ic("pause")+"Tạm dừng":ic("play")+"Tiếp tục"}</button>
    <button id="animSpdBtn" data-action="tocDoVietCham">Tốc độ: ${animState.slow?"Chậm":"Vừa"}</button>
    <button data-action="vietLaiMau">${ic("replay")}Viết lại</button>
    <button id="animZoomBtn" data-action="phongToVietCham">${animState.big?ic("collapse")+"Thu gọn":ic("zbox")+"Phóng to"}</button>
    <button id="animMemBtn" class="${memOn?"play":""}" data-action="nhinRoiTuViet">${ic(animState.mem==="hide"?"eye":"eyeoff")}Nhìn rồi tự viết</button>`
    +(animState.mem==="hide"?`<button data-action="xoaNetTuViet">${ic("eraser")}Xóa nét</button>`:"");
}
/* Hành động cho thanh điều khiển viết chậm và tự tô */
HANH_DONG.toChuTiep=()=>quizNextChar();
HANH_DONG.goiYNet=()=>quizShowHint();
HANH_DONG.toLaiChu=()=>quizReset();
HANH_DONG.phongToVietCham=()=>toggleAnimZoom();
HANH_DONG.chayDungVietCham=()=>toggleAnimPlay();
HANH_DONG.tocDoVietCham=()=>toggleAnimSpeed();
HANH_DONG.vietLaiMau=()=>initAnim(animState.ch,true);
HANH_DONG.nhinRoiTuViet=()=>toggleAnimMem();
HANH_DONG.xoaNetTuViet=()=>clearAnimMem();
function resetAnimMem(){animState.mem=false;ANIM_HOLD=ANIM_HOLD_DEF;animState.memStrokes=[];animState.memLive=null;animState.memGeom=null}
function toggleAnimMem(){
  if(!animState.ch||animState.mode!=="watch")return;
  if(animState.mem){initAnim(animState.ch,true);return}
  stopAnim();
  animState.mem="watch";ANIM_HOLD=99;animState.memStrokes=[];animState.memLive=null;animState.memGeom=null;
  animState.t=0;animState.progress=0;animState.playing=true;
  const cv=document.getElementById("animCv");if(cv){bindMemCanvas(cv);cv.classList.remove("quizOn")}
  renderAnimCtrl();lastAnimT=0;animLoop();
}
function clearAnimMem(){animState.memStrokes=[];animState.memLive=null;drawAnimFrame()}
function bindMemCanvas(cv){
  if(!cv||cv._memBound)return;cv._memBound=true;
  const ptOf=e=>{const r=cv.getBoundingClientRect(),p=rawP(e);
    return [Math.round((e.clientX-r.left)*10)/10,Math.round((e.clientY-r.top)*10)/10,Math.round(p*1000)/1000,tiltMagOf(e)]};
  cv.addEventListener("pointerdown",e=>{
    if(animState.mode!=="watch"||animState.mem!=="hide"||!animState.memGeom)return;
    if(animState.memLive&&e.pointerId!==animState.memLive.pid)return;
    if(e.pointerType==="pen")gapViet();
    const allow=e.pointerType==="pen"||e.pointerType==="mouse"||!chiNhanViet()||!GS.get("penSeen",false);
    if(!allow){if(e.pointerType==="touch")toast("Dùng S Pen để viết · đang bật Chỉ nhận S Pen");return}
    e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
    const q=ptOf(e);q[2]=Math.min(q[2],(S.pFull||.38)*.45);
    const tn=themeName(),col=tn==="dark"?"#82B4FF":tn==="eink"?"#000000":"#184E9E";
    const w=Math.max(2.4,Math.min(5.5,animState.memGeom.xh*(!CO_DAM?0.095:0.08)));
    animState.memLive={tp:CO_DAM?"fountain":"gel",c:col,w,pr:CO_DAM,ct:"med",na:38,tl:false,pf:S.pFull||.38,p:[q],pid:e.pointerId};
    drawAnimFrame();
  });
  cv.addEventListener("pointermove",e=>{
    if(!animState.memLive||animState.mode!=="watch"||animState.mem!=="hide"||e.pointerId!==animState.memLive.pid)return;
    e.preventDefault();
    let evs=e.getCoalescedEvents?e.getCoalescedEvents():[];if(!evs.length)evs=[e];
    for(const ev of evs){
      const raw=ptOf(ev),p=animState.memLive.p[animState.memLive.p.length-1];
      if(Math.hypot(raw[0]-p[0],raw[1]-p[1])<1.2)continue;
      animState.memLive.p.push([raw[0],raw[1],Math.round((p[2]*.38+raw[2]*.62)*1000)/1000,raw[3]]);
    }
    drawAnimFrame();
  });
  const endMem=e=>{
    if(!animState.memLive||animState.mode!=="watch"||animState.mem!=="hide"||(e&&e.pointerId!==animState.memLive.pid))return;
    const st=animState.memLive,g=animState.memGeom;animState.memLive=null;
    if(g&&st.p.length){
      const norm=Object.assign({},st,{w:st.w/g.xh,p:st.p.map(q=>[(q[0]-g.x0)/g.xh,(q[1]-g.b)/g.xh,q[2],q[3]])});
      delete norm.pid;animState.memStrokes.push(norm);
    }
    drawAnimFrame();
  };
  cv.addEventListener("pointerup",endMem);cv.addEventListener("pointercancel",endMem);
}
function setAnimMode(mode){
  if(mode!=="watch"&&mode!=="quiz")return;
  animState.mode=mode;
  const w=document.getElementById("atWatch"),q=document.getElementById("atQuiz"),cv=document.getElementById("animCv");
  if(w)w.classList.toggle("on",mode==="watch");
  if(q)q.classList.toggle("on",mode==="quiz");
  if(cv)cv.classList.toggle("quizOn",mode==="quiz");
  if(animState.ch)initAnim(animState.ch,mode==="watch");
}
function initAnim(ch,autoPlay=true){
  stopAnim();resetAnimMem();
  const cv=document.getElementById("animCv");if(!cv||!DUCTUS[ch])return;
  bindMemCanvas(cv);
  const built=buildAnimData(ch);
  animState.ch=ch;animState.progress=0;animState.t=0;animState.playing=animState.mode==="watch"&&autoPlay;
  animState.strokes=built.list;animState.bounds=built.bounds;animTimeline();
  quiz.idx=0;quiz.misses=0;quiz.live=null;quiz.failPts=null;quiz.failUntil=0;quiz.hint=null;quiz.msg="";quiz.msgKind="";
  cv.classList.toggle("quizOn",animState.mode==="quiz");
  updAnimChips();
  renderAnimCtrl();
  lastAnimT=0;
  if(animState.mode==="quiz"){
    drawQuizFrame();
    startQuizIdleLoop();
  }else if(animState.playing){
    animLoop();
  }else{
    drawAnimFrame();
  }
}
function drawPenTip(ctx,tip){
  ctx.save();
  const ek=themeName()==="eink";
  ctx.fillStyle=ek?"rgba(0,0,0,.18)":"rgba(201,28,23,.26)";ctx.beginPath();ctx.arc(tip[0],tip[1],14,0,7);ctx.fill();
  ctx.fillStyle=ek?"#000000":"#D21F1A";ctx.beginPath();ctx.arc(tip[0],tip[1],6.5,0,7);ctx.fill();
  ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(tip[0],tip[1],2.4,0,7);ctx.fill();
  ctx.restore();
}
function drawStartBadge(ctx,pt,num,active,dark,paper,pulse=0){
  const r=active?7.5:6;
  ctx.save();
  if(active&&pulse>0){
    const pr=r+3+pulse*11,al=Math.max(0,(1-pulse)*.55);
    ctx.strokeStyle=dark?`rgba(56,211,113,${al})`:`rgba(21,128,61,${al})`;
    ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(pt[0],pt[1],pr,0,7);ctx.stroke();
  }
  ctx.globalAlpha=active?1:.62;
  ctx.fillStyle=paper;ctx.beginPath();ctx.arc(pt[0],pt[1],r+1.8,0,7);ctx.fill();
  ctx.fillStyle=themeName()==="eink"?"#000000":(dark?"#38D371":"#15803D");ctx.beginPath();ctx.arc(pt[0],pt[1],r,0,7);ctx.fill();
  ctx.fillStyle="#fff";ctx.font=`700 ${active?10.5:9}px 'QS',sans-serif`;
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(num,pt[0],pt[1]+0.5);
  ctx.restore();
}
function ensureAnimGlyph(cv,ch,xPos,b,xh,fs,tan,F,d,Wc,Hc,dark,ct){
  const tn=themeName();
  const key=[animState.mode,ch,Wc,Hc,d,tn,SCRIPT,Math.round(xPos),Math.round(b),xh.toFixed(2)].join("|");
  if(animGlyph.key!==key){
    const mk=col=>{const g=document.createElement("canvas");g.width=cv.width;g.height=cv.height;const c=g.getContext("2d");c.setTransform(d,0,0,d,0,0);
      if(ch[0]==="~")drawBasic(c,ch.slice(1),xPos,b,xh,col,tan);else text(c,ch,xPos,b,fs,col,F.fam);return g};
    animGlyph={key,model:mk(ct.model),act:mk(dark?"#82B4FF":tn==="eink"?"#555555":"#184E9E")};
  }
}
/* Tô theo vùng: mỗi điểm mực của chữ mẫu nhớ nét thứ mấy và vị trí dọc theo nét sẽ tô nó. Hoạt hình hiện điểm mực khi viết đi qua vị trí đó,
   nên chữ luôn được tô đủ 100% và đúng thứ tự nét, kể cả các phần nét mảnh nằm xa đường nét.
   Từ bản 0.20.2: điểm mực thuộc về lượt đầu tiên quét qua nó, xét theo bề rộng của nét mực ở chỗ đó (beRongNet), nên chỗ hai nét cắt nhau
   hay nét rê ngược không bị hở. Điểm không lượt nào quét tới thì giao cho điểm gần nhất trên đường nét. */
/* Bề rộng nét mực về bên trái và bên phải của từng điểm trên đường nét, tính bằng điểm ảnh. Q: các điểm [x, y, vị trí dọc nét] của một nét.
   Chỗ băng qua nét khác, bề rộng đo được phình lên trong một đoạn ngắn: lấy nhỏ nhất rồi lớn nhất trong một cửa sổ để bỏ đoạn phình đó. */
function beRongNet(Q,muc,cua){
  const n=Q.length,T=[new Float32Array(n),new Float32Array(n)],HUONG=16;
  const tia=(x,y,ux,uy,max)=>{let l=0;while(l<max&&muc(x+ux*(l+1),y+uy*(l+1)))l++;return l};
  for(let i=0;i<n;i++){const[x,y]=Q[i];if(!muc(x,y)){T[0][i]=T[1][i]=1e9;continue}   /* ra ngoài nét mực một chút: lấy theo điểm bên cạnh */
    const a=Q[Math.max(0,i-2)],b=Q[Math.min(n-1,i+2)],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L){T[0][i]=T[1][i]=1e9;continue}
    const ux=(b[1]-a[1])/L,uy=-(b[0]-a[0])/L;let gan=1e9;
    for(let k=0;k<HUONG/2;k++){const c=Math.cos(k*Math.PI*2/HUONG),e=Math.sin(k*Math.PI*2/HUONG),l=tia(x,y,c,e,gan);gan=Math.min(gan,l+tia(x,y,-c,-e,gan))}
    const max=gan*1.15+1;   /* gan: chỗ hẹp nhất của nét mực đi qua điểm này, đúng cả khi đường nét lệch tâm */T[0][i]=tia(x,y,ux,uy,max);T[1][i]=tia(x,y,-ux,-uy,max)}
  const loc=(A,f)=>{const o=new Float32Array(n);let d=0,c=0;for(let i=0;i<n;i++){while(Q[i][2]-Q[d][2]>cua)d++;while(c<n-1&&Q[c+1][2]-Q[i][2]<=cua)c++;let v=A[d];for(let j=d+1;j<=c;j++)v=f(v,A[j]);o[i]=v}return o};
  return T.map(A=>loc(loc(A,Math.min).map(v=>v>1e8?0:v),Math.max));
}
let revealOwn=null;
function revealOwnerMap(src,Tp,d,all){
  const p0=Tp([0,0]),p1=Tp([1,1]);
  const key=[src.width,src.height,d,p0[0].toFixed(2),p0[1].toFixed(2),p1[0].toFixed(2),p1[1].toFixed(2),all.length,all.map(s=>s.totalLen.toFixed(4)+":"+s.runs[0].pts[0].map(v=>v.toFixed(3)).join(",")).join(";")].join("|");
  if(revealOwn&&revealOwn.key===key){
    let img=revealOwn.imgs.get(src);
    if(!img){img=src.getContext("2d").getImageData(revealOwn.bx,revealOwn.by,revealOwn.bw,revealOwn.bh);revealOwn.imgs.set(src,img)}
    revealOwn.img=img;return revealOwn}
  const W=src.width,H=src.height,sc=src.getContext("2d"),full=sc.getImageData(0,0,W,H).data;
  let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(full[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0){revealOwn={key,imgs:new Map(),bx:0,by:0,bw:1,bh:1,pix:new Int32Array(0),sk:new Uint16Array(0),st:new Float32Array(0)};revealOwn.img=sc.getImageData(0,0,1,1);revealOwn.imgs.set(src,revealOwn.img);return revealOwn}
  const bw=x1-x0+1,bh=y1-y0+1;
  let buoc=.5,xaNhat=0;const P=[],het=[],muc=(x,y)=>{x=Math.round(x);y=Math.round(y);return x>=0&&y>=0&&x<W&&y<H&&full[(y*W+x)*4+3]>127};
  all.forEach((st,k)=>{const Q=[];for(const run of st.runs)run.pts.forEach((q,n)=>{const t=Tp(q);Q.push([t[0]*d,t[1]*d,run.startAt+run.cum[n]])});
    const[A,B]=beRongNet(Q,muc,.22);
    const r2=v=>(v+1.5)**2;
    Q.forEach((q,i)=>{const a=Q[Math.max(0,i-2)],b=Q[Math.min(Q.length-1,i+2)];xaNhat=Math.max(xaNhat,A[i]+1.5,B[i]+1.5);if(i)buoc=Math.max(buoc,Math.hypot(q[0]-Q[i-1][0],q[1]-Q[i-1][1]));
      P.push(q[0],q[1],k,q[2],b[1]-a[1],a[0]-b[0],r2(A[i]),r2(B[i]))});het.push(P.length/8)});
  const np=P.length/8,D=Float64Array.from(P),pix=[],sk=[],stt=[];
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    if(full[(y*W+x)*4+3]<=8)continue;
    let best=1e18,bi=0,luot=1e18,li=-1,cuoi=0;
    for(let n=0;n<np;n++){const m=n*8,dx=x-D[m],dy=y-D[m+1],dd=dx*dx+dy*dy;if(dd<best){best=dd;bi=n}
      if(li>=0&&(D[m+2]!==D[li*8+2]||D[m+3]-cuoi>.15))break;   /* hết lượt quét đầu tiên */
      if(dd<=(dx*D[m+4]+dy*D[m+5]>=0?D[m+6]:D[m+7])){cuoi=D[m+3];if(dd<luot-1.5){luot=dd;li=n}}
      else if(li<0){const nhay=Math.floor((Math.sqrt(dd)-Math.max(Math.sqrt(best),xaNhat))/buoc)-1;   /* còn xa nét thì nhảy qua các điểm chắc chắn không tới */
        if(nhay>0)n=Math.min(n+nhay,het[D[m+2]]-1)}}
    if(li>=0)bi=li;
    pix.push((y-y0)*bw+(x-x0));sk.push(P[bi*8+2]);stt.push(P[bi*8+3])}
  revealOwn={key,imgs:new Map(),bx:x0,by:y0,bw,bh,pix:Int32Array.from(pix),sk:Uint16Array.from(sk),st:Float32Array.from(stt)};
  revealOwn.img=sc.getImageData(x0,y0,bw,bh);revealOwn.imgs.set(src,revealOwn.img);
  return revealOwn;
}
function revealGlyphLayer(ctx,cv,d,xh,Tp,src,strokesLim,all){
  all=all||(animState&&animState.strokes)||strokesLim.map(x=>x[0]);
  const lim=new Float32Array(all.length).fill(-1);let any=false;
  for(const[st,l]of strokesLim){const k=all.indexOf(st);if(k>=0&&l>0){lim[k]=l;any=true}}
  if(!any)return;
  const O=revealOwnerMap(src,Tp,d,all);
  /* Lưu sẵn hình đã tô theo tiến độ: khung hình giống nhau (Tự tô đứng chờ) không phải tính lại */
  if(!O.out)O.out=new Map();
  const ok=Array.from(lim,v=>v.toFixed(4)).join(",");
  let g=O.out.get(src)&&O.out.get(src).k===ok?O.out.get(src).c:null;
  if(!g){
    const out=new ImageData(O.bw,O.bh),a=O.img.data,b=out.data;
    for(let n=0;n<O.pix.length;n++){if(O.st[n]<=lim[O.sk[n]]+1e-6){const p=O.pix[n]*4;b[p]=a[p];b[p+1]=a[p+1];b[p+2]=a[p+2];b[p+3]=a[p+3]}}
    const prev=O.out.get(src);g=prev&&prev.c.width===O.bw&&prev.c.height===O.bh?prev.c:document.createElement("canvas");
    g.width=O.bw;g.height=O.bh;g.getContext("2d").putImageData(out,0,0);O.out.set(src,{k:ok,c:g});
  }
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(g,O.bx,O.by);ctx.restore();
}
function drawAnimFrame(){
  const cv=document.getElementById("animCv");if(!cv||!animState.ch)return;
  if(animState.mode==="quiz"){drawQuizFrame();return}
  if(animState.mem==="hide"&&animState.playing){
    resetAnimMem();animState.t=0;animState.progress=0;cv.classList.remove("quizOn");renderAnimCtrl();
  }
  if(animState.mem==="watch"&&animState.t>=animState.dur+ANIM_MEM_HOLD){
    animState.mem="hide";animState.playing=false;ANIM_HOLD=ANIM_HOLD_DEF;
    if(animRAF){cancelAnimationFrame(animRAF);animRAF=0}
    bindMemCanvas(cv);cv.classList.add("quizOn");renderAnimCtrl();
  }
  const Wc=cv.parentElement.clientWidth-2,Hc=animState.big?290:200,d=Math.min(devicePixelRatio||1,3);
  const cwPx=Math.round(Wc*d),chPx=Math.round(Hc*d);
  if(cv.width!==cwPx||cv.height!==chPx){cv.width=cwPx;cv.height=chPx;cv.style.height=Hc+"px"}
  const ctx=cv.getContext("2d");ctx.setTransform(d,0,0,d,0,0);
  const tn=themeName(),dark=tn==="dark",ct=THEMES[tn]||THEMES.sepia;
  ctx.fillStyle=ct.paper;ctx.fillRect(0,0,Wc,Hc);

  const midX=Math.round(Wc/2),halfW=midX-12,topBar=26;
  const F=FONTS[SC.font],B=animState.bounds;
  const spanY=(B.maxY-B.minY)+0.42,spanX=(B.maxX-B.minX)+0.75;
  const xh=Math.min(animState.big?62:44,(Hc-topBar-16)/spanY,(halfW-14)/spanX);
  const fs=xh/F.x,tan=Math.tan(F.slant*Math.PI/180);
  const b=topBar+((Hc-topBar-10)-(B.maxY-B.minY)*xh)/2+B.maxY*xh;
  const m={xh,fs,asc:fs*F.asc,desc:fs*F.desc,tan,co:thCoBaiDangMo(),hoa:/\p{Lu}/u.test(animState.ch||"")};

  if(animState.mem==="hide"){
    const saveT=T,saveL=layout;T=ct;
    ctx.save();ctx.beginPath();ctx.rect(0,topBar,Wc,Hc-topBar);ctx.clip();
    layout={padL:12,safeSide:12};guides(ctx,b,m,8,Wc-8);
    ctx.restore();
    T=saveT;layout=saveL;
    ctx.save();ctx.font="700 13.5px 'QS',sans-serif";ctx.textAlign="center";ctx.textBaseline="top";
    ctx.fillStyle=dark?"#82B4FF":tn==="eink"?"#000000":"#184E9E";
    ctx.fillText("Tự viết theo trí nhớ",Wc/2,6);
    ctx.restore();
    animState.memGeom={x0:Wc/2,b,xh};
    const col=dark?"#82B4FF":tn==="eink"?"#000000":"#184E9E";
    for(const s of animState.memStrokes)drawStroke(ctx,Object.assign({},s,{c:col,w:s.w*xh,p:s.p.map(q=>[Wc/2+q[0]*xh,b+q[1]*xh,q[2],q[3]])}));
    if(animState.memLive)drawStroke(ctx,animState.memLive);
    const info=document.getElementById("animInfo");
    if(info){info.className="ok";info.textContent="Giờ bạn tự viết lại chữ này theo trí nhớ nha!"}
    return;
  }

  const saveT=T,saveL=layout;T=ct;
  ctx.save();ctx.beginPath();ctx.rect(0,topBar,Wc,Hc-topBar);ctx.clip();   /* lưới không tràn lên dòng tiêu đề */
  layout={padL:12,safeSide:12};guides(ctx,b,m,8,midX-8);
  layout={padL:midX+12,safeSide:12};guides(ctx,b,m,midX+8,Wc-8);
  ctx.restore();
  T=saveT;layout=saveL;

  const total=animState.strokes.length;
  const doneAll=animState.progress>=total;
  const memHold=animState.mem==="watch"&&doneAll;

  ctx.save();
  ctx.strokeStyle=ct.asc;ctx.lineWidth=1.5;ctx.setLineDash([5,5]);
  ctx.beginPath();ctx.moveTo(midX,8);ctx.lineTo(midX,Hc-8);ctx.stroke();
  ctx.setLineDash([]);
  ctx.font="700 13.5px 'QS',sans-serif";ctx.textAlign="center";ctx.textBaseline="top";
  ctx.fillStyle=ct.hint;ctx.fillText("Chữ mẫu chuẩn",midX/2,6);
  ctx.fillStyle=dark?"#82B4FF":tn==="eink"?"#000000":"#184E9E";ctx.fillText(memHold?"Ghi nhớ nét chữ":"Viết chậm",midX+midX/2,6);
  ctx.restore();

  const ch=animState.ch,centerOff=((B.minX+B.maxX)/2)*xh;
  const xL=midX/2-centerOff;
  const xR=midX+midX/2-centerOff;
  const TpR=p=>[xR+p[0]*xh,b-p[1]*xh];

  if(ch[0]==="~")drawBasic(ctx,ch.slice(1),xL,b,xh,ct.model,tan);
  else text(ctx,ch,xL,b,fs,ct.model,F.fam);

  const curIdx=Math.min(total-1,Math.floor(animState.progress));
  const frac=doneAll?1:(animState.progress-curIdx);
  let activeTip=null;

  ensureAnimGlyph(cv,ch,xR,b,xh,fs,tan,F,d,Wc,Hc,dark,ct);
  if(doneAll){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(animGlyph.model,0,0);ctx.restore()}
  else{
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.15;ctx.drawImage(animGlyph.model,0,0);ctx.restore();
    const doneList=[];for(let s=0;s<curIdx;s++)doneList.push([animState.strokes[s],animState.strokes[s].totalLen]);
    revealGlyphLayer(ctx,cv,d,xh,TpR,animGlyph.model,doneList);
    const st=animState.strokes[curIdx],lim=frac*st.totalLen;
    revealGlyphLayer(ctx,cv,d,xh,TpR,animGlyph.act,[[st,lim]]);
    for(const run of st.runs){if(lim<=run.startAt)continue;const pts=sliceRun(run,Math.min(run.len,lim-run.startAt));activeTip=TpR(pts[pts.length-1])}
    if(!activeTip)activeTip=TpR(st.runs[0].pts[0]);
  }
  if(memHold){
    drawGuide(ctx,ch,xR,b,xh,dark);
  }else{
    /* chỉ chấm chỗ bắt đầu của nét đang viết; viết xong cả chữ thì hiện số và mũi tên mảnh như ở sơ đồ */
    if(doneAll)drawGuide(ctx,ch,xR,b,xh,dark);
    else drawStartBadge(ctx,TpR(animState.strokes[curIdx].runs[0].pts[0]),curIdx+1,true,dark,ct.paper);
  }
  if(activeTip)drawPenTip(ctx,activeTip);

  const info=document.getElementById("animInfo");
  if(info){
    info.className="";
    const label=charLabel(ch);
    if(memHold){const left=Math.max(1,Math.ceil(animState.dur+ANIM_MEM_HOLD-animState.t));info.textContent=`${label} · Ghi nhớ nét chữ (${left} giây)…`}
    else info.textContent=doneAll?`${label} · Hoàn thành (${total} nét)`:`${label} · Đang viết nét ${curIdx+1}/${total}`;
  }
}

