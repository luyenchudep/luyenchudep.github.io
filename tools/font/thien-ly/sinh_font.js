/* Bộ sinh font Thiên Lý, phần 1: dựng đường viền, bề ngang, khoảng cách cặp chữ, luật nối và đường tâm nét → ra/thien_ly.json.
   Phần 2 là dong_font.py (đóng thành .ttf). Chạy: node sinh_font.js && python dong_font.py
   Chia việc cho nhiều tiến trình để chạy nhanh. */
'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path'),os=require('os'),{fork}=require('child_process');
const TOOL=path.join(__dirname,'..');
const Clip=require(TOOL+'/node_modules/clipper-lib'),{lamCong}=require(TOOL+'/duong-cong');
const DAY_DU=process.argv.includes('--day-du')||!!process.env.TL_DAY_DU;if(DAY_DU)process.env.TL_DAY_DU='1';   /* bản phát hành: thêm ky_tu_them.js, ghi ra/thien_ly_day_du.json cho xuat_ufo.js */
const EM=2000,U=640,GOC=37,D=.45,TL=16,Y_NOI=.765;
const w={},x=vm.createContext({window:w,console});
vm.runInContext(['net.js','net_du.js','ve.js','noi.js','ky_hieu.js','net_co_ban.js',...(DAY_DU?['ky_tu_them.js']:[])].map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')+';Object.assign(window,{CHU,dungChuoi,tachChu,P})',x);
const {CHU,dungChuoi,noiChu,P,THEM}=w,tachChu=w.tachChu,{VONG_CAO,nhanCao}=w.NOI_CAO,COBAN=DAY_DU?[]:w.NET_CO_BAN.map(k=>'~'+k);
const t=Math.tan(GOC*Math.PI/180),LUI=.5*t,sx=Math.cos(28*Math.PI/180)/Math.cos(GOC*Math.PI/180);   // gốc chữ đặt tại chỗ nối thấp
const THANH=['','\u0301','\u0300','\u0309','\u0303','\u0323'],NG=[...'aăâeêioôơuưy'],PA=[...'bcdđfghjklmnpqrstvwxz'];
const nfc=s=>s.normalize('NFC');
const thuong=[...NG.flatMap(c=>THANH.map(d=>nfc(c+d))),...PA],hoa=thuong.map(c=>c.toUpperCase()),phap=[...'çëïüÿûîÇËÏÜŸÛÎ'];
const kyHieu=Object.keys(CHU).filter(c=>c!=='\uf000'&&!/\p{L}/u.test(c)),THUONG=[...thuong,...phap.filter(c=>c===c.toLowerCase()),...(DAY_DU?THEM.KY_TU.filter(c=>/\p{Ll}/u.test(c)&&!THEM.KHONG_NOI.includes(c)):[])];
const laVong=c=>!!VONG_CAO[tachChu(c)[0][0]];
/* danh sách hình chữ: [tên, ký tự gốc, kiểu] ; kiểu: '' thường, 'v' nhận nối cao, 'r' ra nối cao, 'vr' cả hai */
const DS=[[' ',' ','']];for(const c of[...thuong,...hoa,...phap,...'œæŒÆ',...kyHieu])DS.push([c,c,'']);
for(const c of THUONG)DS.push([c+'.v',c,'v']);for(const c of THUONG)if(laVong(c))DS.push([c+'.r',c,'r'],[c+'.vr',c,'vr']);
for(const c of COBAN)DS.push([c,c,'']);if(DAY_DU){const co=new Set(DS.map(d=>d[0]));for(const c of THEM.KY_TU)if(!co.has(c))DS.push([c,c,'']);for(const k in THEM.TO_HOP)DS.push(['to_hop:'+k,k,'dau'])}
const GHEP={œ:'oe',æ:'ae',Œ:'Oe',Æ:'Ae'};
function chuoiCua(ch,kieu){if(kieu==='dau')return[[THEM.MK,THEM.TO_HOP[ch]]];if(COBAN.includes(ch))return[[ch,[],0,CHU[ch].net]];if(GHEP[ch])return noiChu(GHEP[ch]);
  const[[c,dau]]=tachChu(ch),C=CHU[c];let nets=C.net.slice(),bu=0;const x0=C.x0||0;
  if(kieu.includes('v')){const n=nhanCao(DAY_DU&&THEM.GOC_NOI[c]||c,nets);bu=n.bu;nets=n.nets;const xs=-D-bu-x0;
    nets=[P(`M ${xs} ${Y_NOI} C ${xs+.15} ${Y_NOI-.03} ${n.K[0]} ${n.K[1]} ${n.E[0]} ${n.E[1]}`,{manh:1,...(n.cham?{cuoi:'cham'}:{})}),...nets]}
  if(kieu.includes('r')){const v=VONG_CAO[c],i=v[3]+(kieu.includes('v')?1+(nets.length-1-C.net.length):0);
    if(!/^M \S+ 1\.005 C/.test(nets[i].d)&&!/^M \.42 1 C \.3/.test(nets[i].d))throw Error('sai nét vòng '+ch+kieu);
    nets[i]=P(v[0].trim().replace(/\S+$/,String(Y_NOI)),{manh:1})}
  return[[c,dau,bu,nets]]}
function vien(ra){const c=new Clip.Clipper(),R=v=>Math.round(v*U*TL);
  for(let r of ra){let A=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];A+=a[0]*b[1]-b[0]*a[1]}if(A<0)r=r.slice().reverse();
    c.AddPath(r.map(([X,Y])=>({X:R(X-LUI),Y:R(Y)})),Clip.PolyType.ptSubject,true)}
  const kq=new Clip.Paths();c.Execute(Clip.ClipType.ctUnion,kq,Clip.PolyFillType.pftNonZero,Clip.PolyFillType.pftNonZero);
  return Clip.Clipper.CleanPolygons(kq,.02*TL).filter(v=>v.length>2&&Math.abs(Clip.Clipper.Area(v))>40*TL*TL).map(v=>{const d=v.slice().reverse().map(p=>[p.X/TL,p.Y/TL]);if(globalThis.GHI)GHI.push(d);const q=lamCong(d,{saiSo:1,gocGay:35});return{s:q.start,g:q.segs.map(s=>s.type==='L'?[s.p]:[s.c1,s.c2,s.p])}})}
