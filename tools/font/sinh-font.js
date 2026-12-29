/*
  Sinh bộ font Sao Mai Tập Viết từ dữ liệu đường tâm nét của kiểu chữ tiểu học (src/data/scripts-th.js).

  Cách chạy (từ thư mục gốc của repo):
    npm install --prefix tools/font
    node tools/font/sinh-font.js --ra <thư mục>   (VD --ra ../tap-viet-fonts/fonts/ttf)
    node tools/font/sinh-font.js --ufo <thư mục>  (VD --ufo ../tap-viet-fonts/sources: nguồn UFO, đường cong gọn, cho gftools builder)

  Kết quả (ghi vào thư mục --ra; font phát hành ở repo https://github.com/luyenchudep/tap-viet-fonts):
    - SaoMaiTapViet-Regular.ttf       (nét liền, đứng, dày 0,11)
    - SaoMaiTapViet-Italic.ttf        (nét liền, nghiêng 15 độ qua phải, dày 0,11)
    - SaoMaiTapViet-Bold.ttf          (nét liền, đứng, đậm, dày 0,16)
    - SaoMaiTapViet-BoldItalic.ttf    (nét liền, nghiêng 15 độ, đậm, dày 0,16)
    - SaoMaiTapVietNetDut-Regular.ttf (nét đứt để tô, đứng)
    - SaoMaiTapVietNetDut-Italic.ttf  (nét đứt để tô, nghiêng 15 độ qua phải)

  Mỗi nét đường tâm (sau khi nghiêng 15 độ ở các bản Italic, trước khi cắt nét đứt và làm dày)
  được làm dày thành đường viền bo tròn hai đầu và chỗ gấp bằng thư viện Clipper,
  rồi gộp mọi nét của một chữ thành các đường viền không chồng nhau.
  Chữ rời, chưa nối; dấu thanh ghép sẵn bằng chính hàm hinhChuTH của app.
*/
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const opentype = require('opentype.js');
const ClipperLib = require('clipper-lib');
const { PHIEN_BAN, thongTin, thuMucRa, hinhNotdef, winTheoHo, hauKy } = require('./chung');
const { thuMucUfo, xuatUfo, khungDoc } = require('./xuat-ufo');
const { kyTuThem, hinhMau, deuRongToan } = require('./them-ky-tu');
const UFO = thuMucUfo();                 // --ufo <thư mục>: ghi nguồn UFO cho repo font thay vì .ttf
const RA = UFO ? null : thuMucRa();

const GOC = path.resolve(__dirname, '..', '..');
const doc = f => fs.readFileSync(path.join(GOC, f), 'utf8').replace(/\r\n/g, '\n');

/* ---------- Nạp dữ liệu và bộ ghép chữ của app ---------- */
const ctx = vm.createContext({
  SCRIPTS: {},
  FONTS: {},
  SCRIPT: 'th',
  DUCTUS: {},
  SC: null,
  drawGuide() {},
  themeName() {},
  traceColor() {},
  samplePath() { return []; },
});
vm.runInContext(doc('src/data/scripts-th.js'), ctx);
ctx.SC = ctx.SCRIPTS.th;
vm.runInContext(doc('src/engine/th-render.js').replace(/^dungDuctusTH\(\);?$/m, ''), ctx);
/* Ký tự thêm (GF Latin Core): ghép sẵn đường tâm nét ở mức chữ, vẽ thẳng từ mẫu thay vì qua hinhChuTH */
const THEM = kyTuThem(ctx.SC);
const hinh = ch => (THEM.chu[ch] ? hinhMau(THEM.chu[ch]) : ctx.hinhChuTH(ch));

/* ---------- Thông số ---------- */
const EM = 1000, U = 320;                  // 1 đơn vị chữ (thân chữ thường) = 320 trên 1000
const BEN = 0.14;                          // lề trái, phải mỗi chữ (đơn vị chữ)
const DAY_LIEN = 0.11;                     // bề dày nét liền chuẩn (dùng cho Regular, Italic và nét chấm của bản nét đứt)
const GOC_NGHIENG = 15;                    // góc nghiêng qua phải của bản Italic (độ)
const CARET_RUN_15 = Math.round(EM * Math.tan(GOC_NGHIENG * Math.PI / 180)); // 268 trên 1000

