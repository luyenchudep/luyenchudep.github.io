/* ================== VẼ NÉT THANH ĐẬM TỪ ĐƯỜNG TÂM NÉT ==================
   Dùng cho kiểu chữ có CHU và có cờ dam (Chữ Việt thanh đậm). Mỗi nét: lấy mẫu đường tâm, tính bề rộng theo hướng kéo viết
   (xuống đậm, lên và ngang mảnh, chỉnh riêng từng chữ trong SC.BE_RONG), dựng đường viền kín rồi áp độ nghiêng.
   Kết quả (đơn vị chữ, đã nghiêng) được nhớ theo chuỗi; đổi độ nghiêng thì tải lại trang nên không cần xóa bộ nhớ. */
const VD = (() => {
function layChinhRieng(goc, netIdx) {
  if (!goc || netIdx === undefined || netIdx < 0) return null;
  const b = SC.BE_RONG && SC.BE_RONG[goc];
  return b ? (b[netIdx] || null) : null;
}

function layKieuDau(loai) {
  if (loai === "dausac" || loai === "dauhuyen") return "thon";
  if (loai === "mu") return "mu";
  if (loai === "dauhoi" || loai === "daunga" || loai === "trang" || loai === "rau") return "dau_hai_dau_manh";
  return "";
}

/* ================== BỘ VẼ NÉT THANH ĐẬM SẠCH, TÁCH HÀM ================== */
const W_MAX = 0.15;        // bề rộng tối đa nét kéo xuống (đơn vị chữ)
const W_MIN = 0.035;       // bề rộng nét đưa lên, ngang, nét nối (đơn vị chữ)
const W_FLOOR = 0.022;     // sàn tối thiểu để nét không bao giờ bằng 0
const W_DOT = 0.12;        // đường kính chấm tròn (dấu nặng, chấm i, j)
const MAX_DW = 0.008;      // chặn bước bề rộng giữa hai điểm liền nhau (<= 0,01)
const R_PRE = 0.20;        // khoảng giảm mượt trước chỗ đổi chiều
const R_POST = 0.11;       // khoảng tăng mượt sau chỗ đổi chiều cong
const R_FOOT = 0.16;       // khoảng gọn chân nét khi rê ngược thẳng lên
const SIGMA = 0.032;       // độ rộng bộ lọc Gauss theo độ dài cung
const CAP_STEPS = 12;      // số đoạn cung bo đầu nét tròn
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const smoothstep = t => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};
function unitVec(dx, dy) {
  const l = Math.hypot(dx, dy);
  return l > 1e-9 ? [dx / l, dy / l] : [1, 0];
}

/* Gộp nét liền (lien: true) và nét nối trước khi tách đoạn trơn */
function gopNetChuoi(dan) {
  const allChains = [];
  const charInfo = new Array(dan.chu.length).fill(null);
  let nextNetKey = 1;

  for (let ci = 0; ci < dan.chu.length; ci++) {
    const c = dan.chu[ci];
    if (c.dauCau || !c.h) continue;
    const bodyNets = thThan(c.h);
    const firstBodyNet = bodyNets[0];
    const lastBodyNet = bodyNets[bodyNets.length - 1];

    let curChain = null;
    let firstBodyChain = null;
    let lastBodyChain = null;

    for (const n of c.h.nets) {
      const shifted = thDoi(n.d, c.x, 0);
      const isDau = !!n.dau;
      const netKey = nextNetKey++;
      const meta = {
        isNoi: false, isDau, loai: n.loai || "",
        goc: n.goc || "", netIdx: n.so !== undefined ? n.so : -1,
        origLen: n.dai || thDoDai(n.d), sOffset: n.lech || 0, netKey
      };
      const canMerge = !isDau && n.lien && curChain && !curChain.isDau;
      if (canMerge) {
        const lastCmd = curChain.segs[curChain.segs.length - 1].cmd;
        const ex = lastCmd[lastCmd.length - 2], ey = lastCmd[lastCmd.length - 1];
        const sx = shifted[0][1], sy = shifted[0][2];
        if (Math.hypot(ex - sx, ey - sy) <= TH_NOI_SAT + 0.005) {
          for (let k = 1; k < shifted.length; k++) {
            curChain.segs.push({ cmd: shifted[k], ...meta });
          }
          if (n === lastBodyNet) lastBodyChain = curChain;
          continue;
        }
      }
      const chObj = {
        segs: shifted.map(cmd => ({ cmd, ...meta })),
        isDau,
        mergedInto: null
      };
      allChains.push(chObj);
      if (!isDau) curChain = chObj;
      if (n === firstBodyNet) firstBodyChain = chObj;
      if (n === lastBodyNet) lastBodyChain = chObj;
    }
    charInfo[ci] = { firstBodyChain, lastBodyChain };
  }

  const rootOf = ch => { while (ch && ch.mergedInto) ch = ch.mergedInto; return ch; };

  for (const link of dan.noi) {
    const aInfo = charInfo[link.tu];
    const bInfo = charInfo[link.den];
    if (!aInfo || !bInfo || !aInfo.lastBodyChain || !bInfo.firstBodyChain) continue;
    const chA = rootOf(aInfo.lastBodyChain);
    const chB = rootOf(bInfo.firstBodyChain);
    if (!chA || !chB || chA === chB) continue;

    const noiKey = nextNetKey++;
    for (let k = 1; k < link.d.length; k++) {
      chA.segs.push({
        cmd: link.d[k], isNoi: true, isDau: false, loai: "noi",
        goc: "", netIdx: -1, origLen: 1, sOffset: 0, netKey: noiKey
      });
    }
    for (let k = 1; k < chB.segs.length; k++) {
      chA.segs.push(chB.segs[k]);
    }
    chB.mergedInto = chA;
  }

  return allChains.filter(ch => !ch.mergedInto);
}

/* Lấy mẫu đường tâm dày và đều (bước ~0,008 đơn vị) để chuyển bề rộng không tạo bậc */
function layMauChuoiNet(chain) {
  const pts = [];
  let cx = 0, cy = 0;
  let curNetKey = -1, sInNet = 0;

  for (let si = 0; si < chain.segs.length; si++) {
    const seg = chain.segs[si];
    const { cmd, isNoi, isDau, loai, goc, netIdx, origLen, sOffset, netKey } = seg;
    if (netKey !== curNetKey) {
      curNetKey = netKey;
      sInNet = sOffset || 0;
    }
    const op = cmd[0];
    if (op === "M") {
      cx = cmd[1]; cy = cmd[2];
      const uNet = origLen > 1e-6 ? clamp(sInNet / origLen, 0, 1) : 0;
      pts.push({ x: cx, y: cy, isNoi, isDau, loai, goc, netIdx, uNet, origLen });
    } else if (op === "L") {
      const ex = cmd[1], ey = cmd[2];
      const len = Math.hypot(ex - cx, ey - cy);
      if (len < 1e-7) { cx = ex; cy = ey; continue; }
      const steps = Math.max(20, Math.ceil(len / 0.008));
      let px = cx, py = cy;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const nx = cx + (ex - cx) * t;
        const ny = cy + (ey - cy) * t;
        sInNet += Math.hypot(nx - px, ny - py);
        const uNet = origLen > 1e-6 ? clamp(sInNet / origLen, 0, 1) : 0;
        pts.push({ x: nx, y: ny, isNoi, isDau, loai, goc, netIdx, uNet, origLen });
        px = nx; py = ny;
      }
      cx = ex; cy = ey;
    } else if (op === "C") {
      const x1 = cmd[1], y1 = cmd[2], x2 = cmd[3], y2 = cmd[4], ex = cmd[5], ey = cmd[6];
      const polyLen = Math.hypot(x1 - cx, y1 - cy) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(ex - x2, ey - y2);
      const steps = Math.max(48, Math.min(240, Math.ceil(polyLen / 0.009)));
      let px = cx, py = cy;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps, u = 1 - t;
        const nx = u*u*u*cx + 3*u*u*t*x1 + 3*u*t*t*x2 + t*t*t*ex;
        const ny = u*u*u*cy + 3*u*u*t*y1 + 3*u*t*t*y2 + t*t*t*ey;
        const dStep = Math.hypot(nx - px, ny - py);
        if (dStep > 1e-6 || i === steps) {
          sInNet += dStep;
          const uNet = origLen > 1e-6 ? clamp(sInNet / origLen, 0, 1) : 0;
          pts.push({ x: nx, y: ny, isNoi, isDau, loai, goc, netIdx, uNet, origLen });
          px = nx; py = ny;
        }
      }
      cx = ex; cy = ey;
    }
  }

  const clean = [];
  for (let i = 0; i < pts.length; i++) {
    if (clean.length === 0 || i === pts.length - 1 ||
        Math.hypot(pts[i].x - clean[clean.length - 1].x, pts[i].y - clean[clean.length - 1].y) > 1e-5) {
      clean.push(pts[i]);
    }
  }
  if (clean.length > 2 &&
      Math.hypot(clean[clean.length - 1].x - clean[clean.length - 2].x, clean[clean.length - 1].y - clean[clean.length - 2].y) <= 1e-5) {
    clean.pop();
  }
  return clean;
}