/* ---------- đường tâm nét theo khuôn DUCTUS của app: [{r:[[điểm]],s:[bên đặt mũi tên],mark}] ---------- */
const kc=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function catmull(p,n=14){if(p.length<3)return p;const Q=[p[0],...p,p[p.length-1]],o=[];for(let i=1;i<Q.length-2;i++){const[a,b,c,d]=[Q[i-1],Q[i],Q[i+1],Q[i+2]];for(let k=0;k<n;k++){const u=k/n,v=u*u,z=v*u;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*v+(3*b[j]-a[j]-3*c[j]+d[j])*z)))}}o.push(p[p.length-1]);return o}
/* bớt điểm: đường cong Catmull của app qua các điểm giữ lại không lệch quá 0,012 thân chữ */
function botDiem(p){const s=[0];for(let i=1;i<p.length;i++)s[i]=s[i-1]+kc(p[i],p[i-1]);const T=s[s.length-1];if(T<1e-6)return[p[0]];
  for(let n=2;;n=Math.ceil(n*1.25+.5)){const q=[];let j=0;for(let k=0;k<n;k++){const d=T*k/(n-1);while(j<s.length-1&&s[j]<d-1e-9)j++;q.push(p[j])}
    if(n>60)return q;const c=n===2?Array.from({length:30},(_,k)=>[0,1].map(a=>q[0][a]+(q[1][a]-q[0][a])*k/29)):catmull(q);
    let mx=0;for(let i=0;i<p.length;i+=3){let m=9;for(const e of c){const g=kc(p[i],e);if(g<m)m=g}if(m>mx)mx=m}if(mx<=.012)return q}}
