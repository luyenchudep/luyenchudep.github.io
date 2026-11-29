/* ================== exportPdf(cfg): XUẤT VỞ PDF TỪ MỘT GÓI CẤU HÌNH ==================
   Nhận một gói cấu hình cfg (docs/KIEN_TRUC.md mục 5.3), trả về file PDF. Không đọc bài đang mở,
   không đọc pdfOpt, không đụng giao diện: màn Xuất PDF, đường link cấu hình và GitHub Actions
   đều gọi chung hàm này.

   Còn một giới hạn: cfg.script phải trùng kiểu chữ app đang mở (SCRIPT), vì dữ liệu kiểu chữ
   được nạp một lần lúc khởi động. Muốn xuất kiểu khác thì đặt kiểu đó rồi tải lại trang.

   Dùng thử trong console:
     const r = await exportPdf({ script: SCRIPT, scope: "bai", lessons: ["n1"], preset: "a4" });
     r.blob, r.soTrang, r.tieuDe
*/
const TU_GO_TOI_DA = 2000;   // số ký tự tối đa của nội dung tự gõ (để đường link không quá dài)
const PDF_CFG_MAC_DINH = { v: 1, scope: "bai", lessons: [], mode: "to", grid: "french", arrows: true, preset: "boox7", barSide: "left", mau: "tudong", dam: "vua" };

