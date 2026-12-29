/*
  Đổi đa giác khép kín (tọa độ đơn vị font) thành đường viền gồm đường cong Bézier bậc ba
  và đoạn thẳng, bám sát đa giác với ít điểm và có điểm tại mọi cực trị x, y.

  Thuật toán khớp đường cong: Philip J. Schneider,
  "An Algorithm for Automatically Fitting Digitized Curves", Graphics Gems I (1990).

  Cách gọi:
    const { lamCong, doLech } = require('./duong-cong');
    const kq = lamCong(vong, { saiSo: 1.0, gocGay: 40 });
    const lech = doLech(vong, kq);

  Tham số tuyChon (không bắt buộc):
    - saiSo (mặc định 1.0): khoảng cách lớn nhất cho phép từ mọi điểm của đa giác tới đường cong
      (đơn vị font). Nhỏ hơn thì bám sát hơn nhưng sinh nhiều đoạn hơn.
    - gocGay (mặc định 40): góc đổi hướng (độ) tại một đỉnh; lớn hơn ngưỡng này thì coi là góc gãy
      và cắt khúc tại đó, không làm trơn qua.
*/
'use strict';

/* ---------- Phép tính hình học cơ bản ---------- */
const kc2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
const kc = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const tru = (a, b) => [a[0] - b[0], a[1] - b[1]];
const voHuong = (a, b) => a[0] * b[0] + a[1] * b[1];
const bangDiem = (a, b) => a[0] === b[0] && a[1] === b[1];
const lamTron = p => [Math.round(p[0]) || 0, Math.round(p[1]) || 0];
const donVi = v => { const d = Math.hypot(v[0], v[1]); return d > 1e-12 ? [v[0] / d, v[1] / d] : [1, 0]; };

function kc2DiemDoan(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
  if (l2 === 0) return kc2(p, a);
  let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  return (p[0] - (a[0] + t * dx)) ** 2 + (p[1] - (a[1] + t * dy)) ** 2;
}

function tinhBezier(b, t) {
  const s = 1 - t, b0 = s * s * s, b1 = 3 * s * s * t, b2 = 3 * s * t * t, b3 = t * t * t;
  return [
    b0 * b[0][0] + b1 * b[1][0] + b2 * b[2][0] + b3 * b[3][0],
    b0 * b[0][1] + b1 * b[1][1] + b2 * b[2][1] + b3 * b[3][1],
  ];
}

/* ---------- Bước 1: Làm sạch đa giác ---------- */
function lamSach(vong) {
  const a = [];
  for (const p of vong) if (!a.length || kc(p, a[a.length - 1]) >= 0.01) a.push([p[0], p[1]]);
  while (a.length > 1 && kc(a[a.length - 1], a[0]) < 0.01) a.pop();
  if (a.length < 3) return a;
  const b = [a[0]];
  for (let i = 1; i < a.length; i++) {
    if (kc2DiemDoan(a[i], b[b.length - 1], a[(i + 1) % a.length]) >= 1e-4) b.push(a[i]);
  }
  let doi = true;
  while (doi && b.length >= 3) {
    doi = false;
    if (kc2DiemDoan(b[0], b[b.length - 1], b[1]) < 1e-4) { b.shift(); doi = true; }
    else if (kc2DiemDoan(b[b.length - 1], b[b.length - 2], b[0]) < 1e-4) { b.pop(); doi = true; }
  }
  return b;
}

/* ---------- Bước 2: Tìm góc gãy trên vòng đa giác ---------- */
function diemCach(pts, idx, khoang, chieu, kin) {
  const n = pts.length;
  let con = khoang, cur = idx;
  for (let k = 0; k < n - (kin ? 0 : 1); k++) {
    const nxt = kin ? (cur + chieu + n) % n : cur + chieu;
    if (nxt < 0 || nxt >= n) break;
    const p = pts[cur], q = pts[nxt], d = kc(p, q);
    if (d >= con && d > 0) { const t = con / d; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }
    con -= d; cur = nxt;
  }
  return kin ? pts[(idx + chieu + n) % n] : pts[cur];
}

