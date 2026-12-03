/* ================== VẼ CHỮ MẪU TIỂU HỌC TỪ ĐƯỜNG TÂM NÉT ==================
   Kiểu Tiểu học không dùng phông: chữ mẫu vẽ từ đường tâm nét trong SC.CHU (docs/KIEN_TRUC.md mục 5.1.1).
   Chữ có dấu thanh được ghép lúc vẽ: chữ gốc + một nét dấu trong SC.STROKES (dausac, dauhuyen, dauhoi, daunga, daunang).
   Bộ vẽ chỉ chạy khi kiểu chữ có bảng CHU (VE_NET, script-select.js); các kiểu dùng phông không đổi gì.

   Các chỗ nối vào app: text(), mw(), arrowsOnText(), drawBasic() trong draw.js và layout.js gọi các hàm ở đây
   khi phông là "TH". DUCTUS (mũi tên, chấm đặt viết, So sánh) được dựng từ CHU lúc khởi động. */

/* Phông giả "TH": đơn vị chữ = cỡ chữ (x = 1); phần trên đường chân 2,5 đơn vị, phần dưới 1,5 */
FONTS.TH = { x: 1, asc: 2.5, desc: 1.5, slant: 0, fam: "TH", wt: 500, veNet: true };   // trùng đường kẻ 5 ô li trên, 3 ô li dưới (cỡ Thường)
FONTS.VD = { ...FONTS.TH, fam: "VD", slant: typeof GOC_CHU === "number" ? GOC_CHU : 15 };   // Chữ Việt thanh đậm
const TH_LA = () => !!SC.CHU;   // cùng nghĩa với VE_NET; tính lúc gọi vì phép kiểm nạp riêng file này
const laChuDung = () => TH_LA() && !FONTS[SC.font].slant;   // chữ đứng: đo độ nghiêng theo đường kẻ dọc
const laPhongTH = fam => !!(FONTS[fam || SC.font] || {}).veNet;
const thTan = () => Math.tan(FONTS[SC.font].slant * Math.PI / 180);   // độ nghiêng áp lúc vẽ; hình chữ trong CHU luôn đứng

const TH_KHOANG_CHU = 0.2;   // khoảng giữa hai chữ khi có chữ chưa có hình xen giữa (đơn vị chữ)
/* Khoảng hở khi lia viết, đo giữa mép mực hai chữ (đơn vị chữ, 1 ô li cỡ Thường = 0,5): hai chữ đứng sát nhau như viết liền tay */
const TH_LIA_CONG = 0.16, TH_LIA = 0.16;
const TH_NET_CONG = ["congkin", "conghophai", "conghotrai"];
const TH_KHOANG_TIENG = 0.8; // khoảng giữa hai tiếng: rộng bằng một chữ o
const TH_DY_NANG = -0.5;   // dời ô dấu nặng xuống nửa đơn vị: chấm nằm khoảng 0,25 dưới đường chân
const TH_DAU = { "́": "dausac", "̀": "dauhuyen", "̉": "dauhoi", "̃": "daunga", "̣": "daunang" };
/* Vị trí ngang của âm chính để đặt dấu thanh (đơn vị chữ, tính từ mép trái chữ) */
const TH_TAM_DAU = { a: .4, "ă": .4, "â": .4, e: .38, "ê": .36, i: .28, o: .4, "ô": .4, "ơ": .4, u: .57, "ư": .57, y: .57,
  A: 1.38, "Ă": 1.38, "Â": 1.38, E: 1, "Ê": 1, I: .55, O: 1, "Ô": 1, "Ơ": 1, U: 1.17, "Ư": 1.17, Y: 1.17 };

/* Dời một đường (danh sách lệnh M/L/C) đi (dx, dy) */
function thDoi(d, dx, dy) {
  return d.map(g => g[0] === "C" ? ["C", g[1] + dx, g[2] + dy, g[3] + dx, g[4] + dy, g[5] + dx, g[6] + dy] : [g[0], g[1] + dx, g[2] + dy]);
}
const thDoDai = d => { const p = samplePath(d); let t = 0; for (let i = 1; i < p.length; i++) t += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return t; };
function thDinh(nets) { let t = 0; for (const n of nets) for (const g of n.d) for (let i = 2; i < g.length; i += 2) t = Math.max(t, g[i]); return t; }