const KIEU = {
  regular: {
    ten: 'Sao Mai Tap Viet',
    style: 'Regular',
    ps: 'SaoMaiTapViet-Regular',
    file: 'SaoMaiTapViet-Regular.ttf',
    day: DAY_LIEN,
    nghieng: 0,
    weightClass: 400,
    italicAngle: 0,
  },
  italic: {
    ten: 'Sao Mai Tap Viet',
    style: 'Italic',
    ps: 'SaoMaiTapViet-Italic',
    file: 'SaoMaiTapViet-Italic.ttf',
    day: DAY_LIEN,
    nghieng: GOC_NGHIENG,
    weightClass: 400,
    italicAngle: -GOC_NGHIENG,
    caretSlopeRise: EM,
    caretSlopeRun: CARET_RUN_15,
  },
  bold: {
    ten: 'Sao Mai Tap Viet',
    style: 'Bold',
    ps: 'SaoMaiTapViet-Bold',
    file: 'SaoMaiTapViet-Bold.ttf',
    day: 0.16,
    nghieng: 0,
    weightClass: 700,
    italicAngle: 0,
  },
  boldItalic: {
    ten: 'Sao Mai Tap Viet',
    style: 'Bold Italic',
    ps: 'SaoMaiTapViet-BoldItalic',
    file: 'SaoMaiTapViet-BoldItalic.ttf',
    day: 0.16,
    nghieng: GOC_NGHIENG,
    weightClass: 700,
    italicAngle: -GOC_NGHIENG,
    caretSlopeRise: EM,
    caretSlopeRun: CARET_RUN_15,
  },
  dut: {
    ten: 'Sao Mai Tap Viet Net Dut',
    style: 'Regular',
    ps: 'SaoMaiTapVietNetDut-Regular',
    file: 'SaoMaiTapVietNetDut-Regular.ttf',
    day: 0.085,
    net: 0.17,
    ho: 0.11,
    nghieng: 0,
    weightClass: 400,
    italicAngle: 0,
  },
  dutItalic: {
    ten: 'Sao Mai Tap Viet Net Dut',
    style: 'Italic',
    ps: 'SaoMaiTapVietNetDut-Italic',
    file: 'SaoMaiTapVietNetDut-Italic.ttf',
    day: 0.085,
    net: 0.17,
    ho: 0.11,
    nghieng: GOC_NGHIENG,
    weightClass: 400,
    italicAngle: -GOC_NGHIENG,
    caretSlopeRise: EM,
    caretSlopeRun: CARET_RUN_15,
  },
};

/* ---------- Làm phẳng đường tâm nét thành dãy điểm ---------- */
function lamPhang(d, buoc = 0.02) {
  const o = []; let p = null;
  for (const g of d) {
    if (g[0] === 'M') { p = [g[1], g[2]]; o.push(p); }
    else if (g[0] === 'L') {
      const q = [g[1], g[2]], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / buoc));
      for (let i = 1; i <= n; i++) o.push([p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n]);
      p = q;
    } else {
      const P = [p, [g[1], g[2]], [g[3], g[4]], [g[5], g[6]]];
      const dai = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) + Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]) + Math.hypot(P[3][0] - P[2][0], P[3][1] - P[2][1]);
      const n = Math.max(2, Math.ceil(dai / buoc));
      for (let i = 1; i <= n; i++) {
        const t = i / n, s = 1 - t;
        o.push([
          s * s * s * P[0][0] + 3 * s * s * t * P[1][0] + 3 * s * t * t * P[2][0] + t * t * t * P[3][0],
          s * s * s * P[0][1] + 3 * s * s * t * P[1][1] + 3 * s * t * t * P[2][1] + t * t * t * P[3][1],
        ]);
      }
      p = P[3];
    }
  }
  /* bỏ điểm trùng */
  return o.filter((q, i) => i === 0 || Math.hypot(q[0] - o[i - 1][0], q[1] - o[i - 1][1]) > 1e-6);
}

