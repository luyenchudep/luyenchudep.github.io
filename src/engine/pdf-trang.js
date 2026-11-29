/* ================== CÁC TRANG VÀ LIÊN KẾT CỦA TẬP VIẾT PDF ==================
   Một tập viết là danh sách trang (ke), mỗi trang một mục { loai, … }:
     bai     trang bài:    { job, pi, bai, stt, so }        so: trang thứ mấy trong bài, từ 1
     mucluc  trang mục lục: { tong, dong, phan }            tong: mục lục tổng theo phần; phan: tên các phần có trên trang
     bia     trang bìa;
     mauchu  mẫu chữ tra nhanh: { o: [{ ch, bai, fam }] }, chạm chữ nào thì tới bài dạy chữ đó
   Liên kết ghi theo ý nghĩa, VD { loai: "bai", bai: "n1" }, { loai: "mucluc", phan: "Phần 4" }; timTrangKe đổi ra số trang
   sau khi đã xếp xong, nên mục lục đứng đầu hay cuối tập thì liên kết vẫn đúng.
   Máy đọc sách, máy tính bảng, điện thoại: mục lục ở cuối tập, đầu mỗi trang bài có nút bài trước, mục lục, bài sau.
   Giấy in: mục lục ở đầu tập, không in nút. */
const ML_DONG_MM = 9.5, ML_DONG_MIN_MM = 8.6, NUT_MM = 9;

function soTrongGiaoTrinh(l) { const i = LESSONS.indexOf(l); return i >= 0 && i < NREAL ? i + 1 : 0; }
function tenBaiPdf(l) { const n = soTrongGiaoTrinh(l); return n ? `Bài ${n} · ${l.t}` : l.t; }

/* Chia mục lục thành trang. Một trang chứa hết thì không cần mục lục tổng. */
function dungMucLuc(jobs, kt, H, coMau) {
  const dau = kt.vach + 2.5 * kt.mm, cao = H - dau - kt.day, phan = [];
  for (const j of jobs) { const p = phan.find(x => x.ten === j.lesson.part); if (p) p.jobs.push(j); else phan.push({ ten: j.lesson.part, jobs: [j] }); }
  const nhieuPhan = phan.length > 1;
  /* Số dòng mỗi trang; dồn dòng lại một chút nếu nhờ vậy bớt được một trang chỉ có vài dòng */
  const soDong = mm => Math.max(2, Math.floor(cao / (mm * kt.mm) + 1e-6));
  const chia = n => {
    const ra = []; let tr = null;
    const moi = () => { tr = { loai: "mucluc", dong: [], phan: [] }; ra.push(tr); };
    for (const p of phan) {
      if (!tr || (nhieuPhan && tr.dong.length + 2 > n) || (nhieuPhan && tr.dong.length && p.jobs.length + 1 <= n && tr.dong.length + p.jobs.length + 1 > n)) moi();
      if (nhieuPhan) tr.dong.push({ k: "phan", ten: p.ten });
      tr.phan.push(p.ten);
      for (const j of p.jobs) { if (tr.dong.length >= n) { moi(); tr.phan.push(p.ten); if (nhieuPhan) tr.dong.push({ k: "phan", ten: p.ten + " (tiếp)" }); } tr.dong.push({ k: "bai", job: j }); }
    }
    return ra;
  };
  let n = soDong(ML_DONG_MM), trang = chia(n); const n2 = soDong(ML_DONG_MIN_MM), trang2 = n2 > n ? chia(n2) : trang;
  if (trang2.length < trang.length) { n = n2; trang = trang2; }
  if (trang.length > 1 && nhieuPhan) {
    const tong = [];
    for (let i = 0; i < phan.length; i += n) tong.push({ loai: "mucluc", tong: true, phan: [], dong: phan.slice(i, i + n).map(p => ({ k: "tong", ten: p.ten, soBai: p.jobs.length, job: p.jobs[0] })) });
    trang = tong.concat(trang);
  }
  if (coMau) {   /* dòng "Mẫu chữ tra nhanh" ở cuối mục lục (mục lục tổng nếu có); hết chỗ thì thêm một trang */
    const cuoi = trang[0].tong ? trang.filter(t => t.tong).pop() : trang[trang.length - 1];
    if (cuoi.dong.length < n) cuoi.dong.push({ k: "mau" });
    else if (trang.length === 1 && n2 > n) { n = n2; cuoi.dong.push({ k: "mau" }); }
    else trang.splice(trang.indexOf(cuoi) + 1, 0, { loai: "mucluc", tong: cuoi.tong, phan: [], dong: [{ k: "mau" }] });
  }
  for (const t of trang) { t.dau = dau; t.buoc = cao / n; }
  return trang;
}

