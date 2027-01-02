# Kiến trúc và kế hoạch phát triển ứng dụng Tập viết chữ đẹp

Bản tài liệu 1.2 · Cập nhật …/…/2026 · Áp dụng cho mã nguồn từ bản 0.21.0

Tài liệu này mô tả ứng dụng được tổ chức thế nào, dữ liệu nằm ở đâu, và các bản sắp tới sẽ làm gì. Ai muốn góp ý hay góp mã thì đọc tài liệu này trước.

## Mục lục

1. Mục tiêu
2. Các quyết định đã chốt
3. Hiện trạng bản 0.10.3
4. Kiến trúc bốn lớp
5. Dữ liệu
6. Hai cách dùng: tải vở làm sẵn và tự tạo vở
7. Tổ chức mã nguồn
8. Lộ trình
9. Quy ước chung
10. Danh sách kiểm tra chất lượng vở PDF

---

## 1. Mục tiêu

Ứng dụng phục vụ bốn nhu cầu, cùng dùng một bộ máy vẽ chữ:

| Nhu cầu | Cách đáp ứng |
|---|---|
| Luyện viết trực tiếp bằng viết cảm ứng | Màn hình tập viết (S Pen, viết cảm ứng khác, ngón tay) |
| Luyện viết trên máy đọc sách và máy tính bảng | Vở PDF đúng khổ màn hình (reMarkable, Boox, Kindle Scribe, iPad, Samsung Notes) |
| Luyện viết trên giấy | Vở PDF khổ A4, A5, in được bằng máy in đen trắng |
| Ghi chép hằng ngày | Trang ghi chép: dòng kẻ, kẻ chấm, kiểu Cornell |

Nguyên tắc nền: **một bộ máy vẽ, nhiều đầu ra.** Màn hình và vở PDF dùng chung một đoạn mã vẽ, nên hai bên không bao giờ lệch nhau.

## 2. Các quyết định đã chốt

| Quyết định |
|---|
| Có hai cách dùng: tải vở PDF làm sẵn ở mục Releases, hoặc tự chỉnh rồi tạo vở ngay trong ứng dụng |
| Bộ vở làm sẵn gồm 5 khổ: A4, A5, Samsung Notes, máy đọc sách tỷ lệ 3:4, máy đọc sách tỷ lệ 9:16 |
| Người dùng tự gõ được nội dung để tập (từ bản 0.11) |
| Người dùng dùng được phông chữ của mình (tệp .ttf, .otf). Tệp chỉ nằm trên máy người dùng, không gửi đi đâu |
| Giữ bộ xuất PDF dạng vectơ đang có, nâng cấp chứ không viết lại |
| Mã nguồn chia nhiều tệp cho dễ sửa, khi phát hành thì gộp lại thành một tệp HTML chạy được không cần mạng |
| Cỡ chữ tính theo milimét thật trên mọi khổ. Ba nút cỡ L, M, S giữ lại để chọn nhanh, mỗi nút ứng với một cỡ tính bằng mm |
| Mỗi kiểu chữ (Chữ thảo thanh đậm, Nét đều, Sao Mai Tập Viết, Chữ Việt thanh đậm) có giáo trình riêng |
| Giáo trình tiểu học theo mẫu chữ viết trong trường tiểu học (Quyết định 31/2002/QĐ-BGD&ĐT), kiểu chữ đứng, nét đều. Chữ mẫu dựng từ đường tâm nét để tô được theo nét đứt |
| Dấu thanh đặt theo kiểu cũ: hòa, khỏe, thủy. Dùng viết tắt chuẩn (VD, SL), không dùng kiểu nhắn tin (ko, đc, vs) |
| Nét đi ngược lại trên nét cũ (như h, n, m: kéo sổ xuống rồi rê ngược lên uốn móc) được tính là nét riêng, có số riêng. Nét chỉ đổi hướng mà không đi lại trên nét cũ (như v) vẫn là một nét |
| Dấu râu của ơ, ư viết từ trên xuống |

## 3. Hiện trạng bản 0.10.3

| Thành phần | Tên trong mã | Tình trạng |
|---|---|---|
| Giáo trình hai kiểu chữ | `SCRIPTS` (`td` = thanh đậm, `qs` = nét đều) | Đã có, dạng dữ liệu |
| Đường đi của nét từng chữ | `DUCTUS` trong `SCRIPTS` | Đã soát và sửa số nét, thứ tự nét ở bản 0.10.2; vẽ lại 26 chữ hoa kiểu Pháp ở bản 0.20.1, các chữ b, h, k, l, w ở bản 0.20.2 và f, g, j, n, p, q, y ở bản 0.20.3, mọi dấu ở bản 0.20.4 và 0.20.5; kiểm bằng `tools/thu/thu-net-mau.js`; phần tô dần kiểm bằng `tools/thu/thu-vet-ho.js` |
| Số đo phông chữ | `FONTS` (Thiên Lý, Pinyon Script, Allura, Quicksand) | Đã có |
| Phông nhúng vào PDF | `PDFF` | Đã có, nhưng làm sẵn từ trước, chưa nạp được phông mới lúc đang chạy |
| Bộ xuất PDF vectơ | `assembleVectorPdf`, `PdfDoc` | Đã có: nhúng phông, tìm được chữ, mục lục chạm được |
| Khổ trang | `KHO_TRANG` (`src/data/presets.js`): rm2, rmpp, rmppm, a4, a5, sn, và khổ tự nhập | Tính bằng mm từ bản 0.11; `PDF_PRESETS` dựng tự động từ đây |
| Tùy chọn xuất vở | `pdfOpt` | Đã có, nhưng chưa lưu được vào đường link |
| Bài tự do | bài `free`, nội dung `custom` | Đã có ở mức cơ bản |
| Hàm xuất vở | `exportPdf(cfg)` (từ bản 0.11; trước đó là `generateWorkbookPdf()`) | Nhận một gói `cfg`, không đọc bài đang mở hay giao diện. Bên trong vẫn tạm đổi vài biến chung của bộ vẽ rồi khôi phục (xem mục 5.3) |
| Xem viết chậm | `revealGlyphLayer`, `revealOwnerMap` | Viết lại ở bản 0.10.2: tô theo vùng, luôn đủ 100% chữ |

## 4. Kiến trúc bốn lớp

```
LỚP 4 – GIAO DIỆN
  [Tập viết]          [Tạo vở PDF]          [Trang ghi chép]
        │                   │                       │
LỚP 3 – BỘ VẼ (cùng một cách vẽ trên canvas)
  Vẽ lên màn hình        │        Ghi lại thành PDF vectơ
        │                   │
LỚP 2 – BỘ MÁY DÀN TRANG
  exportPdf(cfg) → dòng kẻ, chữ mẫu, chữ mờ, chấm đặt viết, mũi tên, số trang
        │
LỚP 1 – DỮ LIỆU
  SCRIPTS (giáo trình, nét chữ, sổ tay) │ FONTS, PDFF │ PRESETS (mm) │ cfg (cấu hình vở)
```

Thay đổi chính ở bản 0.11: **lớp 2 nhận một gói cấu hình `cfg` duy nhất**, thay vì đọc các biến chung của ứng dụng. Nhờ vậy:

- Màn Tạo vở dựng `cfg` từ các nút chọn rồi gọi `exportPdf(cfg)`.
- Đường link chứa `cfg`, nên mở link ra là có đúng cấu hình.
- GitHub gọi `exportPdf(cfg)` với từng cấu hình chuẩn để tạo sẵn bộ vở.

### 4.1. Gắn sự kiện và chính sách bảo mật nội dung (bản 0.14)

- Mọi nút và ô nhập không viết sự kiện trực tiếp trong HTML mà dùng thuộc tính `data-action="tên"` (click), `data-doi` (change), `data-nhap` (input), `data-mo` (toggle của `<details>`) và `data-nhan` (pointerdown).
- Hàm xử lý đặt trong `HANH_DONG.tên = (el, e) => …`. Bộ gắn sự kiện chung nằm ở đầu `src/ui/khu.js`; các nút cố định trong `src/app.html` có hàm đặt tại `src/ui/nut-chung.js`.
- Giá trị riêng của từng nút truyền qua thuộc tính `data-…` riêng, không ghép vào chuỗi mã; giá trị chuỗi luôn bọc `escHtml`.
- Không được viết thuộc tính `on…=` trong HTML hay chuỗi HTML; `node tools/kiem-hanh-dong.js` (chạy trong CI) báo lỗi nếu còn `on…=` hoặc nếu có tên hành động chưa có hàm (hay gán trùng).
- Khi gộp file, `tools/build.js` tính mã băm SHA-256 của khối `<script>` duy nhất và ghi thẻ CSP vào vị trí `<!-- @csp -->` trong `src/app.html`.
- Ứng dụng phải giữ đúng một khối `<script>` để mã băm hợp lệ; `style="…"` viết trực tiếp vẫn được phép.

