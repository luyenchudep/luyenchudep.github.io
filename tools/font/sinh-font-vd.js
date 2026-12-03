/*
  Sinh họ font thanh đậm Lan Giao (Regular, Italic, Bold) và họ nét đứt để tô Lan Giao Net Dut
  (Regular, Italic) từ bộ vẽ thanh đậm của app (src/engine/vd-render.js).

  Cách chạy (từ thư mục gốc của repo):
    npm install --prefix tools/font
    node tools/font/sinh-font-vd.js

  Kết quả (ghi vào thư mục font/):
    - LanGiao-Regular.ttf        (đứng 0 độ, thanh đậm chuẩn)
    - LanGiao-Italic.ttf         (nghiêng 15 độ qua phải, thanh đậm chuẩn)
    - LanGiao-Bold.ttf           (đứng 0 độ, tăng bề dày W_MAX = 0,21 và W_MIN = 0,05 trong bộ nhớ khi nạp vd-render.js)
    - LanGiaoNetDut-Regular.ttf  (nét đứt thanh đậm để tô, đứng 0 độ)
    - LanGiaoNetDut-Italic.ttf   (nét đứt thanh đậm để tô, nghiêng 15 độ qua phải)

  Mỗi chữ nét liền lấy đường viền từ VD.vien(một chữ); mỗi chữ nét đứt trích điểm và bề rộng dọc đường tâm
  từ các hàm nội bộ của vd-render.js (mở thêm khi nạp trong bộ nhớ, không sửa file), nhân bề rộng với 0,75,
  cắt thành các đoạn dài 0,17, hở 0,11 với hai đầu bo tròn và giữ nguyên chấm tròn cho chấm i, j, dấu nặng.
  Tất cả vòng đa giác được gộp bằng Clipper (NonZero) và chuẩn hóa chiều vòng theo quy ước TrueType.
  Chữ rời, chưa nối; dấu thanh ghép sẵn bằng chính bộ ghép chữ của app và bảng GSUB ccmp cho Unicode tổ hợp.
*/
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const opentype = require('opentype.js');
const ClipperLib = require('clipper-lib');

/* ---------- Tên họ font ---------- */
const TEN_HO = 'Lan Giao';
const PS_HO = 'LanGiao';
const TEN_HO_DUT = 'Lan Giao Net Dut';
const PS_HO_DUT = 'LanGiaoNetDut';

/* ---------- Thông số chung (đồng nhất với font Sao Mai Tập Viết) ---------- */
const EM = 1000, U = 320;                  // 1 đơn vị chữ (thân chữ thường) = 320 trên 1000
const BEN = 0.14;                          // lề trái, phải mỗi chữ (đơn vị chữ)
const TL = 16;                             // nhân tọa độ (đơn vị font) cho Clipper làm việc với số nguyên
const PHIEN_BAN = '0.10';
const GOC_NGHIENG = 15;                    // góc nghiêng qua phải của bản Italic (độ)
const CARET_RUN_15 = Math.round(EM * Math.tan(GOC_NGHIENG * Math.PI / 180)); // 268 trên 1000
const NET_DUT = 0.17;                      // chiều dài mỗi đoạn nét đứt (đơn vị chữ, như Sao Mai)
const HO_DUT = 0.11;                       // khoảng hở giữa hai đoạn nét đứt (đơn vị chữ, như Sao Mai)
const HE_SO_DUT = 0.75;                    // hệ số nhân bề rộng thanh đậm cho bản nét đứt
const DUT_TOI_THIEU = 0.05;                 // bề rộng nhỏ nhất của nét đứt: nét lên mảnh vẫn thấy rõ khi in nhỏ
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

const GOC = path.resolve(__dirname, '..', '..');
const doc = f => fs.readFileSync(path.join(GOC, f), 'utf8').replace(/\r\n/g, '\n');