function laVongKin(diem) {
  const N = diem.length;
  if (N <= 20) return false;
  if (Math.hypot(diem[N - 1].x - diem[0].x, diem[N - 1].y - diem[0].y) >= 0.012) return false;
  const v0 = unitVec(diem[1].x - diem[0].x, diem[1].y - diem[0].y);
  const v1 = unitVec(diem[N - 1].x - diem[N - 2].x, diem[N - 1].y - diem[N - 2].y);
  return (v0[0] * v1[0] + v0[1] * v1[1]) > 0.85;
}

/* Nhận diện góc đổi chiều gắt và loại góc (1: góc nhọn / đỉnh, 2: kéo thẳng xuống rê ngược thẳng lên) */
function phanTachGoc(pts) {
  const N = pts.length;
  const closed = laVongKin(pts);
  const cornerType = new Uint8Array(N);
  const cornerInY = new Float64Array(N);
  const cornerOutY = new Float64Array(N);
  const splitIndices = [0];

  for (let i = 1; i < N - 1; i++) {
    const vIn = unitVec(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    const vOut = unitVec(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    const dot = vIn[0] * vOut[0] + vIn[1] * vOut[1];
    if (dot < 0.35) {
      if (dot < -0.98 && vIn[1] < -0.95 && vOut[1] > 0.95) {
        cornerType[i] = 2; // kéo thẳng xuống rồi rê ngược thẳng lên (chân n, m, h, k, p)
      } else {
        cornerType[i] = 1; // đỉnh nhọn / góc đổi chiều (i, t, u, y, p, 1, 2, 4, 5, 7, ^, A, M, N, V...)
      }
      cornerInY[i] = vIn[1];
      cornerOutY[i] = vOut[1];
      splitIndices.push(i);
    }
  }
  splitIndices.push(N - 1);
  return { closed, cornerType, cornerInY, cornerOutY, splitIndices };
}

function tinhTiepTuyen(diem, closed) {
  const len = diem.length;
  const M = closed ? len - 1 : len;
  const tx = new Float64Array(len);
  const ty = new Float64Array(len);

  for (let j = 0; j < M; j++) {
    let u;
    if (closed) {
      const pPrev = diem[(j - 1 + M) % M];
      const pCur = diem[j];
      const pNext = diem[(j + 1) % M];
      const v1 = unitVec(pCur.x - pPrev.x, pCur.y - pPrev.y);
      const v2 = unitVec(pNext.x - pCur.x, pNext.y - pCur.y);
      const sx = v1[0] + v2[0], sy = v1[1] + v2[1];
      u = Math.hypot(sx, sy) > 1e-6 ? unitVec(sx, sy) : v1;
    } else if (j === 0) {
      u = unitVec(diem[1].x - diem[0].x, diem[1].y - diem[0].y);
    } else if (j === len - 1) {
      u = unitVec(diem[len - 1].x - diem[len - 2].x, diem[len - 1].y - diem[len - 2].y);
    } else {
      const v1 = unitVec(diem[j].x - diem[j - 1].x, diem[j].y - diem[j - 1].y);
      const v2 = unitVec(diem[j + 1].x - diem[j].x, diem[j + 1].y - diem[j].y);
      const sx = v1[0] + v2[0], sy = v1[1] + v2[1];
      u = Math.hypot(sx, sy) > 1e-6 ? unitVec(sx, sy) : v1;
    }
    tx[j] = u[0];
    ty[j] = u[1];
  }
  if (closed) { tx[len - 1] = tx[0]; ty[len - 1] = ty[0]; }
  return { tx, ty };
}

/* Độ cong có dấu theo bán kính đường tròn ngoại tiếp 3 điểm (Menger curvature) */
function tinhDoCongCoDau(diem, closed) {
  const len = diem.length;
  const M = closed ? len - 1 : len;
  const sk = new Float64Array(len);
  if (len < 3) return sk;

  for (let j = 0; j < M; j++) {
    if (!closed && (j === 0 || j === len - 1)) continue;
    const p0 = diem[closed ? (j - 1 + M) % M : j - 1];
    const p1 = diem[j];
    const p2 = diem[closed ? (j + 1) % M : j + 1];
    const ax = p1.x - p0.x, ay = p1.y - p0.y;
    const bx = p2.x - p1.x, by = p2.y - p1.y;
    const cx = p2.x - p0.x, cy = p2.y - p0.y;
    const la = Math.hypot(ax, ay), lb = Math.hypot(bx, by), lc = Math.hypot(cx, cy);
    const denom = la * lb * lc;
    if (denom > 1e-10) {
      const cross = ax * by - ay * bx; // > 0: rẽ trái (+N là phía lõm)
      sk[j] = (2 * cross) / denom;
    }
  }
  if (!closed) {
    sk[0] = sk[1];
    sk[len - 1] = sk[len - 2];
  } else {
    sk[len - 1] = sk[0];
  }
  return sk;
}

/* Độ cong hiệu dụng kết hợp cục bộ và cửa sổ cung 0,05 để giữ vòng cong thoáng, không xoắn */
function tinhDoCong(diem, sLoc, sTot, tx, ty, closed) {
  const len = diem.length;
  const M = closed ? len - 1 : len;
  const sk = tinhDoCongCoDau(diem, closed);
  const kappa = new Float64Array(len);
  const HALF_SPAN = 0.025;

  for (let j = 0; j < M; j++) {
    let j1 = j, j2 = j, ds = 0;
    if (closed) {
      let acc = 0, st = 0;
      while (acc < HALF_SPAN && st < M - 1) {
        const prev = (j1 - 1 + M) % M;
        acc += Math.hypot(diem[j1].x - diem[prev].x, diem[j1].y - diem[prev].y);
        j1 = prev; st++;
      }
      let acc2 = 0, st2 = 0;
      while (acc2 < HALF_SPAN && st2 < M - 1) {
        const next = (j2 + 1) % M;
        acc2 += Math.hypot(diem[next].x - diem[j2].x, diem[next].y - diem[j2].y);
        j2 = next; st2++;
      }
      ds = acc + acc2;
    } else {
      while (j1 > 0 && sLoc[j] - sLoc[j1] < HALF_SPAN) j1--;
      while (j2 < len - 1 && sLoc[j2] - sLoc[j] < HALF_SPAN) j2++;
      ds = sLoc[j2] - sLoc[j1];
    }
    const dAng = Math.acos(clamp(tx[j1] * tx[j2] + ty[j1] * ty[j2], -1, 1));
    const kSpan = ds > 1e-4 ? dAng / ds : 0;
    kappa[j] = Math.max(Math.abs(sk[j]), kSpan);
  }
  if (closed) kappa[len - 1] = kappa[0];
  return kappa;
}

function tinhKhoangNeo(sLoc, sTot, anchor, closed) {
  const len = sLoc.length;
  const M = closed ? len - 1 : len;
  const dBack = new Float64Array(len);
  const dFwd = new Float64Array(len);
  dBack.fill(1e9);
  dFwd.fill(1e9);

  if (closed) {
    let lastAnchor = -1;
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < M; j++) {
        const sCur = sLoc[j] + pass * sTot;
        if (anchor[j]) { lastAnchor = sCur; dBack[j] = 0; }
        else if (lastAnchor >= 0) dBack[j] = Math.min(dBack[j], sCur - lastAnchor);
      }
    }
    let nextAnchor = -1;
    for (let pass = 1; pass >= 0; pass--) {
      for (let j = M - 1; j >= 0; j--) {
        const sCur = sLoc[j] + pass * sTot;
        if (anchor[j]) { nextAnchor = sCur; dFwd[j] = 0; }
        else if (nextAnchor >= 0) dFwd[j] = Math.min(dFwd[j], nextAnchor - sCur);
      }
    }
    dBack[len - 1] = dBack[0];
    dFwd[len - 1] = dFwd[0];
  } else {
    let lastAnchor = -1;
    for (let j = 0; j < len; j++) {
      if (anchor[j]) { lastAnchor = sLoc[j]; dBack[j] = 0; }
      else if (lastAnchor >= 0) dBack[j] = sLoc[j] - lastAnchor;
    }
    let nextAnchor = -1;
    for (let j = len - 1; j >= 0; j--) {
      if (anchor[j]) { nextAnchor = sLoc[j]; dFwd[j] = 0; }
      else if (nextAnchor >= 0) dFwd[j] = nextAnchor - sLoc[j];
    }
  }
  return { dBack, dFwd };
}