### 4.2. Bố cục thanh công cụ và nút Trở về (bản 0.15)

- **Ba kiểu bố cục thanh công cụ (`datCongCu()` trong `src/ui/khu.js`):** hàm đặt phần tử `<footer>` (5 nút công cụ viết và nút Thoát) vào đúng vị trí và bật một trong ba class trên `document.body`:
  - `congCuRail`: `<footer>` nằm trong thanh bên `#navKhu` (máy tính bảng và máy tính khi thanh bên đang hiện).
  - `congCuNoi`: `<footer>` nằm ở `document.body` dưới dạng thanh nhỏ nổi cạnh dưới trang (khi ẩn thanh bên, hoặc khi vào Toàn trang viết ở chiều dọc).
  - `congCuBen`: `<footer>` nằm ở `document.body` dưới dạng cột bên cạnh trang (điện thoại xoay ngang có chiều cao ≤ 520 px, hoặc Toàn trang viết khi máy xoay ngang để tăng thêm dòng viết).
  - Trên điện thoại cầm dọc (`max-width: 600px`), `<footer>` ở trong `#app` làm hàng dưới trang (cả ba class trên đều tắt).
- **Class `gon` trên `document.body`:** bật trên điện thoại dọc (`max-width: 600px`) và màn xoay ngang thấp (`max-height: 520px`). Ở trạng thái `gon`, thanh 4 khu ẩn khi đang luyện viết để nhường chỗ cho trang, mở/đóng bằng nút **☰** (`HANH_DONG.moThanh`, class `moNav`), chạm ra ngoài thì tự đóng.
- **Nút Trở về trên Android (`popstate` trong `src/ui/khu.js`):** chỉ đẩy một mục vào `window.history` sau thao tác chạm khi có lớp đang mở (`lopTren()`). Khi người dùng bấm Trở về, trình lắng nghe `popstate` đóng lần lượt từng lớp từ trên xuống: bảng nổi (`#popLayer`), bảng hoặc khu đang mở (`.sheet.open`), thanh 4 khu (`moNav`), bảng Xem chưa ghim (`xemMo`), hộp viết phóng to (`zbox.on`), Toàn trang viết (`tapTrung`). Không còn lớp nào mở thì để trình duyệt rời ứng dụng bình thường.

## 5. Dữ liệu

### 5.1. Giáo trình

```
SCRIPTS[kiểu] = {
  name, font, XH: {L, M, S},        // chiều cao thân chữ theo 3 cỡ
  COURSE: [ { part, lessons: [ { id, t, z, note, rows, up, dn } ] } ],
  STROKES,  // hình các nét cơ bản
  DUCTUS,   // đường đi của nét từng chữ, dùng cho Xem viết chậm và mũi tên
  SOTAY,    // sổ tay từng bài: [ý chính, [cách làm], [lỗi hay gặp]]
  NHAPMON,  // phần lý thuyết nhập môn
  WORDS     // từ ví dụ cho từng chữ cái
}
```

Kiểu dòng trong `rows`: `stroke` (nét), `pair` (cặp chữ, câu), `rep` (lặp chữ), `blank` (dòng trống).

Hiện có bốn kiểu: `td` (Chữ thảo thanh đậm; tới bản 0.20 tên là Thanh đậm kiểu Pháp; xem mục 5.1.3), `qs` (Nét đều), `th` (Sao Mai Tập Viết, chữ tiểu học, từ bản 0.12; tên hiện trong app là "Sao Mai"; xem mục 5.1.1) và `vd` (Chữ Việt thanh đậm, từ bản 0.18; tên hiện trong app là "Việt thanh đậm"; xem mục 5.1.2).

### 5.1.1. Giáo trình tiểu học Sao Mai Tập Viết (`th`)

Khác hai kiểu kia ở chỗ chữ mẫu không lấy từ phông mà vẽ từ **đường tâm nét**, nhờ vậy cho nét đứt để tô đúng kiểu vở tiểu học. Chữ người dùng tự gõ cũng vẽ từ đường tâm nét (từ bản 0.13 có đủ `f, j, w, z` và dấu câu), không dùng phông nào.

```
SCRIPTS.th = {
  name: "Sao Mai Tập Viết", font: "TH",   // TH: không có phông, mọi chữ (kể cả chữ tự gõ) vẽ từ đường tâm nét
  CO: { thuong: 2, nho: 1 },        // số ô li ứng với 1 đơn vị chữ: cỡ Thường (cỡ vừa) và cỡ Nhỏ
  STROKES,  // nét cơ bản, cùng dạng với hai kiểu kia: { w, d: [["M",x,y], ["L",x,y], ["C",x1,y1,x2,y2,x,y]] }
  CHU,      // chữ mẫu vẽ từ đường tâm nét (dưới đây)
  DUCTUS,   // không ghi tay: dựng tự động từ CHU (lấy mẫu điểm trên đường cong), để dùng chung phần mũi tên và Xem viết chậm
  COURSE, SOTAY, NHAPMON, WORDS     // như hai kiểu kia
}

CHU[chữ] = {
  rong,              // bề rộng chữ (đơn vị chữ)
  vao, ra,           // điểm nối với chữ đứng trước và chữ đứng sau [x, y]
  cach: [            // một hay nhiều cách viết; cách đầu tiên là mặc định
    { ten: "Cách 1",
      net: [ { loai: "congkin", d: [...], lien?: 1, dau?: 1 }, … ] }
  ]
}
```

- Tọa độ tính theo **đơn vị chữ**: 1 đơn vị = chiều cao chữ o. x qua phải, y lên trên, y = 0 là đường chân. Chữ đứng, không nghiêng.
- `loai` là tên nét cơ bản trong `STROKES` mà nét này thuộc về (VD `congkin`, `mocnguoc`), dùng để tô màu và giải thích "chữ a gồm nét cong kín và nét móc ngược".
- `lien: 1`: nét này viết tiếp từ nét trước, không nhấc viết. Theo quy ước ở mục 2, nét đi ngược lại trên nét cũ vẫn là nét riêng, có số riêng.
- `dau: 1`: dấu phụ (chấm của i, dấu mũ, dấu râu…).
- Điểm đặt viết là điểm đầu của nét đầu tiên; điểm dừng viết là điểm cuối của nét cuối cùng. Không ghi riêng.
- Chiều cao theo mẫu: b g h k l y = 2,5; t = 1,5; r s = 1,25; d đ p q = 2; còn lại = 1; chữ số = 2; dấu thanh nằm trong ô vuông cạnh 0,5.
- **Dấu thanh** (`dausac`, `dauhuyen`, `dauhoi`, `daunga`, `daunang`) nằm trong `STROKES`, vẽ trong ô vuông cạnh 0,5, gốc tọa độ ở góc dưới bên trái ô. Chữ có dấu thanh không ghi riêng trong `CHU` mà ghép lúc vẽ: chữ gốc + dấu, dấu trên đặt cách đỉnh chữ (hoặc đỉnh dấu mũ) 0,1 và canh giữa âm chính, dấu nặng đặt dưới đường chân 0,15.
- **Bộ vẽ** (`src/engine/th-render.js`, từ bản 0.12): `SC.font` của kiểu `th` là phông giả `"TH"`. Khi gặp phông này, `text()`, `mw()`, `arrowsOnText()` và `drawBasic()` vẽ và đo chữ từ đường tâm nét thay vì phông: chữ mẫu nét liền, dòng Tô nét đứt; dấu thanh ghép lúc vẽ; nối chữ trong một tiếng (nối liền hoặc lia viết hở nhẹ tùy cặp chữ), hai tiếng cách 0,8 đơn vị (rộng bằng chữ o). `DUCTUS` dựng từ `CHU` lúc khởi động, gồm cả chữ có dấu thanh và các nét cơ bản (`~` + mã nét). Kiểu `th` luôn dùng lưới 4 ô li, cỡ Thường (2 ô li) và cỡ Nhỏ (1 ô li), in tập viết PDF đúng 1 ô li = 2 mm.
- Trong `COURSE` của kiểu `th`, trường `z` là cỡ chữ: `"thuong"` hoặc `"nho"` (hai kiểu kia dùng `L`, `M`, `S`).