/* ---------- Tách riêng hàm samplePath từ src/engine/draw.js ---------- */
function tachHamSamplePath(ma) {
  const m = /^function samplePath\b/m.exec(ma);
  if (!m) throw new Error('Không tìm thấy hàm samplePath trong src/engine/draw.js.');
  const batDau = m.index;
  const mo = ma.indexOf('{', batDau);
  if (mo === -1) throw new Error('Cú pháp hàm samplePath không hợp lệ trong src/engine/draw.js.');
  let sau = 0, chuoi = null, thoat = false;
  for (let i = mo; i < ma.length; i++) {
    const c = ma[i];
    if (chuoi) {
      if (thoat) { thoat = false; continue; }
      if (c === '\\') { thoat = true; continue; }
      if (c === chuoi) chuoi = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { chuoi = c; continue; }
    if (c === '/' && ma[i + 1] === '/') {
      const xuong = ma.indexOf('\n', i + 2);
      if (xuong === -1) break;
      i = xuong;
      continue;
    }
    if (c === '/' && ma[i + 1] === '*') {
      const dong = ma.indexOf('*/', i + 2);
      if (dong === -1) break;
      i = dong + 1;
      continue;
    }
    if (c === '{') sau++;
    else if (c === '}') {
      sau--;
      if (sau === 0) return ma.slice(batDau, i + 1);
    }
  }
  throw new Error('Không tìm thấy dấu đóng ngoặc của hàm samplePath trong src/engine/draw.js.');
}

/* ---------- Đọc mã nguồn app một lần vào bộ nhớ (không sửa file nào trong repo) ---------- */
function chuanBiNguon() {
  const thRenderGoc = doc('src/engine/th-render.js').replace(/^dungDuctusTH\(\);?$/m, '');
  /* Trong app, 13 dấu câu TH_DAU_CAU vẽ bằng font giao diện nên danChuoiTH bỏ qua đường nét CHU của chúng.
     Khi dựng font thanh đậm, đặt TH_DAU_CAU = "" trong bộ nhớ để VD.vien vẽ đủ dấu câu có trong CHU. */
  const mauDauCau = /^const TH_DAU_CAU\s*=\s*".*?";/m;
  if (!mauDauCau.test(thRenderGoc)) {
    throw new Error('Không tìm thấy khai báo TH_DAU_CAU trong src/engine/th-render.js.');
  }
  const thRender = thRenderGoc.replace(mauDauCau, 'const TH_DAU_CAU = "";');
  return {
    samplePath: tachHamSamplePath(doc('src/engine/draw.js')),
    th: doc('src/data/scripts-th.js'),
    vd: doc('src/data/scripts-vd.js'),
    thRender,
    vdRender: doc('src/engine/vd-render.js'),
  };
}

/* ---------- Nạp môi trường vm riêng cho từng kiểu (Regular / Italic / Bold / NetDut) ---------- */
function napMoiTruong(goc, damBold, netDut, nguon) {
  const ctx = vm.createContext({
    SCRIPTS: {},
    FONTS: {},
    SCRIPT: 'vd',
    GOC_CHU: goc,
    DUCTUS: {},
    SC: null,
    drawGuide() {},
    themeName() { return 'light'; },
    traceColor() { return '#606060'; },
  });
  vm.runInContext(nguon.samplePath, ctx, { filename: 'src/engine/draw.js#samplePath' });
  vm.runInContext(nguon.th, ctx, { filename: 'src/data/scripts-th.js' });
  vm.runInContext(nguon.vd, ctx, { filename: 'src/data/scripts-vd.js' });
  ctx.SC = ctx.SCRIPTS.vd;
  ctx.DUCTUS = ctx.SC.DUCTUS || (ctx.SC.DUCTUS = {});
  vm.runInContext(nguon.thRender, ctx, { filename: 'src/engine/th-render.js' });

  let maVd = nguon.vdRender;
  if (damBold) {
    if (!maVd.includes('const W_MAX = 0.15') || !maVd.includes('const W_MIN = 0.035')) {
      throw new Error('Không tìm thấy hằng số W_MAX = 0.15 hoặc W_MIN = 0.035 trong src/engine/vd-render.js.');
    }
    maVd = maVd
      .replace('const W_MAX = 0.15', 'const W_MAX = 0.21')
      .replace('const W_MIN = 0.035', 'const W_MIN = 0.05');
  }
  if (netDut) {
    /* Mở thêm các hàm nội bộ của vd-render.js trong bộ nhớ để lấy điểm và bề rộng dọc đường tâm nét mà không sửa file repo */
    const mauTra = 'return { vien, to, khung };';
    if (!maVd.includes(mauTra)) {
      throw new Error('Không tìm thấy câu lệnh trả đối tượng VD trong src/engine/vd-render.js.');
    }
    maVd = maVd.replace(
      mauTra,
      'return { vien, to, khung, gopNetChuoi, layMauChuoiNet, phanTachGoc, layChinhRieng, beRongDoc, vienNet, chamTron, W_DOT };'
    );
  }
  vm.runInContext(maVd, ctx, { filename: 'src/engine/vd-render.js' });
  const VD = vm.runInContext('VD', ctx);
  return { ctx, VD };
}

/* ---------- Dựng vòng nét đứt thanh đậm (đoạn 0,17, hở 0,11, bề rộng × 0,75, bo tròn hai đầu) ---------- */
function layDiemTaiS(diem, widths, sCum, s) {
  const n = diem.length;
  if (s <= 0) return { x: diem[0].x, y: diem[0].y, w: widths[0], idx: 0 };
  const sTot = sCum[n - 1];
  if (s >= sTot) return { x: diem[n - 1].x, y: diem[n - 1].y, w: widths[n - 1], idx: n - 1 };
  let lo = 0, hi = n - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (sCum[mid] <= s) lo = mid;
    else hi = mid;
  }
  const ds = sCum[hi] - sCum[lo];
  const f = ds > 1e-12 ? (s - sCum[lo]) / ds : 0;
  return {
    x: diem[lo].x + (diem[hi].x - diem[lo].x) * f,
    y: diem[lo].y + (diem[hi].y - diem[lo].y) * f,
    w: widths[lo] + (widths[hi] - widths[lo]) * f,
    idx: lo,
  };
}

