/*
  Mô-đun ghép đường tâm nét cho các ký tự Latin mở rộng (GF Latin Core + dấu chồng tiếng Việt)
  dùng chung cho hai bộ sinh font Sao Mai Tập Viết (nét đều) và Xoan (thanh đậm).

  Cách gọi:
    const { ghepThem } = require('./ghep-them');
    const kq = ghepThem(SC, NT);
    // SC: đối tượng SCRIPTS.th (hoặc SCRIPTS.vd) của app, có SC.CHU và SC.STROKES.
    // NT: đối tượng đọc từ tools/font/net-them/th.js, có NT.DAU và NT.CHU.

  Giá trị trả về (không làm đổi SC hay NT):
    - chu:     mọi ký tự có mã Unicode cần thêm (43 hình trong NT.CHU + các chữ ghép, chữ không chấm,
               chữ Ð và 13 dấu phụ tách riêng), đúng khuôn CHU ({ rong, cach: [{ ten, net }] }).
    - toHop:   9 dấu kết hợp nhóm 6 (độ rộng 0, tâm ngang x = 0, đáy ô dấu trên y = 1,1, đỉnh dấu dưới y = 0).
    - khongMa: 12 glyph không gắn mã Unicode (4 glyph của GF_Latin_Core và 8 dấu chồng tiếng Việt).
    - nen:     ánh xạ chữ ghép (gồm cả ı, ȷ, Ð) sang chữ gốc để bản Xoan chép bảng nét thanh đậm.
    - ghep:    danh sách cặp [chuỗi NFD, chữ dựng sẵn] cho bảng ghép ccmp.

  Quy ước hệ tọa độ (giống CHU của app):
    - 1 đơn vị = chiều cao thân chữ thường (x-height); trục y hướng lên trên; y = 0 là đường chân;
      mép trái chữ ở x = 0.
    - Mọi dấu trên (trong SC.STROKES, NT.DAU, và dấu mũ/trăng dời về ô 0–0,5) nằm trong ô chuẩn
      rộng 0,5, cao 0,5 (tâm ngang x = 0,25); khi đặt lên chữ, dời đáy ô dấu cao hơn đỉnh chữ 0,1
      (giống hàm hinhChuTH của app), riêng dấu vòng tròn trên Å, å, Ů, ů dời sát hơn (0,05).
    - Mọi dấu dưới nằm trong dải y <= 0 với đường chân y = 0 (cedilla, ogonek chạm y = 0;
      commabelow có sẵn khoảng hở dưới đường chân).
*/
'use strict';

/* Vị trí ngang của tâm dấu trên từng nguyên âm (chép từ TH_TAM_DAU trong src/engine/th-render.js) */
const TH_TAM_DAU = {
  a: 0.4, 'ă': 0.4, 'â': 0.4, e: 0.38, 'ê': 0.36, i: 0.28, o: 0.4, 'ô': 0.4, 'ơ': 0.4, u: 0.57, 'ư': 0.57, y: 0.57,
  A: 1.38, 'Ă': 1.38, 'Â': 1.38, E: 1, 'Ê': 1, I: 0.55, O: 1, 'Ô': 1, 'Ơ': 1, U: 1.17, 'Ư': 1.17, Y: 1.17,
};

/* Ánh xạ mã dấu kết hợp Unicode sang tên dấu trong kho */
const MA_DAU = {
  '\u0300': 'dauhuyen',
  '\u0301': 'dausac',
  '\u0302': 'mu',
  '\u0303': 'daunga',
  '\u0304': 'macron',
  '\u0306': 'trang',
  '\u0307': 'dotaccent',
  '\u0308': 'diaeresis',
  '\u030A': 'ring',
  '\u030B': 'hungarumlaut',
  '\u030C': 'caron',
  '\u0326': 'commabelow',
  '\u0327': 'cedilla',
  '\u0328': 'ogonek',
};

/* Tên các dấu đặt dưới đường chân */
const DAU_DUOI = new Set(['commabelow', 'cedilla', 'ogonek']);