function lamMuotGauss(arr, sLoc, sTot, closed, sigma) {
  const len = arr.length;
  const M = closed ? len - 1 : len;
  const dsWeight = new Float64Array(len);
  for (let j = 0; j < M; j++) {
    if (closed) {
      const sPrev = j === 0 ? sLoc[M - 1] - sTot : sLoc[j - 1];
      const sNext = j === M - 1 ? sTot : sLoc[j + 1];
      dsWeight[j] = Math.max(1e-5, 0.5 * (sNext - sPrev));
    } else if (j === 0) {
      dsWeight[j] = Math.max(1e-5, sLoc[1] - sLoc[0]);
    } else if (j === len - 1) {
      dsWeight[j] = Math.max(1e-5, sLoc[len - 1] - sLoc[len - 2]);
    } else {
      dsWeight[j] = Math.max(1e-5, 0.5 * (sLoc[j + 1] - sLoc[j - 1]));
    }
  }
  if (closed) dsWeight[len - 1] = dsWeight[0];

  const RAD = sigma * 3;
  const INV_2S2 = 0.5 / (sigma * sigma);
  const src = Float64Array.from(arr);

  for (let j = 0; j < M; j++) {
    let num = 0, den = 0;
    const sj = sLoc[j];
    if (closed) {
      for (let k = 0; k < M; k++) {
        let d = Math.abs(sLoc[k] - sj);
        if (d > sTot * 0.5) d = sTot - d;
        if (d <= RAD) {
          const w = Math.exp(-d * d * INV_2S2) * dsWeight[k];
          num += src[k] * w;
          den += w;
        }
      }
    } else {
      let k = j;
      while (k >= 0 && sj - sLoc[k] <= RAD) {
        const d = sj - sLoc[k];
        const w = Math.exp(-d * d * INV_2S2) * dsWeight[k];
        num += src[k] * w;
        den += w;
        k--;
      }
      k = j + 1;
      while (k < len && sLoc[k] - sj <= RAD) {
        const d = sLoc[k] - sj;
        const w = Math.exp(-d * d * INV_2S2) * dsWeight[k];
        num += src[k] * w;
        den += w;
        k++;
      }
    }
    arr[j] = den > 0 ? num / den : src[j];
  }
  if (closed) arr[len - 1] = arr[0];
}