function trichDoan(diem, widths, sCum, sA, sB) {
  const pA = layDiemTaiS(diem, widths, sCum, sA);
  const pB = layDiemTaiS(diem, widths, sCum, sB);
  const pts = [{ x: pA.x, y: pA.y }];
  const ws = [pA.w];
  const MIN_BUOC = 0.002;
  for (let i = pA.idx + 1; i <= pB.idx; i++) {
    if (sCum[i] - sA < MIN_BUOC || sB - sCum[i] < MIN_BUOC) continue;
    pts.push({ x: diem[i].x, y: diem[i].y });
    ws.push(widths[i]);
  }
  if (Math.hypot(pB.x - pts[pts.length - 1].x, pB.y - pts[pts.length - 1].y) > 1e-6) {
    pts.push({ x: pB.x, y: pB.y });
    ws.push(pB.w);
  }
  if (pts.length < 2) return null;
  return { pts, widths: ws };
}

/* Cắt đoạn trơn theo bước net (0,17) + ho (0,11). Thu mỗi đầu đường tâm vào trong đúng bằng bán kính mũ tròn (w/2)
   để phần mực hiển thị dài đúng 0,17 và khoảng hở giữa hai đầu bo tròn luôn đạt 0,11, tránh dính liền ở nét xuống đậm (w = 0,1125 > 0,11). */