/* Chia đoạn thành các nét đứt, cắt đúng theo độ dài dọc nét (nội suy điểm đầu, cuối từng đoạn).
   Co giãn đều đoạn và khoảng hở của từng nét để nét luôn bắt đầu và kết thúc bằng một đoạn liền
   (không để đoạn cuối rơi vào khoảng hở, VD chân số 4, 7 không chạm đường kẻ). */
function catNetDut(pts, net, ho) {
  const s = [0];
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = s[s.length - 1];
  const k = Math.max(1, Math.round((L + ho) / (net + ho)));
  const tl = L / (k * net + (k - 1) * ho);
  net *= tl; ho *= tl;
  const diem = d => {
    let i = 1; while (i < s.length - 1 && s[i] < d) i++;
    const t = s[i] > s[i - 1] ? (d - s[i - 1]) / (s[i] - s[i - 1]) : 0;
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
  };
  const o = [];
  for (let j = 0; j < k; j++) {
    const a = j * (net + ho), b = j === k - 1 ? L : a + net;
    const doan = [diem(a)];
    for (let i = 0; i < s.length; i++) if (s[i] > a && s[i] < b) doan.push(pts[i]);
    doan.push(diem(b));
    o.push(doan);
  }
  return o;
}

/* ---------- Dựng một chữ ---------- */
const TL = 16;   // nhân tọa độ (đơn vị font) cho Clipper làm việc với số nguyên

function dungChu(ch, kieu) {
  const h = hinh(ch); if (!h) return null;
  const p = dungTuHinh(h, kieu);
  return new opentype.Glyph({
    name: 'u' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'),
    unicode: ch.codePointAt(0),
    advanceWidth: Math.round((h.rong + 2 * BEN) * U),
    leftSideBearing: p.commands.length ? Math.round(p.getBoundingBox().x1) : 0,
    path: p,
  });
}