/* Loại nét gắn cho từng dấu khi thêm vào chữ (luôn kèm dau: 1) */
const LOAI_DAU = {
  dauhuyen: 'dauhuyen',
  dausac: 'dausac',
  dauhoi: 'dauhoi',
  daunga: 'daunga',
  daunang: 'daunang',
  mu: 'mu',
  trang: 'trang',
  macron: 'ngang',
  dotaccent: 'cham',
  diaeresis: 'cham',
  ring: 'congkin',
  hungarumlaut: 'dausac',
  caron_alt: 'dausac',
  commabelow: 'dausac',
  caron: 'mu',
  cedilla: 'conghotrai',
  ogonek: 'conghophai',
};

/* Nhóm 5: 13 ký tự dấu phụ tách riêng (rong = 0,5, tâm ngang x = 0,25) */
const DAU_TACH_RIENG = {
  '\u0060': 'dauhuyen',      // `
  '\u00A8': 'diaeresis',     // ¨
  '\u00AF': 'macron',        // ¯
  '\u00B4': 'dausac',        // ´
  '\u00B8': 'cedilla',       // ¸
  '\u02C6': 'mu',            // ˆ
  '\u02C7': 'caron',         // ˇ
  '\u02D8': 'trang',         // ˘
  '\u02D9': 'dotaccent',     // ˙
  '\u02DA': 'ring',          // ˚
  '\u02DB': 'ogonek',        // ˛
  '\u02DC': 'daunga',        // ˜
  '\u02DD': 'hungarumlaut',  // ˝
};

/* Nhóm 6: 9 dấu kết hợp đưa vào toHop (độ rộng 0) */
const DS_TO_HOP = [
  '\u0304', '\u0307', '\u0308', '\u030A', '\u030B', '\u030C',
  '\u0326', '\u0327', '\u0328',
];

/* Trường hợp riêng 1: bốn chữ dùng dấu móc trên (caron_alt) đặt ngay bên phải đỉnh nét cao,
   cộng thêm 0,25 vào rong để không chạm chữ đứng sau.
   yDay: tung độ đáy dấu; yNguong: ngưỡng tung độ lọc phần thân trên để đo mép phải nét sổ. */
const CHU_CARON_ALT = {
  'ď': { yDay: 2.1, yNguong: 1.2 },
  'ľ': { yDay: 2.1, yNguong: 1.2 },
  'ť': { yDay: 1.2, yNguong: 1.1 },
  'Ľ': { yDay: 2.1, yNguong: 1.5 },
};

/* Trường hợp riêng 2: các chữ mà Unicode tách ra U+0327 (cedilla) nhưng chuẩn chữ phải vẽ bằng commabelow */
const CHU_PHAY_DUOI = new Set(['Ķ', 'ķ', 'Ļ', 'ļ', 'Ņ', 'ņ', 'Ģ']);

/* Trường hợp riêng 3: chữ ģ (U+0123) có nét khuyết dưới nên vẽ dấu phẩy ngược đặt trên chữ */
const CHU_PHAY_NGUOC_TREN = new Set(['ģ']);

/* Trường hợp riêng 4: chữ có dấu vòng tròn đặt sát đỉnh hơn (đáy ô dấu cách đỉnh 0,05 thay vì 0,1) */
const CHU_VONG_SAT = new Set(['Å', 'å', 'Ů', 'ů']);

/* 8 glyph dấu chồng tiếng Việt không gắn mã Unicode (GF_Latin_Vietnamese) */
const DAU_CHONG = [
  ['brevecomb_acutecomb', 'trang', 'dausac'],
  ['brevecomb_gravecomb', 'trang', 'dauhuyen'],
  ['brevecomb_hookabovecomb', 'trang', 'dauhoi'],
  ['brevecomb_tildecomb', 'trang', 'daunga'],
  ['circumflexcomb_acutecomb', 'mu', 'dausac'],
  ['circumflexcomb_gravecomb', 'mu', 'dauhuyen'],
  ['circumflexcomb_hookabovecomb', 'mu', 'dauhoi'],
  ['circumflexcomb_tildecomb', 'mu', 'daunga'],
];

/* ---------- Hàm phụ xử lý đường nét và hình học ---------- */

function lamTron(v) {
  const r = Math.round(v * 10000) / 10000;
  return r === 0 ? 0 : r;
}

function chepDuong(d) {
  return d.map(g => g.slice());
}

function doiDuong(d, dx, dy) {
  return d.map(g => {
    const kq = [g[0]];
    for (let i = 1; i < g.length; i += 2) {
      kq.push(lamTron(g[i] + dx), lamTron(g[i + 1] + dy));
    }
    return kq;
  });
}