/* Hình một chữ (đã ghép dấu thanh), tính theo đơn vị chữ, mép trái chữ ở x = 0. Không có hình thì trả null. */
const _thHinh = new Map();
function hinhChuTH(ch) {
  if (_thHinh.has(ch)) return _thHinh.get(ch);
  let kq = null;
  const tach = ch.normalize("NFD");
  let dau = null, goc = "", soDau = 0;
  for (const c of tach) { if (TH_DAU[c]) { dau = TH_DAU[c]; soDau++; } else goc += c; }
  goc = goc.normalize("NFC");
  /* Dấu thanh chỉ đặt trên nguyên âm, mỗi chữ một dấu */
  const mau = soDau > 1 || (dau && !/^[aăâeêioôơuưyAĂÂEÊIOÔƠUƯY]$/.test(goc)) ? null : SC.CHU && SC.CHU[goc];
  if (mau) {
    const R = SC.NET_RIENG, doi = R && R.doiNet[goc];
    let nets = mau.cach[0].net.map((n, so) => { const d = doi && doi[so] ? thDoi(n.d, ...doi[so]) : n.d, o = { d, dau: !!n.dau, lien: !!n.lien, loai: n.loai }; return SC.dam ? { ...o, goc, so, dai: thDoDai(d), lech: 0 } : o; });
    if (dau) {
      if (goc === "i" && dau !== "daunang") nets = nets.filter(n => n.loai !== "cham");   // ì, í, ỉ, ĩ: dấu thanh thay cho chấm; ị vẫn giữ chấm
      const nd = R && R.dau[dau] ? { d: R.dau[dau] } : SC.STROKES[dau], tam = TH_TAM_DAU[goc] ?? mau.rong / 2;
      let dx = 0, dy = dau === "daunang" ? TH_DY_NANG : thDinh(nets) + 0.1;
      if (R) {   /* chữ hai dấu chồng: dấu thanh sát mũ, trăng hơn; ỵ: dấu nặng tránh nét khuyết */
        const phu = dau !== "daunang" && nets.find(n => n.dau && R.dyChong[n.loai]); if (phu) dy += R.dyChong[phu.loai][dau] ?? R.dyChong[phu.loai].macDinh;
        const dd = R.doiDau[goc] && R.doiDau[goc][dau]; if (dd) { dx = dd[0]; dy += dd[1]; }
      }
      nets = nets.concat([{ d: thDoi(nd.d, tam - 0.25 + dx, dy), dau: true, lien: false, loai: dau, ...(SC.dam ? { goc, so: -1 } : {}) }]);
    }
    kq = { rong: mau.rong, nets };
  }
  _thHinh.set(ch, kq);
  return kq;
}

/* Dàn một chuỗi: vị trí mép trái từng chữ (đơn vị chữ) và tổng bề rộng. Chữ chưa có hình được ghi vào TH_THIEU. */
const TH_THIEU = new Set();
const TH_DAU_CAU = ".,;:!?-–()\"'…";   // dấu câu: vẽ bằng phông giao diện, không có đường tâm nét
const TH_RONG_DAU_CAU = 0.35;
let _thBaoThieu = 0;
function baoThieuTH(ch) {
  if (TH_THIEU.has(ch) || (typeof exporting !== "undefined" && exporting)) return;
  TH_THIEU.add(ch);
  /* Báo một lần sau khi vẽ xong (không báo lúc đang xuất PDF chạy ngầm) */
  if (typeof toast === "function" && typeof document !== "undefined" && !(typeof exporting !== "undefined" && exporting)) {
    clearTimeout(_thBaoThieu);
    _thBaoThieu = setTimeout(() => toast(`Kiểu ${SCRIPT === "th" ? "Sao Mai" : SC.name} chưa có hình cho: ${[...TH_THIEU].join(" ")}. Các chữ này được bỏ qua.`), 400);
  }
}
/* ================== NỐI CHỮ TRONG MỘT TIẾNG ==================
   Nét nối là đuôi chữ trước kéo dài, vươn một cung thẳng tới chữ sau, không phải một đường vẽ chen vào giữa:
   - Nối liền: chữ trước kết thúc bằng nét móc, nét thắt (b, v), nét khuyết dưới (g, y) hay nét cong hở (c, e, ê, x); chữ sau
     mở đầu bằng nét hất, nét khuyết trên, nét móc xuôi hoặc là e, ê. Bỏ đoạn hất cuối của chữ trước và đoạn đưa viết vào
     của chữ sau, thay cả hai bằng một cung duy nhất, tiếp tuyến ở hai đầu và không đổi chiều cong.
   - Lia viết: sau o, ô, ơ, s, q, trước nét cong (a, c, d, g, o, q), với chữ số và phần lớn chữ hoa. Không có nét nối, hai chữ đặt sát nhau.
   Quy tắc và cách dựng: phiếu nghiên cứu G-44 (ngoài repo). */
