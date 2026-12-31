/* ================== CÀI LÊN MÁY, CHẠY KHÔNG CẦN MẠNG, BẢN MỚI (bản 0.20) ==================
   sw.js cất ứng dụng vào máy. Có bản mới thì tải sẵn rồi hỏi; bấm Cập nhật mới lưu nét, đổi bản và tải lại trang. */
const CO_SW = /^https?:$/.test(location.protocol) && window.self === window.top && "serviceWorker" in navigator;
let swDK = null, moiCai = null, dangDoiBan = false, swKiemLuc = 0;
const chayNhuUngDung = () => navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
const banDangCho = () => !!(swDK && swDK.waiting && swDK.active);

window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); moiCai = e; });
window.addEventListener("appinstalled", () => { moiCai = null; toast("Đã cài Tập viết lên máy"); });

function hienBanMoi() {
  if (!banDangCho() || dangDoiBan) return;
  if (live || zbox.live || exporting) { setTimeout(hienBanMoi, 3000); return; }   /* đang viết dở thì chờ */
  document.getElementById("banMoi").classList.add("on");
}
if (CO_SW) navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(dk => {
  swDK = dk; swKiemLuc = Date.now();
  const theo = w => { if (w) w.addEventListener("statechange", () => { if (w.state === "installed") setTimeout(hienBanMoi, 0); }); };
  theo(dk.installing); dk.addEventListener("updatefound", () => theo(dk.installing));
  setTimeout(hienBanMoi, 1500);
}).catch(() => {});   /* trình duyệt không cho cất: ứng dụng vẫn chạy như khi có mạng */
/* Mở suốt nhiều giờ: quay lại ứng dụng thì hỏi bản mới, mỗi giờ nhiều nhất một lần */
document.addEventListener("visibilitychange", () => {
  if (document.hidden || !swDK || Date.now() - swKiemLuc < 36e5) return;
  swKiemLuc = Date.now(); swDK.update().catch(() => {});
});

HANH_DONG.deSauBanMoi = () => document.getElementById("banMoi").classList.remove("on");
HANH_DONG.capNhatBan = async () => {
  if (dangDoiBan) return;
  if (exporting || restoring) { toast("Đang xử lý dữ liệu, bạn chờ xong rồi cập nhật"); return; }
  if (live) endStroke(); if (zbox.live) endZBoxStroke();
  dangDoiBan = true;
  flushSave();
  /* Nét chưa nằm được trong kho hay bản tạm thì không tải lại trang */
  if (await dangGhiNet === false && inkCtx && !docTam(inkCtx.key)) { dangDoiBan = false; toast("Chưa lưu được nét viết nên chưa cập nhật — bạn sao lưu trước"); return; }
  const w = swDK && swDK.waiting; let xong = false;
  const taiLai = () => { if (!xong) { xong = true; location.reload(); } };
  if (!w) { taiLai(); return; }
  w.addEventListener("statechange", () => { if (w.state === "activated") taiLai(); });
  w.postMessage({ viec: "doiBan" });
  setTimeout(taiLai, 5000);
};
HANH_DONG.kiemBanMoi = async () => {
  if (!swDK) return;
  try { await swDK.update(); swKiemLuc = Date.now(); } catch (e) { toast("Chưa kiểm tra được, bạn thử lại khi có mạng"); return; }
  if (banDangCho()) openMenu(true); else toast(swDK.installing ? "Có bản mới, đang tải về" : "Bạn đang dùng bản mới nhất");
};
HANH_DONG.caiLenMay = async () => {
  if (moiCai) { const m = moiCai; moiCai = null; try { await m.prompt(); } catch (e) { huongDanCai(); } return; }
  huongDanCai();
};
function huongDanCai() {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const buoc = ios ? ["Bấm nút Chia sẻ của Safari (ô vuông có mũi tên lên).", "Chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>."]
    : /SamsungBrowser/.test(ua) ? ["Bấm biểu tượng tải xuống ở thanh địa chỉ, nếu có.", "Không thấy thì mở menu của Samsung Internet, chọn <b>Thêm trang vào</b>, rồi chọn <b>Màn hình chờ</b>."]
    : ["Mở menu của trình duyệt (nút ba chấm).", "Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>."];
  document.getElementById("genBox").innerHTML = `${dauBang(ic("download") + " Cài lên máy")}
  <ol style="margin:8px 0 12px;padding-left:22px;line-height:1.7">${buoc.map(b => `<li>${b}</li>`).join("")}</ol>
  <div class="prog">${ios ? "Trên iPhone, iPad, ứng dụng đã cài lưu bài riêng, không thấy bài viết trong Safari. Muốn đem bài qua, bạn vào Hồ sơ → Dữ liệu để sao lưu, rồi khôi phục trong ứng dụng đã cài." : "Đã cài rồi thì trình duyệt không hỏi lại: bạn tìm biểu tượng chữ a trên màn hình máy."}</div>
  <button type="button" class="btn" data-action="dongBang">Về trang viết</button>`;
  openSheet("gen");
}
/* Phần Ứng dụng trên máy trong Hồ sơ */
function phanCaiMay() {
  if (!CO_SW) return "";
  const caiRoi = chayNhuUngDung();
  return `<div class="prog" style="margin:4px 0 8px">${swDK && swDK.active ? "Ứng dụng đã cất trong máy: không có mạng vẫn mở và viết được." : "Ứng dụng chưa cất xong trong máy. Bạn mở lại một lần khi có mạng."}</div>
    ${caiRoi ? "" : `<button type="button" class="btn ghost" data-action="caiLenMay">${ic("download")}Cài lên máy</button>`}
    ${banDangCho() ? `<button type="button" class="btn" data-action="capNhatBan">Có bản mới · Cập nhật</button>` : `<button type="button" class="btn ghost" data-action="kiemBanMoi">${ic("replay")}Kiểm tra bản mới</button>`}<div style="height:12px"></div>`;
}