function catDoanNetDut(diem, widths, net, ho, secClosed) {
  const n = diem.length;
  if (n < 2) return [];
  const sCum = new Float64Array(n);
  for (let i = 1; i < n; i++) {
    sCum[i] = sCum[i - 1] + Math.hypot(diem[i].x - diem[i - 1].x, diem[i].y - diem[i - 1].y);
  }
  const sTot = sCum[n - 1];
  if (sTot < 1e-5) return [];

  const buoc = net + ho;
  const gioiHan = secClosed && sTot > buoc ? sTot - ho : sTot;
  const kq = [];
  for (let s0 = 0; s0 < gioiHan - 1e-6; s0 += buoc) {
    const s1 = Math.min(gioiHan, s0 + net);
    const dai = s1 - s0;
    if (kq.length > 0 && dai < 0.012) break;

    let r0 = layDiemTaiS(diem, widths, sCum, s0).w * 0.5;
    let r1 = layDiemTaiS(diem, widths, sCum, s1).w * 0.5;
    r0 = layDiemTaiS(diem, widths, sCum, Math.min(s1, s0 + r0)).w * 0.5;
    r1 = layDiemTaiS(diem, widths, sCum, Math.max(s0, s1 - r1)).w * 0.5;

    let sA = s0 + r0;
    let sB = s1 - r1;
    if (sB - sA < 0.004) {
      const sMid = 0.5 * (s0 + s1);
      const nua = Math.min(0.002, dai * 0.4);
      sA = Math.max(0, sMid - nua);
      sB = Math.min(sTot, sMid + nua);
    }
    const doan = trichDoan(diem, widths, sCum, sA, sB);
    if (doan) kq.push(doan);
  }
  return kq;
}

function vongCuaNetDut(chain, ra, tan, VD) {
  const pts = VD.layMauChuoiNet(chain);
  const N = pts.length;
  if (N < 2) return;

  let totalLen = 0;
  for (let i = 1; i < N; i++) {
    totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }

  /* Chấm tròn (chấm i, j, dấu nặng và dấu câu dạng chấm): giữ nguyên chấm tròn đường kính W_DOT */
  if (totalLen < 0.06) {
    const mx = 0.5 * (pts[0].x + pts[N - 1].x);
    const my = 0.5 * (pts[0].y + pts[N - 1].y);
    ra.push(VD.chamTron(mx + my * tan, my, VD.W_DOT * 0.5));
    return;
  }

  const { closed, cornerType, cornerInY, cornerOutY, splitIndices } = VD.phanTachGoc(pts);

  for (let k = 0; k < splitIndices.length - 1; k++) {
    const a = splitIndices[k];
    const b = splitIndices[k + 1];
    if (b <= a) continue;
    const secClosed = closed && splitIndices.length === 2;

    const segPts = pts.slice(a, b + 1);
    if (k > 0 && segPts.length >= 2) {
      const pFirst = segPts[0], pNext = segPts[1];
      if (pFirst.goc !== pNext.goc || pFirst.netIdx !== pNext.netIdx || pFirst.isNoi !== pNext.isNoi) {
        const ds0 = Math.hypot(pNext.x - pFirst.x, pNext.y - pFirst.y);
        const uStart = pNext.origLen > 1e-6 ? clamp(pNext.uNet - ds0 / pNext.origLen, 0, 1) : 0;
        segPts[0] = { ...pNext, x: pFirst.x, y: pFirst.y, uNet: uStart };
      }
    }

    const rFirst = VD.layChinhRieng(segPts[0].goc, segPts[0].netIdx);
    const sCorner = cornerType[a];
    const eCorner = cornerType[b];
    const isPeak = !secClosed && !segPts[0].isDau && !segPts[0].isNoi
      && sCorner === 1 && cornerInY[a] > 0.25 && cornerOutY[a] < -0.75
      && !(rFirst && (rFirst.wDau !== undefined || rFirst.coDinh !== undefined || (rFirst.maxW !== undefined && rFirst.maxW < 0.08)));

    const widthsGoc = VD.beRongDoc(segPts, {
      closed: secClosed,
      startCorner: sCorner,
      endCorner: eCorner,
      startPeak: isPeak,
    });
    const widths = new Float64Array(widthsGoc.length);
    for (let i = 0; i < widthsGoc.length; i++) widths[i] = Math.max(DUT_TOI_THIEU, widthsGoc[i] * HE_SO_DUT);

    /* Nghiêng đường tâm nét 15 độ (bản Italic) trước khi cắt nét đứt và dựng đường viền bo tròn hai đầu */
    const diem = tan ? segPts.map(p => ({ x: p.x + p.y * tan, y: p.y })) : segPts;
    const doans = catDoanNetDut(diem, widths, NET_DUT, HO_DUT, secClosed);
    for (const doan of doans) {
      const rings = VD.vienNet(doan.pts, doan.widths, {
        closed: false,
        capDau: 'tron',
        capCuoi: 'tron',
      });
      for (const r of rings) if (r.length > 2) ra.push(r);
    }
  }
}

