#!/usr/bin/env node
/*
  Kiểm tra dữ liệu và bộ vẽ Chữ Việt thanh đậm (src/data/scripts-vd.js, src/engine/th-render.js, src/engine/vd-render.js).

  Cách chạy (từ thư mục gốc của repo):
    node tools/kiem-viet-thanh-dam.js

  Công cụ nạp samplePath từ draw.js cùng scripts-th.js, scripts-vd.js, th-render.js, vd-render.js
  trong hai ngữ cảnh vm tách biệt (GOC_CHU = 15 và GOC_CHU = 0) và thực hiện 9 phép kiểm:
    1. Mọi chữ, số, chữ có dấu thanh, mọi nét cơ bản: đường viền không rỗng, tọa độ hữu hạn, mỗi vòng từ 3 điểm, diện tích khác 0.
    2. Mọi vòng đơn cùng một chiều quay (trừ vòng trong của nét khép kín), để tô chung một lượt không bị thủng.
    3. Điểm (x, y) ở góc 15° bằng (x + y·tan15°, y) ở góc 0°, sai số tối đa 1e-6.
    4. Bề rộng đo trên đường viền: nét sổ của a, n, h, l đậm từ 0,11 tới 0,16; nét nối và nét đưa lên mảnh dưới 0,06.
    5. VD.khung(s) đúng bằng mép nhỏ nhất, lớn nhất của đường viền.
    6. BE_RONG và NET_RIENG: khóa có thật trong CHU, số thứ tự nét có thật.
    7. SCRIPTS.th không bị đổi khi nạp scripts-vd.js (so JSON trước và sau), DUCTUS của vd là đối tượng riêng.
    8. COURSE của vd: mã nét có trong STROKES, chữ có trong CHU, mã bài không trùng.
    9. Khóa vd1:…, khóa có ~ và @ qua được biểu thức laKhoaApp (đọc từ ui/session.js), khóa lạ thì không.

  Mỗi phép kiểm in một dòng "ĐẠT ..." hoặc "HỎNG ..." kèm chi tiết; thoát với mã 1 nếu có phép hỏng.
*/
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const GOC = path.resolve(__dirname, '..');
const FILE_DRAW = path.join(GOC, 'src', 'engine', 'draw.js');
const FILE_TH = path.join(GOC, 'src', 'data', 'scripts-th.js');
const FILE_VD = path.join(GOC, 'src', 'data', 'scripts-vd.js');
const FILE_TH_RENDER = path.join(GOC, 'src', 'engine', 'th-render.js');
const FILE_VD_RENDER = path.join(GOC, 'src', 'engine', 'vd-render.js');
const FILE_SESSION = path.join(GOC, 'src', 'ui', 'session.js');

const docFile = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');

// Tách riêng khai báo `function samplePath(...) { ... }` từ src/engine/draw.js
function tachHamSamplePath(ma) {
  const m = /^function samplePath\b/m.exec(ma);
  if (!m) throw new Error('Không tìm thấy hàm samplePath trong src/engine/draw.js');
  const batDau = m.index;
  const mo = ma.indexOf('{', batDau);
  if (mo === -1) throw new Error('Cú pháp hàm samplePath không hợp lệ trong src/engine/draw.js');

  let sau = 0;
  let chuoi = null;
  let thoat = false;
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
  throw new Error('Không tìm thấy dấu đóng ngoặc của hàm samplePath trong src/engine/draw.js');
}

function napMoiTruong(goc, nguon) {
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
  if (!ctx.SCRIPTS.th) {
    throw new Error('Không thấy SCRIPTS.th sau khi chạy src/data/scripts-th.js');
  }
  const jsonThTruoc = JSON.stringify(ctx.SCRIPTS.th);

  vm.runInContext(nguon.vd, ctx, { filename: 'src/data/scripts-vd.js' });
  if (!ctx.SCRIPTS.vd) {
    throw new Error('Không thấy SCRIPTS.vd sau khi chạy src/data/scripts-vd.js');
  }
  const jsonThSau = JSON.stringify(ctx.SCRIPTS.th);

  ctx.SC = ctx.SCRIPTS.vd;
  if (!ctx.SC.DUCTUS || typeof ctx.SC.DUCTUS !== 'object') {
    ctx.SC.DUCTUS = ctx.DUCTUS;
  } else {
    ctx.DUCTUS = ctx.SC.DUCTUS;
  }

  vm.runInContext(nguon.thRender, ctx, { filename: 'src/engine/th-render.js' });
  vm.runInContext(nguon.vdRender, ctx, { filename: 'src/engine/vd-render.js' });

  const VD = vm.runInContext('VD', ctx);
  const TH_DAU_CAU = vm.runInContext('TH_DAU_CAU', ctx);
  const TH_NOI_SAT = vm.runInContext('TH_NOI_SAT', ctx);
  const thTan = vm.runInContext('thTan', ctx);
  return { ctx, VD, TH_DAU_CAU, TH_NOI_SAT, thTan, jsonThTruoc, jsonThSau };
}

