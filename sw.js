/* Chạy không cần mạng (service worker). Khuôn này được tools/build.js điền số bản rồi ghi ra sw.js ở gốc repo; đừng sửa sw.js.
   - Cài: cất trang và biểu tượng vào một kho riêng của bản. Trang tải về phải đúng mã băm; sai (máy chủ còn giữ bản cũ) thì bỏ, lần sau thử lại.
   - Chỉ trả lời cho trang chính và các file trong FILE. Địa chỉ khác (VD /tap-viet-fonts/) đi thẳng ra mạng như thường.
   - Bản mới nằm chờ; chỉ thay bản cũ khi người dùng bấm Cập nhật, hoặc khi mọi thẻ đã đóng. */
"use strict";
const BAN="90501e761939",BAM="7da97d85792957501efeee157e285000b1f23a3209088027916984f7fd58ad1d",FILE=["manifest.webmanifest","bieu-tuong/192.png","bieu-tuong/512.png","bieu-tuong/phu-kin-512.png","bieu-tuong/apple-180.png"];
const DAU="tap-viet-",KHO=DAU+BAN,GOC=new URL("./",self.location).pathname;
async function cat(){
  const kho=await caches.open(KHO);
  try{
    const r=await fetch(GOC,{cache:"no-cache"});if(!r.ok)throw new Error("Không tải được trang");
    const du=await r.arrayBuffer(),bam=[...new Uint8Array(await crypto.subtle.digest("SHA-256",du))].map(x=>x.toString(16).padStart(2,"0")).join("");
    if(bam!==BAM)throw new Error("Trang chưa khớp bản "+BAN);
    await kho.put(GOC,new Response(du,{headers:{"content-type":"text/html; charset=utf-8"}}));
    await kho.addAll(FILE.map(f=>new Request(GOC+f,{cache:"no-cache"})));
  }catch(e){await caches.delete(KHO);throw e}
}
self.addEventListener("install",e=>e.waitUntil(cat()));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ds=>Promise.all(ds.filter(k=>k.startsWith(DAU)&&k!==KHO).map(k=>caches.delete(k))))));
self.addEventListener("message",e=>{if(e.data&&e.data.viec==="doiBan")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==self.location.origin||!u.pathname.startsWith(GOC))return;
  const p=u.pathname.slice(GOC.length),khoa=p===""||p==="index.html"?GOC:FILE.includes(p)?GOC+p:null;if(!khoa)return;
  e.respondWith(caches.open(KHO).then(k=>k.match(khoa)).then(r=>r||fetch(e.request)));
});
