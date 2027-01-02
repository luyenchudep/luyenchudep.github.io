/* Dựng viền: bề rộng theo hướng kéo viết trong hệ ĐỨNG, mép nét tính trong hệ NGHIÊNG nên nét mảnh đều. */
const W_DAM=.152,W_MANH=.03;
function mau(d,nghieng,sx){const t=d.match(/[MLC]|-?\d*\.?\d+(?:e-?\d+)?/g),p=[];let i=0,x=0,y=0,op;
 let u=-1;const them=(a,b,c=Math.max(0,u))=>p.push({x:a,y:b,u:c});
 while(i<t.length){if(/[MLC]/.test(t[i]))op=t[i++];const n=()=>+t[i++];
  if(op==='M'){x=n();y=n();them(x,y)}
  else if(op==='L'){const a=n(),b=n(),k=Math.max(8,Math.ceil(Math.hypot(a-x,b-y)/.01));u++;for(let j=1;j<=k;j++)them(x+(a-x)*j/k,y+(b-y)*j/k,u+j/k);x=a;y=b}
  else{const c=[n(),n(),n(),n(),n(),n()],k=90,V=++u;for(let j=1;j<=k;j++){const s=j/k,u=1-s;them(u*u*u*x+3*u*u*s*c[0]+3*u*s*s*c[2]+s*s*s*c[4],u*u*u*y+3*u*u*s*c[1]+3*u*s*s*c[3]+s*s*s*c[5],V+s)}x=c[4];y=c[5]}}
 const q=p.filter((a,k)=>!k||Math.hypot(a.x-p[k-1].x,a.y-p[k-1].y)>1e-6);
 q.forEach(a=>{a.X=a.x*sx+a.y*nghieng;a.Y=a.y});return q}
function vien(net,nghieng,sx,he=1){if(net.tron)return[Array.from({length:28},(_,j)=>[net.x*sx+net.y*nghieng+net.tron*Math.cos(j*Math.PI/14),net.y+net.tron*Math.sin(j*Math.PI/14)])];he*=net.he||1;const p=mau(net.d,nghieng,sx),n=p.length,s=[0];
 for(let i=1;i<n;i++)s[i]=s[i-1]+Math.hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);const T=s[n-1];
 const tt=(i,a,b)=>{const u=p[Math.max(0,i-1)],v=p[Math.min(n-1,i+1)],dx=v[a]-u[a],dy=v[b]-u[b],l=Math.hypot(dx,dy)||1;return[dx/l,dy/l]};
 let w=p.map((_,i)=>{if(net.thon)return .03+.09*Math.pow(1-s[i]/T,1.1);
  const ty=tt(i,'x','y')[1],f=Math.pow(Math.max(0,-ty),1.9);return W_MANH+((net.dauNho?.1:W_DAM)*he-W_MANH)*f});
 /* be: [[vị trí, độ đậm 0..1]...], vị trí = số thứ tự đoạn cong + phần đã đi; dùng khi nét phải thon dài hơn cách tính theo hướng */
 if(net.be)w=p.map(({u})=>{const b=net.be;let j=0;while(j<b.length-1&&b[j+1][0]<u)j++;const[a,f]=b[j],[c,g]=b[j+1]||[a+1,f],m=Math.min(1,Math.max(0,(u-a)/(c-a)));return W_MANH+(W_DAM*he-W_MANH)*(f+(g-f)*m*m*(3-2*m))});
 if(net.manh)w=w.map(()=>W_MANH*(net.he||1));
 if(!net.thon){const S=net.dauNho?.035:.1,g=w.slice();w=w.map((_,i)=>{let a=0,b=0;
  for(let D=-1;D<=1;D+=2)for(let k=D<0?i:i+1;k>=0&&k<n&&Math.abs(s[k]-s[i])<3*S;k+=D){const d=(s[k]-s[i])/S,ds=(s[Math.min(n-1,k+1)]-s[Math.max(0,k-1)])/2,e=Math.exp(-d*d/2)*ds;a+=g[k]*e;b+=e}return a/b});
  if(net.nhonDau)w=w.map((a,i)=>{const u=Math.min(1,s[i]/net.nhonDau),m=u*u*(3-2*u);return W_MANH+(a-W_MANH)*m});
  if(net.nhonCuoi)w=w.map((a,i)=>{const u=Math.min(1,(T-s[i])/net.nhonCuoi),m=u*u*(3-2*u);return W_MANH+(a-W_MANH)*m})}
 const giot=(a,d)=>{const u=Math.max(0,1-d/.26);return Math.max(a,W_MANH+.115*u*u*(3-2*u))};if(net.dau==='cham')w=w.map((a,i)=>giot(a,s[i]));if(net.cuoi==='cham')w=w.map((a,i)=>giot(a,T-s[i]));
 const L=[],R=[],ng=Math.hypot(1,nghieng);
 for(let i=0;i<n;i++){const[a,b]=tt(i,'X','Y');let nx=-b,ny=a;
  const ap=(kc)=>{const k=Math.min(1,Math.max(0,1-kc/.1));const dir=nx>=0?1:-1;nx=nx*(1-k)+dir*ng*k;ny=ny*(1-k)};
  if(net.dau==='ngang')ap(s[i]);if(net.cuoi==='ngang')ap(T-s[i]);
  const h=w[i]/2;L.push([p[i].X+nx*h,p[i].Y+ny*h]);R.push([p[i].X-nx*h,p[i].Y-ny*h])}
 let kq=[[...L,...R.reverse()]];
 const tron=(c,r)=>kq.push(Array.from({length:28},(_,k)=>[c.X+r*Math.cos(k*Math.PI/14),c.Y+r*Math.sin(k*Math.PI/14)]));
 if(net.dau!=='ngang')tron(p[0],net.dau==='cham'?.07:w[0]/2);if(net.cuoi!=='ngang')tron(p[n-1],net.cuoi==='cham'?.07:w[n-1]/2);
 return kq}