Từ bản 0.12, dữ liệu dùng trong ứng dụng nằm ở `src/data/scripts-th.js` (`SCRIPTS.th`; từ bản 0.17 gồm 61 bài trong 11 phần), hiện trực tiếp ở mục đổi kiểu chữ. Kiểu chữ đang dùng lưu ở khóa `td1:script` (`td`, `qs`, `th` hoặc `vd`), bài và tiến độ của mỗi kiểu lưu theo tiền tố riêng (`td1:`, `qs1:`, `th1:`, `vd1:`).

Mỗi nét trong `DUCTUS` có dạng `{ r: [đoạn 1, đoạn 2, …], s: phía đặt mũi tên, mark?: 1 nếu là dấu phụ }`. Mỗi đoạn là danh sách điểm `[x, y]`, tính theo chiều cao thân chữ (x sang phải, y lên trên, y = 0 là đường chân). Các đoạn trong cùng một nét được viết liền, không nhấc viết.

### 5.1.2. Chữ Việt thanh đậm (`vd`) và phân loại theo tính chất (bản 0.18)

- **Phân loại theo tính chất (`src/engine/script-select.js`):** mã vẽ, dàn trang và đo nét hỏi theo tính chất của kiểu chữ thay vì hỏi tên kiểu chữ:
  - `VE_NET` (`!!SC.CHU`): kiểu chữ vẽ từ đường tâm nét trên lưới 4 ô li, không dùng phông (áp dụng cho cả `th` và `vd`).
  - `CO_DAM` (`!!SC.dam`): kiểu chữ có nét thanh nét đậm (áp dụng cho `td` và `vd`).
  - `GOC_CHU`: độ nghiêng hiện hành của kiểu chữ có nhiều độ nghiêng (`SC.GOC`, với `vd` là `[15, 0]`, mặc định `15` độ). Đổi độ nghiêng qua `datGocChu()` sẽ lưu nét viết hiện tại và tải lại trang để tính lại toàn bộ hình và số đo.
- **Dữ liệu và bộ vẽ thanh đậm (`src/data/scripts-vd.js`, `src/engine/vd-render.js`):** `SCRIPTS.vd` kế thừa bảng đường tâm nét `SCRIPTS.th.CHU` với `font: "VD"`, `dam: true`, `GOC: [15, 0]`, gồm 29 bài trong 7 phần. Bộ vẽ `vd-render.js` lấy mẫu dày dọc đường tâm nét, tính bề rộng theo hướng kéo viết (nét kéo xuống đậm, nét đưa lên và ngang mảnh, kết hợp tinh chỉnh riêng từng chữ trong `SC.BE_RONG`), dựng thành đường viền kín rồi áp độ nghiêng `GOC_CHU`. Nhờ dựng từ đường viền kín, tập viết PDF xuất ra vẫn là nét vectơ; dòng Tô vẽ chữ thanh đậm nhạt màu.
- **Khóa nét theo độ nghiêng (`~g0` trong `src/engine/ink.js`):** khi kiểu chữ có `SC.GOC` và độ nghiêng đang chọn khác mặc định (`GOC_CHU !== SC.GOC[0]`), mã bài trong khóa lưu nét `ink6:<bài>:<chế độ>` gắn thêm hậu tố `~g<GOC_CHU>` (như `~g0` khi chọn chữ đứng 0°). Nhờ vậy nét viết ở chữ nghiêng 15° và chữ đứng 0° luôn tách riêng, không đè lên nhau.

#### 5.1.3. Chữ thảo thanh đậm và phông Thiên Lý (bản 0.21)

- **Hai bộ chữ mẫu:** `BO_CHU` là `"moi"` (Thiên Lý, mã phông `TL`, mặc định) hoặc `"cu"` (Pinyon Script, mã `PS`), lưu ở khóa `td1:boChu`. Đổi bộ chữ thì tải lại trang.
- **Khóa nét:** nét viết theo bộ mới nằm ở khóa có hậu tố `~tl` (`ink6:<bài>~tl:<chế độ>`). Nét viết trước bản 0.21 nằm yên ở khóa cũ và chỉ mở bằng bộ chữ cũ. Các bài dùng phông khác (có `l.f`) không đổi khóa.
- **Nút Chữ cũ / Chữ mới** chỉ hiện khi `timBaiChuCu()` thấy máy còn trang viết theo chữ cũ.
- **Nối chữ:** mỗi chữ có thêm hình dùng khi chữ trước kết thúc ở trên cao (sau o, v, w, b…), đặt ở vùng mã riêng từ U+E000. `hinhChu()` chọn hình lúc vẽ; `chuThat()` đổi ngược về chữ thật để chép chữ từ PDF ra vẫn đúng.
- **Chiều cao dòng** tính theo chữ có trong bài (`soDongTL`), vì chữ hoa có dấu cao hơn chữ thường nhiều.
- **Ba file tự sinh:** `style/font-thien-ly.css`, `data/pdff-tl.js`, `data/thien-ly.js`; không sửa tay, chạy lại `tools/font/thien-ly/`.

### 5.2. Khổ trang (thay `PDF_PRESETS` ở bản 0.11)

Mọi số đo tính bằng **mm**. Bộ máy tự đổi sang pt (1 mm = 2,8346 pt). Đã làm ở bản 0.11: `src/data/presets.js`. Máy có độ phân giải công bố thì vẽ trang đúng số điểm ảnh của máy; khổ giấy, Samsung Notes và khổ tự nhập vẽ ở 8 điểm ảnh mỗi mm. Từ bản 0.16, khổ mặc định là `boox7`, danh sách chọn chia 5 nhóm (**Giấy in**, **Máy đọc sách**, **Máy tính bảng**, **Điện thoại**, **Khác**), còn lề, đầu trang và cỡ chữ tính theo mm qua `kichThuocPdf(pr, barSide)` (4 nhóm: giấy in, điện thoại dưới 85 mm, máy nhỏ dưới 125 mm và máy lớn). Khổ tự nhập nhận 40 tới 500 mm mỗi chiều (`cfg.preset = "tunhap"`, `cfg.wMm`, `cfg.hMm`).

| Mã | Tên | Khổ (mm) | Liên kết trong file | Có trong bộ vở làm sẵn |
|---|---|---|---|---|
| a4 | Giấy A4 | 210 × 297 | Có *(mục lục ở đầu, không in nút)* | ✔ |
| a5 | Sổ tay A5 | 148 × 210 | Có *(tắt khi bật `a5x2`; không in nút)* | ✔ |
| sn | Galaxy S Ultra (Samsung Notes) | 70 × 140 | Có *(chưa thử chạm trên Samsung Notes thật)* | ✔ |
| boox7 *(mặc định)* | BOOX 7″ (Go 7, Go Color 7) | 107 × 142,2 | Có *(chưa thử trên máy thật)* | |
| boox78 | BOOX 7,8″ (Nova Air, Nova Air2) | 118,9 × 158,5 | Có *(chưa thử trên máy thật)* | |
| rm2 | reMarkable 2, Boox 10,3″ | 157 × 209 | Có *(chưa thử trên máy thật)* | ✔ (đại diện tỷ lệ 3:4) |
| rmpp | reMarkable Paper Pro | 179,7 × 239,6 | Có *(chưa thử trên máy thật)* | |
| rmppm | reMarkable Paper Pro Move | 91,8 × 163,2 | Có *(chưa thử trên máy thật)* | ✔ (đại diện tỷ lệ 9:16) |
| tunhap | Tự nhập | rộng × cao | Có | |

Các hãng máy đọc sách không công bố khổ trang mẫu, nên số đo ở đây là do bên thứ ba đo. Mỗi khổ có sẵn **trang kiểm tra** (thước 50 mm và 5 mức xám) để người dùng đo lại trên máy thật.

### 5.3. Gói cấu hình vở `cfg` (bản 0.11, mở rộng ở 0.15–0.16)

