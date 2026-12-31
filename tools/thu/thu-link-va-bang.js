/* Link chia sẻ hỏng hay đúng, và các bảng mở chen nhau: node tools/thu/thu-link-va-bang.js [link | bang]   (không ghi phần nào thì chạy cả hai) */
(async () => {
  const M = await require('./trinh-duyet.js')(), { js, ngu } = M; let dat = 0, tong = 0;
  const la = (t, ok, x) => { tong++; if (ok) dat++; console.log((ok ? "ĐẠT  " : "HỎNG ") + t, ok ? "" : JSON.stringify(x)); };
  const u = process.env.TRANG || "/index.html"; await M.kho(412, 891); await M.donDep(u);
  const mo = async o => { const ma = await js(`return await maHoaCfg(${JSON.stringify(o)})`); await M.mo("/trang.html"); await M.mo(u + "#cfg=" + ma); await ngu(1500); };
  const kc = () => js("return SCRIPT"), hash = () => js("return location.hash");
  const phan = process.argv[2] || "";
  if (phan !== "bang") {
  for (const [ten, o] of [["sai phiên bản", { v: 99, script: "th", scope: "bai", lessons: ["th-c1"] }], ["sai phạm vi", { v: 1, script: "th", scope: "sai" }], ["sai khổ", { v: 1, script: "qs", scope: "tatca", preset: "khongco" }], ["sai màu", { v: 1, script: "qs", scope: "tatca", mau: "x" }], ["bài không có trong kiểu chữ", { v: 1, script: "th", scope: "bai", lessons: ["khongco"] }], ["tự gõ rỗng", { v: 1, script: "th", scope: "tugo", text: " " }], ["kiểu chữ lạ", { v: 1, script: "zz", scope: "tatca" }], ["kiểu chữ là mảng", { v: 1, script: ["th"], scope: "tatca" }], ["cfg kiểu __proto__", { v: 1, script: "__proto__", scope: "tatca" }]]) {
    await mo(o); la("link hỏng (" + ten + "): giữ Thanh đậm, báo lỗi, bỏ link", await kc() === "td" && await hash() === "" && await js(`return document.getElementById("toast").textContent.length>10&&!document.querySelector(".sheet.open")`), [await kc(), await hash(), await js(`return document.getElementById("toast").textContent`)]);
    if (await kc() !== "td") { await js(`setScript("td")`); await ngu(1500); }
  }
  for (const [ten, o, s] of [["Sao Mai", { v: 1, script: "th", scope: "bai", lessons: ["th-c1"], mode: "to", preset: "a4" }, "th"], ["Nét đều", { v: 1, script: "qs", scope: "tatca", preset: "boox78", grid: "french" }, "qs"], ["Sao Mai, lưới xiên", { v: 1, script: "th", scope: "tatca", grid: "french" }, "th"], ["tự gõ", { v: 1, script: "td", scope: "tugo", text: "Xin chào" }, "td"], ["cùng kiểu", { v: 1, script: "td", scope: "phan", lessons: ["hA"], preset: "boox7" }, "td"]]) {
    await mo(o); await ngu(1500); la("link đúng (" + ten + "): mở đúng kiểu chữ và màn PDF", await kc() === s && await js(`return khuDang_()`.replace("khuDang_()", `(document.querySelector(".sheet.open")||{}).id==="gen"`)), [await kc()]);
  }
  if (await kc() !== "td") { await js(`setScript("td")`); await ngu(1500); }
  }
  if (phan !== "link") {
  await js("closeSheets();openLesson(3,'to')"); await ngu(300);
  /* làm chậm kho dữ liệu để thấy lỗi chen bảng */
  await js(`window._mocu=idb.transaction.bind(idb);window._cham=()=>{idb.transaction=(...a)=>{const t=window._mocu(...a);if(a[0]!=="j")return t;return {objectStore:n=>{const s=t.objectStore(n);return {put:(...b)=>s.put(...b),openCursor:()=>{const r={};const c=s.openCursor();c.onsuccess=()=>{const kq=c.result;r.result=kq?{value:kq.value,continue:()=>{}}:null;setTimeout(()=>{r.result=null;r.onsuccess&&r.onsuccess()},500)};return r}}},set oncomplete(f){t.oncomplete=f},set onerror(f){t.onerror=f},set onabort(f){t.onabort=f}}}};window._cham()`);
  const dau = () => js(`const s=document.querySelector(".sheet.open");return s?s.id+":"+(s.querySelector("h3")||{}).textContent:""`);
  const thu = async (ten, a, b, mong) => { await js("closeSheets()"); await js(a); await ngu(120); await js(b); await ngu(1100); const d = await dau(); la(ten, mong(d), d); };
  for (const [n, lenh] of [["Nhật ký", "openJournal()"], ["Kiểm tra trên giấy", "openPaper()"]]) {
    await thu(n + " mở bình thường", lenh, "0", d => d.includes(n));
    await thu(n + " rồi Giáo trình", lenh, `HANH_DONG.moKhu({dataset:{khu:"giaotrinh"}})`, d => d === "menu:Giáo trình");
    await thu(n + " rồi Tập viết PDF", lenh, `HANH_DONG.moKhu({dataset:{khu:"pdf"}})`, d => /Tạo tập viết PDF/.test(d));
    await thu(n + " rồi về trang viết", lenh, "closeSheets()", d => d === "");
    await thu(n + " rồi bảng Viết", lenh, `openSheet("pen");penTap(true)`, d => /^pen:/.test(d));
    await thu(n + " rồi mở bài khác", lenh, "openLesson(5,'to')", d => d === "");
    await thu(n + " rồi Toàn trang", lenh, "HANH_DONG.tapTrung()", d => d === ""); await js(`if(document.body.classList.contains("tapTrung"))HANH_DONG.tapTrung()`);
  }
  await thu("Nhật ký rồi Kiểm tra trên giấy", "openJournal()", "openPaper()", d => /Kiểm tra trên giấy/.test(d));
  await thu("Kiểm tra trên giấy rồi Nhật ký", "openPaper()", "openJournal()", d => /Nhật ký/.test(d));
  await thu("bấm Nhật ký hai lần", "openJournal()", "openJournal()", d => /Nhật ký/.test(d));
  await js(`closeSheets();HANH_DONG.moKhu({dataset:{khu:"hoso"}})`); await ngu(300); await M.bam("[data-action=moNhatKy]"); await ngu(1000); la("từ Hồ sơ bấm Nhật ký", /Nhật ký/.test(await dau()), await dau());
  /* lưu hình kiểm tra: đang ở bảng thì mở lại bảng; đã rời đi thì không chen vào */
  const anh = `const c=document.createElement("canvas");c.width=c.height=20;c.getContext("2d").fillRect(0,0,9,9);const b=await new Promise(r=>c.toBlob(r,"image/png"));const f=new File([b],"a.png",{type:"image/png"});`;
  await js("closeSheets();await openPaper()"); await js(anh + `savePaper({files:[f],value:""})`); await ngu(2500); la("lưu hình khi còn ở bảng: bảng có hình mới", /Kiểm tra trên giấy/.test(await dau()), await dau());
  await js("closeSheets();await openPaper()"); await js(anh + `savePaper({files:[f],value:""});closeSheets()`); await ngu(2500); la("lưu hình rồi rời đi: không chen vào, vẫn báo đã lưu", await dau() === "" && await js(`return /Đã lưu/.test(document.getElementById("toast").textContent)`), await dau());
  }
  la("không lỗi JavaScript", !M.loi.length, M.loi.slice(0, 3)); console.log(dat + "/" + tong); await M.dong(); process.exit(dat === tong ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