/* Chặn chênh lệch bề rộng giữa hai điểm liền nhau <= maxDw mà vẫn giữ <= mọi trần bề rộng */
function gioiHanBuocRong(widths, closed, maxDw) {
  const len = widths.length;
  if (len < 2) return;
  if (closed) {
    const M = len - 1;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < M; i++) {
        const next = (i + 1) % M;
        if (widths[next] > widths[i] + maxDw) widths[next] = widths[i] + maxDw;
      }
      for (let i = M - 1; i >= 0; i--) {
        const prev = (i - 1 + M) % M;
        if (widths[prev] > widths[i] + maxDw) widths[prev] = widths[i] + maxDw;
      }
    }
    widths[len - 1] = widths[0];
  } else {
    for (let i = 1; i < len; i++) {
      if (widths[i] > widths[i - 1] + maxDw) widths[i] = widths[i - 1] + maxDw;
    }
    for (let i = len - 2; i >= 0; i--) {
      if (widths[i] > widths[i + 1] + maxDw) widths[i] = widths[i + 1] + maxDw;
    }
  }
}

function tatCaCungNet(diem) {
  const g0 = diem[0].goc, idx0 = diem[0].netIdx;
  for (let i = 1; i < diem.length; i++) {
    if (diem[i].goc !== g0 || diem[i].netIdx !== idx0 || diem[i].isNoi) return false;
  }
  return true;
}

/**
 * HÀM CHÍNH 1: Tính bề rộng từng điểm dọc theo một đoạn nét trơn (tọa độ chuẩn chưa nghiêng).
 * @param {Array<{x:number, y:number, isNoi?:boolean, isDau?:boolean, loai?:string, goc?:string, netIdx?:number, uNet?:number}>} diem
 * @param {Object} [tuyChon]
 * @returns {Float64Array}
 */