```
cfg = {
  v: 1,                          // phiên bản cấu trúc cfg
  script: "td" | "qs" | "th" | "vd", // kiểu chữ
  font: "PS" | "AL" | "QS" | "PW" | "user:<tên>",
  scope: "bai" | "phan" | "tatca" | "luyenthem" | "tudo" | "tugo" | "ghichep" | "kiemtra",
  lessons: ["n1", "n2"],         // khi chọn bài hoặc phần
  text: "…",                     // khi tự gõ nội dung
  mode: "to" | "nho",            // tô mờ dần / chép theo mẫu
  grid: "french" | "oly4" | "dong" | "cham" | "tron",
  z: "L" | "M" | "S",            // hoặc xhMm: 4.0 (cỡ tính theo mm)
  gray: 0..1,                    // độ đậm chữ mờ
  arrows: true | false,
  preset: "boox7" | "a4" | … | "tunhap", wMm, hMm,
  barSide: "left" | "right",
  links: true | false,
  a5x2: true | false,            // in 2 trang A5 trên 1 tờ A4
  mau: "tudong" | "mau" | "den", // màu trang PDF (mặc định "tudong")
  dam: "nhat" | "vua" | "dam",   // độ đậm chữ tô (mặc định "vua")
  bia: true | false,             // trang bìa cho tập nhiều bài (mặc định false; màn Tạo PDF bật sẵn cho "tatca")
  ten: "…",                      // tên người tập in lên bìa, tối đa 40 ký tự (mặc định ""; không đưa vào link)
  mauChu: true | false           // trang mẫu chữ tra nhanh cho tập nhiều bài (mặc định false; màn Tạo PDF bật sẵn cho "tatca")
}
```

**Đã làm (bản 0.11):** hàm `exportPdf(cfg)` ở `src/engine/export-pdf.js`, trả về `{ blob, banDo, soTrang, tieuDe, cfg }` (riêng `ghichep` và `kiemtra` trả `{ blob, soTrang, tieuDe, cfg }`; từ bản 0.16 thêm `banDo` — bản đồ trang và liên kết của tập bài). Đang đọc các trường `v`, `script`, `scope`, `lessons`, `mode`, `grid` (`french`, `oly4`), `arrows`, `preset` (mặc định `boox7`; gồm mọi khổ trong `KHO_TRANG` và `tunhap` kèm `wMm`, `hMm`), `barSide`, `mau`, `dam`, `bia`, `ten`, `mauChu`; trường nào thiếu thì lấy mặc định, trường nào sai thì báo lỗi bằng lời dễ hiểu.

| `scope` | Xuất gì |
|---|---|
| `bai` | Các bài ghi trong `lessons` (một bài thì không có mục lục, nhiều bài thì có) |
| `phan` | Cả phần chứa bài `lessons[0]` |
| `tatca` | Cả giáo trình |
| `luyenthem` | Các chữ Luyện thêm; nếu chưa có thì lấy Bài ôn |
| `tudo` | Bài tự do |
| `tugo` | Nội dung tự gõ trong `text` (tối đa 2.000 ký tự), mỗi dòng một dòng tập |

Bản 0.15 thêm `scope: "ghichep"` (trang ghi chép; các trường `trang`: `dong` | `cham` | `cornell` | `oly4`, `buoc` tính bằng mm, `soTrang` 1–100, `dauTrang`), `scope: "kiemtra"` (trang kiểm tra: thước 50 mm, 5 mức xám, dấu tiếng Việt, mẫu 4 ô li) và `a5x2` (chỉ với khổ A5: ghép từng cặp trang lên tờ A4 nằm ngang theo thứ tự, bỏ link). Phần vẽ nằm ở `src/engine/trang-ghi-chep.js` (`veTrangGhiChep`, `veTrangKiemTra`, vẽ theo mm thật); phần ghép tờ ở `assembleVectorPdf`.

**Bản 0.16** nâng cấp toàn bộ bộ xuất PDF theo mm thật và làm gọn lõi PDF:

- **Cấu hình mới:** `mau` (`"tudong"` | `"mau"` | `"den"`, mặc định `"tudong"`), `dam` (`"nhat"` | `"vua"` | `"dam"`, mặc định `"vua"`), `bia` (`true` | `false`, mặc định `false`, màn Tạo PDF bật sẵn cho `tatca`), `ten` (tối đa 40 ký tự, mặc định `""`; không lưu vào máy và `cfgChoLink` trong `src/engine/cfg-link.js` bỏ trường này trước khi mã hóa đường link), `mauChu` (`true` | `false`, mặc định `false`, màn Tạo PDF bật sẵn cho `tatca`). Khổ mặc định là `boox7`. `exportPdf(cfg)` trả thêm `banDo` ghi danh sách trang và liên kết của tập bài.
- **Số đo và phân trang (`src/engine/export-pdf.js`):**
  - `kichThuocPdf(pr, barSide)` tính lề, đường kẻ đầu trang một dòng, đầu vùng viết, lề dưới, cỡ tiêu đề / phụ đề / gợi ý và thân chữ cỡ lớn (`thanL`) theo mm thật cho 4 nhóm (giấy in, điện thoại < 85 mm, máy nhỏ < 125 mm, máy lớn); giấy in không chừa lề thanh công cụ.
  - `chiaTrangPdf(groups, moi)` chia nhóm dòng thành trang theo số dòng riêng của trang đầu (có gợi ý ở chân trang) và các trang sau (không lặp gợi ý), tách nhóm hai dòng có chữ khi cuối trang dư một dòng và bỏ dòng trống ngăn cách nếu rơi sang đầu trang mới.
- **Các trang và liên kết (`src/engine/pdf-trang.js`):** cả tập được xếp thành danh sách trang `ke` gồm các loại `bia`, `bai`, `mucluc`, `mauchu` (giấy in xếp bìa → mục lục → bài → mẫu chữ; máy đọc sách / máy tính bảng / điện thoại xếp bìa → bài → mục lục → mẫu chữ). Liên kết ghi theo ý nghĩa (VD `{ loai: "bai", bai }`, `{ loai: "mucluc", bai | phan | trang }`, `{ loai: "mauchu" }`), sau khi xếp xong mới đổi ra số trang bằng `timTrangKe(ke, lk)` nên mục lục đặt đầu hay cuối tập đều không lệch.
- **Lõi PDF 1.7 nhẹ và chuẩn (`src/engine/pdf-writer.js`):**
  - **Nền dùng chung `veNenChung(ctx, khoa, ve)`:** lưới dòng kẻ và nền trang ghi chép giống nhau chỉ ghi một lần thành Form XObject (`/N1`, `/N2`…) dùng bộ tài nguyên riêng (`nenResId`, tránh trỏ vòng), các trang gọi lại bằng `/<tên> Do`.
  - **Đánh dấu trang nhiều cấp:** `assembleVectorPdf` dựng cây `/Outlines` hai cấp **Phần → Bài** (mục cha đóng sẵn bằng `/Count -n`), kèm Mục lục và Mẫu chữ tra nhanh; tập một phần để thẳng danh sách bài.
  - **Cờ hiển thị và in ấn:** ghi `/PageMode /UseNone` (không tự mở khung bên), `/Lang (vi)`, `/ViewerPreferences << /DisplayDocTitle true /PrintScaling /None >>` (gợi ý trình in chọn sẵn tỷ lệ 100% nếu trình in hỗ trợ), `/CreationDate`, `/ModDate`, `/ID` ngẫu nhiên; liên kết đặt `/H /N` để không chớp đen.
- **Xem trước chạy liền mạch:** khi gọi `exportPdf(cfg, { xemTruoc })`, hàm chạy liền một mạch (không chèn `setTimeout`), chỉ dựng trang bài đầu tiên và không gọi `resize()` ở khối `finally` (trừ khi `pendingResize` được bật do cửa sổ đổi cỡ), nên không đụng tới trang đang viết.

Chưa làm: `font`, `z`, `gray`. Trường `links` chưa đọc từ `cfg` mà theo khổ trang (mọi khổ trong `KHO_TRANG`, kể cả `sn`, đều bật `links: true`; chế độ `a5x2` tự tắt `links`). `cfg.script` phải trùng kiểu chữ app đang mở, vì dữ liệu kiểu chữ chỉ nạp một lần lúc khởi động. Bên trong, hàm vẫn tạm đổi vài biến chung của bộ vẽ (khổ trang, giao diện, kiểu mũi tên) rồi khôi phục nguyên vẹn ở `finally`. Nút "Tạo và tải file PDF" nay chỉ dựng `cfg` từ màn Tạo tập viết PDF rồi gọi `exportPdf(cfg)`.

**Đường link:** `…/index.html#cfg=<JSON nén, mã base64url>`. Phần nằm sau dấu `#` không được trình duyệt gửi lên máy chủ, nên nội dung người dùng tự gõ không lọt ra ngoài.

