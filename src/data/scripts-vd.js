/* Giáo trình Chữ Việt thanh đậm (vd): đường tâm nét dùng chung với Sao Mai Tập Viết (SCRIPTS.th.CHU), thêm độ đậm theo hướng kéo viết
   và độ nghiêng 15° hoặc 0°. Bài trong COURSE hiện chỉ để thử, kiểu chữ này còn giấu (VD_THU trong script-select.js). */
SCRIPTS.vd = {
  ...SCRIPTS.th,
  "name": "Chữ Việt thanh đậm",
  "font": "VD",
  "dam": true,
  "GOC": [15, 0],
  "nmTitle": "Nhập môn · Chữ Việt thanh đậm",
  "nmSub": "Chữ theo mẫu tiểu học, thêm nét thanh nét đậm.",
  "pen": {"pressure":true,"width":2.6,"contrast":"nib","color":"nb"},
  "chuan": "Đường tâm nét theo mẫu chữ viết trong trường tiểu học, thêm nét thanh nét đậm",
  "cauKiemTra": "Có công mài sắt, có ngày nên kim.",
  "COURSE": [
    {
      "part": "Phần thử · Chữ Việt thanh đậm",
      "lessons": [
        {"id":"vd-t1","t":"Nét cơ bản","z":"thuong","note":"Kéo xuống thì nhấn cho đậm, đưa lên thì thả nhẹ cho mảnh.","rows":[["stroke","so"],["stroke","mocnguoc"],["stroke","mochaidau"],["stroke","khuyettren"],["stroke","congkin"]]},
        {"id":"vd-t2","t":"Chữ thường","z":"thuong","note":"Nét xuống đậm, nét lên mảnh, giữ độ nghiêng đều.","rows":[["rep","a"],["rep","n"],["rep","h"],["rep","g"],["pair","mẹ bế em bé"],["pair","trăng nghiêng"]]},
        {"id":"vd-t3","t":"Chữ hoa","z":"thuong","note":"Vòng trang trí giữ mảnh, chỉ thân chính đậm.","rows":[["rep","V"],["rep","N"],["pair","Việt Nam"],["pair","quê hương"]]},
        {"id":"vd-t4","t":"Cỡ nhỏ","z":"nho","note":"Cỡ nhỏ vẫn giữ nét thanh, nét đậm rõ ràng.","rows":[["pair","Cây tre xanh xanh tự bao giờ"],["pair","Nước Việt Nam khuyến yêu"]]},
        {"id":"free","t":"Viết tự do","z":"thuong","note":"","rows":[]}
      ]
    }
  ],
  "DUCTUS": {},
  "SOTAY": {},
  "NHAPMON": [{"t":"Nét thanh, nét đậm","p":["Kéo viết xuống thì nhấn cho nét đậm, đưa viết lên thì thả nhẹ cho nét mảnh. Chỗ đổi chiều, độ đậm giảm dần trước khi đổi hướng."],"demo":["a","n","h"]}],
  "WORDS": {}
};
/* Chỉnh đường nét riêng của kiểu này, không đụng CHU */
SCRIPTS.vd.NET_RIENG = {
  /* Dấu sắc, huyền ngắn lại còn khoảng 0,30 đơn vị (bản gốc 0,405) */
  dau: {
    dausac: [["M", 0.33, 0.35], ["L", 0.17, 0.10]],
    dauhuyen: [["M", 0.17, 0.35], ["L", 0.33, 0.10]]
  },
  /* Chữ có hai dấu chồng: kéo dấu thanh sát mũ / trăng hơn một chút, vẫn giữ khoảng hở rõ */
  dyChong: {
    mu: { macDinh: -0.07, daunga: -0.10 },
    trang: { macDinh: -0.09, daunga: -0.12 }
  },
  /* Dời nét mảnh của chữ x qua trái 0,04 để hai lưng tựa mép vào nhau */
  doiNet: {
    "x": { 0: [-0.04, 0] }
  },
  /* Dời dấu nặng của ỵ qua trái 0,06 cho khỏi sát khuyết dưới */
  doiDau: {
    "y": { daunang: [-0.06, 0] }
  }
};
/* ================== BẢNG CHỈNH NÉT RIÊNG CHO KIỂU THANH ĐẬM (KHÔNG SỬA CHU / STROKES) ================== */
const NET_RIENG = {
  /* Dấu sắc, huyền ngắn lại còn khoảng 0,30 đơn vị (bản gốc 0,405) */
  dau: {
    dausac: [["M", 0.33, 0.35], ["L", 0.17, 0.10]],
    dauhuyen: [["M", 0.17, 0.35], ["L", 0.33, 0.10]]
  },
  /* Chữ có hai dấu chồng: kéo dấu thanh sát mũ / trăng hơn một chút, vẫn giữ khoảng hở rõ */
  dyChong: {
    mu: { macDinh: -0.07, daunga: -0.10 },
    trang: { macDinh: -0.09, daunga: -0.12 }
  },
  /* Dời nét mảnh của chữ x qua trái 0,04 để hai lưng tựa mép vào nhau */
  doiNet: {
    "x": { 0: [-0.04, 0] }
  },
  /* Dời dấu nặng của ỵ qua trái 0,06 cho khỏi sát khuyết dưới */
  doiDau: {
    "y": { daunang: [-0.06, 0] }
  }
};