function beRongDoc(diem, tuyChon) {
  const len = diem.length;
  const widths = new Float64Array(len);
  if (len === 0) return widths;
  if (len === 1) { widths[0] = W_MIN; return widths; }

  const opt = tuyChon || {};
  const closed = opt.closed !== undefined ? !!opt.closed : laVongKin(diem);

  const sLoc = new Float64Array(len);
  for (let j = 1; j < len; j++) {
    sLoc[j] = sLoc[j - 1] + Math.hypot(diem[j].x - diem[j - 1].x, diem[j].y - diem[j - 1].y);
  }
  const sTot = sLoc[len - 1];
  if (sTot < 1e-6) { widths.fill(W_MIN); return widths; }

  const p0 = diem[0];
  const loai0 = opt.loai || p0.loai || "";
  const rule0 = opt.rule || layChinhRieng(p0.goc, p0.netIdx);
  const kieu = opt.kieu || (rule0 && rule0.kieu) || layKieuDau(loai0);

  /* Dấu sắc, dấu huyền: thon dần từ đầu đậm 0,09 về cuối mảnh 0,03 */
  if (kieu === "thon") {
    const wD = (rule0 && rule0.wDau) || 0.09;
    const wC = (rule0 && rule0.wCuoi) || 0.03;
    for (let j = 0; j < len; j++) {
      const u = sLoc[j] / sTot;
      widths[j] = wC + (wD - wC) * Math.pow(1 - u, 1.25);
    }
    gioiHanBuocRong(widths, false, MAX_DW);
    return widths;
  }

  /* Dấu mũ (^): hai đầu mảnh 0,03, nhánh xuống tối đa 0,075, nối đỉnh gọn */
  if (kieu === "mu") {
    const dySeg = diem[len - 1].y - diem[0].y;
    const wPeak = 0.044, wTip = 0.03, wMaxMu = 0.075;
    for (let j = 0; j < len; j++) {
      const u = sLoc[j] / sTot;
      if (dySeg >= 0) {
        widths[j] = wTip + (wPeak - wTip) * smoothstep(u);
      } else {
        const belly = Math.sin(Math.PI * Math.pow(u, 0.85));
        const base = wPeak * (1 - u) + wTip * u;
        widths[j] = Math.min(wMaxMu, base + (wMaxMu - base) * belly);
      }
    }
    gioiHanBuocRong(widths, false, MAX_DW);
    return widths;
  }

  /* Dấu hỏi, ngã, trăng, râu: tối đa 0,075, hai đầu mảnh 0,03 */
  if (kieu === "dau_hai_dau_manh") {
    const wMaxD = (rule0 && rule0.maxW) || 0.075;
    const wMinD = 0.03;
    const { ty: tyD } = tinhTiepTuyen(diem, false);
    for (let j = 0; j < len; j++) {
      const u = sLoc[j] / sTot;
      const envEnd = smoothstep(Math.min(u / 0.25, 1)) * smoothstep(Math.min((1 - u) / 0.25, 1));
      const downBias = Math.pow(Math.max(0, -tyD[j]), 1.1);
      const bell = Math.sin(Math.PI * u);
      const fac = envEnd * clamp(0.45 * bell + 0.55 * downBias, 0, 1);
      widths[j] = wMinD + (wMaxD - wMinD) * fac;
    }
    let peak = 0;
    for (let j = 0; j < len; j++) peak = Math.max(peak, widths[j] - wMinD);
    if (peak > 1e-4) {
      const scale = (wMaxD - wMinD) / peak;
      for (let j = 0; j < len; j++) widths[j] = wMinD + (widths[j] - wMinD) * scale;
    }
    lamMuotGauss(widths, sLoc, sTot, false, 0.025);
    for (let j = 0; j < len; j++) {
      const u = sLoc[j] / sTot;
      const tipCap = wMinD + (wMaxD - wMinD) * smoothstep(Math.min(u, 1 - u) / 0.18);
      widths[j] = clamp(widths[j], wMinD, Math.min(tipCap, wMaxD));
    }
    gioiHanBuocRong(widths, false, MAX_DW);
    return widths;
  }

  /* Nét cố định độ dày (VD gạch ngang t, đ = 0,045; nét ngang số 2, 4, 5, 7 = 0,05) */
  if (rule0 && rule0.coDinh !== undefined && tatCaCungNet(diem)) {
    widths.fill(rule0.coDinh);
    return widths;
  }

  const { tx, ty } = tinhTiepTuyen(diem, closed);
  const kappa = tinhDoCong(diem, sLoc, sTot, tx, ty, closed);

  const wMaxBase = opt.wMax || W_MAX;
  const wMinBase = opt.wMin || W_MIN;

  const raw = new Float64Array(len);
  const anchor = new Uint8Array(len);
  const cap = new Float64Array(len);
  const rPreArr = new Float64Array(len);
  const rPostArr = new Float64Array(len);
  const giamDeuArr = new Uint8Array(len);

  for (let j = 0; j < len; j++) {
    const p = diem[j];
    const r = layChinhRieng(p.goc, p.netIdx);
    const uN = p.uNet !== undefined ? p.uNet : (sLoc[j] / sTot);

    /* Giới hạn theo bán kính cong: nửa bề rộng <= 0,70 * R_cong => bề rộng <= 1,40 / kappa */
    let cMax = kappa[j] > 1e-4 ? Math.min(wMaxBase, 1.40 / kappa[j]) : wMaxBase;
    cMax = Math.max(W_FLOOR, cMax);

    let gain = 1.0;
    let fixedVal = -1;
    if (r) {
      if (r.coDinh !== undefined) fixedVal = r.coDinh;
      if (r.heSo !== undefined) gain = r.heSo;
      if (r.maxW !== undefined) cMax = Math.min(cMax, r.maxW);
      if (r.manh) {
        const margin = 0.055;
        for (const [u0, u1, wCap] of r.manh) {
          if (uN >= u0 && uN <= u1) {
            cMax = Math.min(cMax, wCap);
          } else if (uN > u0 - margin && uN < u0) {
            const t = smoothstep((uN - (u0 - margin)) / margin);
            cMax = Math.min(cMax, wMaxBase * (1 - t) + wCap * t);
          } else if (uN > u1 && uN < u1 + margin) {
            const t = smoothstep((u1 + margin - uN) / margin);
            cMax = Math.min(cMax, wMaxBase * (1 - t) + wCap * t);
          }
        }
      }
    }
    cap[j] = cMax;
    rPreArr[j] = (r && r.rTruoc !== undefined) ? r.rTruoc : R_PRE;
    rPostArr[j] = (r && r.rSau !== undefined) ? r.rSau : R_POST;
    giamDeuArr[j] = (r && r.giamDeu) ? 1 : 0;

    if (p.isNoi) {
      raw[j] = 0;
      anchor[j] = 1;
      cap[j] = Math.min(cap[j], W_MIN);
    } else if (fixedVal >= 0) {
      raw[j] = clamp((fixedVal - wMinBase) / (wMaxBase - wMinBase), 0, 1);
      cap[j] = Math.min(cap[j], fixedVal);
    } else {
      raw[j] = Math.pow(Math.max(0, -ty[j]), 1.6) * gain;
      if (ty[j] >= -0.05) anchor[j] = 1;
    }
  }

  const startCorner = opt.startCorner || 0;
  const endCorner = opt.endCorner || 0;
  const startPeak = !!opt.startPeak;
  const rFirst = layChinhRieng(diem[0].goc, diem[0].netIdx);
  const rLast = layChinhRieng(diem[len - 1].goc, diem[len - 1].netIdx);

  const hasWDau = !closed && rFirst && rFirst.wDau !== undefined;
  const hasWCuoi = !closed && rLast && rLast.wCuoi !== undefined;

  if (!closed) {
    if (startCorner === 1 && !startPeak && !hasWDau) anchor[0] = 1;
    if (endCorner === 1 && !hasWCuoi) anchor[len - 1] = 1;
  }

  const { dBack, dFwd } = tinhKhoangNeo(sLoc, sTot, anchor, closed);

  const wTarget = new Float64Array(len);
  for (let j = 0; j < len; j++) {
    let ePre;
    if (dFwd[j] >= rPreArr[j]) {
      ePre = 1;
    } else if (giamDeuArr[j]) {
      ePre = Math.sin(Math.PI * 0.5 * clamp(dFwd[j] / rPreArr[j], 0, 1));
    } else {
      ePre = smoothstep(dFwd[j] / rPreArr[j]);
    }
    const ePost = dBack[j] >= rPostArr[j] ? 1 : smoothstep(dBack[j] / rPostArr[j]);
    const rawPre = giamDeuArr[j] ? Math.min(raw[j], ePre) : raw[j] * ePre;
    let env = ePost;

    if (!closed && endCorner === 2 && !hasWCuoi) {
      const dEnd = sTot - sLoc[j];
      if (dEnd < R_FOOT) env *= 0.50 + 0.50 * smoothstep(dEnd / R_FOOT);
    }

    let wj = wMinBase + (wMaxBase - wMinBase) * rawPre * env;

    /* Đỉnh nét kéo xuống sau nét hất / rê ngược lên: đạt đủ đậm trong <= 0,08 đv từ đỉnh */
    if (!closed && startPeak && !hasWDau) {
      const sD = sLoc[j];
      const rDinh = (rFirst && rFirst.rDinh) || 0.08;
      if (sD < rDinh) {
        const wDinh = Math.min(cap[j], (rFirst && rFirst.wDinh) || 0.118);
        const t = smoothstep(sD / rDinh);
        const wFull = wMinBase + (wMaxBase - wMinBase) * rawPre;
        wj = wDinh * (1 - t) + wFull * t;
      }
    }

    /* Đầu tự do của nét sổ đi xuống (a, d, đ, g, q, 4...): đạt đủ đậm ngay gần đỉnh */
    if (!closed && startCorner === 0 && !startPeak && !hasWDau && ty[0] < -0.85 && cap[0] > 0.10) {
      const sD = sLoc[j];
      const rDinh = 0.07;
      if (sD < rDinh) {
        const wDinh = Math.min(cap[j], 0.122);
        const t = smoothstep(sD / rDinh);
        const wFull = wMinBase + (wMaxBase - wMinBase) * rawPre;
        wj = wDinh * (1 - t) + wFull * t;
      }
    }

    if (hasWDau) {
      const sD = sLoc[j];
      const rD = rFirst.rDau || 0.16;
      if (sD < rD) {
        const t = smoothstep(sD / rD);
        const wFull = wMinBase + (wMaxBase - wMinBase) * rawPre;
        wj = rFirst.wDau * (1 - t) + wFull * t;
      }
    }

    if (hasWCuoi) {
      const dEnd = sTot - sLoc[j];
      const rC = rLast.rCuoi || 0.18;
      if (dEnd < rC) {
        const t = smoothstep(dEnd / rC);
        wj = rLast.wCuoi * (1 - t) + wj * t;
      }
    }

    wTarget[j] = Math.min(wj, cap[j]);
  }

  lamMuotGauss(wTarget, sLoc, sTot, closed, SIGMA);

  for (let j = 0; j < len; j++) {
    widths[j] = clamp(wTarget[j], W_FLOOR, cap[j]);
  }
  if (hasWDau) {
    const rD = Math.min(0.06, (rFirst.rDau || 0.16) * 0.5);
    for (let j = 0; j < len && sLoc[j] < rD; j++) {
      const t = smoothstep(sLoc[j] / rD);
      widths[j] = Math.min(cap[j], rFirst.wDau * (1 - t) + widths[j] * t);
    }
    widths[0] = Math.min(cap[0], rFirst.wDau);
  }
  if (hasWCuoi) {
    const rC = Math.min(0.06, (rLast.rCuoi || 0.18) * 0.5);
    for (let j = len - 1; j >= 0 && (sTot - sLoc[j]) < rC; j--) {
      const t = smoothstep((sTot - sLoc[j]) / rC);
      widths[j] = Math.min(cap[j], rLast.wCuoi * (1 - t) + widths[j] * t);
    }
    widths[len - 1] = Math.min(cap[len - 1], rLast.wCuoi);
  }
  if (closed) widths[len - 1] = widths[0];

  gioiHanBuocRong(widths, closed, MAX_DW);
  return widths;
}

