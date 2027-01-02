/* Xuất nguồn UFO của font Thiên Lý cho repo font (https://github.com/luyenchudep/tap-viet-fonts).
   Chạy: node sinh_font.js --day-du && node xuat_ufo.js ../../../../tap-viet-fonts/sources
   Bộ ký tự: GF Latin Core và đủ tiếng Việt (chữ dựng sẵn lẫn dấu tổ hợp); nối chữ bằng calt, khoảng cách bằng kern, dấu tổ hợp bằng mark. */
'use strict';
const fs=require('fs'),path=require('path'),{vietUfo}=require('../ufo'),{vietFea}=require('../xuat-ufo'),{thongTin,REPO}=require('../chung');
const PHIEN_BAN=[1,0],ra=process.argv[2];if(!ra){console.error('Thiếu thư mục sources của repo font.');process.exit(1)}
const J=JSON.parse(fs.readFileSync(path.join(__dirname,'ra/thien_ly_day_du.json'),'utf8')),U=J.u,hex=c=>c.toString(16).toUpperCase().padStart(4,'0');
const ten=g=>g.ch===' '?'space':g.kieu==='dau'?(g.ch.length===1?'uni'+hex(g.ch.codePointAt(0)):g.ch):'uni'+hex(g.ch.codePointAt(0))+{'':'',v:'.vao',r:'.ra',vr:'.vaora'}[g.kieu];
const vong=(g,dx=0,dy=0)=>g.v.map(v=>{const q=p=>[p[0]+dx,p[1]+dy];return{start:q(v.s),segs:v.g.map(s=>s.length===1?{type:'L',p:q(s[0])}:{type:'C',c1:q(s[0]),c2:q(s[1]),p:q(s[2])})}});
const o=(a,b,c,d,nguoc)=>{const p=[[a,b],[c,b],[c,d],[a,d]];if(nguoc)p.reverse();return{start:p[0],segs:p.slice(1).map(x=>({type:'L',p:x}))}};
const glyphs=[{name:'.notdef',width:760,contours:[o(60,0,700,1400),o(130,70,630,1330,true)]}],tenMa=new Map(),T=new Map(),chu=J.chu;
const LUI_DAU=Math.round(-1.14*1.1056*U);   /* dấu tổ hợp vẽ lùi về trên chữ trước, rộng 0 */
for(const g of chu){const n=ten(g),la=g.kieu==='dau',ma=g.kieu===''?g.ch.codePointAt(0):la&&g.ch.length===1?g.ch.codePointAt(0):null;T.set(g.ten,n);if(ma)tenMa.set(ma,n);
  const e={name:n,width:la?0:g.rong,unicodes:ma?[ma]:[],contours:vong(g,la?LUI_DAU:0)};
  if(g.neo){const k=la?LUI_DAU:0,p=(name,[x,y])=>({name,x:x+k,y});
    if(!la)e.anchors=[p('top',g.neo.top),p('bottom',g.neo.bottom)];
    else if('\u0323\u0326\u0327\u0328'.includes(g.ch))e.anchors=[p('_bottom',g.neo.bottom),p('bottom',[g.neo.bottom[0]-Math.round(.34*U),g.neo.bottom[1]-Math.round(.45*U)])];
    else e.anchors=[p('_top',g.neo.top),p('top',[g.neo.top[0]+Math.round(.34*U),g.neo.top[1]+Math.round(.45*U)])]}
  glyphs.push(e);if(ma===32){glyphs.push({name:'uni00A0',width:g.rong,unicodes:[0xA0],contours:[]});tenMa.set(0xA0,'uni00A0')}}
glyphs.find(g=>g.name==='uni002D').unicodes.push(0x2011);tenMa.set(0x2011,'uni002D');
/* chấm giữa tiếng Catalan: nằm trên nét nối của hai chữ l */
const cham=chu.find(g=>g.ten==='·');glyphs.push({name:'periodcentered.loclCAT',width:0,contours:vong(cham,Math.round(-.2*U),Math.round(.5*U))},{name:'periodcentered.loclCAT.case',width:Math.round(.3*U),contours:vong(cham,Math.round(-.1*U),Math.round(.5*U))});
const coTen=new Set(glyphs.map(g=>g.name));if(coTen.size!==glyphs.length)throw Error('trùng tên hình chữ');
/* chữ + dấu tổ hợp → chữ dựng sẵn, nhận mọi thứ tự gõ dấu */
const ghep=new Map(),m=c=>c.codePointAt(0);for(const c of[...tenMa.keys()].map(k=>String.fromCodePoint(k))){const d=[...c.normalize('NFD')];if(d.length<2||c!==c.normalize('NFC'))continue;
  const[b,x,y]=d,day=y?[[b,x,y],[b,y,x],[(b+x).normalize('NFC'),y],[(b+y).normalize('NFC'),x]]:[[b,x]];
  for(const s of day)if(s.every(k=>k.length===1&&tenMa.has(m(k)))&&s[0]!==c&&!ghep.has(s.join('')))ghep.set(s.join(''),[s.map(m),m(c)])}