function timGocGay(pts, gocGay) {
  const n = pts.length, s = new Array(n + 1);
  s[0] = 0;
  for (let i = 0; i < n; i++) s[i + 1] = s[i] + kc(pts[i], pts[(i + 1) % n]);
  const chuVi = s[n], buoc = Math.min(3, chuVi / 12);
  if (buoc < 1e-6) return { goc: [], buoc: 0 };

  const ungVien = [];
  for (let i = 0; i < n; i++) {
    const vVao = tru(pts[i], diemCach(pts, i, buoc, -1, true));
    const vRa = tru(diemCach(pts, i, buoc, 1, true), pts[i]);
    const l1 = Math.hypot(vVao[0], vVao[1]), l2 = Math.hypot(vRa[0], vRa[1]);
    if (l1 < 1e-9 || l2 < 1e-9) continue;
    const goc = Math.acos(Math.max(-1, Math.min(1, voHuong(vVao, vRa) / (l1 * l2)))) * 180 / Math.PI;
    if (goc > gocGay) ungVien.push({ i, goc });
  }
  /* Lọc cực đại cục bộ trong khoảng buoc để mỗi góc gãy chỉ lấy đúng một đỉnh */
  ungVien.sort((a, b) => b.goc - a.goc);
  const chon = [];
  for (const u of ungVien) {
    if (!chon.some(j => { const d = Math.abs(s[u.i] - s[j]); return Math.min(d, chuVi - d) < buoc; })) chon.push(u.i);
  }
  return { goc: chon.sort((a, b) => a - b), buoc };
}

/* ---------- Bước 4: Khớp đường cong Bézier (Schneider 1990) ---------- */
function laDoanThang(d, first, last, saiSo) {
  const a = d[first], b = d[last], s2 = saiSo * saiSo;
  for (let i = first + 1; i < last; i++) if (kc2DiemDoan(d[i], a, b) > s2) return false;
  return true;
}

function thamSoHoa(d, first, last) {
  const n = last - first + 1, u = new Array(n);
  u[0] = 0;
  for (let i = 1; i < n; i++) u[i] = u[i - 1] + kc(d[first + i], d[first + i - 1]);
  const tong = u[n - 1];
  if (tong > 0) { for (let i = 1; i < n - 1; i++) u[i] /= tong; u[n - 1] = 1; }
  else for (let i = 1; i < n; i++) u[i] = i / (n - 1);
  return u;
}

function taoBezier(d, first, last, u, tHat1, tHat2) {
  const v0 = d[first], v3 = d[last], n = last - first + 1;
  let c00 = 0, c01 = 0, c11 = 0, x0 = 0, x1 = 0;
  for (let i = 0; i < n; i++) {
    const t = u[i], s = 1 - t;
    const b0 = s * s * s, b1 = 3 * s * s * t, b2 = 3 * s * t * t, b3 = t * t * t;
    const a1x = tHat1[0] * b1, a1y = tHat1[1] * b1, a2x = tHat2[0] * b2, a2y = tHat2[1] * b2;
    c00 += a1x * a1x + a1y * a1y; c01 += a1x * a2x + a1y * a2y; c11 += a2x * a2x + a2y * a2y;
    const p = d[first + i], b01 = b0 + b1, b23 = b2 + b3;
    const tx = p[0] - (b01 * v0[0] + b23 * v3[0]), ty = p[1] - (b01 * v0[1] + b23 * v3[1]);
    x0 += a1x * tx + a1y * ty; x1 += a2x * tx + a2y * ty;
  }
  const det = c00 * c11 - c01 * c01;
  let aL = 0, aR = 0;
  if (Math.abs(det) > 1e-12) { aL = (x0 * c11 - x1 * c01) / det; aR = (c00 * x1 - c01 * x0) / det; }
  const daiDay = kc(v0, v3), eps = 1e-6 * daiDay;
  if (!Number.isFinite(aL) || !Number.isFinite(aR) || aL <= eps || aR <= eps) aL = aR = daiDay / 3;
  return [
    v0,
    [v0[0] + tHat1[0] * aL, v0[1] + tHat1[1] * aL],
    [v3[0] + tHat2[0] * aR, v3[1] + tHat2[1] * aR],
    v3,
  ];
}