const DUONG=(ds,cx,cy,k)=>ds.map(r=>{let A=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];A+=a[0]*b[1]-b[0]*a[1]}if(A<0)r=r.slice().reverse();
 return'M'+r.map(([x,y])=>(cx+x*k).toFixed(2)+' '+(cy-y*k).toFixed(2)).join('L')+'Z'}).join('');
/* dấu thanh chồng lên dấu mũ (nằm bên phải, chếch lên) và lên dấu trăng (nằm ngay giữa, phía trên): [lệch ngang, lệch cao].
   Hai dấu luôn hở nhau ít nhất 0,08 thân chữ; kiểm bằng do_dau.js */
const CHONG_MU={sac:[.27,.22],huyen:[.34,.2],hoi:[.24,.2],nga:[.14,.44]},CHONG_TRANG={sac:[-.15,.43],huyen:[-.33,.43],hoi:[-.32,.43],nga:[-.17,.43]};
/* dấu chỉ có trong bản font phát hành, khai trong ky_tu_them.js */
const DAU_THEM={};
/* chuỗi: mảng [chữ, [dấu...], khoảng cách bù] → vòng kín và bề ngang */
function dungChuoi(ds,goc){const th=goc*Math.PI/180,t=Math.tan(th),sx=Math.cos(28*Math.PI/180)/Math.cos(th);let x=0;const ra=[],tam=[];   /* tam: đường tâm nét theo thứ tự viết, cho mũi tên và chấm điểm */
 for(const[c,dau=[],bu=0,nets]of ds){if(c===' '){x+=.62+bu;continue}x+=bu;const C=CHU[c];x+=C.x0||0;
  for(const n of nets||C.net){tam.push({d:n.tron?[[n.x*sx+n.y*t+x*sx,n.y]]:mau(n.d,t,sx).map(q=>[q.X+x*sx,q.Y]),dau:0});ra.push(...vien(n,t,sx,C.hoa?1.15:1).map(r=>r.map(([X,Y])=>[X+x*sx,Y])))}
  const dat=(k,dx,y,ng=.4)=>{const cx=(x+(C.mu??.4)+dx)*sx+(y+.1)*t;for(const n of DAU[k]){
    if(n.tron){const X=cx+(n.x||0),Y=y+(n.y||0);tam.push({d:[[X,Y]],dau:k});ra.push(Array.from({length:28},(_,j)=>[X+n.tron*Math.cos(j*Math.PI/14),Y+n.tron*Math.sin(j*Math.PI/14)]));continue}
    tam.push({d:mau(n.d,t*ng,1).map(q=>[1.22*q.X+cx,1.22*q.Y+y]),dau:k});
    ra.push(...vien(n,t*ng,1).map(r=>r.map(([X,Y])=>[1.22*X+cx,1.22*Y+y])))}};
  const day=C.day??(C.hoa?2.68:1.2),coMu=dau.includes('mu')||dau.includes('trang'),thanh=dau.length;
  if(C.cham&&!dau.some(k=>k!=='nang'))dat('cham',0,1.46);
  for(const k of dau){const them=DAU_THEM[k];if(them)dat(k,them.dx?them.dx(c,C):0,them.y(C,day),them.ng);else if(k==='mu')dat(k,0,day,.12);else if(k==='trang')dat(k,0,day,.12);else if(k==='nang')dat(k,0,-.38);else if(k==='cedilla')dat(k,0,-.4);else if(k==='haicham')dat(k,0,day+.22);
   else if(dau.includes('mu'))dat(k,CHONG_MU[k][0],day+CHONG_MU[k][1]);
   else if(dau.includes('trang'))dat(k,CHONG_TRANG[k][0],day+CHONG_TRANG[k][1]);else dat(k,0,day)}
  x+=C.r}
 return{ra,tam,rong:x*sx}}
const TACH={'\u0301':'sac','\u0300':'huyen','\u0309':'hoi','\u0303':'nga','\u0323':'nang','\u0302':'mu','\u0306':'trang'};
/* chữ tiếng Việt → mảng cho dungChuoi */
function tachChu(s){const ds=[];for(const c of s.normalize('NFD')){if(c==='\u031b'){ds[ds.length-1][0]={o:'ơ',u:'ư',O:'Ơ',U:'Ư'}[ds[ds.length-1][0]]}else if(TACH[c])ds[ds.length-1][1].push(TACH[c]);else ds.push([c,[]])}return ds}