/* Kiểm và điền giá trị mặc định. Sai thì báo lỗi bằng lời dễ hiểu. */
const PDF_CFG_KHOA = ["v", "script", "scope", "lessons", "mode", "grid", "arrows", "preset", "barSide", "wMm", "hMm", "text", "trang", "buoc", "soTrang", "dauTrang", "a5x2", "mau", "dam"];
/* Trang ghi chép (bản 0.15): kiểu trang, khoảng cách (mm) cho phép và mặc định */
const KIEU_GHI_CHEP = { dong: { ten: "Kẻ dòng", min: 5, max: 15, md: 7 }, cham: { ten: "Kẻ chấm", min: 3, max: 10, md: 5 }, cornell: { ten: "Cornell", min: 5, max: 15, md: 7 }, oly4: { ten: "4 ô li trống", min: 2, max: 2, md: 2 } };
const GHI_CHEP_TOI_DA = 100;   // số trang ghi chép tối đa một file
function chuanHoaPdfCfg(cfg) {
  /* Bảo mật: cfg có thể đến từ đường link người khác gửi; chỉ chép các trường đã biết (bỏ __proto__, constructor…) */
  const vao = cfg && typeof cfg === "object" && !Array.isArray(cfg) ? cfg : {}, c = Object.assign({}, PDF_CFG_MAC_DINH);
  for (const k of PDF_CFG_KHOA) if (Object.prototype.hasOwnProperty.call(vao, k)) c[k] = vao[k];
  c.lessons = Array.isArray(c.lessons) ? [...new Set(c.lessons.filter(x => typeof x === "string" && /^[A-Za-z0-9_-]{1,24}$/.test(x)))].slice(0, 200) : [];
  if (typeof c.preset !== "string") c.preset = PDF_CFG_MAC_DINH.preset;
  if (c.v !== 1) throw new Error(`Không đọc được cấu hình phiên bản ${c.v}`);
  if (!c.script) c.script = SCRIPT;
  if (c.script !== SCRIPT) throw new Error(`Cấu hình dùng kiểu chữ "${c.script}" nhưng app đang mở kiểu "${SCRIPT}". Hãy đổi kiểu chữ rồi xuất lại.`);
  if (c.preset === "tunhap") { c.wMm = Number(c.wMm); c.hMm = Number(c.hMm); khoTuNhap(c.wMm, c.hMm); }   // báo lỗi nếu khổ tự nhập sai
  else if (!Object.prototype.hasOwnProperty.call(PDF_PRESETS, c.preset)) throw new Error(`Chưa có khổ giấy "${String(c.preset).slice(0, 30)}"`);
  else { delete c.wMm; delete c.hMm; }
  if (!["to", "nho"].includes(c.mode)) throw new Error(`Cách tập không hợp lệ: "${c.mode}"`);
  if (!["french", "oly4"].includes(c.grid)) throw new Error(`Kiểu dòng kẻ không hợp lệ: "${c.grid}"`);
  if (!["left", "right"].includes(c.barSide)) throw new Error(`Lề thanh công cụ không hợp lệ: "${c.barSide}"`);
  if (!["bai", "phan", "tatca", "luyenthem", "tudo", "tugo", "ghichep", "kiemtra"].includes(c.scope))
    throw new Error(`Chưa hỗ trợ phạm vi "${String(c.scope).slice(0, 20)}" (có: bai, phan, tatca, luyenthem, tudo, tugo, ghichep, kiemtra)`);
  if (c.scope === "ghichep") {
    if (!Object.prototype.hasOwnProperty.call(KIEU_GHI_CHEP, c.trang ?? "dong")) throw new Error(`Kiểu trang ghi chép không hợp lệ: "${String(c.trang).slice(0, 20)}"`);
    c.trang = c.trang ?? "dong";
    const g = KIEU_GHI_CHEP[c.trang], b = c.buoc == null ? g.md : Number(c.buoc);
    if (!(b >= g.min && b <= g.max)) throw new Error(`Khoảng cách của ${g.ten} phải từ ${g.min} tới ${g.max} mm`);
    c.buoc = Math.round(b * 10) / 10;
    const n = c.soTrang == null ? 20 : Number(c.soTrang);
    if (!(Number.isInteger(n) && n >= 1 && n <= GHI_CHEP_TOI_DA)) throw new Error(`Số trang ghi chép phải từ 1 tới ${GHI_CHEP_TOI_DA}`);
    c.soTrang = n; c.dauTrang = c.dauTrang !== false;
  } else { delete c.trang; delete c.buoc; delete c.soTrang; delete c.dauTrang; }
  if (c.scope === "ghichep" || c.scope === "kiemtra") { c.lessons = []; delete c.text; }
  /* In 2 trang A5 trên 1 tờ A4 nằm ngang: chỉ có ở khổ A5 */
  if (c.a5x2 === true && c.preset === "a5") c.a5x2 = true; else delete c.a5x2;
  if (c.scope !== "tugo") delete c.text;
  if (c.scope === "tugo") {
    c.text = typeof c.text === "string" ? c.text : "";
    if (!c.text.trim()) throw new Error("Chưa gõ nội dung để tập");
    if (c.text.length > TU_GO_TOI_DA) throw new Error(`Nội dung tự gõ dài quá ${TU_GO_TOI_DA} ký tự`);
  }
  c.arrows = c.arrows !== false;
  /* Màu: theo máy, luôn màu, luôn trắng đen. Độ đậm chữ tô: nhạt, vừa, đậm */
  if (!["tudong", "mau", "den"].includes(c.mau)) throw new Error(`Lựa chọn màu không hợp lệ: "${String(c.mau).slice(0, 20)}"`);
  if (!["nhat", "vua", "dam"].includes(c.dam)) throw new Error(`Độ đậm chữ tô không hợp lệ: "${String(c.dam).slice(0, 20)}"`);
  if (c.script === "th") c.grid = "oly4";   // Tiểu học luôn dùng lưới 4 ô li
  return c;
}

/* Chọn danh sách bài theo cfg. Phạm vi "luyenthem" dựng lại bài Luyện thêm / Bài ôn nên đổi vài biến
   chung; hàm gọi phải lưu và khôi phục các biến đó (exportPdf đã làm). */
function chonBaiPdf(c) {
  const timBai = id => {
    const l = LESSONS.find(x => x.id === id);
    if (!l) throw new Error(`Không có bài "${id}" trong giáo trình ${SC.name}`);
    return l;
  };
  if (c.scope === "bai") {
    if (!c.lessons.length) throw new Error("Chưa chọn bài nào");
    return c.lessons.map(timBai);
  }
  if (c.scope === "phan") {
    if (!c.lessons.length) throw new Error("Chưa chọn phần nào");
    const tenPhan = timBai(c.lessons[0]).part, p = COURSE.find(x => x.part === tenPhan);
    return p ? p.lessons.slice() : [timBai(c.lessons[0])];
  }
  if (c.scope === "tatca") return LESSONS.slice(0, NREAL);
  if (c.scope === "luyenthem") {
    if (WEAK.length) { luyenRounds = 1; buildLuyen(true); return [LUYEN]; }
    buildReview(true); return [REVIEW];
  }
  if (c.scope === "tugo") {
    /* Bài tạm từ nội dung tự gõ: mỗi dòng một dòng tập, dùng cỡ chữ và khoảng dòng của Bài tự do */
    const mau = LESSONS.find(l => l.id === "free") || {};
    const rows = c.text.split("\n").map(s => s.trim()).filter(Boolean).map(s => ["pair", s]);
    return [{ id: "tugo", t: "Nội dung tự gõ", part: "Tự gõ", z: mau.z || (SCRIPT === "th" ? "thuong" : "M"), up: mau.up, dn: mau.dn, note: "", rows }];
  }
  return [LESSONS.find(l => l.id === "free") || LESSONS[0]];   // "tudo"
}