/* Thêm mũ đầu/cuối nét: "tron" (bán nguyệt) hoặc "vuong" (đầu vuông bo góc nhẹ kiểu ngòi viết) */
function themMuDauCuoi(ring, pt, nx, ny, tx, ty, r1, r2, style, capLift) {
  const rMin = Math.min(r1, r2);
  if (style === "vuong" && rMin > 0.022) {
    const c = Math.min(rMin * 0.48, capLift || 0.020);
    const stepsC = 5;
    const c1x = pt.x + (r1 - c) * nx, c1y = pt.y + (r1 - c) * ny;
    for (let k = 1; k <= stepsC; k++) {
      const a = (Math.PI * 0.5 * k) / stepsC;
      const ca = Math.cos(a), sa = Math.sin(a);
      ring.push([c1x + c * (ca * nx + sa * tx), c1y + c * (ca * ny + sa * ty)]);
    }
    const c2x = pt.x - (r2 - c) * nx, c2y = pt.y - (r2 - c) * ny;
    for (let k = 0; k < stepsC; k++) {
      const a = Math.PI * 0.5 + (Math.PI * 0.5 * k) / stepsC;
      const ca = Math.cos(a), sa = Math.sin(a);
      ring.push([c2x + c * (ca * nx + sa * tx), c2y + c * (ca * ny + sa * ty)]);
    }
  } else {
    const rTip = 0.5 * (r1 + r2);
    for (let k = 1; k < CAP_STEPS; k++) {
      const phi = (Math.PI * k) / CAP_STEPS;
      const cp = Math.cos(phi), sp = Math.sin(phi);
      const rSide = cp >= 0 ? r1 : r2;
      ring.push([
        pt.x + (cp * rSide) * nx + (sp * rTip) * tx,
        pt.y + (cp * rSide) * ny + (sp * rTip) * ty
      ]);
    }
  }
}