function tamNet(tam){const ra=[];let cu=null;
  for(const{d,dau}of tam){const p=d.map(q=>[q[0]-LUI,q[1]]);if(p.length===1){ra.push({r:[[[p[0][0]+.05,p[0][1]+.07],[p[0][0]-.05,p[0][1]-.07]]],mark:1});cu=null;continue}
    /* nét sau bắt đầu sát chỗ nét trước kết thúc thì không nhấc viết; hở một đoạn theo thân chữ (u, y, w) thì nét trước đi tiếp lên */
    const a=p[0],truoc=cu&&cu.dau===dau&&cu.cuoi,h=truoc&&[a[0]-truoc[0],a[1]-truoc[1]],lien=h&&(Math.hypot(...h)<.16||(!dau&&h[1]>0&&h[1]<.3&&Math.abs(h[0]-h[1]*t)<.03));
    if(lien){const r=ra[ra.length-1].r;if(Math.hypot(...h)>.02){const c=r[r.length-1];c.push(a)}r.push(p)}else ra.push({r:[p],...(dau?{mark:1}:{})});
    cu={dau,cuoi:p[p.length-1]}}
  const tho=ra.map(s=>s.r.map(r=>r.slice()));
  ra.forEach((s,i)=>{s.s=s.r.map((r,j)=>{const khac=tho.flatMap((q,a)=>q.flatMap((z,b)=>a===i&&b===j?[]:z.filter((_,k)=>k%4===0)));
      const cach=b=>{let m=0,n=0;for(let k=2;k<r.length-2;k+=6){const u=r[k-2],v=r[k+2],l=kc(u,v)||1,q=[r[k][0]-b*.27*(v[1]-u[1])/l,r[k][1]+b*.27*(v[0]-u[0])/l];let g=.5;for(const e of khac)g=Math.min(g,kc(q,e));for(let z=0;z<r.length;z+=4)if(Math.abs(z-k)>40)g=Math.min(g,kc(q,r[z]));m+=g;n++}return n?m/n:0};
      return cach(1)>cach(-1)+.02?1:-1});
    s.r=s.r.map(r=>botDiem(r).map(q=>q.map(v=>+v.toFixed(3))))});
  return ra}
/* chỗ bám dấu tổ hợp (bảng mark): trên và dưới chữ, đơn vị font */
function neo(ch,kieu){if(GHEP[ch]||(!/\p{L}|◌/u.test(ch)&&kieu!=='dau'))return null;const[c,dau]=kieu==='dau'?[THEM.MK,[]]:tachChu(ch)[0],C=CHU[c],m=(C.x0||0)+(C.mu??.4),day=C.day??(C.hoa?2.68:1.2),chong=dau.some(k=>!['nang','cedilla','phayduoi','duoicong','phaybac'].includes(k))?.42:0;
  let lech=0;if(kieu.includes('v')&&kieu!=='dau')lech=nhanCao(THEM.GOC_NOI[c]||c,C.net.slice()).bu;
  const d=(u,y)=>[Math.round((u*sx+(y+.1)*t-LUI)*U),Math.round(y*U)];return{top:d(m+lech,day+chong),bottom:d((C.x0||0)+(THEM.CHAN[c]??C.mu??.4)+lech,0)}}
function lam([ten,ch,kieu]){if(ch===' ')return{ten,ch,kieu,rong:Math.round(.74*sx*U)   /* trình duyệt không áp khoảng cách cặp chữ cho dấu cách nên dùng một bề rộng chung */,v:[],tam:[]};
  const q=dungChuoi(chuoiCua(ch,kieu),GOC);let rong=q.rong;if(kieu.includes('r')){const[c]=tachChu(ch)[0],v=VONG_CAO[c];rong=(q.rong/sx-CHU[c].r+v[1]+D)*sx}
  return{ten,ch,kieu,rong:Math.round(rong*U),v:vien(q.ra),...(DAY_DU?{neo:neo(ch,kieu)}:{}),tam:DAY_DU?[]:tamNet([...q.tam.filter(n=>n.dau!=='nang'),...q.tam.filter(n=>n.dau==='nang')])}}   /* dấu nặng viết sau cùng */