/* Số đo một trang tập viết, tính theo mm thật rồi đổi ra điểm ảnh. Bốn nhóm: giấy in, điện thoại (hẹp dưới 85 mm),
   máy nhỏ (dưới 125 mm) và máy lớn. Trả về: lề, đường kẻ đầu trang (vach), đầu vùng viết (padT), lề dưới (day),
   cỡ chữ tiêu đề, cỡ thân chữ L của chữ thanh đậm (thanL, mm). */
function kichThuocPdf(pr, barSide) {
  const mm = pr.pxW / pr.wMm, w = Math.min(pr.wMm, pr.hMm), giay = pr.giay, dt = !giay && w < 85, nho = !giay && w < 125;
  const g = giay ? { le: w >= 170 ? 15 : 11, dau: w >= 170 ? 11 : 8, day: w >= 170 ? 11 : 8, vach: w >= 170 ? 19 : 14.5, td: w >= 170 ? 4.2 : 3.4, phu: w >= 170 ? 3 : 2.5, gy: w >= 170 ? 2.8 : 2.3, than: w >= 170 ? 5 : 4.4 }
    : dt ? { le: 4.5, day: 4, vach: 9, td: 2.7, phu: 2.2, gy: 2, than: 3.6 }
    : nho ? { le: 5.5, day: 3.5, vach: 9.5, td: 3.1, phu: 2.4, gy: 2.1, than: 4 }
    : { le: 7, day: 4.5, vach: 11, td: 3.8, phu: 2.8, gy: 2.6, than: 4.6 };
  /* Thanh công cụ của máy: giấy in không có; máy khác theo số đo của khổ */
  const bar = giay ? g.le : Math.max(g.le, pr.bar / mm);
  return { mm, giay, dt, padL: (barSide === "left" ? bar : g.le) * mm, padR: (barSide === "right" ? bar : g.le) * mm,
    vach: g.vach * mm, padT: (g.vach + (SCRIPT === "th" ? 1 : 1.4)) * mm, day: g.day * mm, coTieuDe: g.td * mm, coPhu: g.phu * mm, coGoiY: g.gy * mm, thanL: g.than, vien: .85 * mm };
}
/* Chia các nhóm dòng thành trang; moi(i) là số dòng của trang thứ i (trang đầu có thể ít hơn vì có gợi ý).
   Còn dư đúng một dòng: nhóm 2 dòng đều có chữ thì tách qua hai trang. */
function chiaTrangPdf(groups, moi) {
  const ra = []; let pg = [];
  const het = () => { const n = moi(ra.length); while (pg.length < n) pg.push({ k: "blank" }); ra.push(pg); pg = []; };
  for (const g of groups) {
    const n = moi(ra.length);
    if (pg.length + g.length <= n) { pg.push(...g); continue; }
    if (g.length > Math.min(n, moi(ra.length + 1))) { if (pg.length) het(); for (const r of g) { if (pg.length >= moi(ra.length)) het(); pg.push(r); } continue; }
    if (n >= 3 && pg.length === n - 1 && g.length === 2 && g.every(r => r.k !== "blank" && r.k !== "nblank")) { pg.push(g[0]); het(); pg.push(g[1]); continue; }
    if (pg.length) het();
    pg.push(...g);
  }
  if (pg.length || !ra.length) het();
  return ra;
}
/* Đặt cỡ chữ lớn nhất tới co mà chuỗi còn vừa bề rộng */
function vuaRong(ctx, s, dam, co, rong) {
  ctx.font = `${dam} ${co}px 'QS',sans-serif`; const w = ctx.measureText(s).width;
  if (w > rong && rong > 0) ctx.font = `${dam} ${co * rong / w}px 'QS',sans-serif`;
}
/* Đổi một vùng trên trang (điểm ảnh, gốc trên trái) sang tọa độ PDF (pt, gốc dưới trái) */
function vungPdf(pr, x1, y1, x2, y2) { const k = pr.ptW / pr.pxW, n = pr.ptH / pr.pxH; return [x1 * k, pr.ptH - y2 * n, x2 * k, pr.ptH - y1 * n]; }