/**
 * HÀM CHÍNH 2: Dựng đa giác đường viền hai mép từ đường tâm và bề rộng (tọa độ chuẩn chưa nghiêng).
 * Trả về mảng các vòng đa giác kín: 1 vòng cho nét hở, 2 vòng (mép ngoài + mép trong ngược chiều) cho vòng khép kín.
 * @param {Array<{x:number, y:number}>} diem
 * @param {Float64Array|Array<number>} rong
 * @param {Object} [tuyChon] - { closed, capDau, capCuoi, capLiftDau, capLiftCuoi }
 * @returns {Array<Array<[number, number]>>}
 */
function vienNet(diem, rong, tuyChon) {
  const N = diem.length;
  if (N < 2) return [];
  const opt = tuyChon || {};
  const closed = opt.closed !== undefined ? !!opt.closed : laVongKin(diem);
  const M = closed ? N - 1 : N;

  const { tx, ty } = tinhTiepTuyen(diem, closed);
  const nx = new Float64Array(N);
  const ny = new Float64Array(N);
  for (let i = 0; i < M; i++) {
    nx[i] = -ty[i];
    ny[i] = tx[i];
  }
  if (closed) { nx[N - 1] = nx[0]; ny[N - 1] = ny[0]; }

  /* Chặn nửa bề rộng phía lõm theo bán kính cong để đa giác không bao giờ tự xoắn */
  const sk = tinhDoCongCoDau(diem, closed);
  const L = new Array(N);
  const R = new Array(N);
  for (let i = 0; i < M; i++) {
    const rBase = Math.max(0.005, (rong[i] !== undefined ? rong[i] : W_MIN) * 0.5);
    let rL = rBase, rR = rBase;
    if (sk[i] > 1e-4) rL = Math.min(rL, 0.78 / sk[i]);
    else if (sk[i] < -1e-4) rR = Math.min(rR, 0.78 / (-sk[i]));
    L[i] = [diem[i].x + nx[i] * rL, diem[i].y + ny[i] * rL];
    R[i] = [diem[i].x - nx[i] * rR, diem[i].y - ny[i] * rR];
  }
  if (closed) { L[N - 1] = L[0]; R[N - 1] = R[0]; }

  if (closed) {
    const ring1 = [];
    for (let i = 0; i < M; i++) ring1.push(L[i]);
    const ring2 = [];
    for (let i = M - 1; i >= 0; i--) ring2.push(R[i]);
    return [ring1, ring2];
  }

  const ring = [];
  for (let i = 0; i < N; i++) ring.push(L[i]);

  const rEndL = Math.hypot(L[N - 1][0] - diem[N - 1].x, L[N - 1][1] - diem[N - 1].y);
  const rEndR = Math.hypot(R[N - 1][0] - diem[N - 1].x, R[N - 1][1] - diem[N - 1].y);
  themMuDauCuoi(ring, diem[N - 1], nx[N - 1], ny[N - 1], tx[N - 1], ty[N - 1], rEndL, rEndR, opt.capCuoi || "tron", opt.capLiftCuoi || 0.020);

  for (let i = N - 1; i >= 0; i--) ring.push(R[i]);

  const rStartL = Math.hypot(L[0][0] - diem[0].x, L[0][1] - diem[0].y);
  const rStartR = Math.hypot(R[0][0] - diem[0].x, R[0][1] - diem[0].y);
  themMuDauCuoi(ring, diem[0], -nx[0], -ny[0], -tx[0], -ty[0], rStartR, rStartL, opt.capDau || "tron", opt.capLiftDau || 0.020);

  return [ring];
}