function xoayDuong180(d, cx, cy) {
  return d.map(g => {
    const kq = [g[0]];
    for (let i = 1; i < g.length; i += 2) {
      kq.push(lamTron(2 * cx - g[i]), lamTron(2 * cy - g[i + 1]));
    }
    return kq;
  });
}

function chepNet(n) {
  const o = { loai: n.loai, d: chepDuong(n.d) };
  if (n.lien) o.lien = n.lien;
  if (n.dau) o.dau = n.dau;
  return o;
}

function doiNet(n, dx, dy) {
  const o = chepNet(n);
  o.d = doiDuong(n.d, dx, dy);
  return o;
}

function chepChu(mau) {
  const o = {};
  if (mau.ma !== undefined) o.ma = mau.ma;
  o.rong = mau.rong;
  if (mau.vao) o.vao = mau.vao.slice();
  if (mau.ra) o.ra = mau.ra.slice();
  o.cach = mau.cach.map(c => ({
    ten: c.ten,
    net: c.net.map(chepNet),
  }));
  return o;
}

function khungDuong(dsDuong) {
  let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
  for (const d of dsDuong) {
    for (const g of d) {
      for (let i = 1; i < g.length; i += 2) {
        const x = g[i], y = g[i + 1];
        if (x < xMin) xMin = x;
        if (x > xMax) xMax = x;
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      }
    }
  }
  return { xMin, xMax, yMin, yMax };
}

/* Đỉnh cao nhất của chữ (tung độ lớn nhất trong mọi lệnh nét, giống thDinh của th-render.js) */
function dinhChu(nets) {
  let t = 0;
  for (const n of nets) {
    for (const g of n.d) {
      for (let i = 2; i < g.length; i += 2) {
        if (g[i] > t) t = g[i];
      }
    }
  }
  return t;
}

/* Mép phải phần thân trên của chữ (các điểm có y >= yNguong) để đặt caron_alt bên phải đỉnh nét cao */
function mepPhaiTren(nets, yNguong) {
  let phai = -Infinity;
  for (const n of nets) {
    for (const g of n.d) {
      for (let i = 1; i < g.length; i += 2) {
        if (g[i + 1] >= yNguong && g[i] > phai) phai = g[i];
      }
    }
  }
  if (phai === -Infinity) {
    return khungDuong(nets.map(n => n.d)).xMax;
  }
  return phai;
}

/* Mép phải gần đường chân (y trong [-0,2; 0,15]) để ogonek luôn bám vào chân chữ (VD Į, Ę) */
function mepPhaiChan(nets) {
  let phai = -Infinity;
  for (const n of nets) {
    for (const g of n.d) {
      for (let i = 1; i < g.length; i += 2) {
        const y = g[i + 1];
        if (y >= -0.2 && y <= 0.15 && g[i] > phai) phai = g[i];
      }
    }
  }
  return phai === -Infinity ? Infinity : phai;
}

/* Gom toàn bộ các nét (d, d2, d3...) của một mục dấu trong NT.DAU */
function layDuongMucDau(muc) {
  const ds = [];
  if (muc.d) ds.push(chepDuong(muc.d));
  for (let k = 2; muc['d' + k]; k++) {
    ds.push(chepDuong(muc['d' + k]));
  }
  return ds;
}

/* Chuẩn bị kho hình dấu (bản chép sạch, không sửa SC hay NT):
   - Dấu trên ở trong ô 0–0,5 (tâm ngang x = 0,25).
   - Dấu dưới ở dải y <= 0 (đường chân y = 0). */
