/* ================== CẤU HÌNH VỞ TRONG ĐƯỜNG LINK ==================
   Dạng link: …/index.html#cfg=<mã>. Phần sau dấu # không được trình duyệt gửi lên máy chủ.
   Mã = chữ "z" + JSON nén (deflate-raw) viết theo base64url; trình duyệt không có CompressionStream
   thì dùng chữ "j" + JSON không nén. Cấu trúc cfg: docs/KIEN_TRUC.md mục 5.3. */
const LINK_CFG_TOI_DA = 8000;   // số ký tự tối đa của mã, chặn link quá dài hoặc bị sửa bậy

function b64urlTuByte(u8) {
  let s = ""; for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function byteTuB64url(s) {
  const b = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  const u8 = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i);
  return u8;
}
/* Bảo mật: giới hạn số byte sau khi giải nén để link nén nhỏ không bung ra quá lớn làm treo máy */
const CFG_GIAI_NEN_TOI_DA = 64 * 1024;
async function quaLuong(u8, luong, toiDa = Infinity) {
  const doc = new Blob([u8]).stream().pipeThrough(luong).getReader(), phan = []; let tong = 0;
  for (;;) {
    const { done, value } = await doc.read(); if (done) break;
    tong += value.length; if (tong > toiDa) { doc.cancel(); throw new Error("Cấu hình trong đường link lớn quá"); }
    phan.push(value);
  }
  const ra = new Uint8Array(tong); let o = 0; for (const x of phan) { ra.set(x, o); o += x.length; }
  return ra;
}

async function maHoaCfg(cfg) {
  const json = new TextEncoder().encode(JSON.stringify(cfg));
  if (typeof CompressionStream === "function") return "z" + b64urlTuByte(await quaLuong(json, new CompressionStream("deflate-raw")));
  return "j" + b64urlTuByte(json);
}

async function giaiMaCfg(ma) {
  if (typeof ma !== "string" || ma.length < 2 || ma.length > LINK_CFG_TOI_DA || !/^[zj][A-Za-z0-9_-]+$/.test(ma))
    throw new Error("Đường link cấu hình không hợp lệ");
  if (ma[0] === "z" && typeof DecompressionStream !== "function") throw new Error("Trình duyệt này chưa mở được link nén, hãy cập nhật trình duyệt");
  let cfg;
  try {
    let u8 = byteTuB64url(ma.slice(1));
    if (ma[0] === "z") u8 = await quaLuong(u8, new DecompressionStream("deflate-raw"), CFG_GIAI_NEN_TOI_DA);
    cfg = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(u8), (k, v) => k === "__proto__" || k === "constructor" || k === "prototype" ? undefined : v);
  } catch (e) { throw new Error("Đường link cấu hình bị hỏng hoặc chép thiếu"); }
  if (!cfg || typeof cfg !== "object" || Array.isArray(cfg)) throw new Error("Đường link cấu hình không hợp lệ");
  return cfg;
}

async function duongLinkCfg(cfg) {
  return location.origin + location.pathname + "#cfg=" + await maHoaCfg(cfgChoLink(cfg));
}

/* Đường link gửi cho người khác không mang theo tên người tập */
function cfgChoLink(cfg) { const c = Object.assign({}, cfg); delete c.ten; return c; }

/* Bài ghi trong link phải có trong giáo trình của kiểu chữ đó (kiểm trước khi đổi kiểu chữ) */
function kiemBaiTrongLink(c, kieu) {
  if (c.scope !== "bai" && c.scope !== "phan") return;
  const co = new Set(["review", "luyen"]); for (const p of SCRIPTS[kieu].COURSE) for (const l of p.lessons) co.add(l.id);
  if (!c.lessons.length) throw new Error("Chưa chọn bài nào");
  const thieu = c.lessons.find(id => !co.has(id)); if (thieu) throw new Error(`Không có bài "${thieu}" trong giáo trình ${SCRIPTS[kieu].name}`);
}

/* Lúc mở app: link có #cfg= thì đổi kiểu chữ nếu cần (tải lại trang, giữ link),
   mở đúng bài rồi mở màn Xuất PDF đã điền sẵn tùy chọn. */
