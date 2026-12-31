/* ================== BÀN PHÍM VÀ TRÌNH ĐỌC MÀN HÌNH (bản 0.19) ==================
   - Esc đóng lớp trên cùng, cùng thứ tự với nút Trở về của Android (lopTren, dongLopTren ở khu.js).
   - Mở bảng: tiêu điểm vào bảng, phần trang viết phía sau tạm không bấm hay Tab tới được (inert); đóng bảng: tiêu điểm về chỗ cũ.
   - Nút chọn (đang sáng nhờ lớp "on") được ghi thêm aria-pressed để trình đọc màn hình biết đang bật hay tắt.
   - Bảng vẽ lại sau khi bấm thì tiêu điểm trở về đúng nút vừa bấm. */
const NUT_CHON = [".seg", ".popSeg", ".papers4", ".penGrid", ".favRow", ".wPills", ".swGrid", ".favPick", "#favDock", "#modes", ".animTabs", ".animChips", "#sideTabs", ".saveFavBar"].map(s => s + " [data-action]").join(",") + ",#done,#cmp,#bPen,#bEraser,#bGhiChu,#bZBox";
function ghiTrangThaiNut() {
  document.querySelectorAll(NUT_CHON).forEach(b => {
    const v = b.classList.contains("on") || b.id === "cmp" && b.classList.contains("act") ? "true" : "false";
    if (b.id === "cmp" && !b.classList.contains("act")) { if (b.getAttribute("aria-pressed") !== "false") b.setAttribute("aria-pressed", "false"); return; }
    if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v);
  });
}
let tieuDiemCu = null, bangDangMo = null;
/* Gọi mỗi khi có bảng mở hay đóng (từ lopBang) */
function dongBoBang() {
  const b = document.querySelector(".sheet.open"), app = document.getElementById("app");
  if (b) b.setAttribute("aria-modal", b.classList.contains("trang") ? "false" : "true");   /* khu dạng trang: thanh 4 khu vẫn dùng được */
  if (b === bangDangMo) return;
  if (b && !bangDangMo) { const a = document.activeElement; tieuDiemCu = a && a !== document.body ? a : null; }
  bangDangMo = b;
  if (app) app.inert = !!b;
  if (b) {
    const hop = b.querySelector(".box");
    if (hop && !b.contains(document.activeElement)) { hop.tabIndex = -1; hop.focus({ preventScroll: true }); }
  } else {
    if (tieuDiemCu && tieuDiemCu.isConnected && (!document.activeElement || document.activeElement === document.body || document.activeElement.closest(".sheet"))) tieuDiemCu.focus({ preventScroll: true });
    tieuDiemCu = null;
  }
}
/* Nút cùng việc, cùng giá trị trong bảng vừa vẽ lại */
function timNutCu(dau, cha) {
  for (const el of (cha && cha.isConnected ? cha : document).querySelectorAll("[data-action]")) if (JSON.stringify(el.dataset) === dau) return el;
  return null;
}
document.addEventListener("click", e => {
  const el = e.target.closest && e.target.closest("[data-action]");
  const dau = el ? JSON.stringify(el.dataset) : "", cha = el ? el.closest(".box,#popBox,#sideBody") : null;
  setTimeout(() => {
    ghiTrangThaiNut();
    if (cha && !el.isConnected && (!document.activeElement || document.activeElement === document.body)) { const m = timNutCu(dau, cha); if (m) m.focus({ preventScroll: true }); }
  }, 0);
}, true);
document.addEventListener("keydown", e => {
  if (e.isComposing) return;
  if (e.key === "Escape") { if (lopTren()) { e.preventDefault(); dongLopTren(); } return; }
  /* Phần tử không phải nút nhưng bấm được: Enter, phím cách làm như chạm */
  const t = e.target;
  if ((e.key === "Enter" || e.key === " ") && t.getAttribute && t.getAttribute("role") === "button" && t.tagName !== "BUTTON") { e.preventDefault(); t.click(); }
});
ghiTrangThaiNut();
