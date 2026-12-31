/* ================== MÀN CHÀO NGƯỜI MỚI (bản 0.19) ==================
   Hỏi người mở app lần đầu tối đa 3 câu (tập cho ai, người lớn thì tập kiểu nào, viết bằng gì)
   để chọn kiểu chữ và cách nhận ngón tay / viết cảm ứng. Máy không có màn cảm ứng thì bỏ qua câu cuối.
   Dùng chung bảng #gen (#genBox), các nút đi qua HANH_DONG. */
let chao = null;

function canChao() {
  if (GS.get("chao", false)) return false;
  if (location.hash.startsWith("#cfg=")) return false;
  try {
    for (const ma of KIEU_CHU) {
      const v = localStorage.getItem(ma + "1:seenGuide3");
      if (v && v !== "false" && v !== "0") return false;
    }
  } catch (e) {}
  return true;
}

function moManChao() {
  chao = { kieu: null };
  GS.set("chao", true);
  veChao1();
  openSheet("gen");
}

function veChao1() {
  const box = document.getElementById("genBox");
  if (!box) return;
  box.innerHTML =
    `<div class="chao">` +
      `<h3>Chào bạn! Mình tập viết cho ai?</h3>` +
      `<div class="prog">Chọn xong là viết được ngay. Bạn đổi lại lúc nào cũng được trong Giáo trình.</div>` +
      `<div class="chaoDs">` +
        `<button type="button" class="chaoNut" data-action="chaoAi" data-kieu="th">` +
          `${ic("pencil")}` +
          `<span><b>Bé học tiểu học</b><small>Chữ Sao Mai trên 4 ô li, theo mẫu chữ ở trường</small></span>` +
        `</button>` +
        `<button type="button" class="chaoNut" data-action="chaoAi" data-kieu="nl">` +
          `${ic("fountain")}` +
          `<span><b>Người lớn luyện chữ đẹp</b><small>Chọn chữ thanh đậm kiểu Pháp hoặc chữ nét đều</small></span>` +
        `</button>` +
      `</div>` +
      `<button type="button" class="btn ghost" data-action="chaoBoQua">Bỏ qua, vào trang viết</button>` +
    `</div>`;
}

/* Người lớn: chọn một trong hai kiểu chữ */
function veChaoKieu() {
  const box = document.getElementById("genBox");
  if (!box) return;
  box.innerHTML =
    `<div class="chao">` +
      `<h3>Bạn muốn tập kiểu chữ nào?</h3>` +
      `<div class="chaoDs">` +
        `<button type="button" class="chaoNut" data-action="chaoKieu" data-kieu="td">` +
          `${ic("fountain")}` +
          `<span><b>Thanh đậm kiểu Pháp</b><small>Có nét mảnh nét đậm, hợp để viết nắn nót</small></span>` +
        `</button>` +
        `<button type="button" class="chaoNut" data-action="chaoKieu" data-kieu="qs">` +
          `${ic("gel")}` +
          `<span><b>Nét đều</b><small>Nét dày như nhau, dễ đọc, viết nhanh, hợp để ghi chép</small></span>` +
        `</button>` +
      `</div>` +
      `<button type="button" class="btn ghost" data-action="chaoQuayLai">Quay lại</button>` +
    `</div>`;
  const nut = box.querySelector(".chaoNut");
  if (nut) nut.focus();
}

function veChao2() {
  const box = document.getElementById("genBox");
  if (!box) return;
  box.innerHTML =
    `<div class="chao">` +
      `<h3>Bạn viết bằng gì?</h3>` +
      `<div class="chaoDs">` +
        `<button type="button" class="chaoNut" data-action="chaoVietBang" data-gt="viet">` +
          `${ic("pen")}` +
          `<span><b>S Pen hoặc viết cảm ứng</b><small>Tay tựa lên màn hình không để lại nét</small></span>` +
        `</button>` +
        `<button type="button" class="chaoNut" data-action="chaoVietBang" data-gt="tay">` +
          `${ic("target")}` +
          `<span><b>Ngón tay</b><small>Gặp viết cảm ứng thì ứng dụng tự chuyển qua viết</small></span>` +
        `</button>` +
      `</div>` +
      `<button type="button" class="btn ghost" data-action="chaoQuayLai">Quay lại</button>` +
    `</div>`;
  const nut = box.querySelector(".chaoNut");
  if (nut) nut.focus();
}

function xongChao(gt) {
  if (gt === "viet") S.penOnly = true;
  else if (gt === "tay") S.penOnly = "auto";
  saveS();
  GS.set("chaoXong", true);
  if (chao && chao.kieu && chao.kieu !== SCRIPT) setScript(chao.kieu);
  else {
    closeSheets();
    nhacNguoiMoi();
  }
}

function nhacNguoiMoi() {
  if (!GS.get("chaoXong", false)) return;
  GS.set("chaoXong", false);
  toast("Tô theo chữ mờ trên trang nha. Muốn đọc cách cầm viết thì mở Nhập môn trong Giáo trình");
}

HANH_DONG.chaoAi = el => {
  const k = el.dataset.kieu;
  if (!chao) chao = { kieu: null };
  chao.kieu = null;
  if (k === "nl") veChaoKieu();
  else if (k === "th") chonKieuChao("th");
};
HANH_DONG.chaoKieu = el => {
  const k = el.dataset.kieu;
  if (k === "td" || k === "qs") chonKieuChao(k);
};
function chonKieuChao(k) {
  if (!chao) chao = { kieu: null };
  chao.kieu = k;
  if (navigator.maxTouchPoints === 0) xongChao(null);
  else veChao2();
}
HANH_DONG.chaoVietBang = el => xongChao(el.dataset.gt);
/* Lùi đúng một câu: từ câu viết bằng gì, người lớn về câu kiểu chữ */
HANH_DONG.chaoQuayLai = () => {
  if (chao && (chao.kieu === "td" || chao.kieu === "qs")) { chao.kieu = null; veChaoKieu(); }
  else { if (chao) chao.kieu = null; veChao1(); }
};
HANH_DONG.chaoBoQua = () => closeSheets();