/* ================== BẢNG CHỈNH BỀ RỘNG RIÊNG CHO KIỂU CHỮ VIỆT THANH ĐẬM ==================
   Khóa: ký tự gốc trong CHU -> chỉ số nét (0, 1, 2...) trong CHU[ch].cach[0].net.
   Thuộc tính hỗ trợ:
   - coDinh: bề rộng đồng đều toàn nét (VD gạch ngang t, đ = 0,045; nét ngang 2, 4, 5, 7 = 0,05)
   - maxW: trần bề rộng tối đa cho cả nét
   - heSo: hệ số nhân phần tăng đậm (0..1)
   - manh: danh sách [u0, u1, wCap] — đoạn theo tỉ lệ chiều dài nét gốc giữ mảnh <= wCap
   - wDau / rDau: bề rộng đầu đoạn và chiều dài chuyển mượt (đơn vị chữ)
   - wCuoi / rCuoi: bề rộng cuối đoạn và chiều dài chuyển mượt (đơn vị chữ)
   - capDau / capCuoi / capLiftDau / capLiftCuoi: kiểu bo đầu nét ("tron" | "vuong") và độ nhô
   - rTruoc / rSau / giamDeu: khoảng giảm đậm đều trước chỗ đổi chiều / đạt đậm sau chỗ đổi chiều
   - wDinh / rDinh: bề rộng đỉnh và quãng đạt đủ đậm (<= 0,10) tại đỉnh nét kéo xuống
   =========================================================================================== */