const TH_NOI_SAT = 0.02;     // hai điểm gần hơn mức này thì coi như liền, không vẽ nét nối
const TH_LIA_CAO = 0.1;     // lia sau b, v: nét thắt ở trên đã vươn sẵn sang phải
const TH_LIA_HOA = 0.2;     // lia sau chữ hoa, đo trong dải thân chữ thường
const thSo = ch => /^[0-9]$/.test(ch);
const thGoc = ch => ch.normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC");
/* Nhóm nối của chữ trước và chữ sau; không thuộc nhóm nào thì lia viết */
function thNhomTruoc(g) {
  return /^[aăâdđhiklmnprtuưKMRUƯLX]$/.test(g) ? "moc" : /^[bvw]$/.test(g) ? "that" : /^[gyjGYJ]$/.test(g) ? "khuyet" : /^[ceêx]$/.test(g) ? "cong" : "";
}
function thNhomSau(g) {
  return /^[iturpyưjw]$/.test(g) ? "hat" : /^[hklbf]$/.test(g) ? "khuyet" : /^[nmv]$/.test(g) ? "moc" : /^[eê]$/.test(g) ? "e" : "";
}
/* Khoảng ngang và độ dốc khi tới nơi (cot góc) của cung nối; "" là lia viết. Điểm tính: đầu nét của chữ sau sau khi cắt */
const TH_NOI = {
  moc:    { hat: [0.42, 0.287], khuyet: [0.5, 0.304], moc: [0.26, 0.25], e: [0.49, 1.152] },
  that:   { hat: [0.5, 0.9], e: [0.9, 0] },
  khuyet: { hat: [0.3, 0.34], khuyet: [0.28, 0.304], moc: [0.12, 0.25], e: [0.36, 0] },
  cong:   { hat: [0.28, 0.3], khuyet: [0.26, 0.304], moc: [0.155, 0.25], e: [0.49, 1.152] }
};
function thDonVi(v) { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
/* Điểm đặt viết, điểm dừng viết và hướng nét tại hai điểm đó (bỏ qua dấu phụ, dấu thanh) */
const _thDC = new Map();
/* Các nét của thân chữ: bỏ dấu phụ, dấu thanh và nét gạch ngang viết sau cùng (t, đ) */
function thThan(h) {
  const ns = h.nets.filter(n => !n.dau), c = ns[ns.length - 1];
  return ns.length > 1 && c.loai === "ngang" && !c.lien ? ns.slice(0, -1) : ns;
}
function thDauCuoi(h) {
  if (_thDC.has(h)) return _thDC.get(h);
  const ns = thThan(h);
  const d0 = ns[0].d, dn = ns[ns.length - 1].d;
  const dat = [d0[0][1], d0[0][2]], g1 = d0[1];
  const tiep = g1 ? [g1[1], g1[2]] : [dat[0] + 1, dat[1]];
  const gl = dn[dn.length - 1], dung = [gl[gl.length - 2], gl[gl.length - 1]];
  let truoc;
  if (gl[0] === "C") truoc = [gl[3], gl[4]];
  else { const gp = dn[dn.length - 2]; truoc = gp ? [gp[gp.length - 2], gp[gp.length - 1]] : [dung[0] - 1, dung[1]]; }
  const kq = { dat, huongDat: thDonVi([tiep[0] - dat[0], tiep[1] - dat[1]]), dung, huongDung: thDonVi([dung[0] - truoc[0], dung[1] - truoc[1]]) };
  _thDC.set(h, kq);
  return kq;
}
/* Hai chữ có nối liền được không */
function thNoiDuoc(a, b) {
  const t = TH_NOI[thNhomTruoc(thGoc(a.ch))];
  return !!(t && t[thNhomSau(thGoc(b.ch))]);
}
/* Chia đoạn cong đầu của một đường tại t, giữ phần sau (de Casteljau) */
const thLerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function thBoDoanDau(d, t) {
  const g = d[1], A = [d[0][1], d[0][2]], B = [g[1], g[2]], C = [g[3], g[4]], D = [g[5], g[6]];
  const bc = thLerp(B, C, t), cd = thLerp(C, D, t), ab = thLerp(A, B, t), bcd = thLerp(bc, cd, t), q = thLerp(thLerp(ab, bc, t), bcd, t);
  return [["M", ...q], ["C", ...bcd, ...cd, ...D], ...d.slice(2)];
}
/* Chữ sau, đã bỏ đoạn đưa viết vào: nét hất, đoạn lên của nét khuyết trên, đoạn đầu chữ e. `cao`: chữ trước đưa tới từ trên cao (b, v, y) */
/* Nét đã cắt phần đầu: nhớ độ dài bị cắt (lech) để độ đậm vẫn tính theo vị trí trên nét gốc */
const thBot = (n, d) => n.dai ? { ...n, d, lech: n.lech + Math.max(0, thDoDai(n.d) - thDoDai(d)) } : { ...n, d };
const _thCat = new Map();
function thCatDau(h, nhom, cao) {
  const k = nhom + (cao ? 1 : 0); let m = _thCat.get(h); if (!m) _thCat.set(h, m = {});
  if (m[k]) return m[k];
  const [n0, ...con] = h.nets; let nets = h.nets;
  if (nhom === "hat" && con[0] && con[0].lien) nets = [{ ...con[0], lien: false }, ...con.slice(1)];
  else if (nhom === "khuyet") nets = [thBot(n0, thBoDoanDau(n0.d, 0.23)), ...con];
  else if (nhom === "e") nets = [thBot(n0, cao ? [["M", n0.d[1][5], n0.d[1][6]], ...n0.d.slice(2)] : thBoDoanDau(n0.d, 0.2)), ...con];
  return m[k] = nets === h.nets ? h : { ...h, nets };
}
/* Chữ trước, đã bỏ đoạn cong cuối (đoạn hất của nét móc, đuôi nét thắt) */
const _thCatC = new Map();
function thCatCuoi(h) {
  if (_thCatC.has(h)) return _thCatC.get(h);
  const ns = thThan(h), net = ns[ns.length - 1], kq = net.d.length > 2 ? { ...h, nets: h.nets.map(n => n === net ? { ...n, d: n.d.slice(0, -1) } : n) } : h;
  _thCatC.set(h, kq);
  return kq;
}
/* Mép mực trái, phải của thân chữ (bỏ dấu) và chữ có mở đầu, kết thúc bằng nét cong không */
const _thMep = new Map();
function thMepMuc(h) {
  if (_thMep.has(h)) return _thMep.get(h);
  const ns = h.nets.filter(n => !n.dau); let trai = 1e9, phai = -1e9;
  for (const n of ns) {
    let p = null;
    for (const g of n.d) {
      if (g[0] === "C") for (let t = 0.1; t <= 1.001; t += 0.1) { const s = 1 - t, x = s * s * s * p[0] + 3 * s * s * t * g[1] + 3 * s * t * t * g[3] + t * t * t * g[5]; trai = Math.min(trai, x); phai = Math.max(phai, x); }
      const q = [g[g.length - 2], g[g.length - 1]]; trai = Math.min(trai, q[0]); phai = Math.max(phai, q[0]); p = q;
    }
  }
  const kq = { trai, phai, congDau: TH_NET_CONG.includes(ns[0].loai), congCuoi: TH_NET_CONG.includes(ns[ns.length - 1].loai) };
  _thMep.set(h, kq);
  return kq;
}
/* Điểm mực của cả chữ (gồm dấu): dùng khi lia sau chữ hoa, vì chữ hoa có nét vươn cao hay râu che chữ sau */
const _thDiem = new Map();
function thDiemMuc(h) {
  if (!_thDiem.has(h)) _thDiem.set(h, h.nets.flatMap(n => samplePath(n.d)));
  return _thDiem.get(h);
}
/* Vị trí chữ thường sau chữ hoa: thân chữ thường cách thân chữ hoa TH_LIA_HOA, mọi chỗ ngang nhau cách ít nhất 0,22 */
function thSauHoa(a, b) {
  const A = thDiemMuc(a), B = thDiemMuc(b); let m = -1e9;
  for (const p of A) if (p[1] >= -0.1 && p[1] <= 1.25) m = Math.max(m, p[0] + TH_LIA_HOA - thMepMuc(b).trai);
  for (const p of A) for (const q of B) if (Math.abs(p[1] - q[1]) < 0.15) m = Math.max(m, p[0] + 0.22 - q[0]);
  return m;
}
/* Đặt chữ sau `c` vào cạnh chữ trước và trả về cung nối */
function thNoi(truoc, c) {
  const gA = thGoc(truoc.ch), gB = thGoc(c.ch), nA = thNhomTruoc(gA), nB = thNhomSau(gB), cu = thDauCuoi(truoc.h).dung;
  let [dx, cot] = TH_NOI[nA][nB];
  c.h = thCatDau(c.h, nB, nA === "that" || nA === "khuyet");
  if (nA === "moc" || nA === "that" || (nA === "cong" && nB === "e")) truoc.h = thCatCuoi(truoc.h);
  const A = thDauCuoi(truoc.h), B = thDauCuoi(c.h);
  if (nA === "moc" && /\p{Lu}/u.test(gA)) dx += Math.max(0, cu[0] - A.dung[0] - 0.12);   // chữ hoa có đuôi móc dài hơn chữ thường
  if (gB === "r") dx += nA === "that" ? 0.06 : 0.04;
  if (gA === "c") dx = { hat: 0.42, khuyet: 0.42, moc: 0.22, e: 0.58 }[nB];
  if (gB === "t" && (gA === "ư" || gA === "t")) dx += 0.08;   // râu ư, nét ngang chữ t đứng trước
  const P = [truoc.x + A.dung[0], A.dung[1]], X = [P[0] + dx, B.dat[1]];
  c.x = X[0] - B.dat[0];
  let P1, P2; const [ux, uy] = A.huongDung;
  if (nA === "that") {   /* cung võng: xuống rồi lên */
    if (nB === "e") { P1 = [P[0] + 0.25, P[1] - 0.33]; P2 = [X[0], 0.34]; }
    else { P1 = [P[0] + 0.12, P[1] - 0.16]; P2 = gB === "r" ? [X[0] - 0.04, X[1] - 0.22] : [X[0] - 0.16, X[1] - 0.18]; }
  } else if (nA === "khuyet" && nB === "e") {   /* y, g sang e, ê: vươn tới lưng trên của e rồi vòng lên */
    P1 = [P[0] + ux * 0.18, P[1] + uy * 0.18]; P2 = [X[0], X[1] - 0.18];
  } else {   /* giao điểm hai tiếp tuyến cho một cung không đổi chiều cong */
    const t = ((X[0] - P[0]) - (X[1] - P[1]) * cot) / (ux - uy * cot), q = [P[0] + ux * t, P[1] + uy * t];
    P1 = thLerp(P, q, 0.65); P2 = thLerp(X, q, 0.65);
  }
  return { d: [["M", ...P], ["C", ...P1, ...P2, ...X]] };
}
/* Đặt chữ sau khi lia viết: đo khoảng hở giữa mép mực hai chữ */
function thLia(truoc, c) {
  if (thSo(truoc.ch) && thSo(c.ch)) return truoc.x + thMepMuc(truoc.h).phai + (thMepMuc(truoc.h).congCuoi && thMepMuc(c.h).congDau ? 0.25 : 0.33) - thMepMuc(c.h).trai;   // chữ số đứng rời nhau
  const g = thGoc(truoc.ch), A = thMepMuc(truoc.h), B = thMepMuc(c.h);
  if (/\p{Lu}/u.test(g)) return truoc.x + thSauHoa(truoc.h, c.h);
  /* Râu chữ ơ, ư vươn ra ngoài thân, hai đuôi chữ x mở ra hai phía: chừa thêm */
  const ho = thNhomTruoc(g) === "that" ? TH_LIA_CAO + (thNhomSau(thGoc(c.ch)) === "moc" ? 0.04 : 0) : (A.congCuoi && B.congDau ? TH_LIA_CONG : TH_LIA) + ({ "ơ": thGoc(c.ch) === "t" ? 0.16 : 0.12, "ư": 0.04, x: 0.03 }[g] || 0);
  return truoc.x + A.phai + ho - B.trai;
}
const _thDan = new Map();
function danChuoiTH(s) {
  s = String(s ?? "");
  if (_thDan.has(s)) return _thDan.get(s);
  const kq = danChuoiTH0(s);
  if (_thDan.size > 300) _thDan.delete(_thDan.keys().next().value);
  _thDan.set(s, kq);
  return kq;
}
function danChuoiTH0(s) {
  const o = [], noi = []; let x = 0, truoc = null;
  for (const ch of String(s ?? "").normalize("NFC")) {
    if (ch === "\r") continue;
    if (ch === " " || ch === "\u00A0" || ch === "\t" || ch === "\n") { x += TH_KHOANG_TIENG; truoc = null; continue; }
    if (TH_DAU_CAU.includes(ch)) { o.push({ ch, x, h: null, dauCau: true }); x += TH_RONG_DAU_CAU; truoc = null; continue; }
    const h = hinhChuTH(ch);
    if (!h) { baoThieuTH(ch); if (truoc) x += TH_KHOANG_CHU; truoc = null; continue; }
    const c = { ch, x, h };
    if (truoc) {
      if (thNoiDuoc(truoc, c)) noi.push({ ...thNoi(truoc, c), tu: o.length - 1, den: o.length });
      else c.x = thLia(truoc, c);
    }
    o.push(c); x = c.x + c.h.rong; truoc = c;
  }
  return { chu: o, noi, rong: x };
}
function doRongTH(s) { return danChuoiTH(s).rong; }
/* Chữ ở vị trí xu (đơn vị chữ) trong chuỗi: hai chữ kề nhau trong một tiếng chia ranh ở giữa; ngoài chữ chừa 0,15 */
function chuTaiTH(s, xu) {
  const cs = danChuoiTH(s).chu.filter(c => !c.dauCau);
  for (let i = 0; i < cs.length; i++) {
    const c = cs[i], p = c.x + c.h.rong, t = cs[i - 1], n = cs[i + 1];
    const cungTieng = (a, b2) => b2.x - (a.x + a.h.rong) < TH_KHOANG_TIENG / 2;
    const trai = t && cungTieng(t, c) ? (t.x + t.h.rong + c.x) / 2 : c.x - 0.15;
    const phai = n && cungTieng(c, n) ? (p + n.x) / 2 : p + 0.15;
    if (xu >= trai && xu < phai) return c;
  }
  return null;
}

/* Vẽ một đường tâm nét lên ctx: gốc chữ ở (x0, b), mỗi đơn vị chữ = xh điểm ảnh, y hướng lên */
function veDuongTH(ctx, d, x0, b, xh) {
  const t = thTan() * xh;
  ctx.beginPath();
  for (const g of d) {
    if (g[0] === "M") ctx.moveTo(x0 + g[1] * xh + g[2] * t, b - g[2] * xh);
    else if (g[0] === "L") ctx.lineTo(x0 + g[1] * xh + g[2] * t, b - g[2] * xh);
    else ctx.bezierCurveTo(x0 + g[1] * xh + g[2] * t, b - g[2] * xh, x0 + g[3] * xh + g[4] * t, b - g[4] * xh, x0 + g[5] * xh + g[6] * t, b - g[6] * xh);
  }
  ctx.stroke();
}
const thNgan = d => d.length === 2 && d[1][0] === "L" && Math.hypot(d[1][1] - d[0][1], d[1][2] - d[0][2]) < .06;   // chấm (VD chấm chữ i)
/* Kiểu vẽ: nét liền cho chữ mẫu; nét đứt cho dòng Tô */
function datNetTH(ctx, xh, color, dut) {
  ctx.strokeStyle = color; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.lineWidth = dut ? Math.max(1.6, xh * .07) : Math.max(2, xh * .085);
  ctx.setLineDash(dut ? [Math.max(3, xh * .16), Math.max(3, xh * .12)] : []);
}
/* Chữ Việt thanh đậm: dấu đóng (. , ; : ! ? ) " …) đứng ngay sau chữ thì nới khỏi đuôi chữ */
function dauCauLech(c, s) {
  if (!/[.,;:!?)"'…]/.test(c.ch)) return 0;
  const ds = danChuoiTH(s).chu, i = ds.indexOf(c), tr = i > 0 ? ds[i - 1] : null;
  return tr && tr.h && c.x - tr.x - tr.h.rong < .01 ? .12 : 0;
}
function veChuoiTH(ctx, s, x, b, xh, color, dut) {
  if (SC.dam) {   /* thanh đậm: tô đường viền; dòng Tô dùng cùng hình, chỉ nhạt màu */
    VD.to(ctx, s, x, b, xh, color); const t = thTan();
    if (/[.,;:!?\-–()"'…]/.test(s)) for (const c of danChuoiTH(s).chu) if (c.dauCau) { const sat = dauCauLech(c, s);
      ctx.save(); ctx.setLineDash([]); ctx.fillStyle = color; ctx.font = `600 ${xh * .9}px 'QS',sans-serif`; ctx.textBaseline = "alphabetic"; if (t) ctx.transform(1, 0, -t, 1, t * b, 0); ctx.fillText(c.ch, x + (c.x + sat) * xh, b); ctx.restore(); }
    return;
  }
  ctx.save(); datNetTH(ctx, xh, color, dut);
  const dan = danChuoiTH(s);
  for (const c of dan.chu) if (c.dauCau) {
    ctx.save(); ctx.setLineDash([]); ctx.fillStyle = color; ctx.font = `600 ${xh * .9}px 'QS',sans-serif`; ctx.textBaseline = "alphabetic"; ctx.fillText(c.ch, x + c.x * xh, b); ctx.restore();
  } else for (const n of c.h.nets) {
    if (dut && thNgan(n.d)) { ctx.setLineDash([]); veDuongTH(ctx, n.d, x + c.x * xh, b, xh); ctx.setLineDash([Math.max(3, xh * .16), Math.max(3, xh * .12)]); }
    else veDuongTH(ctx, n.d, x + c.x * xh, b, xh);
  }
  for (const n of dan.noi) veDuongTH(ctx, n.d, x, b, xh);
  ctx.restore();
}
/* Nét cơ bản; riêng dấu thanh khi tập riêng thì đặt ở chỗ dấu nằm trên chữ (cao hơn thân chữ), dấu nặng dưới đường chân */
function duongNetCoBanTH(kind) {
  const st = SC.STROKES[kind]; if (!st) return null;
  const d = st.dau && SC.NET_RIENG && SC.NET_RIENG.dau[kind] || st.d;   // Chữ Việt thanh đậm: dấu sắc, huyền ngắn hơn
  return st.dau ? thDoi(d, 0, kind === "daunang" ? TH_DY_NANG : 1.1) : d;
}
function veNetCoBanTH(ctx, kind, x, b, xh, color, dut) {
  const d = duongNetCoBanTH(kind); if (!d) return;
  if (SC.dam) return VD.to(ctx, kind, x, b, xh, color, true);
  ctx.save(); datNetTH(ctx, xh, color, dut); veDuongTH(ctx, d, x, b, xh); ctx.restore();
}
function muiTenChuoiTH(ctx, s, x, b, xh) {
  for (const c of danChuoiTH(s).chu) if (!c.dauCau && DUCTUS[c.ch]) drawGuide(ctx, c.ch, x + c.x * xh, b, xh, themeName() === "dark");
}

/* ================== LƯỚI 4 Ô LI CỦA TIỂU HỌC ==================
   1 ô li = thân chữ / CO (cỡ Thường: CO = 2, nửa thân chữ; cỡ Nhỏ: CO = 1, bằng thân chữ). Nhờ vậy ô li của hai cỡ
   bằng nhau, chữ cỡ Nhỏ bằng nửa chữ cỡ Thường, giống vở thật.
   Mỗi dòng tập chiếm: cỡ Thường 8 ô li (5 trên đường chân, 3 dưới), cỡ Nhỏ 4 ô li (2,5 trên, 1,5 dưới), các dòng nối liền nhau.
   Đường kẻ ngang đậm cách nhau 4 ô li (một dòng vở), đường chân chữ luôn là đường đậm. */
const TH_O_LI_MM = 2;   // 1 ô li in ra = 2 mm
function thCo(z) { return (SC.CO && SC.CO[z]) || 2; }
/* Cỡ của bài đang mở (dùng cho bảng Xem, Xem viết chậm, Tự tô); hai kiểu chữ kia trả undefined */
function thCoBaiDangMo() { return TH_LA() && typeof cur !== "undefined" && LESSONS[cur.li] ? thCo(LESSONS[cur.li].z) : undefined; }
/* Bài có chữ hoa: chữ hoa cao 5 ô li, dấu mũ và dấu thanh trên chữ hoa lên tới khoảng 7 ô li, G, Y xuống 3 ô li,
   nên mỗi dòng chừa 8 ô li trên đường chân (cỡ Nhỏ: 4) và 4 ô li dưới; bước dòng vẫn là bội của 4 ô li để đường chân luôn ở đường kẻ đậm */
function thDongOLi(co, hoa) { return hoa ? (co === 1 ? { tren: 4, cao: 8 } : { tren: 8, cao: 12 }) : co === 1 ? { tren: 2.5, cao: 4 } : { tren: 5, cao: 8 }; }
/* Bài (hay nội dung tự gõ) có chữ hoa không */
const thCoHoa = l => TH_LA() && !!l && (l.id === "free" ? [["pair", store.get("custom", "")]] : l.rows || []).some(r => typeof r[1] === "string" && /\p{Lu}/u.test(r[1]));
/* Tâm dải dòng tính từ đường chân lên (điểm ảnh): dùng để gán nét viết, chọn dòng; dòng thường của Tiểu học là 0,5 thân chữ */
const thTamDong = (up, unit, fs) => (2 * up * fs - unit) / 2;
/* Khoảng cách hai dòng tập và vị trí đường chân trong dòng, tính theo thân chữ (đơn vị chữ) */
function thBuocDong(co, hoa) { const d = thDongOLi(co, hoa); return { unit: d.cao / co, up: d.tren / co }; }
/* vien: { dau, cuoi } cho biết dòng này là dòng đầu hay dòng cuối của trang (khung đơn lẻ: cả hai). */
function guidesTH(ctx, b, m, gx0, gx1, vien) {
  const co = m.co || 2, ly = m.xh / co, d = thDongOLi(co, m.hoa), dau = !vien || vien.dau, cuoi = !vien || vien.cuoi;
  /* Cỡ Nhỏ: mép dòng rơi giữa ô li, nên ở mép trang thêm nửa ô li cho lưới đóng khung tròn ô */
  const them = co === 1 && !m.hoa ? 0.5 : 0;
  const top = b - (d.tren + (dau ? them : 0)) * ly, bot = b + (d.cao - d.tren + (cuoi ? them : 0)) * ly;
  const kMin = Math.ceil((b - bot) / ly - 1e-9), kMax = Math.floor((b - top) / ly + 1e-9) - (dau ? 0 : (Math.abs((b - top) / ly % 1) < 1e-9 ? 1 : 0));
  if (S.xBand && T.xBand) { ctx.fillStyle = T.xBand; ctx.fillRect(gx0, b - m.xh, gx1 - gx0, m.xh); }
  /* Đường kẻ dọc; chữ nghiêng thì kẻ xiên theo độ nghiêng, tính từ một gốc chung (y = 0) nên các dòng liền nhau nối thẳng */
  const keDoc = buoc => {
    const p = ly * buoc, n = m.tan || 0;
    if (!n) { for (let x = gx0; x <= gx1 + .01; x += p) { ctx.moveTo(x, top); ctx.lineTo(x, bot); } return; }
    for (let k = Math.ceil(top * n / p - 1e-9); k * p - top * n <= gx1 - gx0 + (bot - top) * n; k++) {
      const g = gx0 + k * p; let y0 = Math.max(top, (g - gx1) / n), y1 = Math.min(bot, (g - gx0) / n);
      if (y1 - y0 > .01) { ctx.moveTo(g - y0 * n, y0); ctx.lineTo(g - y1 * n, y1); }
    }
  };
  ctx.save(); ctx.setLineDash([]);
  ctx.strokeStyle = T.slant; ctx.lineWidth = 0.85; ctx.beginPath();
  keDoc(1);
  for (let k = kMin; k <= kMax; k++) { if (k % 4 === 0) continue; const y = b - k * ly; ctx.moveTo(gx0, y); ctx.lineTo(gx1, y); }
  ctx.stroke();
  ctx.strokeStyle = T.asc; ctx.lineWidth = 1.05; ctx.beginPath();
  keDoc(4);
  ctx.stroke();
  ctx.strokeStyle = T.base; ctx.lineWidth = 1.6; ctx.beginPath();
  for (let k = kMin; k <= kMax; k++) { if (k % 4 !== 0) continue; const y = b - k * ly; ctx.moveTo(gx0, y); ctx.lineTo(gx1, y); }
  ctx.stroke(); ctx.restore();
}
/* Số đo chữ cho tập viết PDF: thân chữ tính từ mm thật (1 ô li = 2 mm), không theo cỡ màn hình */
function sizeForTHPdf(l, pxMoiMm) {
  const co = thCo(l.z), xh = TH_O_LI_MM * co * pxMoiMm, F = FONTS[SC.font];
  return { xh, fs: xh, asc: xh * F.asc, desc: xh * F.desc, tan: Math.tan(F.slant * Math.PI / 180), fam: F.fam, F, co, hoa: thCoHoa(l) };
}

/* DUCTUS cho Tiểu học: mỗi nét một lượt, lấy điểm cách đều dọc đường tâm nét (samplePath ở draw.js) */
function thLayDiem(d) {
  const p = samplePath(d), o = [p[0]]; let acc = 0;
  for (let i = 1; i < p.length; i++) { acc += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (acc >= .12 || i === p.length - 1) { o.push(p[i]); acc = 0; } }
  const t = thTan(); return o.map(([a, c]) => [Math.round((a + c * t) * 1000) / 1000, Math.round(c * 1000) / 1000]);
}
function dungDuctusTH() {
  if (!TH_LA()) return;
  const them = (ch, nets) => { DUCTUS[ch] = nets.map(n => ({ r: [thLayDiem(n.d)], s: -1, ...(n.dau ? { mark: 1 } : {}) })); };
  const goc = Object.keys(SC.CHU);
  for (const c of goc) {
    them(c, hinhChuTH(c).nets);
    if (/^[aăâeêioôơuưyAĂÂEÊIOÔƠUƯY]$/.test(c)) for (const dau of Object.keys(TH_DAU)) { const ch = (c + dau).normalize("NFC"); const h = hinhChuTH(ch); if (h) them(ch, h.nets); }
  }
  for (const k of Object.keys(SC.STROKES)) DUCTUS["~" + k] = [{ r: [thLayDiem(duongNetCoBanTH(k))], s: -1 }];
}
dungDuctusTH();
