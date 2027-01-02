/* Dấu câu và cách nối chữ. Nối thấp: nét hất kết ở (r; 0,5), chữ sau bắt đầu đúng chỗ đó.
   Nối cao: sau o ô ơ b v w, nét nối đi từ vòng nhỏ trên đầu thẳng vào chữ sau, chữ sau bỏ nét mở đầu. */
(()=>{const C=(x,y)=>({tron:.095,x,y}),PHAY=(x,y)=>P(`M ${x+.05} ${y+.1} C ${x+.1} ${y} ${x+.06} ${y-.14} ${x-.06} ${y-.26}`,{thon:1});
Object.assign(CHU,{'.':{r:.35,net:[C(.1,.08)]},',':{r:.35,net:[PHAY(.1,.06)]},':':{r:.4,net:[C(.1,.08),C(.1,.78)]},';':{r:.4,net:[PHAY(.1,.06),C(.1,.78)]},
 '…':{r:1,net:[C(.1,.08),C(.42,.08),C(.74,.08)]},
 '!':{r:.5,net:[P("M .16 2.45 C .16 1.8 .14 1.1 .12 .5",{nhonCuoi:1.7}),C(.12,.08)]},
 '?':{r:.95,net:[P("M .1 1.86 C -.04 1.94 -.02 2.45 .38 2.45 C .66 2.45 .8 2.24 .8 1.98 C .8 1.5 .34 1.34 .34 .52",{dau:'cham',nhonCuoi:.8}),C(.34,.08)]},
 '-':{r:.6,net:[P("M .05 .52 L .5 .52",{manh:1,he:1.8})]},'–':{r:1.1,net:[P("M .05 .52 L 1 .52",{manh:1,he:1.8})]},
 '“':{r:.55,net:[P("M .16 2.12 C .04 2.2 .04 2.36 .16 2.5",{thon:1}),P("M .4 2.12 C .28 2.2 .28 2.36 .4 2.5",{thon:1})]},'”':{r:.5,net:[PHAY(.08,2.38),PHAY(.32,2.38)]},'’':{r:.3,net:[PHAY(.08,2.38)]},
 '(':{r:.5,net:[P("M .5 2.3 C .02 1.7 .02 .4 .46 -.3",{he:.55})]},')':{r:.5,net:[P("M .04 2.3 C .5 1.7 .5 .4 0 -.3",{he:.55})]}});
const VONG_CAO={o:["M .42 1 C .3 .98 .32 .8 .47 .77 ",.47,.77,1],b:["M .66 .98 C .56 .97 .57 .79 .71 .76 ",.71,.76,1],v:["M .8 .98 C .7 .97 .71 .79 .85 .76 ",.85,.76,1],w:["M 1.2 .98 C 1.1 .97 1.11 .79 1.25 .76 ",1.25,.76,3]};
VONG_CAO['ơ']=VONG_CAO.o;
/* cắt đường Bézier đầu tiên của nét tại t, trả về phần sau và điểm cắt */
function cat(d,t){const m=d.match(/^M (\S+) (\S+) C (\S+) (\S+) (\S+) (\S+) (\S+) (\S+)(.*)$/),n=m.slice(1,9).map(Number),L=(a,b)=>a+(b-a)*t;
 const q=i=>{const[a,b,c,e]=[n[i],n[i+2],n[i+4],n[i+6]],ab=L(a,b),bc=L(b,c),ce=L(c,e),x=L(ab,bc),y=L(bc,ce);return[L(x,y),y,ce,e,x]},X=q(0),Y=q(1);
 return{d:`M ${X[0]} ${Y[0]} C ${X[1]} ${Y[1]} ${X[2]} ${Y[2]} ${X[3]} ${Y[3]}${m[9]}`,E:[X[0],Y[0]],K:[X[4],Y[4]]}}
/* chữ sau nhận nét nối cao: E điểm tới, K điểm điều khiển, bu độ dịch, nets nét còn lại */
function nhanCao(c,nets){if('acdđgoơq'.includes(c))return{E:[.15,.87],K:[.05,.78],bu:.04,nets};
 if(c==='e')return{E:[.06,.405],K:[-.14,.38],bu:.14,nets};
 if('mnvy'.includes(c))return{E:[.27,1],K:[.1,1],bu:-.1,nets:[{...nets[0],d:nets[0].d.replace("M 0 .5 C .08 .8 .17 1 .27 1","M .27 1")},...nets.slice(1)]};
 if('ijtuưw'.includes(c))return{E:[.225,.97],K:[.14,.84],bu:-.06,nets:nets.slice(1)};
 if(c==='r')return{E:[.3,1.1],K:[.2,.92],bu:-.1,nets:nets.slice(1),cham:1};
 if(c==='s')return{E:[.35,1.22],K:[.25,1.02],bu:-.14,nets:nets.slice(1)};
 if('bfhklp'.includes(c)){const k=cat(nets[0].d,c==='p'?.55:.42);return{E:k.E,K:k.K,bu:-.06,nets:[{...nets[0],d:k.d},...nets.slice(1)]}}
 return{E:[.02,.78],K:[-.1,.74],bu:-.02,nets}}
/* chữ hoa không có nét hất nối: chỗ đặt chữ sau [chữ thấp, chữ có khuyết trên] */
const KE={B:[2.04,2.05],D:[2.06,2.15],'Đ':[2.06,2.15],F:[1.38,1.7],I:[1.14,1.5],N:[1.7,2.2],O:[1.72,1.82],'Ơ':[1.78,2.02],P:[1.3,1.85],S:[1.38,1.56],T:[1.16,1.6],V:[1.2,1.8],W:[1.96,2.55]};
/* chữ hoa nối thẳng nhưng có nét phía trên bên phải: nới thêm [khi chữ sau có dấu, khi có khuyết trên] */
const NOI={H:[.14,.16],K:[.1,.3],X:[.1,.28],M:[.04,.06],A:[.04,.06],L:[0,.06],C:[0,.06],E:[0,.06]};
window.NOI_CAO={VONG_CAO,nhanCao};
const HOA=c=>CHU[c]&&CHU[c].hoa;
window.noiChu=function(s){const ds=tachChu(s).map(([c,d])=>[c,d,0,CHU[c]&&CHU[c].net]);
 for(let i=0;i+1<ds.length;i++){const a=ds[i],b=ds[i+1];if(b[0]===' '){const c=ds[i+2];if(c&&(HOA(c[0])||'acdđeêgoơqxz'.includes(c[0])))b[2]=.2;continue}if(a[0]===' '||!CHU[b[0]])continue;const chu=/\p{L}/u.test(b[0]);if(/[”’]/.test(b[0])){b[2]=/[.,!?…]/.test(a[0])?-.45:-.3;continue}
  if(KE[a[0]]&&chu&&!HOA(b[0])){const cao='bfhkl'.includes(b[0]),dau=b[1].some(k=>k!=='nang');b[2]=KE[a[0]][cao?1:0]-CHU[a[0]].r+(dau&&'VWNTS'.includes(a[0])?(a[0]==='T'?.14:.22):0);continue}
  if(NOI[a[0]]&&chu&&!HOA(b[0])){const u=NOI[a[0]];b[2]='bfhkl'.includes(b[0])?u[1]:b[1].some(k=>k!=='nang')?u[0]:0;continue}
  const v=VONG_CAO[a[0]];if(!v||!chu||HOA(b[0])){if(!chu&&!v&&!KE[a[0]])b[2]=/[-–)”’]/.test(b[0])?-.06:.06;continue}
  const n=nhanCao(b[0],b[3]),dx=CHU[a[0]].r+n.bu+(CHU[b[0]].x0||0),[x1,y1,x2,y2]=[n.E[0]+dx,n.E[1],n.K[0]+dx,n.K[1]];
  a[3]=a[3].slice();a[3][v[3]]=P(`${v[0]}C ${v[1]+.15} ${v[2]-.03} ${x2} ${y2} ${x1} ${y1}`,{manh:1,...(n.cham?{cuoi:'cham'}:{})});b[2]=n.bu;b[3]=n.nets}
 return ds}})();