function timSaiSoLonNhat(d, first, last, bez, u) {
  let max2 = 0, viTri = (first + last) >> 1;
  for (let i = first + 1; i < last; i++) {
    const e2 = kc2(tinhBezier(bez, u[i - first]), d[i]);
    if (e2 >= max2) { max2 = e2; viTri = i; }
  }
  return { saiSo: Math.sqrt(max2), viTri };
}

function chinhThamSo(d, first, last, u, bez) {
  const q10 = [3 * (bez[1][0] - bez[0][0]), 3 * (bez[1][1] - bez[0][1])];
  const q11 = [3 * (bez[2][0] - bez[1][0]), 3 * (bez[2][1] - bez[1][1])];
  const q12 = [3 * (bez[3][0] - bez[2][0]), 3 * (bez[3][1] - bez[2][1])];
  const q20 = [2 * (q11[0] - q10[0]), 2 * (q11[1] - q10[1])];
  const q21 = [2 * (q12[0] - q11[0]), 2 * (q12[1] - q11[1])];
  const uMoi = u.slice();
  for (let i = first + 1; i < last; i++) {
    const t = u[i - first], s = 1 - t, p = d[i], q = tinhBezier(bez, t);
    const dx = q[0] - p[0], dy = q[1] - p[1];
    const q1x = s * s * q10[0] + 2 * s * t * q11[0] + t * t * q12[0];
    const q1y = s * s * q10[1] + 2 * s * t * q11[1] + t * t * q12[1];
    const q2x = s * q20[0] + t * q21[0], q2y = s * q20[1] + t * q21[1];
    const mau = q1x * q1x + q1y * q1y + dx * q2x + dy * q2y;
    if (Math.abs(mau) > 1e-12) {
      const tn = t - (dx * q1x + dy * q1y) / mau;
      uMoi[i - first] = tn < 0 ? 0 : tn > 1 ? 1 : tn;
    }
  }
  return uMoi;
}

function tiepTuyenGiua(d, i) {
  const v = tru(d[i + 1], d[i - 1]);
  if (Math.hypot(v[0], v[1]) > 1e-9) return donVi(v);
  const w = tru(d[i + 1], d[i]);
  return Math.hypot(w[0], w[1]) > 1e-9 ? donVi(w) : [1, 0];
}

function khopDeQuy(d, first, last, tHat1, tHat2, saiSo) {
  if (last - first <= 1) return [{ type: 'L', p: d[last] }];
  const day = tru(d[last], d[first]), daiDay = Math.hypot(day[0], day[1]);
  if (daiDay > 1e-6) {
    const h = [day[0] / daiDay, day[1] / daiDay];
    if (voHuong(tHat1, h) > 0.996 && voHuong(tHat2, [-h[0], -h[1]]) > 0.996 &&
        laDoanThang(d, first, last, saiSo * 0.25)) return [{ type: 'L', p: d[last] }];
  }
  let u = thamSoHoa(d, first, last);
  let bez = taoBezier(d, first, last, u, tHat1, tHat2);
  let kq = timSaiSoLonNhat(d, first, last, bez, u);
  if (kq.saiSo <= saiSo) return [{ type: 'C', c1: bez[1], c2: bez[2], p: bez[3] }];

  let cat = kq.viTri, minErr = kq.saiSo;
  if (kq.saiSo < 4 * saiSo) {
    for (let lap = 0; lap < 4; lap++) {
      u = chinhThamSo(d, first, last, u, bez);
      bez = taoBezier(d, first, last, u, tHat1, tHat2);
      kq = timSaiSoLonNhat(d, first, last, bez, u);
      if (kq.saiSo <= saiSo) return [{ type: 'C', c1: bez[1], c2: bez[2], p: bez[3] }];
      if (kq.saiSo < minErr) { minErr = kq.saiSo; cat = kq.viTri; }
    }
  }
  const tGiua = tiepTuyenGiua(d, cat);
  return khopDeQuy(d, first, cat, tHat1, [-tGiua[0], -tGiua[1]], saiSo)
    .concat(khopDeQuy(d, cat, last, tGiua, tHat2, saiSo));
}