async function apDungCfgTuLink() {
  const m = location.hash.match(/^#cfg=([A-Za-z0-9_-]+)$/);
  if (!m) return;
  const boLink = () => { try { window.history.replaceState(null, "", location.pathname + location.search); } catch (_) {} };   // phải ghi window.: app có biến history riêng cho Hoàn tác
  let cfg;
  try { cfg = await giaiMaCfg(m[1]); }
  catch (e) { boLink(); toast(e.message); return; }
  if (cfg.script === "vd" && !VD_THU) { boLink(); toast("Bản này chưa có kiểu chữ trong đường link"); return; }
  if (cfg.script && cfg.script !== SCRIPT) {
    /* Link hỏng thì báo lỗi và giữ nguyên kiểu chữ đang dùng: kiểm hết các mục trước khi đổi kiểu và tải lại trang */
    const gDich = KIEU_CHU.includes(cfg.script) && SCRIPTS[cfg.script].GOC;
    if (KIEU_CHU.includes(cfg.script)) try { if (cfg.goc != null && !(gDich && gDich.includes(cfg.goc))) throw new Error("Độ nghiêng không hợp lệ"); kiemBaiTrongLink(chuanHoaPdfCfg(Object.assign({}, cfg, { script: SCRIPT, goc: SC.GOC ? GOC_CHU : undefined })), cfg.script); }
    catch (e) { boLink(); toast("Không mở được cấu hình: " + e.message); return; }
    /* Không lưu được (trình duyệt chặn bộ nhớ) thì không tải lại, tránh vòng tải lại mãi */
    if (KIEU_CHU.includes(cfg.script)) { if (GS.set("script", cfg.script) && (cfg.goc == null || GS.set("vdGoc", cfg.goc))) { location.reload(); return; } boLink(); toast("Trình duyệt không cho lưu nên chưa đổi được kiểu chữ từ đường link"); return; }
    boLink(); toast("Bản này chưa có kiểu chữ trong đường link"); return;
  }
  /* Link dùng độ nghiêng khác: kiểm hết các mục rồi mới đổi và tải lại, giữ link */
  if ((!cfg.script || cfg.script === SCRIPT) && SC.GOC && SC.GOC.includes(cfg.goc) && cfg.goc !== GOC_CHU) {
    try { kiemBaiTrongLink(chuanHoaPdfCfg(Object.assign({}, cfg, { goc: GOC_CHU })), SCRIPT); }
    catch (e) { boLink(); toast("Không mở được cấu hình: " + e.message); return; }
    if (GS.set("vdGoc", cfg.goc)) { location.reload(); return; }
    boLink(); toast("Trình duyệt không cho lưu nên chưa đổi được độ nghiêng từ đường link"); return;
  }
  boLink();
  let c;
  try { c = chuanHoaPdfCfg(cfg); kiemBaiTrongLink(c, SCRIPT); }
  catch (e) { toast("Không mở được cấu hình: " + e.message); return; }
  const id = c.lessons[0], i = id ? LESSONS.findIndex(l => l.id === id) : -1;
  if ((c.scope === "bai" || c.scope === "phan") && i >= 0 && i !== cur.li) openLesson(i);
  Object.assign(pdfOpt, {
    preset: c.preset, wMm: c.wMm, hMm: c.hMm, mode: c.mode, grid: c.grid, arrows: c.arrows, barSide: c.barSide,
    scope: c.scope === "bai" && c.lessons.length > 1 ? "pick" : { bai: "cur", phan: "part", tatca: "all", luyenthem: "weak", tudo: "free", tugo: "type", ghichep: "note", kiemtra: "test" }[c.scope],
    lessons: c.lessons.slice(), text: c.text || "", a5x2: !!c.a5x2, mau: c.mau, dam: c.dam, bia: c.bia, mauChu: c.mauChu,
  });
  if (c.scope === "ghichep") { pdfOpt.trang = c.trang; if (c.trang !== "oly4") pdfOpt.buoc[c.trang] = c.buoc; pdfOpt.soTrang = c.soTrang; pdfOpt.dauTrang = c.dauTrang; }
  openPdfModal();if(typeof datTrang==="function"){datTrang("gen");datKhu("pdf")}   /* mở thành trang Tập viết PDF */
  toast("Đã mở cấu hình vở từ đường link");
}

/* Nút "Chép đường link cấu hình" trong màn Xuất PDF */
async function chepLinkCfg() {
  let link;
  try { link = await duongLinkCfg(pdfCfgTuManHinh()); }
  catch (e) { toast("Không tạo được đường link: " + e.message); return; }
  try { await navigator.clipboard.writeText(link); toast("Đã chép đường link cấu hình vở"); }
  catch (e) {
    const o = document.getElementById("pdfProg");
    if (o) { o.style.display = "block"; o.textContent = ""; const inp = document.createElement("input"); inp.value = link; inp.readOnly = true; inp.style.width = "100%"; o.appendChild(inp); inp.select(); }
    toast("Chưa chép tự động được, hãy chép đường link bên dưới");
  }
}