function taoKhoDau(SC, NT) {
  const kho = {};
  const R = SC.NET_RIENG;

  /* 4 dấu thanh dùng cho chữ Latin thêm và dấu chồng tiếng Việt */
  for (const ten of ['dauhuyen', 'dausac', 'dauhoi', 'daunga']) {
    const d = (R && R.dau && R.dau[ten]) ? R.dau[ten] : SC.STROKES[ten].d;
    kho[ten] = [chepDuong(d)];
  }

  /* Dấu mũ lấy từ nét loai="mu" của chữ â, dời về ô 0–0,5 (tâm x = 0,25, y = 0,10..0,32) */
  const netMu = SC.CHU['â'].cach[0].net.find(n => n.loai === 'mu');
  const kMu = khungDuong([netMu.d]);
  const cxMu = (kMu.xMin + kMu.xMax) / 2;
  kho.mu = [doiDuong(netMu.d, 0.25 - cxMu, -1.1)];

  /* Dấu trăng lấy từ nét loai="trang" của chữ ă, dời về ô 0–0,5 (tâm x = 0,25, y = 0,08..0,30) */
  const netTrang = SC.CHU['ă'].cach[0].net.find(n => n.loai === 'trang');
  const kTrang = khungDuong([netTrang.d]);
  const cxTrang = (kTrang.xMin + kTrang.xMax) / 2;
  kho.trang = [doiDuong(netTrang.d, 0.25 - cxTrang, -1.1)];

  /* 10 dấu phụ mới lấy từ NT.DAU */
  for (const [ten, muc] of Object.entries(NT.DAU)) {
    kho[ten] = layDuongMucDau(muc);
  }

  /* Dấu phẩy ngược đặt trên chữ ģ: xoay commabelow 180° quanh tâm rồi đưa vào ô 0–0,5 (yMin = 0,10) */
  const dsPhay = kho.commabelow;
  const kPhay = khungDuong(dsPhay);
  const cxPhay = (kPhay.xMin + kPhay.xMax) / 2;
  const cyPhay = (kPhay.yMin + kPhay.yMax) / 2;
  kho.commabelow_nguoc = dsPhay.map(d =>
    doiDuong(xoayDuong180(d, cxPhay, cyPhay), 0.25 - cxPhay, 0.1 - kPhay.yMin)
  );

  return kho;
}

function taoNetDau(dsDuong, loai, dx, dy) {
  return dsDuong.map(d => ({
    loai,
    dau: 1,
    d: doiDuong(d, dx, dy),
  }));
}

/* Đặt dấu trên chữ: tâm ngang tại tam, đáy ô dấu cao hơn đỉnh chữ một khoảng (mặc định 0,1) */
function datDauTren(kho, tenDau, tam, dinh, khoang) {
  const ds = kho[tenDau];
  const k = khungDuong(ds);
  const cx = (k.xMin + k.xMax) / 2;
  const dx = tam - cx;
  const dy = dinh + (khoang === undefined ? 0.1 : khoang);
  const tenLoai = tenDau === 'commabelow_nguoc' ? 'commabelow' : tenDau;
  return taoNetDau(ds, LOAI_DAU[tenLoai], dx, dy);
}

/* Đặt dấu dưới chữ (cedilla, commabelow, ogonek): đỉnh dấu chạm y = 0 (commabelow giữ khoảng hở vốn có) */
function datDauDuoi(kho, tenDau, rong, netsGoc) {
  const ds = kho[tenDau];
  const loai = LOAI_DAU[tenDau];
  if (tenDau === 'ogonek') {
    /* Điểm đầu ogonek nằm gần mép phải chân chữ (x ≈ rong − 0,25), kẹp theo chân chữ để Į, Ę không hở */
    const xDau = ds[0][0][1];
    const chanPhai = mepPhaiChan(netsGoc);
    const xDich = chanPhai < Infinity ? Math.min(rong - 0.25, chanPhai - 0.05) : rong - 0.25;
    return taoNetDau(ds, loai, xDich - xDau, 0);
  }
  if (tenDau === 'cedilla') {
    /* Điểm nối trên của cedilla (x = 0,25, y = 0) đặt thẳng tại rong / 2 */
    const xDau = ds[0][0][1];
    return taoNetDau(ds, loai, rong / 2 - xDau, 0);
  }
  /* commabelow: căn tâm ngang tại rong / 2 */
  const k = khungDuong(ds);
  const cx = (k.xMin + k.xMax) / 2;
  return taoNetDau(ds, loai, rong / 2 - cx, 0);
}

/* Đặt dấu móc trên (caron_alt) cho ď, ľ, ť, Ľ ngay bên phải đỉnh nét cao */
function datDauCaronAlt(kho, netsGoc, cauHinh) {
  const ds = kho.caron_alt;
  const k = khungDuong(ds);
  const mepPhai = mepPhaiTren(netsGoc, cauHinh.yNguong);
  const dx = mepPhai + 0.15 - k.xMin;
  const dy = cauHinh.yDay - k.yMin;
  return taoNetDau(ds, LOAI_DAU.caron_alt, dx, dy);
}