function vienNetDut(ch, env, kieu) {
  const ra = [];
  const tan = kieu.goc ? Math.tan(kieu.goc * Math.PI / 180) : 0;
  const dan = env.ctx.danChuoiTH(ch);
  for (const chain of env.VD.gopNetChuoi(dan)) {
    vongCuaNetDut(chain, ra, tan, env.VD);
  }
  return ra;
}

/* ---------- Gộp các vòng đa giác từ VD.vien bằng Clipper (NonZero) sang opentype.Path ---------- */
function vongSangPath(vongs) {
  const X = v => Math.round((v + BEN) * U * TL);
  const Y = v => Math.round(v * U * TL);
  const c = new ClipperLib.Clipper();
  for (const r of vongs) {
    if (!r || r.length < 3) continue;
    c.AddPath(r.map(([x, y]) => ({ X: X(x), Y: Y(y) })), ClipperLib.PolyType.ptSubject, true);
  }
  const ketQua = new ClipperLib.Paths();
  c.Execute(ClipperLib.ClipType.ctUnion, ketQua, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  const gon = ClipperLib.Clipper.CleanPolygons(ketQua, 0.6 * TL);
  const p = new opentype.Path();
  for (const vong of gon) {
    if (vong.length < 3) continue;
    /* TrueType: đường viền ngoài theo chiều kim đồng hồ, lỗ trong ngược chiều (Clipper trả ngược lại), nên đảo mọi vòng */
    const v = vong.slice().reverse();
    v.forEach((q, i) => i ? p.lineTo(Math.round(q.X / TL), Math.round(q.Y / TL)) : p.moveTo(Math.round(q.X / TL), Math.round(q.Y / TL)));
    p.close();
  }
  return p;
}

/* ---------- Sửa bảng hhea sau khi opentype.js xuất ArrayBuffer ---------- */
function tinhChecksum(bytes, off, len) {
  let sum = 0;
  const soTu = Math.ceil(len / 4);
  for (let i = 0; i < soTu; i++) {
    const p = off + i * 4;
    const b0 = p < off + len ? bytes[p] : 0;
    const b1 = p + 1 < off + len ? bytes[p + 1] : 0;
    const b2 = p + 2 < off + len ? bytes[p + 2] : 0;
    const b3 = p + 3 < off + len ? bytes[p + 3] : 0;
    const tu = ((b0 << 24) | (b1 << 16) | (b2 << 8) | b3) >>> 0;
    sum = (sum + tu) >>> 0;
  }
  return sum;
}

/* opentype.js 2.0.0 luôn ghi cứng hhea.caretSlopeRise = 1 và caretSlopeRun = 0 (không đọc font.tables.hhea).
   Với kiểu Italic, sửa trực tiếp 4 byte tại offset 18 và 20 trong bảng hhea rồi tính lại checksum hhea và head.checkSumAdjustment. */
function suaBangHhea(arrayBuffer, caretSlopeRise, caretSlopeRun) {
  const bytes = new Uint8Array(arrayBuffer);
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const numTables = dv.getUint16(4, false);
  let hhea = null, head = null;
  for (let i = 0; i < numTables; i++) {
    const rec = 12 + i * 16;
    const tag = String.fromCharCode(bytes[rec], bytes[rec + 1], bytes[rec + 2], bytes[rec + 3]);
    const offset = dv.getUint32(rec + 8, false);
    const length = dv.getUint32(rec + 12, false);
    if (tag === 'hhea') hhea = { rec, offset, length };
    else if (tag === 'head') head = { rec, offset, length };
  }
  if (!hhea || hhea.length < 36) throw new Error('Không tìm thấy bảng hhea hợp lệ để cập nhật caretSlope.');
  if (!head || head.length < 54) throw new Error('Không tìm thấy bảng head hợp lệ để tính lại checkSumAdjustment.');
  dv.setInt16(hhea.offset + 18, caretSlopeRise, false);
  dv.setInt16(hhea.offset + 20, caretSlopeRun, false);
  dv.setUint32(hhea.rec + 4, tinhChecksum(bytes, hhea.offset, hhea.length), false);
  dv.setUint32(head.offset + 8, 0, false);
  dv.setUint32(head.rec + 4, tinhChecksum(bytes, head.offset, head.length), false);
  const tong = tinhChecksum(bytes, 0, bytes.length);
  dv.setUint32(head.offset + 8, (0xB1B0AFBA - tong) >>> 0, false);
  return arrayBuffer;
}

/* ---------- Bảng chữ và dấu tổ hợp (cùng bộ ký tự với font Sao Mai Tập Viết) ---------- */
const THUONG = [...'aăâbcdđeêghiklmnoôơpqrstuưvxy'], HOA = [...'AĂÂBCDĐEÊGHIKLMNOÔƠPQRSTUƯVXY'], SO = [...'0123456789'];
const DAU = ['́', '̀', '̉', '̃', '̣'];
const NGUYEN_AM = [...'aăâeêioôơuưyAĂÂEÊIOÔƠUƯY'];
const DAU_TO_HOP = { '\u0300': 'dauhuyen', '\u0301': 'dausac', '\u0303': 'daunga', '\u0309': 'dauhoi', '\u0323': 'daunang', '\u0302': 'mu', '\u0306': 'trang', '\u031B': 'rau' };
const MU = { '\u0302': { a: 'â', e: 'ê', o: 'ô', A: 'Â', E: 'Ê', O: 'Ô' }, '\u0306': { a: 'ă', A: 'Ă' }, '\u031B': { o: 'ơ', u: 'ư', O: 'Ơ', U: 'Ư' } };

const KIEU = [
  {
    ten: TEN_HO,
    style: 'Regular',
    ps: `${PS_HO}-Regular`,
    file: `${PS_HO}-Regular.ttf`,
    goc: 0,
    bold: false,
    netDut: false,
    weightClass: 400,
    italicAngle: 0,
  },
  {
    ten: TEN_HO,
    style: 'Italic',
    ps: `${PS_HO}-Italic`,
    file: `${PS_HO}-Italic.ttf`,
    goc: GOC_NGHIENG,
    bold: false,
    netDut: false,
    weightClass: 400,
    italicAngle: -GOC_NGHIENG,
    caretSlopeRise: EM,
    caretSlopeRun: CARET_RUN_15,
  },
  {
    ten: TEN_HO,
    style: 'Bold',
    ps: `${PS_HO}-Bold`,
    file: `${PS_HO}-Bold.ttf`,
    goc: 0,
    bold: true,
    netDut: false,
    weightClass: 700,
    italicAngle: 0,
  },
  {
    ten: TEN_HO_DUT,
    style: 'Regular',
    ps: `${PS_HO_DUT}-Regular`,
    file: `${PS_HO_DUT}-Regular.ttf`,
    goc: 0,
    bold: false,
    netDut: true,
    weightClass: 400,
    italicAngle: 0,
  },
  {
    ten: TEN_HO_DUT,
    style: 'Italic',
    ps: `${PS_HO_DUT}-Italic`,
    file: `${PS_HO_DUT}-Italic.ttf`,
    goc: GOC_NGHIENG,
    bold: false,
    netDut: true,
    weightClass: 400,
    italicAngle: -GOC_NGHIENG,
    caretSlopeRise: EM,
    caretSlopeRun: CARET_RUN_15,
  },
];

function layVong(ch, env, kieu) {
  return kieu.netDut ? vienNetDut(ch, env, kieu) : env.VD.vien(ch);
}

function dungChu(ch, env, kieu) {
  const h = env.ctx.hinhChuTH(ch);
  if (!h) return null;
  const vongs = layVong(ch, env, kieu);
  if (!vongs || !vongs.length) return null;
  const p = vongSangPath(vongs);
  if (!p.commands.length) return null;
  return new opentype.Glyph({
    name: 'u' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'),
    unicode: ch.codePointAt(0),
    advanceWidth: Math.round((h.rong + 2 * BEN) * U),
    leftSideBearing: Math.round(p.getBoundingBox().x1),
    path: p,
  });
}

function dungDauToHop(ma, chiSo, env, kieu) {
  /* Lấy nét dấu từ chữ mẫu (đã áp NET_RIENG của kiểu thanh đậm), dời về giữa chữ trước và dựng qua VD.vien
     hoặc vienNetDut nhờ một mã tạm trong vùng Private Use Area của ngữ cảnh vm riêng, giữ nguyên chấm tròn dấu nặng và nét thanh đậm các dấu khác */
  const mau = { dauhuyen: 'à', dausac: 'á', daunga: 'ã', dauhoi: 'ả', daunang: 'ạ', mu: 'â', trang: 'ă', rau: 'ơ' }[DAU_TO_HOP[ma]];
  const h = env.ctx.hinhChuTH(mau);
  if (!h) return null;
  const nets = h.nets.filter(n => n.dau);
  if (!nets.length) return null;
  const tam = h.rong / 2;
  const dx = -tam - BEN - 0.4;
  const maTam = String.fromCharCode(0xE000 + chiSo);
  env.ctx.SC.CHU[maTam] = {
    rong: 0,
    cach: [{ ten: 'dau', net: nets.map(n => ({ loai: n.loai, dau: 1, d: env.ctx.thDoi(n.d, dx, 0) })) }],
  };
  const vongs = layVong(maTam, env, kieu);
  delete env.ctx.SC.CHU[maTam];
  if (!vongs || !vongs.length) return null;
  const g = vongSangPath(vongs);
  return new opentype.Glyph({
    name: 'uni' + ma.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'),
    unicode: ma.codePointAt(0),
    advanceWidth: 0,
    leftSideBearing: g.commands.length ? Math.round(g.getBoundingBox().x1) : 0,
    path: g,
  });
}

function taoFont(kieu, nguon) {
  const env = napMoiTruong(kieu.goc, kieu.bold, kieu.netDut, nguon);
  const dsChu = [...new Set([
    ...THUONG, ...HOA, ...SO,
    ...Object.keys(env.ctx.SC.CHU),
    ...NGUYEN_AM.flatMap(v => DAU.map(d => (v + d).normalize('NFC'))),
  ])];

  const glyphs = [
    new opentype.Glyph({ name: '.notdef', advanceWidth: Math.round(0.8 * U), leftSideBearing: 0, path: new opentype.Path() }),
    new opentype.Glyph({ name: 'space', unicode: 32, advanceWidth: Math.round(0.8 * U), leftSideBearing: 0, path: new opentype.Path() }),
    new opentype.Glyph({ name: 'uni00A0', unicode: 0xA0, advanceWidth: Math.round(0.8 * U), leftSideBearing: 0, path: new opentype.Path() }),
  ];
  const thieu = [];
  for (const ch of dsChu) {
    const g = dungChu(ch, env, kieu);
    if (g) glyphs.push(g);
    else thieu.push(ch);
  }
  const dsDauToHop = Object.keys(DAU_TO_HOP);
  for (let i = 0; i < dsDauToHop.length; i++) {
    const g = dungDauToHop(dsDauToHop[i], i, env, kieu);
    if (g) glyphs.push(g);
  }

  /* opentype.js 2.0.0 tự tính từ weightClass và italicAngle:
     - OS/2.usWeightClass (400 hoặc 700)
     - OS/2.fsSelection (REGULAR = 0x40, ITALIC = 0x01, BOLD = 0x20)
     - head.macStyle (0 cho Regular, bit 1 = 0x02 cho Italic, bit 0 = 0x01 cho Bold)
     - post.italicAngle (Fixed 16.16 = italicAngle * 65536) */
  const font = new opentype.Font({
    familyName: kieu.ten,
    styleName: kieu.style,
    fullName: `${kieu.ten} ${kieu.style}`,
    postScriptName: kieu.ps,
    unitsPerEm: EM,
    ascender: Math.round(3.75 * U),
    descender: -Math.round(1.6 * U),
    weightClass: kieu.weightClass,
    italicAngle: kieu.italicAngle,
    designer: `The ${TEN_HO} Project Authors`,
    designerURL: 'https://luyenchudep.github.io',
    manufacturer: `The ${TEN_HO} Project Authors`,
    manufacturerURL: 'https://luyenchudep.github.io',
    license: 'This Font Software is licensed under the SIL Open Font License, Version 1.1. This license is available with a FAQ at: https://openfontlicense.org',
    licenseURL: 'https://openfontlicense.org',
    version: 'Version ' + PHIEN_BAN,
    description: 'Chữ viết thanh đậm theo mẫu chữ tiểu học (Quyết định 31/2002/QĐ-BGD&ĐT), dựng từ bộ vẽ thanh đậm của ứng dụng Tập viết (luyenchudep.github.io).',
    copyright: `Copyright 2026 The ${TEN_HO} Project Authors (https://luyenchudep.github.io)`,
    glyphs,
  });
  font.tables.os2 = Object.assign(font.tables.os2 || {}, {
    sxHeight: U,
    sCapHeight: Math.round(2.5 * U),
    ulCodePageRange1: (1 << 0) | (1 << 8),
    ulCodePageRange2: 0,
    usMaxContext: 3,
  });

  /* Bảng ghép (ccmp): chữ + dấu tổ hợp → chữ dựng sẵn.
     Thêm cụm 3 ký tự trước cụm 2 ký tự (vì GSUB khớp luật đầu tiên gặp), gồm cả thứ tự NFD chuẩn Unicode (dấu nặng đứng trước mũ/trăng). */
  const so = ch => glyphs.findIndex(g => g.unicode === ch.codePointAt(0));
  let soGhep = 0;
  const ghep = (thanhPhan, kq) => {
    const ds = thanhPhan.map(so), d = so(kq);
    if (ds.every(i => i > 0) && d > 0) {
      font.substitution.add('ccmp', { sub: ds, by: d });
      soGhep++;
    }
  };
  for (const [maMu, bang] of Object.entries(MU)) {
    for (const [goc, co] of Object.entries(bang)) {
      for (const dt of DAU) {
        const kq = (co + dt).normalize('NFC');
        ghep([goc, maMu, dt], kq);
        ghep([goc, dt, maMu], kq);
      }
    }
  }
  for (const [maMu, bang] of Object.entries(MU)) {
    for (const [goc, co] of Object.entries(bang)) ghep([goc, maMu], co);
  }
  for (const v of NGUYEN_AM) {
    for (const dt of DAU) ghep([v, dt], (v + dt).normalize('NFC'));
  }

  let ab = font.toArrayBuffer();
  if (kieu.caretSlopeRise !== undefined && kieu.caretSlopeRun !== undefined) {
    ab = suaBangHhea(ab, kieu.caretSlopeRise, kieu.caretSlopeRun);
  }

  const ra = path.join(GOC, 'font', kieu.file);
  fs.mkdirSync(path.dirname(ra), { recursive: true });
  fs.writeFileSync(ra, Buffer.from(ab));
  return { file: kieu.file, soChu: glyphs.length - 3, soGhep, thieu, kb: Math.round(fs.statSync(ra).size / 1024) };
}

const nguon = chuanBiNguon();
for (const k of KIEU) {
  const kq = taoFont(k, nguon);
  console.log(`Đã tạo font/${kq.file}: ${kq.soChu} ký tự, ${kq.soGhep} cụm ghép dấu, ${kq.kb} KB${kq.thieu.length ? ', thiếu: ' + kq.thieu.join(' ') : ''}`);
}