let _hangPdf = Promise.resolve();
function exportPdf(cfg, tuyChon = {}) {
  const lan = _hangPdf.then(() => exportPdfMot(cfg, tuyChon));
  _hangPdf = lan.catch(() => {});
  return lan;
}
async function exportPdfMot(cfg, tuyChon = {}) {
  const c = chuanHoaPdfCfg(cfg);
  const baoTienDo = typeof tuyChon.onProgress === "function" ? tuyChon.onProgress : () => {};
  pdfBusyFlag = true; exporting = true;

  /* Bộ vẽ còn đọc một số biến chung (khổ trang, giao diện, cài đặt). Tạm gán theo cfg rồi khôi phục nguyên vẹn. */
  const saveLR = luyenRounds, saveFL = frozenLuyen, saveFR = frozenReview, saveLRows = LUYEN.rows, saveRRows = REVIEW.rows;
  const saveTheme = S.theme, saveW = W, saveH = H, saveLayout = layout, saveT = T, saveSGrid = S.gridStyle, saveSArrows = S.rowArrows, saveSXBand = S.xBand, saveScale = S.scale, saveSTrace = S.trace;
  try {
    const pr0 = c.preset === "tunhap" ? khoTuNhap(c.wMm, c.hMm) : PDF_PRESETS[c.preset];
    const pr = c.a5x2 ? Object.assign({}, pr0, { links: false }) : pr0;   // giấy in ra không bấm được: bỏ link mục lục
    const kt = kichThuocPdf(pr, c.barSide), mmPx = kt.mm, { padL, padR } = kt;
    const targetLessons = c.scope === "ghichep" || c.scope === "kiemtra" ? [] : chonBaiPdf(c);

    const mctx = document.createElement("canvas").getContext("2d"), doc = new PdfDoc(); let ctx = null;
    const mono = c.mau === "den" || (c.mau === "tudong" && pr.mono), nenMau = mono ? THEMES.eink : THEMES.light;
    const pdfTheme = Object.assign({}, nenMau, { trace: Object.assign({}, nenMau.trace, { dark: { nhat: "#8A8A8A", vua: nenMau.trace.dark, dam: "#333333" }[c.dam] }) });

    /* Tạm gán thông số trang in */
    W = pr.pxW; H = pr.pxH; T = pdfTheme; S.theme = mono ? "eink" : "light";
    S.gridStyle = c.grid; S.rowArrows = c.arrows; S.xBand = !mono; S.trace = "dark";
    S.scale = kt.thanL * mmPx / 22;   /* cỡ L của chữ thanh đậm là 22 đơn vị; cỡ khác và kiểu nét đều theo tỷ lệ đó */

    if (c.scope === "ghichep" || c.scope === "kiemtra") return await xuatTrangKhongBai(c, pr, doc, mctx, { padL, padR, t: kt.giay ? 10 * mmPx : 5 * mmPx, b: kt.giay ? 10 * mmPx : 4 * mmPx }, tuyChon, baoTienDo);

    /* Tạo trước danh sách trang cho từng bài học */
    const lessonJobs = [];
    let totalContentPages = 0;
    /* Xem trước nhiều bài: chỉ dựng bài đầu (không phân trang cả giáo trình mỗi lần đổi lựa chọn) */
    const xemGon = !!tuyChon.xemTruoc && targetLessons.length > 1;
    for (const l of (xemGon ? targetLessons.slice(0, 1) : targetLessons)) {
      /* Tiểu học: thân chữ tính theo mm thật (1 ô li = 2 mm), các dòng 4 ô li nối liền nhau */
      const m = SCRIPT === "th" ? sizeForTHPdf(l, pr.pxW / pr.wMm) : sizeFor(l), F = m.F;
      let up = Math.max(l.up || F.asc + .25, F.asc + .05), dn = Math.max(l.dn || F.desc + .1, F.desc + .03);
      let unit = (up + dn) * m.fs + m.xh * (SCRIPT !== "td" ? .72 : .48);
      if (SCRIPT === "th") { const bd = thBuocDong(m.co, m.hoa); unit = bd.unit * m.fs; up = bd.up; }
      /* Gợi ý chỉ ghi ở trang đầu của bài, các trang sau để trọn chỗ viết */
      mctx.font = `500 ${kt.coGoiY}px 'QS',sans-serif`;
      const goiY = l.note ? tinhDongChu(mctx, "Gợi ý: " + l.note, W - padL - padR) : [], padT = kt.padT;
      const soDong = day => Math.max(1, Math.floor((H - padT - day) / unit + 1e-6));
      const ppDau = soDong(kt.day + (goiY.length ? goiY.length * kt.coGoiY * 1.3 + 1.2 * mmPx : 0)), ppSau = soDong(kt.day);
      const avail = Math.max(60, W - padL - padR - 2 * kt.vien);
      const rLayout = { m, padL: padL + kt.vien, padR: padR + kt.vien, padT, unit, perPage: ppSau, up, safeSide: Math.min(padL, padR) };
      layout = rLayout;
      const lMode = l.id === "review" ? "nho" : c.mode;
      const groups = []; for (const r of lessonRows(l)) groups.push(...groupsFor(r, m, avail, lMode));
      if (l.id === "review") groups.forEach(g => g.forEach(row => { if (row.k === "hint") row.hide = 1 }));
      const lPages = chiaTrangPdf(groups, i => i ? ppSau : ppDau);
      lessonJobs.push({ lesson: l, goiY, layout: rLayout, pages: lPages, startPageIdx: 0 });
      totalContentPages += lPages.length;
    }

    const needToc = targetLessons.length > 1;
    /* Mục lục: mỗi dòng cao ít nhất 8,5 mm cho dễ chạm, nhiều bài thì sang trang mới */
    const mlDong = 9.5 * mmPx, mlDau = 24 * mmPx, mlMoiTrang = Math.max(1, Math.floor((H - mlDau - 8 * mmPx) / mlDong));
    const tocOffset = needToc ? Math.ceil(lessonJobs.length / mlMoiTrang) : 0;
    let runningIdx = tocOffset;
    for (const job of lessonJobs) { job.startPageIdx = runningIdx; runningIdx += job.pages.length }

    /* Tên nhóm bài ở trang mục lục và tên file: tên phần nếu mọi bài cùng một phần */
    const cungPhan = lessonJobs.every(j => j.lesson.part === lessonJobs[0].lesson.part);
    const tenNhom = c.scope === "tatca" ? "Cả giáo trình" : cungPhan ? lessonJobs[0].lesson.part : "Các bài đã chọn";

    const pdfPages = [];
    if (needToc && !tuyChon.xemTruoc) {
      baoTienDo("Đang vẽ trang mục lục…");
      await new Promise(r => setTimeout(r, 10));
      for (let tr = 0; tr < tocOffset; tr++) {
        ctx = new PdfCtx(doc, mctx);
        ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#000000"; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
        ctx.font = `700 ${5 * mmPx}px 'QS',sans-serif`; ctx.fillText("Mục lục", padL, 12 * mmPx);
        ctx.fillStyle = "#444444";
        vuaRong(ctx, `Tập viết · ${SC.name} · ${tenNhom}`, 500, 2.8 * mmPx, W - padL - padR - 16 * mmPx);
        ctx.fillText(`Tập viết · ${SC.name} · ${tenNhom}`, padL, 17.5 * mmPx);
        if (tocOffset > 1) { ctx.textAlign = "right"; ctx.fillText(`${tr + 1}/${tocOffset}`, W - padR, 17.5 * mmPx); ctx.textAlign = "left"; }
        ctx.strokeStyle = "#000000"; ctx.lineWidth = .3 * mmPx; ctx.beginPath(); ctx.moveTo(padL, 20 * mmPx); ctx.lineTo(W - padR, 20 * mmPx); ctx.stroke();
        const links = [];
        lessonJobs.slice(tr * mlMoiTrang, (tr + 1) * mlMoiTrang).forEach((job, j) => {
          const yTop = mlDau + j * mlDong, yBase = yTop + mlDong * .62, so = String(job.startPageIdx + 1);
          ctx.font = `600 ${3 * mmPx}px 'QS',sans-serif`; ctx.fillStyle = "#444444"; ctx.textAlign = "right"; ctx.fillText(so, W - padR, yBase);
          const wSo = ctx.measureText(so).width, ten = `${LESSONS.indexOf(job.lesson) + 1}. ${job.lesson.t}`;
          ctx.textAlign = "left"; ctx.fillStyle = "#000000"; vuaRong(ctx, ten, 600, 3.2 * mmPx, W - padL - padR - wSo - 4 * mmPx); ctx.fillText(ten, padL, yBase);
          ctx.strokeStyle = "#D0D0D0"; ctx.lineWidth = .15 * mmPx; ctx.beginPath(); ctx.moveTo(padL, yTop + mlDong); ctx.lineTo(W - padR, yTop + mlDong); ctx.stroke();
          if (pr.links) links.push({ rect: vungPdf(pr, padL, yTop + .5 * mmPx, W - padR, yTop + mlDong - .5 * mmPx), targetPage: job.startPageIdx });
        });
        pdfPages.push({ content: ctx.out.join("\n"), links });
      }
    }

    let donePages = 0;
    for (const job of lessonJobs) {
      layout = job.layout;
      const { m, unit, up } = layout;
      for (let pi = 0; pi < job.pages.length; pi++) {
        donePages++;
        baoTienDo(`Đang vẽ trang ${donePages}/${totalContentPages} (${job.lesson.t})…`);
        await new Promise(r => setTimeout(r, 8));
        /* Xem trước: vẽ lên canvas thường (cùng lệnh vẽ như PDF) rồi dừng ở trang đầu */
        if (tuyChon.xemTruoc) {   /* canvas xem trước thu nhỏ, cạnh lớn nhất khoảng 900 px (đủ nét, đỡ tốn bộ nhớ) */
          const kx = Math.min(1, 900 / Math.max(W, H));
          ctx = tuyChon.xemTruoc(Math.round(W * kx), Math.round(H * kx)); ctx.setTransform(kx, 0, 0, kx, 0, 0);
        } else ctx = new PdfCtx(doc, mctx);
        ctx.fillStyle = T.paper; ctx.fillRect(0, 0, W, H);
        /* Tiêu đề trang vở: một dòng */
        ctx.fillStyle = "#000000"; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
        const liIdx = LESSONS.indexOf(job.lesson);
        const hTitle = liIdx >= 0 && liIdx < NREAL ? `Bài ${liIdx + 1} · ${job.lesson.t}` : job.lesson.t;
        const coNut = needToc && pr.links && !pr.giay, soTr = `${coNut ? "" : "Trang "}${donePages + tocOffset}/${xemGon ? "…" : totalContentPages + tocOffset}`, chuML = "Mục lục", yChu = kt.vach - 3 * mmPx;
        ctx.font = `500 ${kt.coPhu}px 'QS',sans-serif`; const wML = coNut ? Math.max(ctx.measureText(chuML).width, 8 * mmPx) : 0, wPhai = ctx.measureText(soTr).width + (coNut ? wML + 3 * mmPx : 0);
        vuaRong(ctx, hTitle, 700, kt.coTieuDe, W - padL - padR - wPhai - 4 * mmPx); ctx.fillText(hTitle, padL, yChu);
        ctx.font = `500 ${kt.coPhu}px 'QS',sans-serif`; ctx.fillStyle = "#444444"; ctx.textAlign = "right";
        ctx.fillText(soTr, W - padR - (coNut ? wML + 3 * mmPx : 0), yChu);
        if (coNut) ctx.fillText(chuML, W - padR, yChu);
        ctx.textAlign = "left";
        ctx.strokeStyle = "#BBBBBB"; ctx.lineWidth = .2 * mmPx; ctx.beginPath(); ctx.moveTo(padL, kt.vach); ctx.lineTo(W - padR, kt.vach); ctx.stroke();

        /* Vẽ dòng kẻ + chữ mẫu / tô / dấu chấm */
        const rows = job.pages[pi], padT = kt.padT, gx0 = padL, gx1 = W - padR;
        /* Vẽ hết lưới trước rồi mới vẽ chữ: lưới dòng dưới không đè lên đuôi chữ, mũi tên dòng trên. Các trang cùng cỡ dòng dùng chung một nền */
        veNenChung(ctx, `luoi|${unit}|${up}|${m.xh}|${m.asc}|${m.desc}|${m.co}|${m.hoa}|${rows.length}`, cx => rows.forEach((row, ri) => guides(cx, padT + ri * unit + up * m.fs, m, gx0, gx1, { dau: ri === 0, cuoi: ri === rows.length - 1 })));
        rows.forEach((row, ri) => drawRow(ctx, row, padT + ri * unit + up * m.fs, m, job.lesson.id === "review" ? "nho" : c.mode));
        if (job.lesson.cornell) { /* khung 3 ô: câu hỏi | ghi chép, tóm tắt ở dưới */
          const xL = gx0 + (gx1 - gx0) * .28, yT = padT - .5 * mmPx, yS = padT + Math.floor(rows.length * .72) * unit, yB = padT + rows.length * unit;
          ctx.strokeStyle = "#555555"; ctx.lineWidth = .25 * mmPx; ctx.beginPath();
          ctx.moveTo(xL, yT); ctx.lineTo(xL, yS); ctx.moveTo(gx0, yS); ctx.lineTo(gx1, yS); ctx.stroke();
          ctx.fillStyle = "#666666"; ctx.font = `600 ${2.2 * mmPx}px 'QS',sans-serif`; ctx.textAlign = "left";
          ctx.fillText("Câu hỏi", gx0 + mmPx, yT + 2.8 * mmPx); ctx.fillText("Ghi chép", xL + mmPx, yT + 2.8 * mmPx); ctx.fillText("Tóm tắt", gx0 + mmPx, yS + 2.8 * mmPx);
          ctx.strokeStyle = "#BBBBBB"; ctx.lineWidth = .15 * mmPx; ctx.strokeRect(gx0, yT, gx1 - gx0, yB - yT);
        }
        /* Gợi ý ở chân trang đầu của bài */
        if (!pi && job.goiY.length) {
          ctx.fillStyle = "#555555"; ctx.textAlign = "left"; ctx.font = `500 ${kt.coGoiY}px 'QS',sans-serif`;
          job.goiY.forEach((d, i) => ctx.fillText(d, padL, H - kt.day - (job.goiY.length - 1 - i) * kt.coGoiY * 1.3));
        }
        if (tuyChon.xemTruoc) return { xemTruoc: true, soTrang: xemGon ? 0 : totalContentPages + tocOffset, soTo: c.a5x2 && !xemGon ? Math.ceil((totalContentPages + tocOffset) / 2) : 0, soBai: targetLessons.length, coMucLuc: needToc, tenKho: pr.name };
        /* Vùng chạm của nút Mục lục: rộng theo chữ, cao ít nhất 8 mm, không xuống dưới đường kẻ đầu trang */
        const backLinks = coNut ? [{ rect: vungPdf(pr, W - padR - wML - 1.5 * mmPx, Math.max(0, kt.vach - 8.2 * mmPx), Math.min(W, W - padR + 2 * mmPx), kt.vach - .2 * mmPx), targetPage: Math.floor(lessonJobs.indexOf(job) / mlMoiTrang) }] : [];
        pdfPages.push({ content: ctx.out.join("\n"), links: backLinks });
      }
    }

    baoTienDo("Đang tạo file PDF…");
    await new Promise(r => setTimeout(r, 10));
    const tieuDe = `Tập viết · ${SC.name} · ${lessonJobs.length > 1 ? tenNhom : lessonJobs[0].lesson.t}`;
    /* Đánh dấu trang cho tập nhiều bài: Mục lục và từng bài (hiện ở khung bên của trình đọc PDF, máy đọc sách) */
    const tenBai = l => { const i = LESSONS.indexOf(l); return i >= 0 && i < NREAL ? `Bài ${i + 1} · ${l.t}` : l.t; };
    let danhDau = null;
    if (needToc) {
      const phan = [];   /* Phần → Bài; tập chỉ có một phần thì để thẳng danh sách bài */
      for (const j of lessonJobs) { const muc = { ten: tenBai(j.lesson), trang: j.startPageIdx }, p = phan.find(x => x.ten === j.lesson.part); if (p) p.con.push(muc); else phan.push({ ten: j.lesson.part, trang: j.startPageIdx, con: [muc] }); }
      danhDau = [{ ten: "Mục lục", trang: 0 }, ...(phan.length > 1 ? phan : phan[0].con)];
    }
    const blob = await assembleVectorPdf(doc, pdfPages, pr.ptW, pr.ptH, W, H, tieuDe, c.a5x2, danhDau);
    return { blob, soTrang: c.a5x2 ? Math.ceil(pdfPages.length / 2) : pdfPages.length, tieuDe, cfg: c };
  } finally {
    S.theme = saveTheme; W = saveW; H = saveH; layout = saveLayout; T = saveT; S.gridStyle = saveSGrid; S.rowArrows = saveSArrows; S.xBand = saveSXBand; S.scale = saveScale; S.trace = saveSTrace;
    luyenRounds = saveLR; frozenLuyen = saveFL; frozenReview = saveFR; LUYEN.rows = saveLRows; REVIEW.rows = saveRRows;
    pdfBusyFlag = false; exporting = false;
    /* Xem trước không đổi trang viết: chỉ dựng lại khi cửa sổ vừa đổi cỡ trong lúc chạy */
    if (!tuyChon.xemTruoc || pendingResize) { pendingResize = false; resize(); }
  }
}