/* Số thứ tự trang (từ 0) mà một liên kết trỏ tới; không có thì trả -1 */
function timTrangKe(ke, lk) {
  if (lk.trang) return ke.indexOf(lk.trang);
  if (lk.loai === "bai") return ke.findIndex(t => t.loai === "bai" && t.bai === lk.bai && t.so === 1);
  if (lk.loai === "mucluc") {

    if (lk.bai) { const i = ke.findIndex(t => t.loai === "mucluc" && t.dong.some(d => d.k === "bai" && d.job.lesson.id === lk.bai)); if (i >= 0) return i; }
    if (lk.phan) { const i = ke.findIndex(t => t.loai === "mucluc" && !t.tong && t.phan.includes(lk.phan)); if (i >= 0) return i; }
  }
  return ke.findIndex(t => t.loai === lk.loai);
}

/* Chữ vừa bề rộng: thu nhỏ tới 80%, vẫn dài thì cắt bớt và thêm dấu ba chấm */
function chuVua(ctx, s, dam, co, rong) {
  ctx.font = `${dam} ${co}px 'QS',sans-serif`;
  const w = ctx.measureText(s).width; if (rong <= 0) return ""; if (w <= rong) return s;
  ctx.font = `${dam} ${Math.max(co * .8, co * rong / w)}px 'QS',sans-serif`;
  if (ctx.measureText(s).width <= rong + .5) return s;
  const cs = [...s]; while (cs.length && ctx.measureText(cs.join("").trimEnd() + "…").width > rong) cs.pop();
  return cs.length ? cs.join("").trimEnd() + "…" : "";
}
/* Biểu tượng nút đầu trang vẽ bằng nét: ‹ bài trước, › bài sau, ≡ mục lục */
function veNutPdf(ctx, kieu, x, y, mm) {
  ctx.strokeStyle = "#333333"; ctx.lineWidth = .32 * mm; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
  if (kieu === "mucluc") for (const d of [-1, 0, 1]) { ctx.moveTo(x - 1.5 * mm, y + d * 1.05 * mm); ctx.lineTo(x + 1.5 * mm, y + d * 1.05 * mm); }
  else { const h = kieu === "truoc" ? 1 : -1; ctx.moveTo(x + h * .65 * mm, y - 1.4 * mm); ctx.lineTo(x - h * .65 * mm, y); ctx.lineTo(x + h * .65 * mm, y + 1.4 * mm); }
  ctx.stroke(); ctx.lineCap = "butt"; ctx.lineJoin = "miter";
}
/* Đầu trang một dòng: tên ở một bên, cụm nút ở bên kia (tay trái thì đổi bên), một đường kẻ mảnh.
   o: { ten, phu, nut: [[kiểu, liên kết hoặc null], …] }. Trả về các liên kết { rect, lk }. */
