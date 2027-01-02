/* Mười nét cơ bản, lấy đúng từ các phần của chữ trong net.js nên cùng độ nghiêng, cùng thanh đậm với chữ. */
(()=>{const NG={dau:'ngang'},NN={dau:'ngang',cuoi:'ngang'},CN={cuoi:'ngang'},N=(k,r,net)=>{CHU['~'+k]={r,net}};
const LEN="M .0 .0 C .15 0 .25 .25 .33 .5 C .38 .68 .44 .84 .52 1";
N('up',.66,[P(LEN,{manh:1})]);
N('down',.24,[P("M 0 1 L 0 0",NN)]);
N('updown',.62,[P("M 0 0 C .12 .1 .2 .4 .32 1",{manh:1}),P("M .34 1 L .34 0",NN)]);
N('under',.62,[P("M 0 1 "+RA(0),NG)]);
N('over',.5,[P("M 0 .5 C .08 .8 .17 1 .27 1 C .35 1 .38 .88 .38 .7 L .38 0",CN)]);
N('compound',1.14,[P("M 0 .5 C .08 .8 .17 1 .27 1 C .35 1 .38 .88 .38 .7 "+RA(.38))]);
N('oval',.78,[CHU.o.net[0]]);
N('c',.84,[CHU.c.net[0]]);
N('asc',.62,[P(KHUYET+" L .18 0",CN)]);
N('desc',.72,[P("M .2 1 L .2 -1.02 C .2 -1.4 .11 -1.6 -.03 -1.6 C -.14 -1.6 -.2 -1.5 -.2 -1.36 C -.2 -.95 .38 -.4 .72 .5",NG)]);
window.NET_CO_BAN=['up','down','updown','under','over','compound','oval','c','asc','desc'];
})();