Đã làm ở bản 0.11 (`src/engine/cfg-link.js`):

- Mã bắt đầu bằng `z` là JSON nén kiểu deflate-raw; bắt đầu bằng `j` là JSON không nén (dùng khi trình duyệt không có `CompressionStream`). Mã dài quá 8.000 ký tự hoặc có ký tự lạ thì bị từ chối. Hàm `cfgChoLink(cfg)` xóa trường `ten` trước khi mã hóa nên đường link không mang theo tên người tập.
- Màn Tạo tập viết PDF có nút **Chép đường link cấu hình này**. Không chép tự động được thì hiện đường link trong ô để người dùng tự chép.
- Mở link: nếu kiểu chữ trong link khác kiểu đang mở thì đổi kiểu rồi tải lại trang (giữ link); sau đó mở đúng bài, mở màn Tạo tập viết PDF đã điền sẵn tùy chọn, rồi xóa phần `#cfg=` khỏi thanh địa chỉ. Link hỏng hoặc cấu hình sai thì báo bằng lời dễ hiểu, app vẫn mở bình thường.
- Màn **Tạo tập viết PDF** (`openPdfModal` trong `src/engine/pdf-export.js`) chọn được: nội dung (Bài này, Chọn bài, Cả phần, Cả giáo trình, Luyện thêm, Bài tự do, Tự gõ, Trang ghi chép, Trang kiểm tra), danh sách khổ chia 5 nhóm (và Tự nhập theo mm), Tô hay Chép, kiểu dòng kẻ, trang bìa, tên người tập, mẫu chữ tra nhanh, màu, độ đậm chữ tô, lề thanh công cụ, mũi tên. Có khung xem trước trang đầu, nút tạo PDF và nút chép đường link.

### 5.4. Phông chữ của người dùng (dự kiến sau bản 1.0)

| Mục | Cách làm |
|---|---|
| Nạp phông | Người dùng chọn file .ttf hoặc .otf; file lưu trong bộ nhớ trình duyệt, không gửi đi đâu |
| Đọc phông | Cần thêm một thư viện đọc phông để lấy số đo chữ và dựng dữ liệu nhúng vào PDF |
| Kiểm tra đủ dấu | Trước khi dùng, kiểm tra phông có đủ 134 chữ cái tiếng Việt có dấu; thiếu chữ nào thì báo rõ |
| Mũi tên hướng nét | **Tắt**, vì đường đi của nét được làm riêng cho hình chữ của từng phông mẫu |
| Bộ vở làm sẵn | Không dùng phông của người dùng |

### 5.5. Lưu nét viết và dòng đang tập (bản 0.15)

- **Khóa lưu nét `ink6:<bài>:<chế độ>` (`src/engine/ink.js`):** mỗi bài × chế độ (`to` hoặc `nho`) lưu chung trong một bản ghi cho cả máy cầm dọc và xoay ngang (thay cho hai khóa riêng `ink5:…:P` và `ink5:…:L` ở bản 0.14 trở về trước). Các bài động gắn thêm định danh sau `@` (ngày cho `review`, mã băm nội dung cho `luyen` và `free`). Mỗi nét lưu mã dòng neo `a` và tọa độ theo đơn vị thân chữ (`xh`). Bài có số bản nội dung `nd` thì mã bài trong khóa thêm `~<nd>` (bản 0.17): mỗi lần đổi nội dung bài phải tăng `nd`, nét của nội dung cũ nằm yên ở khóa cũ. Với kiểu chữ cho chọn độ nghiêng (`SC.GOC`, bản 0.18), độ nghiêng khác mặc định gắn thêm `~g<GOC_CHU>` (như `~g0` cho chữ đứng) để giữ nét riêng từng độ nghiêng.
- **Gộp từ `ink5` (`gopNetHaiChieu` trong `src/engine/ink.js`):** khi mở bài lần đầu chưa có `ink6`, ứng dụng đọc hai khóa `ink5` cũ (chiều đang cầm và chiều kia), gắn chiều máy (`o`) vào từng nét, gộp lại vào `ink6` và giữ nguyên dữ liệu `ink5` cũ. Nếu một dòng từng có nét ở cả hai chiều thì lấy nét của chiều đang cầm cho khỏi chồng nét.
- **Neo nét theo dòng và chữ trên dòng (`rid`, `rid0`):** mỗi dòng nội dung có mã `rid` cố định trong `computePages()`; với câu dài xuống hàng theo bề ngang, `rid` gắn thêm mã băm của chữ trên dòng (`~strHash`) nên khi xoay máy làm đổi chỗ xuống hàng, nét cũ tạm ẩn (giữ trong `inkOthers`) thay vì hiện nhầm dưới dòng chữ khác và sẽ hiện lại khi xoay về chiều cũ. Khi viết ở màn rộng rồi gập máy, `tinhMepNet()` đo `inkMaxX` để hiện vạch báo ở mép phải nếu còn nét nằm ngoài khung.
- **Dòng đang tập (`neo` trong `src/engine/layout.js`):** biến `neo = { li, mode, rid }` nhớ dòng đang tập, cập nhật mỗi khi viết trong `saveInk()` (và lưu `cur.r` cho lần mở sau). Khi đổi cỡ trang (xoay máy, gập mở, bật hộp viết phóng to, vào Toàn trang viết, đổi cỡ dòng), `buildPages(true)` gọi `timTrangNeo()` tìm trang chứa đúng `rid` (hoặc cùng nhóm, cùng dòng gốc) để giữ đúng vị trí đang tập.

### 5.6. Chống mất nét viết (bản 0.18.2)

- **Mã nét `i`:** mỗi nét trong bản ghi `ink6` có mã riêng. Nét của bản trước chưa có mã thì `ganMaNet` lấy mã từ nội dung nét, nên thẻ nào tính cũng ra như nhau.
- **Gộp trước khi ghi (`idbPutInk`, `gopNet`):** mỗi lần lưu, ứng dụng đọc lại bản ghi trong kho ngay trong cùng một lượt ghi. Nét có trong kho mà thẻ này chưa từng biết (`netDaBiet`) là của thẻ khác nên được giữ; nét đã biết mà không còn trên trang là nét người dùng đã xóa.
- **Bản tạm `tam:<khóa nét>` trong localStorage:** ghi khi kho IndexedDB lỗi hoặc khi trang sắp đóng, dạng `{b: mã nét đã biết, n: các nét}`. Lần mở bài sau, `docNet` gộp bản tạm vào kho rồi xóa.
- **Kho bị trình duyệt đóng giữa chừng:** `idbPutInk` và `idbGetInk` tự mở lại kho rồi thử thêm một lần.
- **Sao lưu nhiều dữ liệu:** `chiaSaoLuu` chia thành nhiều file (`phan`, `soPhan`), mỗi file dưới mức ứng dụng nạp lại được.

### 5.7. Chấm điểm (`src/engine/measure.js`, bản 0.19)

- **Hình chữ:** mỗi chữ hay nét đơn trên trang được so hai chiều với đường tâm trong `DUCTUS` (`chamChu`): khoảng cách trung bình, chỗ lệch nhất, hướng nét, độ lớn nhỏ, cao thấp. `chamCoSoSanh` so thêm với các chữ dễ lẫn; giống một chữ khác hơn hẳn thì điểm không quá 55.
- **Độ nghiêng** so với góc của chính các chữ trên dòng, **độ mượt** so với độ rung của chữ mẫu, nên chữ có nhiều nét cong không bị trừ oan.
- **Điểm trang** = hình chữ 60%, độ nghiêng 25%, độ mượt 15%. Trang không có dòng chữ đơn hay nét đơn thì không có điểm trang.
- **Giới hạn:** các cặp vốn gần như trùng hình (I và l, c và nét cong hở phải, chữ hoa và chữ thường cùng dáng) không phân biệt được bằng hình.

### 5.8. Cài lên máy và chạy không cần mạng (bản 0.20)