/* Đặt một dấu đứng riêng (dùng cho 13 dấu tách riêng, 9 dấu kết hợp toHop và caroncomb.alt) */
function datDauDon(kho, tenDau, tamX, laDuoi) {
  const ds = kho[tenDau];
  const k = khungDuong(ds);
  const cx = (k.xMin + k.xMax) / 2;
  const dx = tamX - cx;
  const dy = laDuoi ? 0 : 1.1;
  return taoNetDau(ds, LOAI_DAU[tenDau], dx, dy);
}

/* Dựng một glyph dấu chồng tiếng Việt (mũ hoặc trăng ở dưới tại y = 1,1; dấu thanh chồng lên trên) */
function datDauChong(kho, tenDuoi, tenTren, SC) {
  const netDuoi = datDauDon(kho, tenDuoi, 0, false);
  const dinh = dinhChu(netDuoi);
  const R = SC.NET_RIENG;
  let khoang = 0.05;
  if (R && R.dyChong && R.dyChong[tenDuoi]) {
    const dc = R.dyChong[tenDuoi];
    const bu = dc[tenTren] !== undefined ? dc[tenTren] : dc.macDinh;
    khoang = 0.1 + bu;
  }
  const netTren = datDauTren(kho, tenTren, 0, dinh, khoang);
  return netDuoi.concat(netTren);
}

/* ---------- Hàm chính: dựng toàn bộ ký tự thêm ---------- */