const CHU_THUONG = [...'aăâbcdđeêghiklmnoôơpqrstuưvxyfjwz'].map(c => c.normalize('NFC'));
const CHU_HOA = [...'AĂÂBCDĐEÊGHIKLMNOÔƠPQRSTUƯVXYFJWZ'].map(c => c.normalize('NFC'));
const CHU_SO = [...'0123456789'];
const NGUYEN_AM = [...'aăâeêioôơuưyAĂÂEÊIOÔƠUƯY'].map(c => c.normalize('NFC'));
const DAU_THANH = ['\u0301', '\u0300', '\u0309', '\u0303', '\u0323'];

const CHU_CO_DAU = [];
for (const na of NGUYEN_AM) {
  for (const dau of DAU_THANH) {
    CHU_CO_DAU.push((na + dau).normalize('NFC'));
  }
}

const CHUOI_MAU = [
  'in', 'nh', 'tu', 'em', 've',
  'mẹ bế em bé', 'trăng nghiêng', 'Việt Nam', 'quê hương',
  'Cây tre xanh xanh tự bao giờ', 'Nước Việt Nam khuyến yêu',
];

function tomTatLoi(ds, gioiHan = 12) {
  if (ds.length <= gioiHan) return ds.join('; ');
  return `${ds.slice(0, gioiHan).join('; ')} … (còn ${ds.length - gioiHan} lỗi khác)`;
}

function dienTichCoDau(vong) {
  let s = 0;
  const n = vong.length;
  for (let i = 0; i < n; i++) {
    const a = vong[i];
    const b = vong[(i + 1) % n];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s * 0.5;
}

function diemTrongVong(p, vong) {
  let trong = false;
  for (let i = 0, j = vong.length - 1; i < vong.length; j = i++) {
    const a = vong[i];
    const b = vong[j];
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) {
      trong = !trong;
    }
  }
  return trong;
}

function donVi(dx, dy) {
  const l = Math.hypot(dx, dy);
  return l > 1e-9 ? [dx / l, dy / l] : [1, 0];
}

