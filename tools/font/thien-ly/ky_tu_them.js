/* Ký tự chỉ có trong bản font phát hành (đủ bộ GF Latin Core của Google Fonts): chữ Latin châu Âu, dấu tổ hợp, ký hiệu.
   App không dùng tới nên không nạp file này. Nạp sau cùng; vẽ trên cùng lưới, cùng quy tắc với net.js. */
(()=>{const A=(r,net,o={})=>({r,net,...o}),H=(r,net,o={})=>({r,hoa:1,net,...o}),G=(d,he=1.8)=>P(d,{manh:1,he}),X=(d,he=.5)=>P(d,{dau:'ngang',cuoi:'ngang',he}),T=d=>P(d,{thon:1}),NN={dau:'ngang',cuoi:'ngang'};
const VO=(x,y,a,b)=>`M ${x} ${y+b} C ${x-a*.55} ${y+b} ${x-a} ${y+b*.55} ${x-a} ${y} C ${x-a} ${y-b*.55} ${x-a*.55} ${y-b} ${x} ${y-b} C ${x+a*.55} ${y-b} ${x+a} ${y-b*.55} ${x+a} ${y} C ${x+a} ${y+b*.55} ${x+a*.55} ${y+b} ${x} ${y+b}`;
/* ---------- đổi chỗ một nét: f là phép đổi tọa độ; nguoc thì đi từ cuối về đầu ---------- */
const doi=(d,f,nguoc)=>{const t=d.match(/[MLC]|-?\d*\.?\d+/g),ds=[];let op,i=0;while(i<t.length){if(/[MLC]/.test(t[i]))op=t[i++];const n=op==='C'?3:1,p=[];for(let k=0;k<n;k++)p.push(f(+t[i++],+t[i++]));ds.push([op,p])}
  const s=p=>p.map(q=>q.map(v=>+v.toFixed(4)).join(' ')).join(' ');if(!nguoc)return ds.map(([o,p])=>o+' '+s(p)).join(' ');
  const cuoi=ds.map(([,p])=>p[p.length-1]);let kq='M '+s([cuoi[cuoi.length-1]]);for(let k=ds.length-1;k>0;k--)kq+=ds[k][0]==='L'?' L '+s([cuoi[k-1]]):' C '+s([ds[k][1][1],ds[k][1][0],cuoi[k-1]]);return kq};
const lat=(net,cx,cy)=>net.map(n=>n.tron?{...n,x:cx-n.x,y:cy-n.y}:P(doi(n.d,(x,y)=>[cx-x,cy-y],true),{nhonDau:n.nhonCuoi,nhonCuoi:n.nhonDau}));
const thu=(net,k,dx,dy,he)=>net.map(n=>P(doi(n.d,(x,y)=>[x*k+dx,y*k+dy]),{he,...(n.dau==='ngang'?{dau:'ngang'}:{})}));
/* ---------- chữ ---------- */
const them=(a,b,net,o={})=>CHU[a]={...CHU[b],net:[...CHU[b].net,...net],...o};
CHU['ı']={...CHU.i,cham:0};CHU['ȷ']={...CHU.j,cham:0};
them('ł','l',[G("M -.1 1.02 L .5 1.36",1.5)]);them('Ł','L',[G("M .4 1.02 L 1.1 1.4",1.5)]);
them('ø','o',[G("M .1 -.16 L .52 1.16",1.5)]);them('Ø','O',[G("M .5 -.2 L 1.04 2.7",1.5)]);
them('ħ','h',[G("M -.06 1.8 L .7 1.8",1.5)]);them('Ħ','H',[G("M .56 1.86 L 2 1.86",1.5)]);
CHU['Ð']=CHU['Đ'];
CHU['ð']=A(.96,[P("M .42 1 C .17 1 0 .72 0 .42 C 0 .15 .11 0 .27 0 C .5 0 .67 .34 .68 .72"),P("M .2 2 C .44 1.84 .68 1.4 .68 .72",{be:[[0,0],[.5,.85],[1,0]]}),G("M .22 1.36 L .8 1.68",1.5)]);
CHU['þ']=A(1.06,[P("M .18 2.3 L .18 -1.3",NN),P("M .18 .1 C .26 .6 .42 1 .62 1 C .8 1 .86 .82 .86 .62 C .86 .28 .68 0 .46 0 C .34 0 .24 .08 .18 .22")],{x0:.1});
CHU['Þ']=H(1.75,[P("M .5 2.5 L .5 0",NN),P("M .5 1.86 C .9 2.16 1.56 2.06 1.56 1.46 C 1.56 .9 1.06 .52 .5 .7")]);
CHU['ß']=A(1.1,[P("M .18 1.86 L .18 0",{cuoi:'ngang'}),P("M .18 1.8 C .18 2.3 .36 2.56 .58 2.56 C .78 2.56 .86 2.38 .84 2.14 C .8 1.78 .5 1.66 .5 1.42 C .5 1.16 .94 1 .94 .52 C .94 .18 .76 0 .56 0 C .42 0 .34 .1 .36 .24",{cuoi:'cham'})],{x0:.1});
CHU['ẞ']=H(1.85,[P("M .4 1.7 L .4 0",{cuoi:'ngang'}),P("M .4 1.66 C .4 2.2 .72 2.5 1.1 2.5 L 1.62 2.5 C 1.4 2.1 1.2 1.86 .96 1.5 C 1.36 1.5 1.64 1.16 1.64 .7 C 1.64 .28 1.38 0 1.06 0 C .84 0 .72 .14 .76 .34",{cuoi:'cham'})]);
/* chỗ đặt dấu trên của những chữ trước nay không mang dấu */
for(const[c,x]of Object.entries({c:.38,g:.36,l:.3,n:.55,r:.45,s:.34,w:.78,z:.4,C:.86,D:.9,G:.86,K:.95,L:.96,N:1.15,R:.95,S:.96,T:.95,W:1.1,Z:.8}))CHU[c].mu=x;
CHU.l.day=2.74;CHU.s.day=1.42;CHU.R.day=2.76;
for(const c of'=+×÷<>~')CHU[c]={...CHU[c],r:1,x0:.16};   /* dấu toán rộng bằng nhau */
/* chân chữ, chỗ đặt dấu dưới */
const CHAN={a:.87,e:.34,i:.45,u:1.06,A:1.6,E:.6,I:.28,U:2.02,c:.32,s:.28,t:.46,C:.66,S:.3,T:.3,k:.5,l:.4,n:.66,r:.6,K:.9,L:.86,N:1.2,R:.95,G:.5};
const duoi=(c,C)=>(CHAN[c]??C.mu??.4)-(C.mu??.4)+.3;
Object.assign(DAU,{
 caron:[P("M -.22 .3 C -.14 .2 -.08 .1 -.02 0",{dauNho:1}),P("M -.02 0 C .06 .1 .14 .2 .24 .3")],
 ngang:[G("M -.22 .14 L .24 .14",1.5)],chamtren:[{tron:.1,x:0,y:.12}],
 vong:[P(VO(.02,.17,.14,.16),{manh:1,he:1.4})],
 haisac:[T("M .08 .46 C .02 .3 -.08 .14 -.2 0"),T("M .36 .46 C .3 .3 .2 .14 .08 0")],
 phayduoi:[T("M .05 .1 C .1 0 .06 -.14 -.06 -.24")],phaytren:[T("M -.02 0 C -.1 .1 -.06 .26 .08 .36")],
 duoicong:[P("M .1 .34 C -.08 .22 -.16 .02 0 0 C .06 0 .12 .04 .15 .09",{manh:1,he:1.7})],
 phaybac:[T("M .05 .36 C .1 .26 .06 .12 -.06 0")],rau:[P("M .2 .36 C .36 .26 .28 .06 0 0",{dauNho:1})]});
const tren={y:(C,day)=>day};
Object.assign(DAU_THEM,{caron:tren,ngang:{...tren,ng:.12},chamtren:tren,vong:tren,haisac:tren,phaytren:tren,
 cedilla:{dx:duoi,y:()=>-.4},phayduoi:{dx:(c,C)=>duoi(c,C)+.02,y:()=>-.34},duoicong:{dx:(c,C)=>duoi(c,C)+.06,y:()=>-.38},
 phaybac:{dx:(c,C)=>({d:.98,t:.56,l:.86,L:1.5})[c]-(C.mu??.4),y:(C)=>C.hoa?2.1:C===CHU.t?1.2:1.66},
 rau:{y:(C,day)=>day-.3}});
Object.assign(TACH,{'\u030c':'caron','\u0304':'ngang','\u0307':'chamtren','\u030a':'vong','\u030b':'haisac','\u0328':'duoicong','\u0326':'phayduoi'});
/* ---------- ký hiệu ---------- */
const MK='\uf000';CHU[MK]=A(.62,[],{mu:.3});
Object.assign(CHU,{
'^':A(.85,[G("M .1 1.7 L .4 2.34"),G("M .4 2.34 L .7 1.7")]),'−':CHU['+']&&{...CHU['+'],net:[CHU['+'].net[0]]},
'◌':A(1.05,Array.from({length:12},(_,i)=>({tron:.04,x:.45+.4*Math.cos(i*Math.PI/6),y:.5+.4*Math.sin(i*Math.PI/6)})),{mu:.45}),
'‹':A(.62,[CHU['«'].net[0]]),'›':A(.62,[CHU['»'].net[0]]),
'¡':A(.66,lat(CHU['!'].net,.28,1.08)),'¿':A(1.1,lat(CHU['?'].net,.84,1.08)),
'ª':A(.72,thu(CHU.a.net,.5,.06,1.5,.62)),'º':A(.62,[P(VO(.28,1.75,.2,.26),{he:.62})]),
'¢':A(1,[P("M .76 1.24 C .72 1.46 .6 1.58 .46 1.58 C .18 1.58 .02 1.3 .02 .96 C .02 .62 .18 .4 .4 .4 C .6 .4 .72 .5 .8 .68"),G("M .44 1.94 L .44 .06",1.3)]),
'£':A(1.15,[P("M .98 1.62 C .98 1.86 .86 2 .7 2 C .46 2 .4 1.74 .4 1.4 C .4 .9 .44 .5 .32 .2 C .24 .02 .06 -.04 .02 .08 C -.02 .22 .2 .24 .4 .12 C .64 -.04 .86 -.02 1 .24"),G("M .08 1.02 L .78 1.02",1.3)]),
'¥':A(1.15,[P("M .06 2 L .46 1",{dau:'ngang'}),P("M .46 1 C .64 1.34 .84 1.68 1.02 2"),P("M .46 1 L .46 0",{cuoi:'ngang'}),G("M .1 .84 L .84 .84",1.3),G("M .1 .52 L .84 .52",1.3)]),
'§':A(1,[P("M .72 1.84 C .68 2 .56 2.08 .44 2.08 C .24 2.08 .14 1.96 .14 1.8 C .14 1.44 .8 1.36 .8 .94 C .8 .78 .7 .68 .56 .64"),P("M .36 1.44 C .2 1.38 .1 1.26 .1 1.1 C .1 .74 .76 .66 .76 .28 C .76 .1 .62 0 .46 0 C .3 0 .18 .1 .16 .26")]),
'¶':A(1.1,[P("M .58 2.3 C .22 2.34 .06 2.1 .06 1.82 C .06 1.5 .26 1.3 .58 1.3"),X("M .58 2.3 L .58 -.2",.7),X("M .92 2.3 L .92 -.2",.7),G("M .56 2.285 L .94 2.285",1)]),
'©':A(2.15,[G(VO(.98,1.05,.92,.95),1.4),P("M 1.34 1.34 C 1.3 1.54 1.16 1.62 1.02 1.62 C .74 1.62 .6 1.34 .6 1.02 C .6 .7 .76 .5 .98 .5 C 1.16 .5 1.3 .6 1.38 .78",{he:.8})]),
'®':A(2.15,[G(VO(.98,1.05,.92,.95),1.4),X("M .74 1.62 L .74 .48",.8),P("M .74 1.58 C 1.02 1.7 1.34 1.6 1.34 1.34 C 1.34 1.1 1.04 1.02 .76 1.06",{he:.8}),P("M .98 1.06 C 1.1 .9 1.16 .6 1.36 .5",{he:.8})]),
'™':A(1.75,[G("M .06 2.4 L .64 2.4",1.5),X("M .35 2.4 L .35 1.55",.55),G("M .84 1.55 L .9 2.4",1.3),X("M .9 2.4 L 1.12 1.66",.5),G("M 1.12 1.66 L 1.44 2.4",1.3),X("M 1.44 2.4 L 1.44 1.55",.55)])});
/* dấu đứng riêng, dấu tổ hợp và những chữ không tách được theo Unicode: [chữ gốc, [dấu]] */
const BANG={'`':'huyen','¨':'haicham','¯':'ngang','´':'sac','¸':'cedilla','ˆ':'mu','ˇ':'caron','˘':'trang','˙':'chamtren','˚':'vong','˛':'duoicong','˜':'nga','˝':'haisac'};
const RIENG={};for(const[c,k]of Object.entries(BANG))RIENG[c]=[MK,[k]];
for(const c of'ķļņŗĶĻŅŖĢ')RIENG[c]=[c.normalize('NFD')[0],['phayduoi']];RIENG['ģ']=['g',['phaytren']];
for(const c of'ďťľĽ')RIENG[c]=[c.normalize('NFD')[0],['phaybac']];
for(const c of'ıȷłŁøØħĦÐðþÞßẞ')RIENG[c]=[c,[]];
const cu=tachChu;tachChu=s=>[...s].flatMap(c=>RIENG[c]?[[RIENG[c][0],RIENG[c][1].slice()]]:cu(c));
window.NOI_CAO.VONG_CAO['ø']=window.NOI_CAO.VONG_CAO.o;
window.THEM={MK,CHAN,GOC_NOI:{'ł':'l','ħ':'h','ø':'o','ı':'i','ȷ':'j'},
 KY_TU:[...'^`¡¢£¥§¨©ª®¯´¶¸º¿ÄÅÐÑÖØÞßäåðñöøþĀāĄąĆćĊċČčĎďĒēĖėĘęĚěĞğĠġĢģĦħĪīĮįİıĶķĹĺĻļĽľŁłŃńŅņŇňŐőŔŕŘřŚśŞşŠšŤťŪūŮůŰűŲųŴŵŶŷŹźŻżŽžȘșȚțȷˆˇ˘˙˚˛˜˝ẀẁẂẃẄẅẞ‹›™−◌'],
 KHONG_NOI:'ßþð',
 TO_HOP:{'\u0300':['huyen'],'\u0301':['sac'],'\u0302':['mu'],'\u0303':['nga'],'\u0304':['ngang'],'\u0306':['trang'],'\u0307':['chamtren'],'\u0308':['haicham'],'\u0309':['hoi'],'\u030a':['vong'],'\u030b':['haisac'],'\u030c':['caron'],
  '\u031b':['rau'],'\u0323':['nang'],'\u0326':['phayduoi'],'\u0327':['cedilla'],'\u0328':['duoicong'],
  circumflexcomb_acutecomb:['mu','sac'],circumflexcomb_gravecomb:['mu','huyen'],circumflexcomb_hookabovecomb:['mu','hoi'],circumflexcomb_tildecomb:['mu','nga'],
  brevecomb_acutecomb:['trang','sac'],brevecomb_gravecomb:['trang','huyen'],brevecomb_hookabovecomb:['trang','hoi'],brevecomb_tildecomb:['trang','nga']}};
})();