function khopKhuc(d, tHat1, tHat2, saiSo) {
  if (d.length <= 2 || laDoanThang(d, 0, d.length - 1, saiSo)) return [{ type: 'L', p: d[d.length - 1] }];
  return khopDeQuy(d, 0, d.length - 1, tHat1, tHat2, saiSo);
}

/* ---------- Bước 5: Thêm điểm ở cực trị x, y ---------- */
function nghiemCucTri1D(p0, p1, p2, p3) {
  const a = -p0 + 3 * p1 - 3 * p2 + p3, b = 2 * (p0 - 2 * p1 + p2), c = p1 - p0, kq = [];
  if (Math.abs(a) < 1e-12) {
    if (Math.abs(b) > 1e-12) { const t = -c / b; if (t > 0.02 && t < 0.98) kq.push(t); }
    return kq;
  }
  const delta = b * b - 4 * a * c;
  if (delta < 0) return kq;
  const can = Math.sqrt(delta), q = -0.5 * (b + (b >= 0 ? can : -can));
  if (Math.abs(q) > 1e-12) {
    const t1 = q / a, t2 = c / q;
    if (t1 > 0.02 && t1 < 0.98) kq.push(t1);
    if (t2 > 0.02 && t2 < 0.98 && Math.abs(t2 - t1) > 1e-9) kq.push(t2);
  }
  return kq;
}

function chiaDeCasteljau(p0, p1, p2, p3, t) {
  const noi = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const p01 = noi(p0, p1), p12 = noi(p1, p2), p23 = noi(p2, p3);
  const p012 = noi(p01, p12), p123 = noi(p12, p23), p0123 = noi(p012, p123);
  return [[p0, p01, p012, p0123], [p0123, p123, p23, p3]];
}

function catTaiCucTri(start, segs, smooth) {
  const raSegs = [], raSmooth = [];
  let cur = start;
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i], sm = smooth[i];
    if (seg.type !== 'C') { raSegs.push(seg); raSmooth.push(sm); cur = seg.p; continue; }
    const ts = [
      ...nghiemCucTri1D(cur[0], seg.c1[0], seg.c2[0], seg.p[0]),
      ...nghiemCucTri1D(cur[1], seg.c1[1], seg.c2[1], seg.p[1]),
    ].sort((x, y) => x - y);
    const loc = [];
    /* Bỏ điểm cắt quá sát đầu mút hay điểm cắt trước (dưới 3 đơn vị): tránh đường cong cực ngắn (Claude thêm khi soát G-69) */
    const bz = [cur, seg.c1, seg.c2, seg.p];
    let truoc = cur;
    for (const t of ts) {
      const q = tinhBezier(bz, t);
      if ((!loc.length || t - loc[loc.length - 1] >= 0.01) && kc(q, truoc) >= 3 && kc(q, seg.p) >= 3) { loc.push(t); truoc = q; }
    }
    let b = [cur, seg.c1, seg.c2, seg.p], tTruoc = 0;
    for (const t of loc) {
      const [trai, phai] = chiaDeCasteljau(b[0], b[1], b[2], b[3], (t - tTruoc) / (1 - tTruoc));
      raSegs.push({ type: 'C', c1: trai[1], c2: trai[2], p: trai[3] });
      raSmooth.push(true);
      b = phai; tTruoc = t;
    }
    raSegs.push({ type: 'C', c1: b[1], c2: b[2], p: b[3] });
    raSmooth.push(sm);
    cur = seg.p;
  }
  return { segs: raSegs, smooth: raSmooth };
}