function veDauTrangPdf(ctx, pr, kt, o, tayTrai) {
  const { mm, padL, padR, vach } = kt, yChu = vach - 3 * mm, nut = o.nut || [], rongNut = Math.min((kt.dt ? 8 : NUT_MM) * mm, (W - padL - padR) / 3), cum = nut.length * rongNut, ra = [];
  ctx.textBaseline = "alphabetic";
  ctx.font = `500 ${kt.coPhu}px 'QS',sans-serif`;
  const phu = o.phu || "", wPhu = phu ? ctx.measureText(phu).width + 2 * mm : 0, trong = W - padL - padR - cum - wPhu - 2 * mm;
  ctx.fillStyle = "#444444"; ctx.textAlign = tayTrai ? "left" : "right";
  if (phu) ctx.fillText(phu, tayTrai ? padL + cum + (cum ? mm : 0) : W - padR - cum - (cum ? mm : 0), yChu);
  ctx.fillStyle = "#000000"; ctx.textAlign = tayTrai ? "right" : "left";
  const t = chuVua(ctx, o.ten, 700, kt.coTieuDe, trong); ctx.fillText(t, tayTrai ? W - padR : padL, yChu); ctx.textAlign = "left";
  const x0 = tayTrai ? padL : W - padR - cum, cao = 8.2 * mm, day = vach - .3 * mm;
  nut.forEach(([kieu, lk], i) => { if (!lk) return; const x = x0 + i * rongNut; veNutPdf(ctx, kieu, x + rongNut / 2, yChu - kt.coTieuDe * .34, mm); ra.push({ rect: vungPdf(pr, x, Math.max(0, day - cao), x + rongNut, day), lk }); });
  ctx.strokeStyle = "#BBBBBB"; ctx.lineWidth = .2 * mm; ctx.beginPath(); ctx.moveTo(padL, vach); ctx.lineTo(W - padR, vach); ctx.stroke();
  return ra;
}

/* Vẽ một trang mục lục; trả về các liên kết */
function veTrangMucLuc(ctx, pr, kt, ke, t, tayTrai, coNut) {
  const { mm, padL, padR } = kt, ds = ke.filter(x => x.loai === "mucluc"), i = ds.indexOf(t), coTong = ds[0].tong;
  const ten = t.tong ? "Mục lục" : t.phan.length === 1 ? `Mục lục · ${t.phan[0]}` : "Mục lục", lk = [];
  const nut = !coNut || ds.length < 2 ? [] : [["truoc", i > 0 ? { loai: "mucluc", trang: ds[i - 1] } : null], ["mucluc", coTong && !t.tong ? { loai: "mucluc", trang: ds[0] } : null], ["sau", i < ds.length - 1 ? { loai: "mucluc", trang: ds[i + 1] } : null]];
  lk.push(...veDauTrangPdf(ctx, pr, kt, { ten, phu: ds.length > 1 && !kt.dt ? `${i + 1}/${ds.length}` : "", nut }, tayTrai));
  const x1 = W - padR, hop = Math.min(3.2, kt.coTieuDe / mm) * mm;
  t.dong.forEach((d, k) => {
    const y = t.dau + k * t.buoc, yc = y + t.buoc / 2, yb = yc + kt.coTieuDe * .35;
    if (d.k === "phan") { ctx.fillStyle = "#444444"; ctx.textAlign = "left"; const s = chuVua(ctx, d.ten, 600, kt.coPhu * 1.1, x1 - padL); ctx.fillText(s, padL, y + t.buoc * .72); return; }
    const dich = d.k === "mau" ? { loai: "mauchu" } : d.k === "tong" ? { loai: "mucluc", phan: d.ten } : { loai: "bai", bai: d.job.lesson.id };
    const so = String(timTrangKe(ke, d.k === "tong" ? { loai: "bai", bai: d.job.lesson.id } : dich) + 1);
    ctx.font = `500 ${kt.coPhu}px 'QS',sans-serif`; ctx.fillStyle = "#444444"; ctx.textAlign = "right"; ctx.fillText(so, x1, yb);
    let wSo = ctx.measureText(so).width + 3 * mm, x = padL;
    if (d.k === "bai") { ctx.strokeStyle = "#777777"; ctx.lineWidth = .2 * mm; ctx.strokeRect(padL, yc - hop / 2, hop, hop); x = padL + hop + 3 * mm; }
    const chu = d.k === "mau" ? "Mẫu chữ tra nhanh" : d.k === "tong" ? d.ten : soTrongGiaoTrinh(d.job.lesson) ? `${soTrongGiaoTrinh(d.job.lesson)}. ${d.job.lesson.t}` : d.job.lesson.t;
    if (d.k === "tong" && !kt.dt) { const sb = `${d.soBai} bài`; ctx.fillText(sb, x1 - wSo - 4 * mm, yb); wSo += ctx.measureText(sb).width + 7 * mm; }
    ctx.textAlign = "left"; ctx.fillStyle = "#000000"; const s = chuVua(ctx, chu, 600, kt.coTieuDe * .97, x1 - x - wSo); ctx.fillText(s, x, yb);
    if (kt.giay && d.k === "bai") { const xd = x + ctx.measureText(s).width + 2 * mm, xc = x1 - wSo + mm; if (xc > xd) { ctx.strokeStyle = "#AAAAAA"; ctx.lineWidth = .25 * mm; ctx.setLineDash([.25 * mm, 1.2 * mm]); ctx.beginPath(); ctx.moveTo(xd, yb); ctx.lineTo(xc, yb); ctx.stroke(); ctx.setLineDash([]); } }
    else { ctx.strokeStyle = "#DDDDDD"; ctx.lineWidth = .15 * mm; ctx.beginPath(); ctx.moveTo(padL, y + t.buoc); ctx.lineTo(x1, y + t.buoc); ctx.stroke(); }
    /* Vùng chạm chừa ô vuông ra, để tô ô bằng viết mà không nhảy trang */
    if (pr.links) lk.push({ rect: vungPdf(pr, d.k === "bai" ? x - mm : padL, y + .3 * mm, x1, y + t.buoc - .3 * mm), lk: dich });
  });
  return lk;
}