/* khoảng cách cặp chữ: hỏi thẳng quy tắc nối trong noi.js */
function kern(){const dai=[...new Set(DS.filter(d=>!d[2]&&d[2]!=='dau'&&!COBAN.includes(d[1])).map(d=>d[1]))].filter(c=>!GHEP[c]),goc=c=>c===' '?' ':tachChu(c)[0][0],ra={};
  const nhomT=new Map(),nhomP=new Map();for(const c of dai){nhomT.set(goc(c),c);const[g]=[goc(c)],th=c!==' '&&tachChu(c)[0][1].some(k=>k!=='nang');nhomP.set(g+(th?'+':''),c)}
  const T={},Q={};for(const[g,a]of nhomT)for(const[h,b]of nhomP){let v=0;if(a!==' '&&b!==' '){if(VONG_CAO[g]&&/\p{L}/u.test(b)&&!CHU[goc(b)].hoa)continue;v=noiChu(a+b)[1][2]}
      if(v)(ra[g]=ra[g]||{})[h]=Math.round(v*sx*U)}
  return ra}
if(process.argv[2]==='thu'){const V=[];globalThis.GHI=V;for(const c of['l','o','n','A'])lam([c,c,'']);fs.writeFileSync(path.join(__dirname,'ra/_da_giac.json'),JSON.stringify(V));process.exit()}
if(process.send)process.on('message',ds=>process.send(ds.map(lam),()=>process.exit()));
else{const n=Math.max(2,Math.min(8,os.cpus().length-2)),phan=Array.from({length:n},()=>[]);DS.forEach((d,i)=>phan[i%n].push(d));const kq=[];let xong=0;const t0=Date.now();
  for(const p of phan){const c=fork(__filename);c.on('message',r=>{kq.push(...r);if(++xong===n){const tt=new Map(DS.map((d,i)=>[d[0],i]));kq.sort((a,b)=>tt.get(a.ten)-tt.get(b.ten));let pua=0xE000;
      for(const g of kq){const cb=COBAN.indexOf(g.ch);if(cb>=0){g.goc='~';g.thanh=false;g.ma=0xE800+cb;continue}if(g.kieu==='dau')continue;g.goc=g.ch===' '?' ':GHEP[g.ch]?g.ch:tachChu(g.ch)[0][0];g.thanh=g.ch!==' '&&!GHEP[g.ch]&&tachChu(g.ch)[0][1].some(k=>k!=='nang');g.ma=g.kieu?pua++:g.ch.codePointAt(0)}
      fs.mkdirSync(path.join(__dirname,'ra'),{recursive:true});if(DAY_DU){fs.writeFileSync(path.join(__dirname,'ra/thien_ly_day_du.json'),JSON.stringify({em:EM,u:U,noi:{D:D*sx},chu:kq,kern:kern()}));console.log(kq.length,'hình chữ (bản phát hành)');return}fs.writeFileSync(path.join(__dirname,'ra/thien_ly.json'),JSON.stringify({em:EM,u:U,goc:GOC,chu:kq,kern:kern()}));
      const dt={};for(const g of kq)if(g.tam.length)dt[g.ch[0]==='~'&&g.ch[1]?g.ch:String.fromCodePoint(g.ma)]=g.tam;fs.writeFileSync(path.join(__dirname,'ra/duong_tam_net.json'),JSON.stringify(dt));fs.writeFileSync(path.join(__dirname,'ra/duong_tam_net.js'),'const DUCTUS='+JSON.stringify(dt));
      console.log(kq.length,'hình chữ;',kq.reduce((a,g)=>a+g.v.reduce((b,v)=>b+v.g.length,0),0),'đoạn viền;',((Date.now()-t0)/1000).toFixed(0)+' giây')}});c.on('exit',m=>{if(m)process.exit(1)});c.send(p)}}