function dungTuHinh(h, kieu) {
  const tan = kieu.nghieng ? Math.tan(kieu.nghieng * Math.PI / 180) : 0;
  /* Nghiêng hình học x += y·tan(15°) trên đường tâm nét trước khi cắt nét đứt và làm dày
     để độ dài đoạn đứt, khoảng hở và bề rộng nét đều giữ đúng trên hình đã nghiêng. */
  const X = x => Math.round((x + BEN) * U * TL);
  const Y = y => Math.round(y * U * TL);
  const co = new ClipperLib.ClipperOffset(2, 0.25 * TL);
  const them = pts => {
    const duong = pts.map(q => ({ X: X(q[0]), Y: Y(q[1]) }));
    co.AddPath(duong, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etOpenRound);
  };
  /* Nét liền dùng bề dày của kiểu hiện tại; bản nét đứt cắt nét dài thành đoạn ngắn, riêng nét chấm (ngắn) giữ bề dày bản liền */
  const ngan = pts => pts.length < 2 || (Math.hypot(pts[pts.length - 1][0] - pts[0][0], pts[pts.length - 1][1] - pts[0][1]) < 0.06 && pts.length < 8);
  const nhom = { [kieu.day]: [], [DAY_LIEN]: [] };
  for (const n of h.nets) {
    const pts0 = lamPhang(n.d);
    const pts = tan ? pts0.map(q => [q[0] + q[1] * tan, q[1]]) : pts0;
    if (kieu.net && !ngan(pts0)) for (const d of catNetDut(pts, kieu.net, kieu.ho)) nhom[kieu.day].push(d);
    else nhom[kieu.net ? DAY_LIEN : kieu.day].push(pts);
  }
  const ketQua = new ClipperLib.Paths(), c = new ClipperLib.Clipper();
  for (const [day, ds] of Object.entries(nhom)) {
    if (!ds.length) continue;
    co.Clear();
    for (const pts of ds) them(pts.length > 1 ? pts : [pts[0], [pts[0][0] + 1e-3, pts[0][1]]]);
    const o = new ClipperLib.Paths();
    co.Execute(o, (+day / 2) * U * TL);
    c.AddPaths(o, ClipperLib.PolyType.ptSubject, true);
  }
  c.Execute(ClipperLib.ClipType.ctUnion, ketQua, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  const gon = ClipperLib.Clipper.CleanPolygons(ketQua, 0.6 * TL);
  const p = new opentype.Path();
  for (const vong of gon) {
    if (vong.length < 3) continue;
    /* TrueType: đường viền ngoài theo chiều kim đồng hồ (Clipper cho ngược lại), nên đảo mọi vòng */
    const v = vong.slice().reverse();
    v.forEach((q, i) => i ? p.lineTo(Math.round(q.X / TL), Math.round(q.Y / TL)) : p.moveTo(Math.round(q.X / TL), Math.round(q.Y / TL)));
    p.close();
  }
  return p;
}

/* ---------- Bảng chữ ---------- */
const THUONG = [...'aăâbcdđeêghiklmnoôơpqrstuưvxy'], HOA = [...'AĂÂBCDĐEÊGHIKLMNOÔƠPQRSTUƯVXY'], SO = [...'0123456789'];
const DAU = ['́', '̀', '̉', '̃', '̣'];
const NGUYEN_AM = [...'aăâeêioôơuưyAĂÂEÊIOÔƠUƯY'];
const DS = [...new Set([...THUONG, ...HOA, ...SO, ...Object.keys(ctx.SC.CHU), ...Object.keys(THEM.chu), ...NGUYEN_AM.flatMap(v => DAU.map(d => (v + d).normalize('NFC')))])];
/* Dấu tổ hợp (gõ kiểu "Unicode tổ hợp": chữ và dấu là hai ký tự). Hình dấu dùng khi không ghép được; bình thường bảng ghép (ccmp) thay cả cụm bằng chữ dựng sẵn. */
const DAU_TO_HOP = { '\u0300': 'dauhuyen', '\u0301': 'dausac', '\u0303': 'daunga', '\u0309': 'dauhoi', '\u0323': 'daunang', '\u0302': 'mu', '\u0306': 'trang', '\u031B': 'rau' };
const MU = { '\u0302': { a: 'â', e: 'ê', o: 'ô', A: 'Â', E: 'Ê', O: 'Ô' }, '\u0306': { a: 'ă', A: 'Ă' }, '\u031B': { o: 'ơ', u: 'ư', O: 'Ơ', U: 'Ư' } };

function dungDauToHop(ma, kieu) {
  /* Lấy nét dấu từ chữ mẫu: dấu thanh trên chữ a (dấu nặng dưới), dấu mũ của â, dấu trăng của ă, dấu râu của ơ; dời về giữa chữ, độ rộng 0 */
  const mau = { dauhuyen: 'à', dausac: 'á', daunga: 'ã', dauhoi: 'ả', daunang: 'ạ', mu: 'â', trang: 'ă', rau: 'ơ' }[DAU_TO_HOP[ma]];
  const h = hinh(mau); if (!h) return null;
  const nets = h.nets.filter(n => n.dau);
  const tam = h.rong / 2;
  const tam2 = { rong: 0, nets: nets.map(n => ({ ...n, d: n.d.map(g => g.map((v, i) => i && i % 2 === 1 ? v - tam - BEN - 0.4 : v)) })) };
  const g = dungTuHinh(tam2, kieu);
  return new opentype.Glyph({
    name: 'uni' + ma.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'),
    unicode: ma.codePointAt(0),
    advanceWidth: 0,
    leftSideBearing: g.commands.length ? Math.round(g.getBoundingBox().x1) : 0,
    path: g,
  });
}

/* Glyph dấu tổ hợp thêm (độ rộng 0, tâm dấu dời về -0,4 như dungDauToHop) hoặc glyph không gắn mã */
function dungThem(ten, unicode, m, kieu) {
  const h = hinhMau(m), dau = m.toHop || m.rong === undefined;
  const hinhDung = dau ? { rong: 0, nets: h.nets.map(n => ({ ...n, d: n.d.map(g => g.map((v, i) => (i && i % 2 === 1 ? v - BEN - 0.4 : v))) })) } : h;
  const p = dungTuHinh(hinhDung, kieu);
  return new opentype.Glyph({
    name: ten,
    unicode,
    advanceWidth: dau ? 0 : Math.round((h.rong + 2 * BEN) * U),
    leftSideBearing: p.commands.length ? Math.round(p.getBoundingBox().x1) : 0,
    path: p,
  });
}

function taoFont(kieu) {
  const glyphs = [
    hinhNotdef(opentype, U),
    new opentype.Glyph({ name: 'space', unicode: 32, advanceWidth: Math.round(0.8 * U), leftSideBearing: 0, path: new opentype.Path() }),
    new opentype.Glyph({ name: 'uni00A0', unicode: 0xA0, advanceWidth: Math.round(0.8 * U), leftSideBearing: 0, path: new opentype.Path() }),
  ];
  const thieu = [];
  for (const ch of DS) { const g = dungChu(ch, kieu); if (g) glyphs.push(g); else thieu.push(ch); }
  for (const ma of Object.keys(DAU_TO_HOP)) { const g = dungDauToHop(ma, kieu); if (g) glyphs.push(g); }
  for (const [ma, m] of Object.entries(THEM.toHop)) glyphs.push(dungThem('uni' + ma.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'), ma.codePointAt(0), m, kieu));
  for (const [ten, m] of Object.entries(THEM.khongMa)) glyphs.push(dungThem(ten, undefined, m, kieu));
  deuRongToan(glyphs);

  const moTa = 'Monoline Vietnamese primary school handwriting after Decision 31/2002/QD-BGDDT, built from the stroke data of the Tap viet chu dep app.';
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
    ...thongTin(moTa),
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
  const dsGhep = [];   // [[mã thành phần...], mã kết quả], cho features.fea của UFO
  const ghep = (thanhPhan, kq) => {
    const ds = thanhPhan.map(so), d = so(kq);
    if (ds.every(i => i > 0) && d > 0) {
      font.substitution.add('ccmp', { sub: ds, by: d });
      dsGhep.push([thanhPhan.map(c => c.codePointAt(0)), kq.codePointAt(0)]);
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
  for (const [nfd, ch] of THEM.ghep) ghep([...nfd], ch);

  return { kieu, ten: kieu.ten, font, dsGhep, moTa, ab: UFO ? null : font.toArrayBuffer(), soChu: glyphs.length - 3, soGhep, thieu };
}

/* Dựng hết các kiểu trước, rồi mới đặt usWinAscent/usWinDescent chung cho từng họ */
const ds = Object.values(KIEU).map(taoFont);
if (UFO) ghiUfo(ds);
else {
  const win = winTheoHo(ds);
  fs.mkdirSync(RA, { recursive: true });
  for (const kq of ds) {
    const { kieu } = kq, w = win[kq.ten];
    const b = hauKy(kq.ab, { winAscent: w.asc, winDescent: w.desc, caretSlopeRise: kieu.caretSlopeRise, caretSlopeRun: kieu.caretSlopeRun });
    fs.writeFileSync(path.join(RA, kieu.file), b);
    console.log(`Đã tạo ${kieu.file}: ${kq.soChu} ký tự, ${kq.soGhep} cụm ghép dấu, ${Math.round(b.length / 1024)} KB, win ${w.asc}/${w.desc}${kq.thieu.length ? ', thiếu: ' + kq.thieu.join(' ') : ''}`);
  }
}

/* --ufo: ghi nguồn UFO (đường cong gọn) cho repo font, usWinAscent/usWinDescent chung từng họ */
function ghiUfo(ds) {
  const win = {};
  for (const kq of ds) {
    const k = khungDoc(kq.font), w = win[kq.ten] || (win[kq.ten] = { asc: 0, desc: 0 });
    w.asc = Math.max(w.asc, k.tren, kq.font.ascender);
    w.desc = Math.max(w.desc, k.duoi, -kq.font.descender);
  }
  fs.mkdirSync(UFO, { recursive: true });
  for (const kq of ds) {
    const r = xuatUfo(UFO, kq.font, kq.kieu, kq.dsGhep, win[kq.ten], kq.moTa);
    console.log(`Đã ghi ${path.relative(process.cwd(), r.duongDan)}: ${r.soGlyph} glyph, ${kq.soGhep} cụm ghép dấu, điểm viền ${r.soDiemTruoc} -> ${r.soDiemSau}, lệch lớn nhất ${r.lechLonNhat.toFixed(2)}${kq.thieu.length ? ', thiếu: ' + kq.thieu.join(' ') : ''}`);
  }
}