/* ---------- Bước 6: Kiểm tra trơn ở đoạn thẳng, làm tròn và lọc ---------- */
function huongDoan(p0, seg, oCuoi) {
  if (seg.type === 'L') return donVi(tru(seg.p, p0));
  if (oCuoi) {
    if (kc(seg.p, seg.c2) > 1e-6) return donVi(tru(seg.p, seg.c2));
    if (kc(seg.p, seg.c1) > 1e-6) return donVi(tru(seg.p, seg.c1));
  } else {
    if (kc(seg.c1, p0) > 1e-6) return donVi(tru(seg.c1, p0));
    if (kc(seg.c2, p0) > 1e-6) return donVi(tru(seg.c2, p0));
  }
  return donVi(tru(seg.p, p0));
}

function lamTronVaLoc(start, segs, smooth) {
  const m = segs.length;
  let cur = start;
  for (let i = 0; i < m; i++) {
    const seg = segs[i], nxt = segs[(i + 1) % m];
    if (smooth[i] && (seg.type === 'L' || nxt.type === 'L') &&
        voHuong(huongDoan(cur, seg, true), huongDoan(seg.p, nxt, false)) < 0.966) smooth[i] = false;
    cur = seg.p;
  }
  const s = lamTron(start), raSegs = [], raSmooth = [];
  let dauSmooth = true; cur = s;
  for (let i = 0; i < m; i++) {
    const g = segs[i], sm = smooth[i], p = i === m - 1 ? [s[0], s[1]] : lamTron(g.p);
    if (bangDiem(cur, p)) {
      if (raSmooth.length) raSmooth[raSmooth.length - 1] = raSmooth[raSmooth.length - 1] && sm;
      else dauSmooth = dauSmooth && sm;
      continue;
    }
    if (g.type === 'C') {
      const c1 = lamTron(g.c1), c2 = lamTron(g.c2);
      raSegs.push((bangDiem(c1, cur) && bangDiem(c2, p)) || kc(cur, p) <= 2 ? { type: 'L', p } : { type: 'C', c1, c2, p });   // đường cong dài không quá 2 đơn vị coi là đoạn thẳng
    } else raSegs.push({ type: 'L', p });
    raSmooth.push(sm); cur = p;
  }
  if (raSmooth.length) raSmooth[raSmooth.length - 1] = raSmooth[raSmooth.length - 1] && dauSmooth;
  return { start: s, segs: raSegs, smooth: raSmooth };
}

/* Chèn thêm điểm dọc các cạnh dài (cách nhau không quá khoang) để bước khớp đường cong
   có đủ mẫu trên cạnh thẳng, tránh đường cong phình ra giữa hai điểm thưa (Claude thêm khi soát G-69) */
function chenDiem(pts, khoang) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], d = kc(a, b), m = Math.ceil(d / khoang);
    out.push(a);
    for (let k = 1; k < m; k++) out.push([a[0] + (b[0] - a[0]) * k / m, a[1] + (b[1] - a[1]) * k / m]);
  }
  return out;
}