let fea=vietFea([...ghep.values()].sort((a,b)=>b[0].length-a[0].length),tenMa,coTen).replace('languagesystem latn CAT;','languagesystem latn CAT;\nlanguagesystem latn VIT;');
/* ---------- luật nối cao (như dong_font.py của app) ---------- */
const kho=new Map(chu.filter(g=>g.kieu!=='dau').map(g=>[g.ch+'|'+g.kieu,T.get(g.ten)])),coKieu=k=>chu.filter(g=>g.kieu===k).map(g=>g.ch),sau=coKieu('v'),tr=coKieu('r'),L=x=>'['+x.join(' ')+']',k=(ds,...kd)=>kd.flatMap(z=>ds.map(c=>kho.get(c+'|'+z)));
fea+=`
lookup RA {
    sub ${L(k(tr,''))} by ${L(k(tr,'r'))};
} RA;
lookup VAO {
    sub ${L([...k(sau,''),...k(tr,'r')])} by ${L([...k(sau,'v'),...k(tr,'vr')])};
} VAO;

# Nối chữ sau o, ô, ơ, b, v, w: chữ trước bỏ nét ra, chữ sau nhận nét nối cao
feature calt {
    lookup C1 {
        sub ${L(k(tr,''))}' lookup RA ${L(k(sau,''))};
    } C1;
    lookup C2 {
        sub ${L(k(tr,'r','vr'))} ${L([...k(sau,''),...k(tr,'r')])}' lookup VAO;
    } C2;
} calt;

`;
/* ---------- khoảng cách cặp chữ, gom lớp ---------- */
const trai={},phai={},them=(a,b,v)=>(a[b]=a[b]||[]).push(v);for(const g of chu){if(g.kieu==='dau')continue;if(!g.kieu.includes('r'))them(trai,g.goc,T.get(g.ten));if(!g.kieu.includes('v'))them(phai,g.goc+(g.thanh?'+':''),T.get(g.ten))}
const K=J.kern,Pn=Object.keys(phai),hang=new Map(),cot=new Map();for(const a of Object.keys(K)){const r=Pn.map(h=>K[a][h]||0),s=r.join();if(!hang.has(s))hang.set(s,[r,[]]);hang.get(s)[1].push(a)}
const H=[...hang.values()];Pn.forEach((h,i)=>{const r=H.map(x=>x[0][i]),s=r.join();if(!cot.has(s))cot.set(s,[r,[]]);cot.get(s)[1].push(h)});const C=[...cot.values()].filter(c=>c[0].some(Boolean));
H.forEach(([,a],i)=>fea+=`@T${i} = ${L(a.flatMap(g=>trai[g]))};\n`);C.forEach(([,h],j)=>fea+=`@P${j} = ${L(h.flatMap(g=>phai[g]))};\n`);
fea+='\nfeature kern {\n';C.forEach(([c],j)=>c.forEach((v,i)=>{if(v)fea+=`    pos @T${i} @P${j} ${v};\n`}));fea+='} kern;\n';
/* ---------- thông tin font ---------- */
let yM=0,yN=0;for(const g of glyphs)for(const c of g.contours)for(const p of[c.start,...c.segs.flatMap(s=>s.type==='L'?[s.p]:[s.c1,s.c2,s.p])]){yM=Math.max(yM,p[1]);yN=Math.min(yN,p[1])}
yM=Math.ceil(yM);yN=Math.floor(yN);const moTa='Vietnamese connected pointed-pen script with full Vietnamese support, drawn from original stroke centerlines for the Tap viet chu dep handwriting app.',tt=thongTin(moTa);
const info={familyName:'Thien Ly',styleName:'Regular',styleMapFamilyName:'Thien Ly',styleMapStyleName:'regular',versionMajor:PHIEN_BAN[0],versionMinor:PHIEN_BAN[1],copyright:tt.copyright.replace('2026','2027'),unitsPerEm:J.em,ascender:yM,descender:yN,xHeight:U,capHeight:2.5*U,
 italicAngle:0 /* kiểu Regular phải khai 0 theo Google Fonts, dù nét chữ nghiêng 37 độ */,postscriptFontName:'ThienLy-Regular',postscriptUnderlinePosition:-200,postscriptUnderlineThickness:60,
 openTypeHheaAscender:yM,openTypeHheaDescender:yN,openTypeHheaLineGap:0,openTypeOS2TypoAscender:yM,openTypeOS2TypoDescender:yN,openTypeOS2TypoLineGap:0,openTypeOS2WinAscent:yM,openTypeOS2WinDescent:-yN,
 openTypeOS2WeightClass:400,openTypeOS2WidthClass:5,openTypeOS2Selection:[7],openTypeOS2Type:[],openTypeOS2VendorID:'TVFP',openTypeOS2CodePageRanges:[0,8],openTypeOS2Panose:[3,0,0,0,0,0,0,0,0,0],
 openTypeNameDesigner:tt.designer,openTypeNameDesignerURL:tt.designerURL,openTypeNameManufacturer:tt.manufacturer,openTypeNameManufacturerURL:tt.manufacturerURL,openTypeNameLicense:tt.license,openTypeNameLicenseURL:tt.licenseURL,openTypeNameDescription:moTa,openTypeHeadCreated:'2027/01/02 00:00:00'};
vietUfo(path.join(path.resolve(ra),'ThienLy-Regular.ufo'),{info,glyphs,features:fea,lib:{'com.github.googlei18n.ufo2ft.keepGlyphNames':true,'org.luyenchudep.tapviet.nguon':REPO}});
console.log(glyphs.length,'hình chữ;',tenMa.size,'mã Unicode;',ghep.size,'cách ghép dấu; cao',yM,'sâu',yN);
