/* Đo khe hở giữa dấu thanh và dấu mũ, dấu trăng (đơn vị: thân chữ), độ lệch tâm hai dấu. Khe dưới 0,08 là hỏng. */
const fs=require('fs'),vm=require('vm'),path=require('path'),w={},x=vm.createContext({window:w,console});
vm.runInContext(['net.js','net_du.js','ve.js','noi.js','ky_hieu.js'].map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')+';Object.assign(window,{dungChuoi,tachChu,CHU,CHONG_MU,CHONG_TRANG})',x);
const SX=Math.cos(28*Math.PI/180)/Math.cos(37*Math.PI/180);
const day=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.01));return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])});
const muc=s=>w.dungChuoi(w.tachChu(s),37).ra,khoa=r=>r.slice(0,4).map(p=>p.map(v=>v.toFixed(4))).join();
function do1(ch){const nfd=ch.normalize('NFD'),nen=(nfd[0]+[...nfd].filter(c=>'\u0302\u0306'.includes(c)).join('')).normalize('NFC'),goc=new Set(muc(nfd[0]).map(khoa)),kn=new Set(muc(nen).map(khoa));
 const tat=muc(ch),phu=tat.filter(r=>kn.has(khoa(r))&&!goc.has(khoa(r))),th=tat.filter(r=>!kn.has(khoa(r)));
 const A=phu.flatMap(day),B=th.flatMap(day),C=tat.filter(r=>goc.has(khoa(r))).flatMap(day);let m=9;for(const a of A)for(const b of B){const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<m)m=d}
 const h=P=>[Math.min(...P.map(p=>p[0])),Math.max(...P.map(p=>p[0]))],g=P=>(h(P)[0]+h(P)[1])/2;return{ch,khe:m,lech:g(B)-g(A),cao:Math.max(...B.map(p=>p[1]))}}
if(require.main===module){let hong=0;for(const c of'ắằẳẵẮẰẲẴấầẩẫếềểễốồổỗẤẦẨẪẾỀỂỄỐỒỔỖ'){const r=do1(c);if(r.khe<.08)hong++;console.log(c,'khe',r.khe.toFixed(3),'lệch tâm',r.lech.toFixed(3),'đỉnh',r.cao.toFixed(2),r.khe<.08?'HỎNG':'')}console.log('hỏng',hong)}
module.exports={do1,w};