function ghepThem(SC, NT) {
  const kho = taoKhoDau(SC, NT);
  const chu = {};
  const toHop = {};
  const khongMa = {};
  const nen = {};
  const ghep = [];

  /* 1. Chép nguyên 43 hình vẽ sẵn trong NT.CHU (không đưa vào nen) */
  if (NT && NT.CHU) {
    for (const [ch, mau] of Object.entries(NT.CHU)) {
      chu[ch] = chepChu(mau);
    }
  }

  /* 2. Dựng 9 dấu kết hợp nhóm 6 vào toHop (tâm x = 0, độ rộng 0) */
  for (const ma of DS_TO_HOP) {
    const tenDau = MA_DAU[ma];
    toHop[ma] = {
      net: datDauDon(kho, tenDau, 0, DAU_DUOI.has(tenDau)),
    };
  }

  /* 3. Duyệt đủ 176 mã của G-60 mục 6.3 để ghép các ký tự chưa có trong NT.CHU và toHop */
  for (const ch of DS_176) {
    if (chu[ch] || toHop[ch]) continue;

    /* Chữ hoa Eth Ð (U+00D0): chép nguyên hình Đ của app */
    if (ch === '\u00D0') {
      const mauD = SC.CHU['Đ'];
      chu[ch] = {
        rong: mauD.rong,
        cach: [{ ten: 'Ghép', net: mauD.cach[0].net.map(chepNet) }],
      };
      nen[ch] = 'Đ';
      continue;
    }

    /* Chữ i không chấm ı (U+0131) và j không chấm ȷ (U+0237): bỏ nét loai="cham" */
    if (ch === '\u0131' || ch === '\u0237') {
      const goc = ch === '\u0131' ? 'i' : 'j';
      const mau = SC.CHU[goc];
      const net = mau.cach[0].net.filter(n => n.loai !== 'cham').map(chepNet);
      chu[ch] = {
        rong: mau.rong,
        cach: [{ ten: 'Ghép', net }],
      };
      nen[ch] = goc;
      continue;
    }

    /* Nhóm 5: 13 ký tự dấu phụ tách riêng (rong = 0,5, tâm x = 0,25) */
    if (DAU_TACH_RIENG[ch]) {
      const tenDau = DAU_TACH_RIENG[ch];
      chu[ch] = {
        rong: 0.5,
        cach: [{ ten: 'Ghép', net: datDauDon(kho, tenDau, 0.25, DAU_DUOI.has(tenDau)) }],
      };
      continue;
    }

    /* Chữ có dấu: tách NFD thành chữ gốc + đúng một dấu kết hợp */
    const nfd = ch.normalize('NFD');
    const kyTu = [...nfd];
    if (kyTu.length !== 2) continue;
    const [goc, maDau] = kyTu;
    const mau = SC.CHU[goc];
    if (!mau || !MA_DAU[maDau]) continue;

    /* Xác định tên dấu thực vẽ (có tính tới các trường hợp riêng) */
    let tenDau = MA_DAU[maDau];
    if (CHU_PHAY_DUOI.has(ch)) tenDau = 'commabelow';
    else if (CHU_PHAY_NGUOC_TREN.has(ch)) tenDau = 'commabelow_nguoc';
    else if (CHU_CARON_ALT[ch]) tenDau = 'caron_alt';

    const laDuoi = DAU_DUOI.has(tenDau);

    /* Chữ gốc i, j khi ghép dấu ở trên thì bỏ nét chấm (riêng į dấu dưới vẫn giữ chấm) */
    const netGoc = ((goc === 'i' || goc === 'j') && !laDuoi)
      ? mau.cach[0].net.filter(n => n.loai !== 'cham').map(chepNet)
      : mau.cach[0].net.map(chepNet);

    let rong = mau.rong;
    let netDau;
    if (CHU_CARON_ALT[ch]) {
      netDau = datDauCaronAlt(kho, netGoc, CHU_CARON_ALT[ch]);
      rong = lamTron(rong + 0.25);
    } else if (laDuoi) {
      netDau = datDauDuoi(kho, tenDau, rong, netGoc);
    } else {
      const tam = TH_TAM_DAU[goc] !== undefined ? TH_TAM_DAU[goc] : rong / 2;
      const dinh = dinhChu(netGoc);
      const khoang = CHU_VONG_SAT.has(ch) ? 0.05 : 0.1;
      netDau = datDauTren(kho, tenDau, tam, dinh, khoang);
    }

    chu[ch] = {
      rong,
      cach: [{ ten: 'Ghép', net: netGoc.concat(netDau) }],
    };
    nen[ch] = goc;
    ghep.push([nfd, ch]);
  }

  /* 4. Dựng 12 glyph không gắn mã Unicode */
  const mauI = SC.CHU['i'];
  khongMa['idotaccent'] = {
    rong: mauI.rong,
    net: mauI.cach[0].net.map(chepNet),
  };

  const mauChamGiua = NT.CHU['·'];
  const netChamGiua = mauChamGiua.cach[0].net.map(chepNet);
  khongMa['periodcentered.loclCAT'] = {
    rong: mauChamGiua.rong,
    net: netChamGiua,
  };
  const kCham = khungDuong(netChamGiua.map(n => n.d));
  const cyCham = (kCham.yMin + kCham.yMax) / 2;
  khongMa['periodcentered.loclCAT.case'] = {
    rong: mauChamGiua.rong,
    net: netChamGiua.map(n => doiNet(n, 0, 1.25 - cyCham)),
  };

  khongMa['caroncomb.alt'] = {
    toHop: true,
    net: datDauDon(kho, 'caron_alt', 0, false),
  };

  for (const [ten, tenDuoi, tenTren] of DAU_CHONG) {
    khongMa[ten] = {
      toHop: true,
      net: datDauChong(kho, tenDuoi, tenTren, SC),
    };
  }

  return { chu, toHop, khongMa, nen, ghep };
}