/* Trang bìa: tên tập viết bằng chính kiểu chữ của tập, chỗ ghi tên và ngày bắt đầu; máy đọc sách có thêm hai nút */
function veTrangBia(ctx, pr, kt, o, coNut) {
  const { mm, padL, padR } = kt, rong = W - padL - padR, lk = [], qs = (dam, co) => `${dam} ${co * mm}px 'QS',sans-serif`, kx = Math.min(1.6, pr.wMm / 107, pr.hMm / 120);
  ctx.textBaseline = "alphabetic"; ctx.textAlign = "left"; ctx.fillStyle = "#000000";
  const s = "Tập viết", fs = 100 * Math.min(.62 * rong, 95 * mm, .5 * H) / mw(s, 100, SC.font), y = H * .33;
  text(ctx, s, padL, y, fs, "#000000", SC.font);
  ctx.strokeStyle = "#000000"; ctx.lineWidth = .3 * mm; ctx.beginPath(); ctx.moveTo(padL, y + 11 * mm * kx); ctx.lineTo(padL + 18 * mm * kx, y + 11 * mm * kx); ctx.stroke();
  ctx.fillStyle = "#000000"; let t = chuVua(ctx, SC.name, 600, 4 * mm * kx, rong); ctx.fillText(t, padL, y + 18.5 * mm * kx);
  ctx.fillStyle = "#555555"; t = chuVua(ctx, `${o.nhom} · ${o.soBai} bài`, 500, 3 * mm * kx, rong); ctx.fillText(t, padL, y + 24.5 * mm * kx);
  const yT = H * .68, ke = (nhan, gt, yy) => {
    ctx.font = qs(500, 2.8 * kx); ctx.fillStyle = "#555555"; ctx.fillText(nhan, padL, yy); const x = padL + ctx.measureText(nhan).width + 2 * mm, xc = Math.min(W - padR, padL + 82 * mm * kx);
    if (gt) { ctx.fillStyle = "#000000"; const g = chuVua(ctx, gt, 600, 3.4 * mm * kx, xc - x); ctx.fillText(g, x, yy); }
    ctx.strokeStyle = "#999999"; ctx.lineWidth = .2 * mm; ctx.beginPath(); ctx.moveTo(x, yy + 1.4 * mm); ctx.lineTo(xc, yy + 1.4 * mm); ctx.stroke(); };
  ke("Họ và tên", o.ten, yT); ke("Bắt đầu ngày", "", yT + 10 * mm * kx);
  if (coNut) {
    ctx.font = qs(600, 2.9); const can = ctx.measureText("Bắt đầu viết").width + ctx.measureText("Mục lục").width + 20 * mm, kn = Math.min(1, rong / can, kx * 1.6), cao = 10 * mm * kn, yN = H - kt.day - cao - 2 * mm * kn; let x = padL; ctx.font = qs(600, 2.9 * kn);
    for (const [chu, dich] of [["Bắt đầu viết", { loai: "bai", bai: o.baiDau }], ["Mục lục", { loai: "mucluc" }]]) {
      const w = ctx.measureText(chu).width + 8 * mm * kn; ctx.strokeStyle = "#777777"; ctx.lineWidth = .25 * mm; ctx.strokeRect(x, yN, w, cao);
      ctx.fillStyle = "#000000"; ctx.fillText(chu, x + 4 * mm * kn, yN + cao / 2 + 1 * mm * kn); lk.push({ rect: vungPdf(pr, x, yN, x + w, yN + cao), lk: dich }); x += w + 4 * mm * kn; }
  }
  return lk;
}