SCRIPTS.vd.BE_RONG = {
  /* --- Chữ số --- */
  "1": {
    1: { capCuoi: "vuong", capLiftCuoi: 0.018 }
  },
  "2": {
    1: { wCuoi: 0.05, rCuoi: 0.18 },
    2: { coDinh: 0.05 }
  },
  "4": {
    0: { wDau: 0.085, rDau: 0.16, capDau: "tron", wCuoi: 0.05, rCuoi: 0.18 },
    1: { coDinh: 0.05 },
    2: { wDau: 0.105, rDau: 0.10, capDau: "vuong", capLiftDau: 0.028, capCuoi: "vuong", capLiftCuoi: 0.018 }
  },
  "5": {
    0: { maxW: 0.138, wDau: 0.05, rDau: 0.18, wCuoi: 0.05, rCuoi: 0.18 },
    2: { coDinh: 0.05 }
  },
  "6": {
    0: { manh: [[0.82, 1.0, 0.055]] }
  },
  "7": {
    0: { coDinh: 0.05 },
    1: { wDau: 0.05, rDau: 0.18, capCuoi: "vuong", capLiftCuoi: 0.018 },
    2: { coDinh: 0.05 }
  },
  "9": {
    1: { wDau: 0.035, rDau: 0.42 }
  },

  /* --- Chữ thường --- */
  "b": {
    2: { maxW: 0.038 }
  },
  "đ": {
    2: { coDinh: 0.045 }
  },
  "g": {
    1: { rTruoc: 1.70, giamDeu: true }
  },
  "i": {
    1: { wDinh: 0.118, rDinh: 0.08 }
  },
  "k": {
    1: { maxW: 0.135, manh: [[0.35, 0.78, 0.044]] }
  },
  "o": {
    0: { manh: [[0.86, 1.0, 0.04]] }
  },
  "ô": {
    0: { manh: [[0.86, 1.0, 0.04]] }
  },
  "ơ": {
    0: { manh: [[0.86, 1.0, 0.04]] }
  },
  "p": {
    1: { wDinh: 0.118, rDinh: 0.08, wCuoi: 0.135, rCuoi: 0.08, capCuoi: "vuong", capLiftCuoi: 0.018 }
  },
  "q": {
    1: { wCuoi: 0.135, rCuoi: 0.08, capCuoi: "vuong", capLiftCuoi: 0.018 }
  },
  "r": {
    1: { manh: [[0.0, 0.68, 0.04]], rSau: 0.08 },
    2: { rSau: 0.08 }
  },
  "s": {
    1: { maxW: 0.04 },
    2: { maxW: 0.145, manh: [[0.72, 1.0, 0.045]] }
  },
  "t": {
    1: { wDinh: 0.118, rDinh: 0.08 },
    2: { coDinh: 0.045 }
  },
  "u": {
    1: { wDinh: 0.118, rDinh: 0.08 },
    2: { wDinh: 0.118, rDinh: 0.08 }
  },
  "ư": {
    1: { wDinh: 0.118, rDinh: 0.08 },
    2: { wDinh: 0.118, rDinh: 0.08 }
  },
  "v": {
    1: { maxW: 0.038 }
  },
  "x": {
    0: { maxW: 0.045 },
    1: { maxW: 0.145 }
  },
  "y": {
    1: { wDinh: 0.118, rDinh: 0.08 },
    2: { wDinh: 0.118, rDinh: 0.08, rTruoc: 1.70, giamDeu: true }
  },
  "f": {
    1: { rTruoc: 1.52, giamDeu: true }
  },
  "j": {
    1: { wDinh: 0.118, rDinh: 0.08, rTruoc: 1.70, giamDeu: true }
  },
  "w": {
    1: { wDinh: 0.118, rDinh: 0.08 },
    2: { wDinh: 0.118, rDinh: 0.08 },
    3: { maxW: 0.038 }
  },
  "z": {
    0: { coDinh: 0.048 },
    1: { maxW: 0.14, wDau: 0.048, rDau: 0.16, wCuoi: 0.048, rCuoi: 0.16 },
    2: { wDau: 0.048, rDau: 0.56 }
  },

  /* --- Chữ hoa: vòng trang trí trên đầu, vòng xoắn trong và móc ngắn cuối nét giữ mảnh (<= 0,06), chỉ thân chính đậm --- */
  "A": {
    0: { maxW: 0.045, wDau: 0.035, rDau: 0.25 },
    1: { wDinh: 0.115, rDinh: 0.08 },
    2: { maxW: 0.05 }
  },
  "Ă": {
    0: { maxW: 0.045, wDau: 0.035, rDau: 0.25 },
    1: { wDinh: 0.115, rDinh: 0.08 },
    2: { maxW: 0.05 }
  },
  "Â": {
    0: { maxW: 0.045, wDau: 0.035, rDau: 0.25 },
    1: { wDinh: 0.115, rDinh: 0.08 },
    2: { maxW: 0.05 }
  },
  "B": {
    0: { rTruoc: 0.80, giamDeu: true },
    1: { manh: [[0.42, 0.55, 0.048], [0.88, 1.0, 0.05]] }
  },
  "C": {
    0: { manh: [[0.0, 0.24, 0.055], [0.78, 1.0, 0.05]] }
  },
  "D": {
    0: { manh: [[0.36, 0.48, 0.050], [0.82, 1.0, 0.055]], rTruoc: 0.78, giamDeu: true }
  },
  "Đ": {
    0: { manh: [[0.36, 0.48, 0.050], [0.82, 1.0, 0.055]], rTruoc: 0.78, giamDeu: true },
    1: { coDinh: 0.05 }
  },
  "E": {
    0: { manh: [[0.0, 0.19, 0.055], [0.45, 0.52, 0.048], [0.82, 1.0, 0.05]] }
  },
  "Ê": {
    0: { manh: [[0.0, 0.19, 0.055], [0.45, 0.52, 0.048], [0.82, 1.0, 0.05]] }
  },
  "G": {
    0: { manh: [[0.0, 0.27, 0.055]] },
    1: { wDinh: 0.118, rDinh: 0.08, rTruoc: 1.70, giamDeu: true }
  },
  "H": {
    0: { maxW: 0.055 },
    1: { wDinh: 0.115, rDinh: 0.08, rTruoc: 0.78, giamDeu: true },
    2: { coDinh: 0.07 }
  },
  "I": {
    0: { maxW: 0.055 },
    1: { wDinh: 0.115, rDinh: 0.08, rTruoc: 0.80, giamDeu: true }
  },
  "K": {
    0: { maxW: 0.055 },
    1: { wDinh: 0.115, rDinh: 0.08, rTruoc: 0.80, giamDeu: true },
    2: { manh: [[0.0, 0.14, 0.055], [0.14, 0.42, 0.085], [0.43, 0.56, 0.048]] }
  },
  "L": {
    0: { manh: [[0.0, 0.23, 0.055], [0.70, 1.0, 0.050]], rTruoc: 0.78, giamDeu: true }
  },
  "M": {
    0: { maxW: 0.055 },
    1: { wDinh: 0.115, rDinh: 0.08, wCuoi: 0.112, rCuoi: 0.12, capCuoi: "vuong", capLiftCuoi: 0.024 },
    3: { wDinh: 0.115, rDinh: 0.08, manh: [[0.82, 1.0, 0.05]] }
  },
  "N": {
    0: { maxW: 0.055 },
    1: { wDinh: 0.115, rDinh: 0.08, wCuoi: 0.112, rCuoi: 0.12, capCuoi: "vuong", capLiftCuoi: 0.024 },
    2: { maxW: 0.055 }
  },
  "O": {
    0: { manh: [[0.78, 1.0, 0.05]] }
  },
  "Ô": {
    0: { manh: [[0.78, 1.0, 0.05]] }
  },
  "Ơ": {
    0: { manh: [[0.78, 1.0, 0.05]] }
  },
  "P": {
    0: { rTruoc: 0.80, giamDeu: true },
    1: { maxW: 0.145, wCuoi: 0.04, rCuoi: 0.20 }
  },
  "Q": {
    0: { manh: [[0.78, 1.0, 0.05]] },
    1: { maxW: 0.06 }
  },
  "R": {
    0: { rTruoc: 0.80, giamDeu: true },
    1: { manh: [[0.45, 0.57, 0.048], [0.88, 1.0, 0.05]] }
  },
  "S": {
    0: { manh: [[0.0, 0.23, 0.055], [0.81, 1.0, 0.05]] }
  },
  "T": {
    0: { manh: [[0.0, 0.28, 0.055], [0.79, 1.0, 0.05]] }
  },
  "U": {
    0: { rSau: 0.32 },
    1: { wDinh: 0.118, rDinh: 0.08 }
  },
  "Ư": {
    0: { rSau: 0.32 },
    1: { wDinh: 0.118, rDinh: 0.08 }
  },
  "V": {
    0: { maxW: 0.055 },
    1: { wDinh: 0.115, rDinh: 0.08, wCuoi: 0.112, rCuoi: 0.12, capCuoi: "vuong", capLiftCuoi: 0.024 },
    2: { maxW: 0.055 }
  },
  "X": {
    0: { heSo: 0.92, manh: [[0.0, 0.06, 0.05], [0.92, 1.0, 0.05]] }
  },
  "Y": {
    0: { rSau: 0.32 },
    1: { wDinh: 0.118, rDinh: 0.08, rTruoc: 1.75, giamDeu: true }
  },
  "F": {
    0: { maxW: 0.055 },
    1: { manh: [[0.65, 1.0, 0.055]] },
    2: { coDinh: 0.05 }
  },
  "J": {
    0: { maxW: 0.055 },
    1: { wDinh: 0.115, rDinh: 0.08, rTruoc: 0.65 }
  },
  "W": {
    0: { maxW: 0.055 },
    1: { wDinh: 0.115, rDinh: 0.08, wCuoi: 0.112, rCuoi: 0.12, capCuoi: "vuong", capLiftCuoi: 0.024 },
    3: { wDinh: 0.115, rDinh: 0.08, wCuoi: 0.112, rCuoi: 0.12, capCuoi: "vuong", capLiftCuoi: 0.024 },
    4: { maxW: 0.055 }
  },
  "Z": {
    0: { maxW: 0.055 },
    1: { wDau: 0.05, rDau: 0.18, wCuoi: 0.05, rCuoi: 0.18 },
    2: { maxW: 0.055 }
  }
};