/* Danh sách đủ 176 mã Unicode còn thiếu theo G-60 mục 6.3 (GF_Latin_Core + GF_Latin_Vietnamese) */
const DS_176 = [
  /* Nhóm 1: Chữ cái Latin-1 bổ sung (32 mã) */
  // Ký tự thứ tự & chữ cái đặc thù (5)
  '\u00AA', '\u00BA', '\u00DE', '\u00DF', '\u00FE',                               // ª º Þ ß þ
  // Chữ hoa Latin-1 (13)
  '\u00C4', '\u00C5', '\u00C6', '\u00C7', '\u00CB', '\u00CE', '\u00CF',           // Ä Å Æ Ç Ë Î Ï
  '\u00D0', '\u00D1', '\u00D6', '\u00D8', '\u00DB', '\u00DC',                     // Ð Ñ Ö Ø Û Ü
  // Chữ thường Latin-1 (14)
  '\u00E4', '\u00E5', '\u00E6', '\u00E7', '\u00EB', '\u00EE', '\u00EF',           // ä å æ ç ë î ï
  '\u00F0', '\u00F1', '\u00F6', '\u00F8', '\u00FB', '\u00FC', '\u00FF',           // ð ñ ö ø û ü ÿ

  /* Nhóm 2: Chữ Latin mở rộng (97 mã) */
  // Latin Extended-A (85)
  '\u0100', '\u0101', '\u0104', '\u0105',                                         // Ā ā Ą ą
  '\u0106', '\u0107', '\u010A', '\u010B', '\u010C', '\u010D',                     // Ć ć Ċ ċ Č č
  '\u010E', '\u010F',                                                             // Ď ď
  '\u0112', '\u0113', '\u0116', '\u0117', '\u0118', '\u0119', '\u011A', '\u011B', // Ē ē Ė ė Ę ę Ě ě
  '\u011E', '\u011F', '\u0120', '\u0121', '\u0122', '\u0123',                     // Ğ ğ Ġ ġ Ģ ģ
  '\u0126', '\u0127',                                                             // Ħ ħ
  '\u012A', '\u012B', '\u012E', '\u012F', '\u0130', '\u0131',                     // Ī ī Į į İ ı
  '\u0136', '\u0137',                                                             // Ķ ķ
  '\u0139', '\u013A', '\u013B', '\u013C', '\u013D', '\u013E', '\u0141', '\u0142', // Ĺ ĺ Ļ ļ Ľ ľ Ł ł
  '\u0143', '\u0144', '\u0145', '\u0146', '\u0147', '\u0148',                     // Ń ń Ņ ņ Ň ň
  '\u0150', '\u0151', '\u0152', '\u0153',                                         // Ő ő Œ œ
  '\u0154', '\u0155', '\u0158', '\u0159',                                         // Ŕ ŕ Ř ř
  '\u015A', '\u015B', '\u015E', '\u015F', '\u0160', '\u0161',                     // Ś ś Ş ş Š š
  '\u0164', '\u0165',                                                             // Ť ť
  '\u016A', '\u016B', '\u016E', '\u016F', '\u0170', '\u0171', '\u0172', '\u0173', // Ū ū Ů ů Ű ű Ų ų
  '\u0174', '\u0175', '\u0176', '\u0177', '\u0178',                               // Ŵ ŵ Ŷ ŷ Ÿ
  '\u0179', '\u017A', '\u017B', '\u017C', '\u017D', '\u017E',                     // Ź ź Ż ż Ž ž
  // Latin Extended-B (5)
  '\u0218', '\u0219', '\u021A', '\u021B', '\u0237',                               // Ș ș Ț ț ȷ
  // Latin Extended Additional (7)
  '\u1E80', '\u1E81', '\u1E82', '\u1E83', '\u1E84', '\u1E85', '\u1E9E',           // Ẁ ẁ Ẃ ẃ Ẅ ẅ ẞ

  /* Nhóm 3: Dấu câu (12 mã) */
  '\u007B', '\u007D',                                                             // { }
  '\u00A1', '\u00AB', '\u00B7', '\u00BB', '\u00BF',                               // ¡ « · » ¿
  '\u201A', '\u201E', '\u2022', '\u2039', '\u203A',                               // ‚ „ • ‹ ›

  /* Nhóm 4: Ký hiệu và Tiền tệ (13 mã) */
  '\u00A2', '\u00A3', '\u00A5', '\u00A7', '\u00A9',                               // ¢ £ ¥ § ©
  '\u00AE', '\u00B0', '\u00B6', '\u00D7', '\u00F7',                               // ® ° ¶ × ÷
  '\u20AC', '\u2122', '\u2212',                                                   // € ™ −

  /* Nhóm 5: Dấu phụ tách riêng (13 mã) */
  '\u0060', '\u00A8', '\u00AF', '\u00B4', '\u00B8', '\u02C6', '\u02C7',           // ` ¨ ¯ ´ ¸ ˆ ˇ
  '\u02D8', '\u02D9', '\u02DA', '\u02DB', '\u02DC', '\u02DD',                     // ˘ ˙ ˚ ˛ ˜ ˝

  /* Nhóm 6: Dấu kết hợp (9 mã) */
  '\u0304', '\u0307', '\u0308', '\u030A', '\u030B', '\u030C',                     // ◌̄ ◌̇ ◌̈ ◌̊ ◌̋ ◌̌
  '\u0326', '\u0327', '\u0328',                                                   // ◌̦ ◌̧ ◌̨
];

module.exports = { ghepThem, DS_176 };