- **File ở gốc repo:** `sw.js` (tự sinh, không sửa tay), `manifest.webmanifest`, `bieu-tuong/` (vẽ lại bằng `node tools/ve-bieu-tuong.js`). Đổi file nào trong số này hay đổi `src/` thì chạy lại `node tools/build.js`.
- **Số bản của `sw.js`** là mã băm của trang và các file đi kèm, nên chỉ cần gộp lại là trình duyệt biết có bản mới. Khi cất, trang phải khớp mã băm; máy chủ còn trả trang cũ thì bỏ và thử lại sau.
- **Chỉ giữ trang chính và các file đi kèm.** Địa chỉ khác cùng tên miền (như `/tap-viet-fonts/`) không đi qua `sw.js`.
- **Đổi bản (`src/ui/cai-may.js`):** bản mới nằm chờ; bấm Cập nhật thì chờ `dangGhiNet` ghi xong, gửi `doiBan` cho bản chờ, rồi tải lại trang.
- **Mở từ file tải về hay nằm trong trang khác** thì không đăng ký `sw.js`.
- **Cần gỡ khẩn cấp:** thay `sw.js` bằng bản chỉ xóa các kho `tap-viet-…` rồi gọi `registration.unregister()`. Đừng xóa hẳn file `sw.js`: máy đã cất bản cũ sẽ ở mãi bản đó.

## 6. Hai cách dùng: tải vở làm sẵn và tự tạo vở

**Tải vở làm sẵn.** Bộ vở PDF đăng ở mục Releases, tên tệp theo mẫu `TapViet_<KieuChu>_<Kho>_v<phiên bản>.pdf`:

- 2 kiểu chữ × 5 khổ = 10 vở tập viết
- Trang ghi chép (dòng kẻ, kẻ chấm) cho cả 5 khổ
- Trang kiểm tra cho cả 5 khổ

Trang cuối mỗi vở có đường link (kèm mã QR) **Mở cấu hình này trong ứng dụng**, để ai muốn chỉnh thêm thì chuyển sang tự tạo vở.

**Tự tạo vở.** Màn Tạo vở cho chọn mọi mục trong `cfg`, có nút sao chép đường link để chia sẻ cấu hình.

**Cách tạo bộ vở làm sẵn:**

1. Danh sách cấu hình chuẩn nằm trong tệp `release/bo-chuan.json`.
2. GitHub Actions mở ứng dụng bằng Chrome chạy ngầm, gọi `exportPdf(cfg)` cho từng cấu hình rồi lưu tệp.
3. Đăng toàn bộ tệp lên Releases cùng số phiên bản.

Điều kiện: `exportPdf(cfg)` phải chạy được khi không mở giao diện.

## 7. Tổ chức mã nguồn (từ bản 0.11)

Đã tách ở bản 0.11. `src/app.html` là khuôn gộp: mỗi dòng `<!-- @include đường/dẫn -->` được thay bằng nguyên nội dung file đó, theo đúng thứ tự trong khuôn. Các file JavaScript vẫn dùng chung biến toàn cục như khi còn một file; sẽ gỡ dần ở các bước sau (trước tiên là `exportPdf(cfg)`).

```
src/
  app.html                 // khuôn gộp: phần đầu trang, khung giao diện, thứ tự các file
  version.js               // APP_VER, VERSION
  main.js                  // khởi động
  style/fonts.css          // phông nhúng cho màn hình
  style/app.css            // giao diện
  style/man-chao.css       // màn chào người mới
  style/cai-may.css        // thanh báo bản mới
  sw.js                    // khuôn service worker, build.js điền số bản rồi ghi ra sw.js ở gốc repo
  data/icons.js            // biểu tượng
  data/scripts-td.js       // giáo trình Chữ thảo thanh đậm
  data/scripts-qs.js       // giáo trình Nét đều
  data/scripts-th.js       // giáo trình Tiểu học (th)
  data/scripts-vd.js       // giáo trình Chữ Việt thanh đậm (vd), dùng chung đường nét với th
  data/fonts.js            // số đo phông (FONTS)
  data/presets.js          // khổ trang theo mm (KHO_TRANG)
  data/pdff.js             // phông nhúng vào PDF (PDFF)
  data/pdff-tl.js          // Thiên Lý nhúng vào PDF (tự sinh)
  data/thien-ly.js         // đường tâm nét và bảng hình nối chữ của Thiên Lý (tự sinh)
  style/font-thien-ly.css  // Thiên Lý cho màn hình (tự sinh)
  engine/thien-ly.js       // nối chữ, chiều cao dòng, nét mảnh tối thiểu của Thiên Lý
  engine/arrows.js         // số thứ tự nét và mũi tên hướng viết, tự tìm chỗ trống quanh chữ
  engine/script-select.js  // chọn kiểu chữ
  engine/storage.js        // lưu trữ, cài đặt
  engine/layout.js         // hình học chữ, bài ôn, phân trang
  engine/draw.js           // vẽ nền, dòng kẻ, chữ mẫu
  engine/th-render.js      // bộ vẽ chữ mẫu, dấu thanh và nối chữ cho kiểu Tiểu học
  engine/vd-render.js      // bộ vẽ nét thanh đậm từ đường tâm nét (độ đậm theo hướng kéo viết, độ nghiêng)
  engine/ink.js            // mực, lực nhấn S Pen, Gôm
  engine/audio.js          // âm thanh giấy
  engine/measure.js        // đo nét viết
  engine/pdf-export.js     // màn Tạo tập viết PDF, nhóm khổ trang, xem trước
  engine/pdf-writer.js     // ghi PDF 1.7 vectơ, nhúng phông, veNenChung, ghép 2 trang A5/A4, đánh dấu trang nhiều cấp, PrintScaling, PageMode; nút "Tạo và tải file PDF"
  engine/trang-ghi-chep.js // vẽ trang ghi chép (kẻ dòng, kẻ chấm, Cornell, 4 ô li) và trang kiểm tra theo mm
  engine/pdf-trang.js      // danh sách trang ke (bìa, bài, mục lục, mẫu chữ), liên kết theo ý nghĩa và timTrangKe
  engine/export-pdf.js     // exportPdf(cfg), kichThuocPdf, chiaTrangPdf: xuất tập viết PDF từ một gói cấu hình
  engine/cfg-link.js       // lưu và đọc cấu hình tập viết qua đường link (cfgChoLink bỏ tên người tập)
  ui/zoom-box.js           // hộp viết phóng to
  ui/split-view.js         // chia đôi màn hình máy tính bảng
  ui/name-lab.js           // luyện tên riêng, chữ ký
  ui/practice.js           // chế độ tập, phần đang tập
  ui/nav.js                // điều hướng trang
  ui/session.js            // buổi tập 15 phút, nhật ký, kiểm tra trên giấy, sao lưu
  ui/menu.js               // bảng chọn, cài đặt
  ui/slow-write.js         // sổ tay, Xem viết chậm, nhập môn
  ui/trace-quiz.js         // tự tô từng nét
  ui/pen.js                // viết S Pen, viết yêu thích, kiểm tra S Pen
  ui/float-bar.js          // bảng nổi
  ui/nut-chung.js          // hàm xử lý HANH_DONG cho các nút cố định trong app.html
  ui/khu.js                // khung 4 khu, gắn sự kiện data-action, datCongCu (congCuRail/Noi/Ben, gon), nút Trở về (popstate)
  ui/tro-nang.js           // bàn phím (Esc, Enter), tiêu điểm khi mở bảng, aria-pressed
  ui/cai-may.js            // cài lên máy, đăng ký sw.js, báo và đổi bản mới
  ui/man-chao.js           // màn chào lần đầu: tập cho ai, kiểu chữ, viết bằng gì
font/README.md             // chỉ đường tới repo font tap-viet-fonts (font, trang gõ thử, giấy phép đã chuyển sang đó)
tools/build.js             // gộp src/ thành index.html (--check để kiểm)
tools/kiem-hanh-dong.js    // kiểm tra sự kiện data-action / HANH_DONG và chặn on…= trong mã
tools/thu/                 // phép thử mở ứng dụng trong Chrome ẩn: dữ liệu, phần chung, link và bảng, người mới, chấm điểm, cài lên máy (chạy trong CI, cần Node 22)
tools/kiem-tieuhoc.js      // kiểm dữ liệu, chữ hoa, bộ vẽ và độ mượt chỗ nối Sao Mai
tools/font/sinh-font.js    // sinh font Sao Mai Tập Viết (Regular, Italic, Bold, Nét đứt) từ src/data/scripts-th.js, ghi ra thư mục --ra (VD ../tap-viet-fonts/fonts/ttf)
tools/font/sinh-font-vd.js // sinh font Xoan (Regular, Italic, Bold, Nét đứt) bằng bộ vẽ thanh đậm, ghi ra thư mục --ra (VD ../tap-viet-fonts/fonts/ttf)
tools/font/chung.js        // bản quyền, phiên bản, hậu kỳ bảng thông số dùng chung cho hai bộ sinh
tools/kiem-viet-thanh-dam.js // phép kiểm bộ vẽ Chữ Việt thanh đậm (chạy trong CI)
tools/font/thien-ly/       // sinh font Thiên Lý: node sinh_font.js, rồi python dong_font.py (cần fontTools); kiểm bằng kiem_font.py, do_dau.js; xuất UFO cho repo font: sinh_font.js --day-du, rồi xuat_ufo.js <thư mục sources>
tools/font/khuyet-pinyon.js // vẽ khuyết trên cho l, h, k từ phông Pinyon Script gốc (tools/font/goc/)
index.html                 // file phát hành, chạy được không cần mạng; không sửa tay
```