/* Mẫu chữ tra nhanh: mọi chữ đơn trong tập, mỗi chữ một ô; một trang không đủ thì sang trang */
function dungMauChu(jobs, kt, pr, H) {
  const o = [], co = new Set();
  for (const j of jobs) { if (j.lesson.f) continue; for (const r of j.lesson.rows || []) if (r[0] === "rep" && [...r[1]].length === 1 && !co.has(r[1])) { co.add(r[1]); o.push({ ch: r[1], bai: j.lesson.id }); } }
  if (o.length < 4) return [];
  const { mm } = kt, rong = W - kt.padL - kt.padR, dau = kt.vach + 2 * mm, cao = H - dau - kt.day, oMin = (kt.giay ? 14 : kt.dt ? 9.5 : 11) * mm;
  const cot = Math.max(1, Math.floor(rong / oMin)), canh = rong / cot, caoO = Math.min(canh * 1.25, cao), hang = Math.max(1, Math.floor(cao / caoO + 1e-6)), ra = [];
  for (let i = 0; i < o.length; i += cot * hang) ra.push({ loai: "mauchu", o: o.slice(i, i + cot * hang), moi: o, cot, canh, caoO, dau });
  return ra;
}
function veTrangMauChu(ctx, pr, kt, ke, t, tayTrai, coNut) {
  const { mm, padL } = kt, ds = ke.filter(x => x.loai === "mauchu"), i = ds.indexOf(t), F = FONTS[SC.font], cao = t.caoO, th = SCRIPT === "th";
  const lk = veDauTrangPdf(ctx, pr, kt, { ten: "Mẫu chữ tra nhanh", phu: ds.length > 1 && !kt.dt ? `${i + 1}/${ds.length}` : "", nut: !coNut ? [] : [["truoc", i > 0 ? { loai: "mauchu", trang: ds[i - 1] } : null], ["mucluc", { loai: "mucluc" }], ["sau", i < ds.length - 1 ? { loai: "mauchu", trang: ds[i + 1] } : null]] }, tayTrai);
  /* Cỡ chữ chung: chữ cao nhất (có dấu) và chữ rộng nhất đều nằm trong ô */
  /* Thanh đậm, nét đều: đo khung mực thật vì nét nghiêng vươn ra ngoài bề ngang chữ; cỡ chữ chung cho mọi trang mẫu */
  const khung = ch => { if (th) { const w = mw(ch, 100, SC.font); return [0, w]; } ctx.font = fnt(100, SC.font); const q = ctx.measureText(ch), n = F.skew ? Math.tan(F.slant * Math.PI / 180) : 0; return [-q.actualBoundingBoxLeft - n * Math.max(0, q.actualBoundingBoxDescent), q.actualBoundingBoxRight + n * q.actualBoundingBoxAscent]; };
  const tren = th ? 3.6 : F.asc * 1.12, duoi = th ? 1.5 : F.desc;
  let fs = cao * .8 / (tren + duoi); for (const o of t.moi) { const [a, b] = khung(o.ch); fs = Math.min(fs, t.canh * .86 * 100 / (b - a)); }
  t.o.forEach((o, k) => {
    const x = padL + (k % t.cot) * t.canh, y = t.dau + Math.floor(k / t.cot) * cao, b = y + cao * .1 + tren * fs;
    ctx.strokeStyle = "#D8D8D8"; ctx.lineWidth = .15 * mm; ctx.strokeRect(x, y, t.canh, cao);
    const [a, c] = khung(o.ch);
    text(ctx, o.ch, x + t.canh / 2 - (a + c) / 2 * fs / 100, b, fs, "#000000", SC.font);
    if (pr.links) lk.push({ rect: vungPdf(pr, x + .4 * mm, y + .4 * mm, x + t.canh - .4 * mm, y + cao - .4 * mm), lk: { loai: "bai", bai: o.bai } });
  });
  return lk;
}