// Kiểm tra một chuỗi lệnh đường tâm có tạo thành vòng khép kín trơn (cùng tiêu chí với laVongKin + phanTachGoc)
function laDuongKhepKin(samplePathFn, d) {
  const raw = samplePathFn(d);
  const pts = [];
  for (let i = 0; i < raw.length; i++) {
    if (pts.length === 0 || i === raw.length - 1 ||
        Math.hypot(raw[i][0] - pts[pts.length - 1][0], raw[i][1] - pts[pts.length - 1][1]) > 1e-5) {
      pts.push(raw[i]);
    }
  }
  if (pts.length > 2 && Math.hypot(pts[pts.length - 1][0] - pts[pts.length - 2][0], pts[pts.length - 1][1] - pts[pts.length - 2][1]) <= 1e-5) {
    pts.pop();
  }
  const n = pts.length;
  if (n <= 20) return false;
  if (Math.hypot(pts[n - 1][0] - pts[0][0], pts[n - 1][1] - pts[0][1]) >= 0.012) return false;
  const v0 = donVi(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
  const v1 = donVi(pts[n - 1][0] - pts[n - 2][0], pts[n - 1][1] - pts[n - 2][1]);
  if (v0[0] * v1[0] + v0[1] * v1[1] <= 0.85) return false;
  for (let i = 1; i < n - 1; i++) {
    const a = donVi(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const b = donVi(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    if (a[0] * b[0] + a[1] * b[1] < 0.35) return false;
  }
  return true;
}

// Đếm số chuỗi nét khép kín trong một mục (chữ, chuỗi hoặc "~mã nét")
function demNetKhepKin(env, s) {
  const { ctx, TH_NOI_SAT } = env;
  if (s[0] === '~') {
    const d = ctx.duongNetCoBanTH(s.slice(1));
    return d && laDuongKhepKin(ctx.samplePath, d) ? 1 : 0;
  }
  const dan = ctx.danChuoiTH(s);
  const chains = [];
  const charInfo = new Array(dan.chu.length).fill(null);

  for (let ci = 0; ci < dan.chu.length; ci++) {
    const c = dan.chu[ci];
    if (c.dauCau || !c.h) continue;
    const than = ctx.thThan(c.h);
    const dauThan = than[0];
    const cuoiThan = than[than.length - 1];
    let cur = null;
    let firstCh = null;
    let lastCh = null;

    for (const n of c.h.nets) {
      const shifted = ctx.thDoi(n.d, c.x, 0);
      const isDau = !!n.dau;
      if (!isDau && n.lien && cur && !cur.isDau) {
        const lastCmd = cur.d[cur.d.length - 1];
        const ex = lastCmd[lastCmd.length - 2];
        const ey = lastCmd[lastCmd.length - 1];
        if (Math.hypot(ex - shifted[0][1], ey - shifted[0][2]) <= TH_NOI_SAT + 0.005) {
          for (let k = 1; k < shifted.length; k++) cur.d.push(shifted[k]);
          if (n === cuoiThan) lastCh = cur;
          continue;
        }
      }
      const chObj = { d: shifted.slice(), isDau, mergedInto: null };
      chains.push(chObj);
      if (!isDau) cur = chObj;
      if (n === dauThan) firstCh = chObj;
      if (n === cuoiThan) lastCh = chObj;
    }
    charInfo[ci] = { firstCh, lastCh };
  }

  const rootOf = ch => { while (ch && ch.mergedInto) ch = ch.mergedInto; return ch; };
  for (const link of dan.noi) {
    const aInfo = charInfo[link.tu];
    const bInfo = charInfo[link.den];
    if (!aInfo || !bInfo || !aInfo.lastCh || !bInfo.firstCh) continue;
    const chA = rootOf(aInfo.lastCh);
    const chB = rootOf(bInfo.firstCh);
    if (!chA || !chB || chA === chB) continue;
    for (let k = 1; k < link.d.length; k++) chA.d.push(link.d[k]);
    for (let k = 1; k < chB.d.length; k++) chA.d.push(chB.d[k]);
    chB.mergedInto = chA;
  }

  let soKin = 0;
  for (const ch of chains) {
    if (!ch.mergedInto && laDuongKhepKin(ctx.samplePath, ch.d)) soKin++;
  }
  return soKin;
}

// Đo bề rộng đường viền theo pháp tuyến tại điểm (px, py) có tiếp tuyến (tx, ty)
function doBeRongTaiDiem(vongs, px, py, tx, ty) {
  const [ux, uy] = donVi(tx, ty);
  const nx = -uy;
  const ny = ux;
  const dsRong = [];

  for (const vong of vongs) {
    const giao = [];
    const n = vong.length;
    for (let i = 0; i < n; i++) {
      const a = vong[i];
      const b = vong[(i + 1) % n];
      const uA = (a[0] - px) * ux + (a[1] - py) * uy;
      const uB = (b[0] - px) * ux + (b[1] - py) * uy;
      if ((uA <= 0 && uB > 0) || (uB <= 0 && uA > 0)) {
        const t = -uA / (uB - uA);
        const cx = a[0] + (b[0] - a[0]) * t;
        const cy = a[1] + (b[1] - a[1]) * t;
        giao.push((cx - px) * nx + (cy - py) * ny);
      }
    }
    giao.sort((a, b) => a - b);
    for (let k = 0; k + 1 < giao.length; k += 2) {
      if (giao[k] <= 1e-6 && giao[k + 1] >= -1e-6 && giao[k + 1] - giao[k] > 1e-6) {
        dsRong.push(giao[k + 1] - giao[k]);
      }
    }
  }
  return dsRong.length ? Math.max(...dsRong) : null;
}

// Tính điểm và tiếp tuyến trên đường cong Bézier bậc ba tại tham số t
function diemVaTiepTuyenCubic(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  const tx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const ty = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x, y, tx, ty };
}

function main() {
  const nguon = {
    samplePath: tachHamSamplePath(docFile(FILE_DRAW)),
    th: docFile(FILE_TH),
    vd: docFile(FILE_VD),
    thRender: docFile(FILE_TH_RENDER),
    vdRender: docFile(FILE_VD_RENDER),
    session: docFile(FILE_SESSION),
  };

  // Hai ngữ cảnh vm riêng cho độ nghiêng 15° và 0°
  const env15 = napMoiTruong(15, nguon);
  const env0 = napMoiTruong(0, nguon);
  const SC = env15.ctx.SC;

  /* Mục "~mã" là nét cơ bản: gọi VD.vien(mã, true) */
const vienMuc = (env, s) => typeof s === 'string' && s[0] === '~' && s.length > 1 ? env.VD.vien(s.slice(1), true) : env.VD.vien(s);
const NET_CO_BAN = Object.keys(SC.STROKES || {}).map(k => '~' + k);
  const TAT_CA_MUC = [...CHU_THUONG, ...CHU_HOA, ...CHU_SO, ...CHU_CO_DAU, ...NET_CO_BAN];

  let soDat = 0;
  let soHong = 0;

  function kiem(so, ten, fn) {
    try {
      const kq = fn();
      if (kq && kq.dat) {
        soDat++;
        console.log(`ĐẠT ${so}. ${ten} — ${kq.chiTiet}`);
      } else {
        soHong++;
        console.log(`HỎNG ${so}. ${ten} — ${kq ? kq.chiTiet : 'không rõ nguyên nhân'}`);
      }
    } catch (e) {
      soHong++;
      console.log(`HỎNG ${so}. ${ten} — lỗi thực thi: ${e.message}`);
    }
  }

  // Phép kiểm 1: mọi chữ, số, chữ có dấu thanh, mọi nét cơ bản ở cả hai góc 15° và 0°
  kiem(1, 'Đường viền mọi chữ, số, chữ có dấu thanh và nét cơ bản', () => {
    const loi = [];
    let tongVong = 0;
    for (const [nhan, env] of [['15°', env15], ['0°', env0]]) {
      for (const muc of TAT_CA_MUC) {
        const vongs = vienMuc(env, muc);
        if (!Array.isArray(vongs) || vongs.length === 0) {
          loi.push(`${nhan} "${muc}": đường viền rỗng`);
          continue;
        }
        for (let vi = 0; vi < vongs.length; vi++) {
          const v = vongs[vi];
          tongVong++;
          if (!Array.isArray(v) || v.length < 3) {
            loi.push(`${nhan} "${muc}" vòng ${vi}: có ${Array.isArray(v) ? v.length : 0} điểm (< 3)`);
            continue;
          }
          let huuHan = true;
          for (let pi = 0; pi < v.length; pi++) {
            const p = v[pi];
            if (!Array.isArray(p) || p.length < 2 || typeof p[0] !== 'number' || typeof p[1] !== 'number' || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) {
              loi.push(`${nhan} "${muc}" vòng ${vi} điểm ${pi}: tọa độ không hữu hạn`);
              huuHan = false;
              break;
            }
          }
          if (!huuHan) continue;
          const dt = dienTichCoDau(v);
          if (!Number.isFinite(dt) || Math.abs(dt) <= 1e-7) {
            loi.push(`${nhan} "${muc}" vòng ${vi}: diện tích bằng 0 (${dt})`);
          }
        }
      }
    }
    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    return {
      dat: true,
      chiTiet: `đủ ${TAT_CA_MUC.length} mục (${CHU_THUONG.length} chữ thường, ${CHU_HOA.length} chữ hoa, ${CHU_SO.length} chữ số, ${CHU_CO_DAU.length} chữ có dấu thanh, ${NET_CO_BAN.length} nét cơ bản) ở 15° và 0°, tổng ${tongVong} vòng đều hợp lệ`,
    };
  });

  // Phép kiểm 2: chiều quay mọi vòng đơn nhất quán (trừ vòng trong của nét khép kín)
  kiem(2, 'Chiều quay các vòng đường viền (không bị thủng khi tô chung một lượt)', () => {
    const loi = [];
    const mauSo = vienMuc(env0, '~so');
    if (!mauSo || !mauSo.length) return { dat: false, chiTiet: 'không lấy được đường viền mẫu ~so' };
    const chieuChuan = Math.sign(dienTichCoDau(mauSo[0]));
    if (chieuChuan === 0) return { dat: false, chiTiet: 'vòng mẫu ~so có diện tích bằng 0' };

    const dsKiem = [...TAT_CA_MUC, ...CHUOI_MAU];
    let tongVongDon = 0;
    let tongVongTrong = 0;

    for (const [nhan, env] of [['15°', env15], ['0°', env0]]) {
      for (const muc of dsKiem) {
        const vongs = vienMuc(env, muc);
        const soKin = demNetKhepKin(env, muc);
        const cungChieu = [];
        const nguocChieu = [];
        let tongDienTich = 0;

        for (let vi = 0; vi < vongs.length; vi++) {
          const dt = dienTichCoDau(vongs[vi]);
          tongDienTich += dt;
          if (Math.sign(dt) === chieuChuan) cungChieu.push({ vi, dt, vong: vongs[vi] });
          else nguocChieu.push({ vi, dt, vong: vongs[vi] });
        }

        tongVongDon += cungChieu.length;
        tongVongTrong += nguocChieu.length;

        if (nguocChieu.length !== soKin) {
          loi.push(`${nhan} "${muc}": có ${nguocChieu.length} vòng ngược chiều, mong đợi đúng ${soKin} vòng trong của nét khép kín`);
          continue;
        }
        if (Math.sign(tongDienTich) !== chieuChuan) {
          loi.push(`${nhan} "${muc}": tổng diện tích có dấu (${tongDienTich.toFixed(4)}) ngược với chiều chuẩn`);
        }
        // Với nét khép kín đơn (không tự cắt như số 8), vòng ngược chiều phải nằm bên trong một vòng cùng chiều có diện tích lớn hơn
        if (soKin > 0 && muc !== '8') {
          for (const vTrong of nguocChieu) {
            const coBao = cungChieu.some(vNgoai => Math.abs(vNgoai.dt) > Math.abs(vTrong.dt) && diemTrongVong(vTrong.vong[0], vNgoai.vong));
            if (!coBao) {
              loi.push(`${nhan} "${muc}" vòng ${vTrong.vi}: vòng ngược chiều không nằm trong vòng ngoài nào`);
            }
          }
        }
      }
    }

    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    return {
      dat: true,
      chiTiet: `toàn bộ ${tongVongDon} vòng ngoài/vòng đơn đều cùng chiều (${chieuChuan < 0 ? 'thuận' : 'ngược'} trong hệ y hướng lên), ${tongVongTrong} vòng trong của nét khép kín đều ngược chiều đúng quy tắc`,
    };
  });

  // Phép kiểm 3: tọa độ ở góc 15° bằng (x + y·tan15°, y) ở góc 0°, sai số <= 1e-6
  kiem(3, 'Phép nghiêng 15° so với góc 0° (sai số <= 1e-6)', () => {
    const tan15 = Math.tan((15 * Math.PI) / 180);
    const loi = [];
    let lechMax = 0;
    let tongDiem = 0;
    const dsKiem = [...TAT_CA_MUC, ...CHUOI_MAU];

    if (Math.abs(env15.thTan() - tan15) > 1e-12 || env0.thTan() !== 0) {
      loi.push(`thTan sai: 15°=${env15.thTan()}, 0°=${env0.thTan()}`);
    }

    for (const muc of dsKiem) {
      const v15 = vienMuc(env15, muc);
      const v0 = vienMuc(env0, muc);
      if (v15.length !== v0.length) {
        loi.push(`"${muc}": số vòng khác nhau (15°: ${v15.length}, 0°: ${v0.length})`);
        continue;
      }
      for (let vi = 0; vi < v0.length; vi++) {
        if (v15[vi].length !== v0[vi].length) {
          loi.push(`"${muc}" vòng ${vi}: số điểm khác nhau (15°: ${v15[vi].length}, 0°: ${v0[vi].length})`);
          continue;
        }
        for (let pi = 0; pi < v0[vi].length; pi++) {
          tongDiem++;
          const [x0, y0] = v0[vi][pi];
          const [x15, y15] = v15[vi][pi];
          const dx = Math.abs(x15 - (x0 + y0 * tan15));
          const dy = Math.abs(y15 - y0);
          const lech = Math.max(dx, dy);
          if (lech > lechMax) lechMax = lech;
          if (lech > 1e-6) {
            loi.push(`"${muc}" vòng ${vi} điểm ${pi}: lệch ${lech.toExponential(2)} (> 1e-6)`);
            break;
          }
        }
      }
    }
    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    return {
      dat: true,
      chiTiet: `khớp toàn bộ ${tongDiem} điểm trên ${dsKiem.length} mục và chuỗi mẫu, sai số lớn nhất ${lechMax.toExponential(2)}`,
    };
  });

  // Phép kiểm 4: bề rộng đo trên đường viền (nét sổ a, n, h, l: 0,11–0,16; nét nối và nét đưa lên < 0,06)
  kiem(4, 'Bề rộng nét đậm (a, n, h, l) và nét mảnh (nét nối, nét đưa lên)', () => {
    const loi = [];
    const ketQuaDam = [];
    const ketQuaManh = [];

    // Điểm lấy mẫu nằm giữa đoạn thẳng/cong tách biệt hẳn các nét lân cận (tọa độ đứng 0°)
    const netSoDam = [
      { ch: 'a', x: 0.76, y: 0.80, tx: 0, ty: -1 },
      { ch: 'n', x: 0.74, y: 0.52, tx: 0, ty: -1 },
      { ch: 'h', x: 0.14, y: 1.60, tx: 0, ty: -1 },
      { ch: 'l', x: 0.14, y: 1.60, tx: 0, ty: -1 },
    ];

    const netHat = diemVaTiepTuyenCubic([0, 0.5], [0.1, 0.62], [0.2, 0.8], [0.3, 1], 0.5);
    const netHatI = diemVaTiepTuyenCubic([0, 0.5], [0.1, 0.62], [0.2, 0.8], [0.28, 1], 0.5);
    const lenKhuyet = diemVaTiepTuyenCubic([0, 0.5], [0.2, 1.291], [0.44, 1.8], [0.44, 2.2], 0.6);

    const netDuaLen = [
      { ch: '~hat', ...netHat },
      { ch: 'i', ...netHatI },
      { ch: 'h', ...lenKhuyet },
      { ch: 'l', ...lenKhuyet },
    ];

    const chuoiNoi = ['in', 'nh', 'tu', 'em', 've', 'mẹ', 'bế', 'trăng'];

    for (const [nhan, env] of [['0°', env0], ['15°', env15]]) {
      const tanGoc = env.thTan();
      const xien = (x, y, tx, ty) => [x + y * tanGoc, y, tx + ty * tanGoc, ty];

      for (const m of netSoDam) {
        const [px, py, tx, ty] = xien(m.x, m.y, m.tx, m.ty);
        const w = doBeRongTaiDiem(vienMuc(env, m.ch), px, py, tx, ty);
        if (w == null) {
          loi.push(`${nhan} nét sổ "${m.ch}": không đo được bề rộng trên đường viền`);
        } else if (w < 0.11 || w > 0.16) {
          loi.push(`${nhan} nét sổ "${m.ch}": bề rộng ${w.toFixed(4)} nằm ngoài [0,11; 0,16]`);
        } else {
          ketQuaDam.push(`${m.ch}(${nhan})=${w.toFixed(3)}`);
        }
      }

      for (const m of netDuaLen) {
        const [px, py, tx, ty] = xien(m.x, m.y, m.tx, m.ty);
        const w = doBeRongTaiDiem(vienMuc(env, m.ch), px, py, tx, ty);
        if (w == null) {
          loi.push(`${nhan} nét đưa lên "${m.ch}": không đo được bề rộng trên đường viền`);
        } else if (!(w > 0 && w < 0.06)) {
          loi.push(`${nhan} nét đưa lên "${m.ch}": bề rộng ${w.toFixed(4)} không mảnh dưới 0,06`);
        } else {
          ketQuaManh.push(w);
        }
      }

      for (const s of chuoiNoi) {
        const dan = env.ctx.danChuoiTH(s);
        if (!dan.noi.length) {
          loi.push(`${nhan} chuỗi "${s}": không có nét nối nào để đo`);
          continue;
        }
        const vongs = vienMuc(env, s);
        for (let ni = 0; ni < dan.noi.length; ni++) {
          const d = dan.noi[ni].d;
          const g0 = d[0];
          const g1 = d[1];
          const pt = diemVaTiepTuyenCubic([g0[1], g0[2]], [g1[1], g1[2]], [g1[3], g1[4]], [g1[5], g1[6]], 0.5);
          const [px, py, tx, ty] = xien(pt.x, pt.y, pt.tx, pt.ty);
          const w = doBeRongTaiDiem(vongs, px, py, tx, ty);
          if (w == null) {
            loi.push(`${nhan} nét nối ${ni} của "${s}": không đo được bề rộng trên đường viền`);
          } else if (!(w > 0 && w < 0.06)) {
            loi.push(`${nhan} nét nối ${ni} của "${s}": bề rộng ${w.toFixed(4)} không mảnh dưới 0,06`);
          } else {
            ketQuaManh.push(w);
          }
        }
      }
    }

    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    const maxManh = Math.max(...ketQuaManh);
    return {
      dat: true,
      chiTiet: `nét sổ đậm [${ketQuaDam.slice(0, 4).join(', ')}] (đều trong 0,11–0,16); ${ketQuaManh.length} lượt đo nét lên và nét nối ở 0°/15° đều mảnh (lớn nhất ${maxManh.toFixed(4)} < 0,06)`,
    };
  });

  // Phép kiểm 5: VD.khung(s) đúng bằng mép trái nhỏ nhất và mép phải lớn nhất của đường viền
  kiem(5, 'Hàm khung(s) khớp mép nhỏ nhất và lớn nhất', () => {
    const loi = [];
    const dsKiem = ['', ...TAT_CA_MUC, ...CHUOI_MAU];
    for (const [nhan, env] of [['15°', env15], ['0°', env0]]) {
      for (const s of dsKiem) {
        if (s[0] === '~' || /[.,;:!?\-–()"'…]/.test(s)) continue;
        const vongs = vienMuc(env, s);
        const k = env.VD.khung(s);
        if (!Array.isArray(k) || k.length !== 2 || !Number.isFinite(k[0]) || !Number.isFinite(k[1])) {
          loi.push(`${nhan} "${s}": khung trả về không hợp lệ (${JSON.stringify(k)})`);
          continue;
        }
        let minX = Infinity;
        let maxX = -Infinity;
        for (const v of vongs) {
          for (const p of v) {
            if (p[0] < minX) minX = p[0];
            if (p[0] > maxX) maxX = p[0];
          }
        }
        const [mongMin, mongMax] = maxX > minX ? [minX, maxX] : [0, 0];
        if (Math.abs(k[0] - mongMin) > 1e-12 || Math.abs(k[1] - mongMax) > 1e-12) {
          loi.push(`${nhan} "${s}": khung=[${k[0]}, ${k[1]}] khác mép thật [${mongMin}, ${mongMax}]`);
        }
      }
    }
    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    return { dat: true, chiTiet: `đã đối chiếu ${dsKiem.length} mục ở cả 15° và 0°, khớp tuyệt đối mép nhỏ nhất và lớn nhất` };
  });

  // Phép kiểm 6: BE_RONG và NET_RIENG: khóa có thật trong CHU, số thứ tự nét có thật
  kiem(6, 'Tính hợp lệ của bảng BE_RONG và NET_RIENG', () => {
    const loi = [];
    const chu = SC.CHU || {};
    const strokes = SC.STROKES || {};
    const beRong = SC.BE_RONG;
    const netRieng = SC.NET_RIENG;

    if (!beRong || typeof beRong !== 'object' || Object.keys(beRong).length === 0) {
      loi.push('SC.BE_RONG rỗng hoặc không tồn tại');
    }
    if (!netRieng || typeof netRieng !== 'object') {
      loi.push('SC.NET_RIENG không tồn tại');
    }

    let soMucBeRong = 0;
    for (const [ch, dsNet] of Object.entries(beRong || {})) {
      if (!Object.prototype.hasOwnProperty.call(chu, ch)) {
        loi.push(`BE_RONG["${ch}"]: chữ không có trong CHU`);
        continue;
      }
      const nets = chu[ch] && chu[ch].cach && chu[ch].cach[0] && chu[ch].cach[0].net;
      if (!Array.isArray(nets)) {
        loi.push(`BE_RONG["${ch}"]: CHU["${ch}"] không có danh sách nét`);
        continue;
      }
      if (!dsNet || typeof dsNet !== 'object' || Object.keys(dsNet).length === 0) {
        loi.push(`BE_RONG["${ch}"]: không có chỉ số nét nào`);
        continue;
      }
      for (const khoaNet of Object.keys(dsNet)) {
        soMucBeRong++;
        if (!/^(0|[1-9]\d*)$/.test(khoaNet)) {
          loi.push(`BE_RONG["${ch}"]["${khoaNet}"]: số thứ tự nét không phải số nguyên không âm`);
          continue;
        }
        const idx = Number(khoaNet);
        if (idx < 0 || idx >= nets.length) {
          loi.push(`BE_RONG["${ch}"][${idx}]: vượt quá số nét thật (${nets.length})`);
        }
      }
    }

    // Kiểm các bảng con của NET_RIENG
    let soMucNetRieng = 0;
    if (netRieng && typeof netRieng === 'object') {
      for (const [ch, dsNet] of Object.entries(netRieng.doiNet || {})) {
        if (!Object.prototype.hasOwnProperty.call(chu, ch)) {
          loi.push(`NET_RIENG.doiNet["${ch}"]: chữ không có trong CHU`);
          continue;
        }
        const nets = chu[ch].cach[0].net;
        for (const [khoaNet, vec] of Object.entries(dsNet || {})) {
          soMucNetRieng++;
          const idx = Number(khoaNet);
          if (!/^(0|[1-9]\d*)$/.test(khoaNet) || idx < 0 || idx >= nets.length) {
            loi.push(`NET_RIENG.doiNet["${ch}"]["${khoaNet}"]: số thứ tự nét không có thật (CHU có ${nets.length} nét)`);
          }
          if (!Array.isArray(vec) || vec.length !== 2 || !Number.isFinite(vec[0]) || !Number.isFinite(vec[1])) {
            loi.push(`NET_RIENG.doiNet["${ch}"]["${khoaNet}"]: độ dời không phải cặp số hữu hạn`);
          }
        }
      }

      for (const [ch, dsDau] of Object.entries(netRieng.doiDau || {})) {
        if (!Object.prototype.hasOwnProperty.call(chu, ch)) {
          loi.push(`NET_RIENG.doiDau["${ch}"]: chữ không có trong CHU`);
          continue;
        }
        for (const [dau, vec] of Object.entries(dsDau || {})) {
          soMucNetRieng++;
          if (!Object.prototype.hasOwnProperty.call(strokes, dau) || !strokes[dau].dau) {
            loi.push(`NET_RIENG.doiDau["${ch}"]["${dau}"]: không phải dấu thanh hợp lệ trong STROKES`);
          }
          if (!Array.isArray(vec) || vec.length !== 2 || !Number.isFinite(vec[0]) || !Number.isFinite(vec[1])) {
            loi.push(`NET_RIENG.doiDau["${ch}"]["${dau}"]: độ dời không phải cặp số hữu hạn`);
          }
        }
      }

      for (const [dau, duong] of Object.entries(netRieng.dau || {})) {
        soMucNetRieng++;
        if (!Object.prototype.hasOwnProperty.call(strokes, dau) || !strokes[dau].dau) {
          loi.push(`NET_RIENG.dau["${dau}"]: không có trong STROKES`);
        }
        if (!Array.isArray(duong) || duong.length === 0) {
          loi.push(`NET_RIENG.dau["${dau}"]: đường nét rỗng`);
        }
      }

      const loaiDauTrongChu = new Set();
      for (const muc of Object.values(chu)) {
        for (const n of (muc && muc.cach && muc.cach[0] && muc.cach[0].net) || []) {
          if (n && n.dau && n.loai) loaiDauTrongChu.add(n.loai);
        }
      }
      for (const [loaiPhu, cauHinh] of Object.entries(netRieng.dyChong || {})) {
        soMucNetRieng++;
        if (!loaiDauTrongChu.has(loaiPhu)) {
          loi.push(`NET_RIENG.dyChong["${loaiPhu}"]: không có dấu phụ loại này trong CHU`);
        }
        for (const [k, v] of Object.entries(cauHinh || {})) {
          if (k !== 'macDinh' && (!Object.prototype.hasOwnProperty.call(strokes, k) || !strokes[k].dau)) {
            loi.push(`NET_RIENG.dyChong["${loaiPhu}"]["${k}"]: không phải dấu thanh trong STROKES`);
          }
          if (typeof v !== 'number' || !Number.isFinite(v)) {
            loi.push(`NET_RIENG.dyChong["${loaiPhu}"]["${k}"]: giá trị không phải số hữu hạn`);
          }
        }
      }
    }

    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    return {
      dat: true,
      chiTiet: `${Object.keys(beRong).length} chữ (${soMucBeRong} mục nét) trong BE_RONG và ${soMucNetRieng} mục trong NET_RIENG đều trỏ đúng CHU, STROKES và số thứ tự nét`,
    };
  });

  // Phép kiểm 7: SCRIPTS.th không đổi khi nạp scripts-vd.js, DUCTUS của vd là đối tượng riêng
  kiem(7, 'SCRIPTS.th không bị biến đổi và DUCTUS của vd tách biệt', () => {
    const loi = [];
    if (env15.jsonThTruoc !== env15.jsonThSau) {
      loi.push('JSON của SCRIPTS.th bị thay đổi ngay khi nạp scripts-vd.js');
    }
    const jsonThSauChay = JSON.stringify(env15.ctx.SCRIPTS.th);
    if (env15.jsonThTruoc !== jsonThSauChay) {
      loi.push('JSON của SCRIPTS.th bị thay đổi sau khi chạy th-render.js và vd-render.js cho vd');
    }
    const dTh = env15.ctx.SCRIPTS.th.DUCTUS;
    const dVd = env15.ctx.SCRIPTS.vd.DUCTUS;
    if (!dVd || typeof dVd !== 'object' || Array.isArray(dVd)) {
      loi.push('SCRIPTS.vd.DUCTUS không phải đối tượng hợp lệ');
    } else if (dVd === dTh) {
      loi.push('SCRIPTS.vd.DUCTUS dùng chung tham chiếu với SCRIPTS.th.DUCTUS');
    }
    if (Object.keys(dTh || {}).length !== 0) {
      loi.push(`SCRIPTS.th.DUCTUS bị ghi lây (${Object.keys(dTh).length} khóa)`);
    }
    if (Object.keys(dVd || {}).length === 0) {
      loi.push('SCRIPTS.vd.DUCTUS rỗng sau khi dựng');
    }
    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    return {
      dat: true,
      chiTiet: `JSON của SCRIPTS.th giữ nguyên trước và sau nạp/chạy; SCRIPTS.vd.DUCTUS là đối tượng riêng (${Object.keys(dVd).length} khóa, SCRIPTS.th.DUCTUS vẫn 0 khóa)`,
    };
  });

  // Phép kiểm 8: COURSE của vd: mã nét có trong STROKES, chữ có trong CHU, mã bài không trùng
  kiem(8, 'Cấu trúc COURSE của vd (mã nét, chữ trong CHU, không trùng mã bài)', () => {
    const loi = [];
    const course = SC.COURSE;
    const strokes = SC.STROKES || {};
    const chu = SC.CHU || {};
    const dauCau = env15.TH_DAU_CAU;
    if (!Array.isArray(course) || course.length === 0) {
      return { dat: false, chiTiet: 'SCRIPTS.vd.COURSE rỗng hoặc không hợp lệ' };
    }

    const daThayId = new Set();
    let soBai = 0;
    let soStroke = 0;
    let soChuoi = 0;

    for (const phan of course) {
      for (const bai of (phan && Array.isArray(phan.lessons) ? phan.lessons : [])) {
        soBai++;
        if (!bai || typeof bai.id !== 'string' || !bai.id.trim()) {
          loi.push(`bài thứ ${soBai}: thiếu mã bài hợp lệ`);
          continue;
        }
        if (daThayId.has(bai.id)) {
          loi.push(`mã bài "${bai.id}" bị trùng`);
        }
        daThayId.add(bai.id);

        for (const dong of bai.rows || []) {
          if (!Array.isArray(dong) || dong.length === 0) continue;
          if (dong[0] === 'stroke') {
            soStroke++;
            const ma = dong[1];
            if (typeof ma !== 'string' || !Object.prototype.hasOwnProperty.call(strokes, ma)) {
              loi.push(`bài "${bai.id}": mã nét "${ma}" không có trong STROKES`);
            }
          } else if (dong[0] === 'rep' || dong[0] === 'pair') {
            soChuoi++;
            if (typeof dong[1] !== 'string') {
              loi.push(`bài "${bai.id}": dòng ${dong[0]} thiếu chuỗi`);
              continue;
            }
            for (const ch of dong[1].normalize('NFC')) {
              if (ch === ' ' || ch === '\u00A0' || ch === '\t' || ch === '\n' || ch === '\r' || dauCau.includes(ch)) continue;
              const goc = ch.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');
              if (!Object.prototype.hasOwnProperty.call(chu, goc) || !env15.ctx.hinhChuTH(ch)) {
                loi.push(`bài "${bai.id}" ("${dong[1]}"): ký tự "${ch}" (gốc "${goc}") không có trong CHU`);
              }
            }
          }
        }
      }
    }

    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    return {
      dat: true,
      chiTiet: `${soBai} bài không trùng mã, ${soStroke} dòng nét cơ bản khớp STROKES và ${soChuoi} dòng chữ đều có trong CHU`,
    };
  });

  // Phép kiểm 9: khóa vd1:…, khóa có ~ và @ qua được laKhoaApp đọc từ src/ui/session.js; khóa lạ bị chặn
  kiem(9, 'Biểu thức laKhoaApp trong src/ui/session.js', () => {
    const m = /^const\s+laKhoaApp\s*=.+$/m.exec(nguon.session);
    if (!m) {
      return { dat: false, chiTiet: 'không tìm thấy khai báo const laKhoaApp trong src/ui/session.js' };
    }
    const ctxKhoa = vm.createContext({});
    const laKhoaApp = vm.runInContext(`${m[0]}\nlaKhoaApp;`, ctxKhoa, { filename: 'src/ui/session.js#laKhoaApp' });
    if (typeof laKhoaApp !== 'function') {
      return { dat: false, chiTiet: 'laKhoaApp trích từ src/ui/session.js không phải hàm' };
    }

    const khoaHopLe = [
      'vd1:done',
      'vd1:last',
      'vd1:pen',
      'vd1:ink6:vd-t1:to',
      'vd1:ink6:vd-t1~g0:to',
      'vd1:ink6:review@2026-11-30:nho',
      'vd1:ink6:free~g0@1a2b3c:to',
      'th1:ink6:th-n3~2:to',
      'td1:vdGoc',
      'td1:thuVd',
      'qs1:ink6:luyen@abc123:to',
    ];
    const khoaLa = [
      'xx1:done',
      'vd2:done',
      'vd1:',
      '__proto__',
      'constructor',
      'prototype',
      'vd1:done;alert(1)',
      'vd1:co dau cach',
      'vd1:a/b',
      'vd1:<script>',
      'vd1:' + 'a'.repeat(160),
      '',
      null,
      123,
    ];

    const loi = [];
    for (const k of khoaHopLe) {
      if (laKhoaApp(k) !== true) loi.push(`khóa hợp lệ bị chặn: "${k}"`);
    }
    for (const k of khoaLa) {
      if (laKhoaApp(k) !== false) loi.push(`khóa lạ lọt qua: ${JSON.stringify(k)}`);
    }

    if (loi.length) return { dat: false, chiTiet: tomTatLoi(loi) };
    return {
      dat: true,
      chiTiet: `${khoaHopLe.length} khóa hợp lệ (vd1:…, có ~ và @) đều qua; ${khoaLa.length} khóa lạ đều bị chặn`,
    };
  });

  const tong = soDat + soHong;
  console.log(`\nTổng kết: ${soDat}/${tong} phép kiểm đạt${soHong ? `, ${soHong} phép kiểm hỏng` : ''}.`);
  if (soHong > 0) process.exit(1);
}

try {
  main();
} catch (e) {
  console.error('Lỗi khởi tạo phép kiểm Chữ Việt thanh đậm: ' + e.message);
  process.exit(1);
}