Sắp thêm: `release/bo-chuan.json` (bộ tập viết làm sẵn).

Người dùng vẫn nhận **một tệp HTML** như hiện nay.

### Font ở repo riêng

- Hai họ font **Sao Mai Tap Viet** và **Xoan** (10 file `.ttf`), trang gõ thử, hướng dẫn cài đặt và giấy phép phát hành riêng tại repo [`tap-viet-fonts`](https://github.com/luyenchudep/tap-viet-fonts).
- Dữ liệu nét và bộ vẽ vẫn nằm trong ứng dụng; nếu đổi `src/data/scripts-th.js`, `src/data/scripts-vd.js`, `src/engine/th-render.js` hay `src/engine/vd-render.js` thì font có thể lệch với ứng dụng, cần sinh lại font và mở PR bên repo `tap-viet-fonts`.
- Cách sinh lại font (sau khi chạy `npm install --prefix tools/font`):
  - `node tools/font/sinh-font.js --ra ../tap-viet-fonts/fonts/ttf`
  - `node tools/font/sinh-font-vd.js --ra ../tap-viet-fonts/fonts/ttf`

## 8. Lộ trình

| Bản | Nội dung | Tiêu chí đạt |
|---|---|---|
| **0.11** | Tách mã thành nhiều tệp, có công cụ gộp | Tệp gộp chạy y như bản 0.10.3 |
| | `exportPdf(cfg)` không phụ thuộc biến chung | Xuất được PDF khi không mở giao diện |
| | Khổ trang tính theo mm, thêm Samsung Notes và tỷ lệ 9:16 | Thước 50 mm trong vở A4 in ra đo đúng ±0,5 mm |
| | Lưu và đọc cấu hình qua đường link | Mở link ra đúng cấu hình |
| | Màn Tạo vở mới, có ô tự gõ nội dung | Mọi mục của `cfg` đều chọn được |
| **0.12** *(đã xong)* | Ghép giáo trình Tiểu học vào ứng dụng, chọn ngang hàng Thanh đậm và Nét đều 10° | Tô theo nét đứt, xuất tập viết PDF 4 ô li đúng mm |
| | Xem viết chậm, Tự tô từng nét, cỡ Thường và cỡ Nhỏ, nối chữ cho Tiểu học | Chữ nối đúng mẫu; 1 ô li in ra đúng 2 mm |
| **0.13** *(đã xong)* | Chữ hoa Sao Mai Tập Viết (29 chữ hoa, 8 nét cơ bản, 16 bài mới, bước dòng 12 ô li) | Đủ bảng chữ hoa tiểu học, tô theo nét đứt, không cắt dấu |
| | Nối chữ mượt như viết tay, khoảng hở lia viết tùy cặp chữ, sửa dáng chữ thường và chữ hoa sát mẫu | 13/13 phép kiểm đạt, nét nối liền mạch |
| | Font Sao Mai Tập Viết (hai bản nét liền và nét đứt, giấy phép SIL OFL 1.1, Việt hóa đầy đủ) | Dùng được trong Word, LibreOffice, Canva; đủ 240 ký tự |
| | Thêm 13 khổ trang cho máy đọc sách (BOOX, Kindle Scribe, Supernote), máy tính bảng (iPad, Galaxy Tab) và giấy B5, Letter | Mở vừa màn hình giữ đúng 1 ô li = 2 mm |
| | Nút "Nhìn rồi tự viết" trong Xem viết chậm ở cả ba kiểu chữ | Ẩn chữ mẫu sau 2 giây để tự viết theo trí nhớ |
| **0.14** *(đã xong)* | Giao diện mới 4 khu (Luyện viết, Giáo trình, Tập viết PDF, Hồ sơ), thanh bên ẩn hiện được; bỏ hàng 3 thẻ cũ | Khu đang mở tô sáng; máy tính bảng/máy tính dùng thanh dọc, điện thoại dùng thanh dưới |
| | Không gian viết rộng tối đa: chế độ Toàn trang viết, gộp thanh công cụ viết vào thanh bên hoặc thanh nổi, bảng Xem dạng ngăn kéo (tự đóng khi đặt viết, ghim được) | Trang viết chiếm gần trọn bề ngang; chọn Tô/Chép tự ẩn bảng Xem |
| | Viết lại Gôm cho nhanh hơn, thêm kiểu Khoanh vùng, tùy chọn Gôm xong tự quay về viết và Xóa cả trang (dùng chung cả trong hộp viết phóng to) | Trang 400 nét, 240 điểm gôm giảm từ khoảng 24 giây xuống khoảng 30 mili giây |
| | Giáo trình, Hồ sơ, Tập viết PDF mở thành trang đầy đủ; xem trước trang PDF đầu tiên, nút tải PDF trên từng bài, danh sách khổ chia nhóm (BOOX 7" lên đầu nhóm Máy đọc sách) | Xem trước cập nhật theo mọi lựa chọn, xếp hàng không chạy chồng khi tạo PDF |
| | Bảo mật: kiểm đường link cấu hình, file sao lưu và dữ liệu trong máy; chuyển toàn bộ 148 thuộc tính `on…=` sang `data-action`/`HANH_DONG`; bật CSP bằng mã băm SHA-256 và kiểm tự động (`tools/kiem-hanh-dong.js`) | Trình duyệt chặn mã chèn qua link, sao lưu hay `onclick`; `kiem-hanh-dong.js` và `build.js --check` đạt |
| **0.15** *(đã xong)* | Thêm chỗ viết trên điện thoại và Z Fold: ẩn thanh 4 khu khi luyện viết (mở bằng ☰), cột công cụ bên khi xoay ngang, ghi chú dạng nút (i), ba kiểu bố cục `congCuRail`/`congCuNoi`/`congCuBen` và class `gon`, tách nhóm 2 dòng khi dư dòng lẻ, sửa lỗi lệch bảng trên điện thoại dọc | Tăng số dòng viết trên các khổ điện thoại và Z Fold (đo trên giả lập trình duyệt), không còn bảng bị lệch |
| | Lưu nét chung hai chiều máy (`ink6:<bài>:<chế độ>`, tự gộp từ `ink5`), giữ đúng dòng đang tập (`neo` trong `layout.js`), vạch báo nét ngoài mép phải, nút Trở về (`popstate` trong `khu.js`), khôi phục file sao lưu bản cũ | Xoay/gập máy không mất nét, không lạc dòng; bấm Trở về đóng từng lớp rồi mới rời ứng dụng |
| | Cải tiến dễ dùng: hộp viết tự canh mức phóng, thông báo ở cạnh dưới, nút ✕ ở đầu các khu và hầu hết các bảng, nhãn dòng ở khe trên dòng, Toàn trang viết ẩn thanh hệ thống trên máy cảm ứng (bỏ nút Toàn màn hình trong bảng Aa), tay trái đảo thanh đầu và hàng chế độ, nút Đang tập trong Giáo trình, xem trước PDF gọn/2 cột | Không tràn bảng hay che nút trên màn hẹp 344 px và máy xoay ngang |
| | Vẽ thêm khuyết trên cho l, h, k ở chữ thanh đậm (màn hình và PDF), vẽ lại thứ tự nét và đổi tên bài 10 | Chữ mẫu đúng kiểu viết thanh đậm truyền thống, đồng bộ với b và f |
| | Trang ghi chép (Kẻ dòng, Kẻ chấm, Cornell, 4 ô li trống), trang kiểm tra (thước 50 mm, 5 mức xám, dấu tiếng Việt, mẫu 4 ô li), in 2 trang A5 trên 1 tờ A4 có đường cắt, đánh dấu trang (bookmark) cho tập viết PDF nhiều bài | Xuất đúng khổ mm, ghép A5 trên A4 ngang đúng thứ tự, đánh dấu trang trỏ đúng bài/tờ |
| **0.16** *(đã xong)* | Khổ giấy và số đo mm thật: thêm BOOX 7,8" (Nova Air), đặt khổ mặc định `boox7`, chia 5 nhóm khổ (chuyển Galaxy S Ultra sang Điện thoại và bật `links: true`), tính lề / đầu trang / cỡ chữ theo mm (`kichThuocPdf`), chia trang theo gợi ý và tách dòng lẻ (`chiaTrangPdf`), tùy chọn `mau` và `dam` | Cỡ chữ đúng mm thật trên mọi khổ, không lấn lề, không cắt phụ đề hay đè nhãn |
| | Điều hướng, trang bìa và mẫu chữ tra nhanh (`engine/pdf-trang.js`): danh sách trang `ke`, liên kết theo ý nghĩa và `timTrangKe`, cụm nút `‹ ≡ ›`, mục lục cuối tập (máy) / đầu tập (giấy in), trang bìa (`bia`, `ten` không vào đường link) và mẫu chữ tra nhanh (`mauChu`) | Liên kết và mục lục khớp bản đồ trang `banDo` trên các khổ và kiểu chữ |
| | Lõi PDF 1.7 nhẹ và chuẩn: nền dùng chung `veNenChung` (kẻ chấm A4 100 trang 8.757 KB → 154 KB, BOOX 7" 1.871 KB → 90 KB), đánh dấu trang nhiều cấp (Phần → Bài), `PrintScaling /None`, `PageMode /UseNone`, tên file mới, `exportPdf` trả thêm `banDo`, xem trước chạy liền mạch không đụng trang đang viết | File nhẹ rõ rệt, đúng chuẩn PDF 1.7, xem trước không ảnh hưởng trang luyện viết |
| **0.17** *(đã xong)* | Nội dung sư phạm mới cho ba kiểu chữ (47 + 40 + 61 bài), trang bìa mới (`veTrangBia` trong `engine/pdf-trang.js`) | Từ và dòng tập chỉ dùng chữ đã học, phủ đủ 118 vần |
| | Số bản nội dung `nd` của bài: khóa nét thành `ink6:<bài>~<nd>:<chế độ>` nên nét của nội dung cũ được cất lại; bài đang mở và buổi tập nhớ theo mã bài | Nét và tiến độ bản trước không mất |
| | Bài ôn lọc theo chữ đã học và theo giáo trình (`mucTap` trong `engine/layout.js`), câu và thơ tự chấm được, buổi tập và kiểm tra trên giấy theo từng kiểu chữ | Người mới không gặp chữ chưa học |
| **0.18** *(đã xong)* | Dọn mã theo tính chất (`VE_NET`, `CO_DAM`, `GOC_CHU`); ra mắt kiểu chữ thứ tư **Chữ Việt thanh đậm** (`data/scripts-vd.js`, `engine/vd-render.js`, 29 bài trong 7 phần, hai độ nghiêng 15° và 0°, khóa nét `~g0`); đổi tên hiển thị Thanh đậm thành **Thanh đậm kiểu Pháp** | Đủ 4 kiểu chữ (177 bài), xuất PDF vectơ thanh đậm, nét viết hai độ nghiêng tách riêng |
| | Phát hành đủ 10 file font miễn phí (SIL OFL 1.1): **Sao Mai Tập Viết** và **Xoan** (Regular, Italic, Bold, Nét đứt Regular và Italic); từ bản sau, font chuyển sang repo riêng tap-viet-fonts | Cài và gom đúng họ trong Word, LibreOffice, Canva; đủ bảng chữ tiếng Việt và ghép dấu tổ hợp |
| | Đổi tên hiển thị của ứng dụng thành **Tập viết chữ đẹp** (ứng dụng dùng được với mọi viết cảm ứng và ngón tay, không chỉ S Pen) | Tiêu đề tài liệu, thẻ chia sẻ và tên cài lên màn hình chính thống nhất là **Tập viết chữ đẹp** |
| **0.18.2** *(đã xong)* | Chống mất nét (mục 5.6), hỏi trước khi khôi phục, dàn nhanh đoạn văn dài, tạm ẩn điểm tổng, đưa phép thử trình duyệt vào CI | Kho đứt hoặc mở hai thẻ đều không mất nét; 4.000 ký tự dàn dưới 0,5 giây |
| **0.19** *(đã xong)* | Màn chào người mới, tự nhận ngón tay hay viết cảm ứng (`S.penOnly` = `"auto"`), chấm điểm mới (mục 5.7), màu giấy Tối, cỡ chữ giao diện, bàn phím, trình đọc màn hình | Mở lần đầu tới nét đầu tiên không quá 3 lần chạm; nét mẫu từ 95 điểm, viết sai chữ dưới 60 |
| **0.20** *(đã xong)* | Cài được lên máy, chạy không cần mạng, báo bản mới (mục 5.8) | Tắt mạng vẫn mở và lưu được; đổi bản không mất nét |
| **0.21** | Chữ thảo thanh đậm dùng phông tự vẽ Thiên Lý, nghiêng 37 độ (mục 5.1.3); số và mũi tên thứ tự nét vẽ lại cho thoáng | Trang viết theo chữ cũ còn nguyên; ba kiểu chữ kia không đổi |
| **0.22** | Tách lớp nền (lưu trữ, file, chia sẻ, toàn màn hình), dựng thử ứng dụng Android | Mọi phép thử cũ vẫn đạt; độ trễ nét không kém Chrome |
| | Thử nghiệm trên máy thật (điện thoại, máy đọc sách, máy tính bảng) và in giấy thật đo thước 50 mm | Đạt danh sách kiểm tra ở mục 10 trên máy thật và giấy in |
| **1.0** | GitHub tự tạo bộ vở làm sẵn, trang cuối có link và mã QR | Releases có đủ tệp, đúng tên |
| | Hướng dẫn dùng cho từng loại máy | |
| **Sau 1.0** | Nạp font của người dùng (.ttf, .otf) | Font đủ dấu xuất tập viết PDF đúng; font thiếu dấu được báo |

## 9. Quy ước chung

1. **Không tự ý đổi cấu trúc dữ liệu** ở mục 5. Muốn đổi thì cập nhật tài liệu này trước.
2. **Chữ tiếng Việt:** có dấu đầy đủ; dùng từ thuần Việt, dễ hiểu; dấu thanh kiểu cũ (hòa, khỏe, thủy); viết tắt chuẩn.
3. **Số phiên bản** ghi ở `APP_VER`, `VERSION`, `README.md`, `CHANGELOG.md` và Releases; các chỗ này phải khớp nhau.
4. **Mỗi bản phát hành** đều ghi vào `CHANGELOG.md` bằng lời dễ hiểu với người dùng, không dùng thuật ngữ lập trình.
5. **Trước khi phát hành**, chạy lại các kiểm tra tự động: Xem viết chậm tô đủ chữ, xuất vở PDF, mở ứng dụng không phát sinh lỗi.

## 10. Danh sách kiểm tra chất lượng vở PDF

| # | Hạng mục | Cách kiểm | Đạt khi |
|---|---|---|---|
| 1 | Khổ trang | Xem thuộc tính PDF | Đúng mm như bảng ở mục 5.2 |
| 2 | Kích thước thật | In A4 ở tỷ lệ 100%, đo thước 50 mm | 50 ± 0,5 mm |
| 3 | Dấu tiếng Việt | Xem các chữ ữ, ỷ, ặ, ộ, ờ ở mọi cỡ | Không mất dấu, dấu không chạm dòng kẻ phía trên |
| 4 | Chữ nối thanh đậm | So với màn hình ứng dụng | Giống nhau |
| 5 | Độ xám | Xem trang kiểm tra trên máy đọc sách | Thấy rõ ít nhất 4 trong 5 mức xám |
| 6 | Vùng thanh công cụ | Mở trên reMarkable, Boox | Thanh công cụ không che dòng viết |
| 7 | Mục lục | Chạm vào tên bài | Tới đúng trang (gồm kiểm chứng trên máy đọc sách và Samsung Notes) |
| 8 | Dung lượng | Xem kích thước tệp | Trọn bộ một kiểu chữ dưới 10 MB |
| 9 | Tên tệp | Xem tên | Đúng mẫu, có số phiên bản |