/* ---------- Hàm xuất: lamCong & doLech ---------- */
function lamCong(vong, tuyChon) {
  const saiSo = tuyChon && tuyChon.saiSo != null ? tuyChon.saiSo : 1.0;
  const gocGay = tuyChon && tuyChon.gocGay != null ? tuyChon.gocGay : 40;
  if (!vong || !vong.length) return { start: [0, 0], segs: [], smooth: [] };
  const sach = lamSach(vong), pts = sach.length < 3 ? sach : chenDiem(sach, 2), n = pts.length;
  if (n < 3) {
    const s = lamTron(pts[0]);
    if (n === 1) return { start: s, segs: [], smooth: [] };
    const p1 = lamTron(pts[1]);
    return bangDiem(s, p1)
      ? { start: s, segs: [], smooth: [] }
      : { start: s, segs: [{ type: 'L', p: p1 }, { type: 'L', p: [s[0], s[1]] }], smooth: [false, false] };
  }
  const { goc, buoc } = timGocGay(pts, gocGay);
  const segs = [], smooth = [];
  let start;
  if (!goc.length) {
    let iMax = 0;
    for (let i = 1; i < n; i++) if (pts[i][1] > pts[iMax][1]) iMax = i;
    start = pts[iMax];
    const khuc = [];
    for (let k = 0; k <= n; k++) khuc.push(pts[(iMax + k) % n]);
    const tChung = donVi(tru(diemCach(pts, iMax, buoc, 1, true), diemCach(pts, iMax, buoc, -1, true)));
    for (const g of khopKhuc(khuc, tChung, [-tChung[0], -tChung[1]], saiSo)) { segs.push(g); smooth.push(true); }
  } else {
    start = pts[goc[0]];
    for (let k = 0; k < goc.length; k++) {
      const iDau = goc[k], iCuoi = goc[(k + 1) % goc.length], khuc = [pts[iDau]];
      for (let j = (iDau + 1) % n; j !== iCuoi; j = (j + 1) % n) khuc.push(pts[j]);
      khuc.push(pts[iCuoi]);
      let dai = 0;
      for (let i = 0; i < khuc.length - 1; i++) dai += kc(khuc[i], khuc[i + 1]);
      const b = Math.min(2, dai * 0.25);
      const t1 = donVi(tru(diemCach(khuc, 0, b, 1, false), khuc[0]));
      const t2 = donVi(tru(diemCach(khuc, khuc.length - 1, b, -1, false), khuc[khuc.length - 1]));
      const ds = khopKhuc(khuc, t1, t2, saiSo);
      for (let i = 0; i < ds.length; i++) { segs.push(ds[i]); smooth.push(i < ds.length - 1); }
    }
  }
  const daCat = catTaiCucTri(start, segs, smooth);
  return lamTronVaLoc(start, daCat.segs, daCat.smooth);
}

function doLech(vong, ketQua) {
  if (!vong || !vong.length) return 0;
  if (!ketQua || !ketQua.start) return Infinity;
  const segs = ketQua.segs || [];
  if (!segs.length) return Math.sqrt(vong.reduce((m, p) => Math.max(m, kc2(p, ketQua.start)), 0));
  const mau = [ketQua.start];
  let cur = ketQua.start;
  for (const g of segs) {
    if (g.type === 'L') mau.push(g.p);
    else { const bez = [cur, g.c1, g.c2, g.p]; for (let k = 1; k <= 50; k++) mau.push(tinhBezier(bez, k / 50)); }
    cur = g.p;
  }
  /* Đo cả hai chiều: điểm đa giác tới đường viền mới, và điểm đường viền mới tới đa giác (bắt chỗ phình) */
  const xa = (ds, vao, kin) => {
    let max2 = 0;
    for (const p of ds) {
      let min2 = Infinity;
      for (let j = 0; j < vao.length - (kin ? 0 : 1); j++) { const d2 = kc2DiemDoan(p, vao[j], vao[(j + 1) % vao.length]); if (d2 < min2) min2 = d2; }
      if (min2 > max2) max2 = min2;
    }
    return max2;
  };
  return Math.sqrt(Math.max(xa(vong, mau, false), xa(mau, vong, true)));
}

module.exports = { lamCong, doLech };