/* Trang ghi chép, trang kiểm tra: vẽ bằng engine/trang-ghi-chep.js theo mm thật (1 mm = pr.pxW / pr.wMm điểm ảnh).
   Gọi từ exportPdfMot khi W, H đã gán theo khổ; biến chung được khôi phục ở khối finally của hàm gọi. */
async function xuatTrangKhongBai(c, pr, doc, mctx, le, tuyChon, baoTienDo) {
  const mm = pr.pxW / pr.wMm, ghiChep = c.scope === "ghichep", n = ghiChep ? c.soTrang : 1;
  const vung = { l: le.padL, r: le.padR, t: le.t, b: le.b };
  const pdfPages = [];
  for (let i = 0; i < n; i++) {
    if (n > 1) { baoTienDo(`Đang vẽ trang ${i + 1}/${n}…`); if (i % 10 === 0) await new Promise(r => setTimeout(r, 0)); }
    let ctx;
    if (tuyChon.xemTruoc) { const kx = Math.min(1, 900 / Math.max(W, H)); ctx = tuyChon.xemTruoc(Math.round(W * kx), Math.round(H * kx)); ctx.setTransform(kx, 0, 0, kx, 0, 0); }
    else ctx = new PdfCtx(doc, mctx);
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, W, H);
    if (ghiChep) {   /* dòng kẻ giống nhau ở mọi trang: vẽ một lần; mỗi trang chỉ ghi ngày và số trang */
      veNenChung(ctx, "ghichep", cx => veTrangGhiChep(cx, W, H, mm, { kieu: c.trang, buoc: c.buoc, le: vung, chuaDauTrang: c.dauTrang }));
      if (c.dauTrang) veDauTrangGhiChep(ctx, W, mm, vung, i + 1, n);
    }
    else veTrangKiemTra(ctx, W, H, mm, { le: vung, tenKho: pr.name, wMm: pr.wMm, hMm: pr.hMm });
    if (tuyChon.xemTruoc) return { xemTruoc: true, soTrang: n, soTo: c.a5x2 ? Math.ceil(n / 2) : 0, soBai: 0, coMucLuc: false, tenKho: pr.name };
    pdfPages.push({ content: ctx.out.join("\n"), links: [] });
  }
  baoTienDo("Đang tạo file PDF…");
  await new Promise(r => setTimeout(r, 10));
  const tieuDe = ghiChep ? `Trang ghi chép · ${KIEU_GHI_CHEP[c.trang].ten}${c.trang === "oly4" ? "" : " " + String(c.buoc).replace(".", ",") + " mm"}` : `Trang kiểm tra · ${pr.name}`;
  const blob = await assembleVectorPdf(doc, pdfPages, pr.ptW, pr.ptH, W, H, tieuDe, c.a5x2);
  return { blob, soTrang: c.a5x2 ? Math.ceil(pdfPages.length / 2) : pdfPages.length, tieuDe, cfg: c };
}