const chamTron = (cx, cy, r) => Array.from({ length: 24 }, (_, i) => { const a = -Math.PI * 2 * i / 24; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
function vongCuaNet(chain, ra) {
  const pts = layMauChuoiNet(chain);
  const N = pts.length;
  if (N < 2) return;

  let totalLen = 0;
  for (let i = 1; i < N; i++) {
    totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }

  /* Chấm tròn (chấm i, j và dấu nặng): đường kính 0,12 */
  if (totalLen < 0.06) {
    const mx = 0.5 * (pts[0].x + pts[N - 1].x);
    const my = 0.5 * (pts[0].y + pts[N - 1].y);
    ra.push(chamTron(mx, my, W_DOT * 0.5));
    return;
  }

  const { closed, cornerType, cornerInY, cornerOutY, splitIndices } = phanTachGoc(pts);

  for (let k = 0; k < splitIndices.length - 1; k++) {
    const a = splitIndices[k];
    const b = splitIndices[k + 1];
    if (b <= a) continue;
    const secClosed = closed && splitIndices.length === 2;

    /* Tách mảng điểm đoạn trơn; sao chép thông tin nét sang điểm đầu nếu đi qua góc chuyển nét */
    const segPts = pts.slice(a, b + 1);
    if (k > 0 && segPts.length >= 2) {
      const pFirst = segPts[0], pNext = segPts[1];
      if (pFirst.goc !== pNext.goc || pFirst.netIdx !== pNext.netIdx || pFirst.isNoi !== pNext.isNoi) {
        const ds0 = Math.hypot(pNext.x - pFirst.x, pNext.y - pFirst.y);
        const uStart = pNext.origLen > 1e-6 ? clamp(pNext.uNet - ds0 / pNext.origLen, 0, 1) : 0;
        segPts[0] = { ...pNext, x: pFirst.x, y: pFirst.y, uNet: uStart };
      }
    }

    const rFirst = layChinhRieng(segPts[0].goc, segPts[0].netIdx);
    const rLast = layChinhRieng(segPts[segPts.length - 1].goc, segPts[segPts.length - 1].netIdx);
    const sCorner = cornerType[a];
    const eCorner = cornerType[b];
    const isPeak = !secClosed && !segPts[0].isDau && !segPts[0].isNoi
      && sCorner === 1 && cornerInY[a] > 0.25 && cornerOutY[a] < -0.75
      && !(rFirst && (rFirst.wDau !== undefined || rFirst.coDinh !== undefined || (rFirst.maxW !== undefined && rFirst.maxW < 0.08)));

    const widths = beRongDoc(segPts, {
      closed: secClosed,
      startCorner: sCorner,
      endCorner: eCorner,
      startPeak: isPeak
    });

    /* Kiểu bo đầu nét: đầu vuông bo nhẹ cho đỉnh kéo xuống và chân rê ngược */
    const vStart = unitVec(segPts[1].x - segPts[0].x, segPts[1].y - segPts[0].y);
    const freeDownStart = !secClosed && !segPts[0].isDau && sCorner === 0 && vStart[1] < -0.85 && widths[0] > 0.095;
    const capDau = (rFirst && rFirst.capDau) || ((isPeak || freeDownStart) ? "vuong" : "tron");
    const capCuoi = (rLast && rLast.capCuoi) || (eCorner === 2 ? "vuong" : "tron");
    const capLiftDau = (rFirst && rFirst.capLiftDau) || 0.020;
    const capLiftCuoi = (rLast && rLast.capLiftCuoi) || 0.018;

    const rings = vienNet(segPts, widths, {
      closed: secClosed,
      capDau,
      capCuoi,
      capLiftDau,
      capLiftCuoi
    });
    for (const r of rings) if (r.length > 2) ra.push(r);
  }
}
/* Bớt điểm thừa trên đường viền (Douglas–Peucker, sai số 0,0025 đơn vị chữ): hình không đổi mà file PDF nhỏ hơn nhiều */
function botDiem(p, e) {
  const n = p.length, giu = new Uint8Array(n), ngan = [[0, n - 1]]; giu[0] = giu[n - 1] = 1;
  while (ngan.length) {
    const [a, b] = ngan.pop(); let m = 0, k = -1; const [ax, ay] = p[a], dx = p[b][0] - ax, dy = p[b][1] - ay, l = Math.hypot(dx, dy);
    for (let i = a + 1; i < b; i++) { const x = p[i][0] - ax, y = p[i][1] - ay, h = l > 1e-9 ? Math.abs(x * dy - y * dx) / l : Math.hypot(x, y); if (h > m) { m = h; k = i; } }
    if (m > e) { giu[k] = 1; ngan.push([a, k], [k, b]); }
  }
  return p.filter((_, i) => giu[i]);
}
const SAI_SO = 0.0025, nho = new Map(), NHO_TOI_DA = 600;
/* Đường viền của cả chuỗi ("~mã" là nét cơ bản), gồm các vòng kín cùng chiều nên tô chung một lượt (nét mờ không bị đậm chỗ giao) */
function vien(s, laNet) {
  const k = (laNet ? "\u0001" : "") + s;
  if (nho.has(k)) return nho.get(k);
  const ra = [], t = thTan();
  if (laNet) { const d = duongNetCoBanTH(s); if (d) vongCuaNet({ segs: d.map(cmd => ({ cmd, isNoi: false, isDau: !!SC.STROKES[s].dau, loai: SC.STROKES[s].dau ? s : "", goc: "", netIdx: -1, origLen: thDoDai(d), sOffset: 0, netKey: 1 })) }, ra); }
  else for (const c of gopNetChuoi(danChuoiTH(s))) vongCuaNet(c, ra);
  const kq = ra.map(r => botDiem(r, SAI_SO).map(([x, y]) => [x + y * t, y]));
  if (nho.size >= NHO_TOI_DA) nho.delete(nho.keys().next().value);
  nho.set(k, kq);
  return kq;
}
function to(ctx, s, x, b, xh, mau, laNet) {
  ctx.save(); ctx.setLineDash([]); ctx.fillStyle = mau; ctx.beginPath();
  for (const r of vien(s, laNet)) { r.forEach(([u, v], i) => i ? ctx.lineTo(x + u * xh, b - v * xh) : ctx.moveTo(x + u * xh, b - v * xh)); ctx.closePath(); }
  ctx.fill("nonzero"); ctx.restore();
}
/* Khung mực ngang [trái, phải] của chuỗi, đơn vị chữ */
function khung(s) {
  let a = 1e9, b = -1e9; for (const r of vien(s)) for (const [u] of r) { if (u < a) a = u; if (u > b) b = u; }
  for (const c of danChuoiTH(s).chu) if (c.dauCau) { const x = c.x + dauCauLech(c, s); a = Math.min(a, x); b = Math.max(b, x + TH_RONG_DAU_CAU); }   /* dấu câu vẽ bằng phông giao diện */
  return b > a ? [a, b] : [0, 0];
}
return { vien, to, khung };
})();
