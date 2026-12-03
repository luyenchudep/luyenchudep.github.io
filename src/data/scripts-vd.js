/* Giáo trình Chữ Việt thanh đậm (vd): đường tâm nét dùng chung với Sao Mai Tập Viết (SCRIPTS.th.CHU), thêm độ đậm theo hướng kéo viết
   và độ nghiêng 15° hoặc 0°. Nội dung bài: phiếu G-53 (ngoài repo). */
SCRIPTS.vd = {
  ...SCRIPTS.th,
  "name": "Chữ Việt thanh đậm",
  "font": "VD",
  "dam": true,
  "GOC": [15, 0],
  "nmTitle": "Nhập môn · Chữ Việt thanh đậm",
  "nmSub": "Chữ viết theo mẫu tiểu học, nghiêng 15 độ thanh đậm (có thể chọn đứng) trên lưới 4 ô li.",
  "pen": {"pressure":true,"width":2.6,"contrast":"nib","color":"nb"},
  "chuan": "Đường tâm nét theo mẫu chữ viết trong trường tiểu học, thêm nét thanh nét đậm",
  "cauKiemTra": "Có công mài sắt, có ngày nên kim.",
  "COURSE": [
    {
      "part": "Phần 1 · Nét cơ bản thanh đậm",
      "lessons": [
        {"id":"vd-n1","t":"Nét thẳng, nét ngang, nét xiên và nét hất","z":"thuong","note":"Kéo xuống thì nhấn đều cho đậm, đưa lên và kéo ngang thì thả nhẹ cho mảnh. Giữ độ nghiêng 15 độ đồng nhất (hoặc thẳng đứng nếu chọn kiểu đứng).","rows":[["stroke","ngang"],["stroke","so"],["stroke","xientrai"],["stroke","xienphai"],["stroke","hat"]]},
        {"id":"vd-n2","t":"Nhóm nét móc và nét cong thanh đậm","z":"thuong","note":"Nhả lực sớm ngay trước khúc quay để đỉnh móc, đáy móc và vòng cong chuyển từ đậm sang mảnh thật mềm mại.","rows":[["stroke","mocxuoi"],["stroke","mocnguoc"],["stroke","mochaidau"],["stroke","conghophai"],["stroke","conghotrai"],["stroke","congkin"]]},
        {"id":"vd-n3","t":"Nét khuyết trên, khuyết dưới và nét thắt","z":"thuong","note":"Nét khuyết cao 5 ô li: nhánh đưa lên thật mảnh, nhánh kéo xuống nhấn đậm và giao nhau đúng đường kẻ. Vòng thắt nhỏ, mảnh và thoáng.","rows":[["stroke","khuyettren"],["stroke","khuyetduoi"],["stroke","that"]]}
      ]
    },
    {
      "part": "Phần 2 · Chữ thường cỡ Thường theo nhóm nét",
      "lessons": [
        {"id":"vd-c1","t":"Nhóm nét móc: i, t, u, ư, n, m, p","z":"thuong","note":"Nét hất và nét nối đưa mảnh, thân kéo xuống nhấn đậm song song theo góc nghiêng 15 độ (hoặc đứng). Viết xong cả tiếng mới chấm i, gạch t và thêm râu ư.","rows":[["rep","i"],["rep","t"],["rep","u"],["rep","ư"],["rep","n"],["rep","m"],["rep","p"],["pair","in tin pin"],["pair","im tim ưu tư"]]},
        {"id":"vd-c2","t":"Nhóm nét cong kín: o, ô, ơ, a, ă, â","z":"thuong","note":"Cả sáu chữ đều cao 2 ô li và dùng chung khuôn cong kín: đậm ở nửa trái, mảnh ở nửa phải. Dấu mũ, dấu trăng và dấu râu viết mảnh, canh giữa gọn gàng.","rows":[["rep","o"],["rep","ô"],["rep","ơ"],["rep","a"],["rep","ă"],["rep","â"],["pair","tô tôm mơ non"],["pair","mưa tan ăn no"],["pair","tâm an năm tư"]]},
        {"id":"vd-c3","t":"Nhóm cong kín và cong hở: d, đ, q, c, x, e, ê","z":"thuong","note":"Chữ d, đ, q cao 4 ô li; c, x, e, ê cao 2 ô li. Giữ nét ngang đ mảnh đúng đường kẻ 4, và với chữ x chỉ nhấn đậm nét cong bên phải.","rows":[["rep","d"],["rep","đ"],["rep","q"],["rep","c"],["rep","x"],["rep","e"],["rep","ê"],["pair","da cam đêm êm"],["pair","đi xe qua đê"],["pair","cô em quê xưa"]]},
        {"id":"vd-c4","t":"Nhóm nét khuyết: l, b, h, k, g, y","z":"thuong","note":"Cả sáu chữ đều cao 5 ô li: nhánh đưa lên mảnh, thân kéo xuống đậm và giao nhau đúng đường kẻ 3 (khuyết trên) hoặc đường chân (khuyết dưới).","rows":[["rep","l"],["rep","b"],["rep","h"],["rep","k"],["rep","g"],["rep","y"],["pair","hoa lan bên đê"],["pair","cây đa mây bay"],["pair","ghi công lao"],["pair","nghe khen hay"]]},
        {"id":"vd-c5","t":"Nhóm nét thắt: v, r, s","z":"thuong","note":"Chữ v cao 2 ô li; chữ r, s cao 2 ô li rưỡi (nhô hơn đường kẻ 3 nửa ô li). Thả nhẹ lực tay ở vòng thắt để giữ nét mảnh và thoáng.","rows":[["rep","v"],["rep","r"],["rep","s"],["pair","vui ca ven ao"],["pair","rau xanh tươi"],["pair","sương rơi êm"],["pair","hoa sen xanh"]]},
        {"id":"vd-c6","t":"Năm dấu thanh và ôn chữ thường","z":"thuong","note":"Viết trọn cả tiếng rồi mới nhấc viết đặt dấu phụ trước, dấu thanh sau, gọn trong 1 ô li trên hoặc dưới âm chính. Xong trọn 29 chữ thường rồi đó nha!","rows":[["stroke","dausac"],["stroke","dauhuyen"],["stroke","dauhoi"],["stroke","daunga"],["stroke","daunang"],["pair","nắng sớm hạ về"],["pair","nghỉ ngơi kỹ"],["pair","vườn cũ nụ hoa"],["pair","cẩn thận đỡ bà"]]}
      ]
    },
    {
      "part": "Phần 3 · Cỡ Nhỏ, nối chữ và dấu thanh",
      "lessons": [
        {"id":"vd-g1","t":"Hạ cỡ Nhỏ: chuẩn tỷ lệ 1 ô li","z":"nho","note":"Từ bài này thân chữ thu gọn còn 1 ô li: r, s nhô hơn 1 ô li một chút; t cao 1 ô li rưỡi; d, đ, p, q cao 2 ô li; l, b, h, k, g, y cao 2 ô li rưỡi.","rows":[["pair","i t u ư n m p o ô ơ a ă â"],["pair","d đ q c x e ê v r s"],["pair","l b h k y g"],["pair","chữ cỡ nhỏ rõ nét thanh đậm"],["pair","vườn rau sạch bóng hoa khế"],["pair","chữ đẹp thẳng hàng sạch sẽ"],["pair","hộp viết gọn gàng không lệch"]]},
        {"id":"vd-g2","t":"Nối chữ liền mạch và khoảng cách tiếng","z":"nho","note":"Nét nối đưa lên luôn mảnh, liền mạch từ điểm dừng chữ trước qua chữ sau. Giữ khoảng cách giữa hai con chữ khoảng nửa chữ o, giữa hai tiếng bằng một chữ o.","rows":[["pair","mềm mại êm đềm bình yên"],["pair","búp sen bến kênh thềm nhà"],["pair","bình minh lên trên vườn tre"],["pair","nhịp tay đều qua từng nét viết"],["pair","nâng niu nếp nhà bậc thềm"],["pair","thanh lịch chút ít gửi thư"],["pair","vun đắp sum họp mứt gừng"]]},
        {"id":"vd-g3","t":"Lia viết sang nhóm nét cong","z":"nho","note":"Khi chữ sau mở đầu bằng nét cong (o, ô, ơ, a, ă, â, c, d, đ, g, q), lia viết nhẹ qua phải rồi vòng nét cong chạm sát nét dừng chữ trước.","rows":[["pair","bó hoa đỏ cam cỏ non mùa xuân"],["pair","con đò nhỏ qua dòng sông xanh"],["pair","góc sân quê có cây đa bóng mát"],["pair","trái đào ngọt hương đồng nội"],["pair","mưa ngớt trái xoài múi mít"],["pair","áo khoác ấm chuông leng keng"]]},
        {"id":"vd-g4","t":"Phụ âm ghép và vần có nguyên âm đôi","z":"nho","note":"Giữ trọn 11 phụ âm ghép thành một khối gọn, đúng chiều cao từng chữ. Với nguyên âm đôi iê, uô, ươ có âm cuối thì đặt dấu thanh trên chữ thứ hai.","rows":[["pair","ghế gỗ củ nghệ giỏ quà phố nhỏ"],["pair","ngủ ngon thỏ trắng khế chín"],["pair","tiếng chim sớm điểm mười tròn"],["pair","cánh buồm xuôi dòng mía ngọt"],["pair","vườn ươm bướm lượn buổi trưa"],["pair","bữa tiệc tấm thiệp cánh diều"],["pair","cuốc đất con chuột suốt ngày"],["pair","giàn mướp xanh chú hươu sao"]]},
        {"id":"vd-g5","t":"Quy tắc đặt dấu kiểu cũ và dấu chồng","z":"nho","note":"Kiểu bỏ dấu cũ đặt dấu ở chữ đầu của vần oa, oe, uy khi không có âm cuối (hòa, khỏe, thủy), còn có âm cuối đặt ở chữ sau (hoàn). Giữ dấu chồng gọn trong nửa ô li.","rows":[["pair","hòa nhã mạnh khỏe thủy chung"],["pair","trân quý đêm khuya hoàn thành"],["pair","kỳ nghỉ kỷ niệm cũ kỹ bền bỉ"],["pair","sẵn sàng kiên nhẫn ngẫm nghĩ"],["pair","cửa sổ mở rộng vững bước đi"],["pair","ẩm ướt gỗ mỡ hợp lý nhụy hoa"],["pair","linh hoạt xoay vần tuyết rơi"],["pair","kỷ luật nghệ thuật kiêng kỵ"]]}
      ]
    },
    {
      "part": "Phần 4 · Chữ số và dấu câu",
      "lessons": [
        {"id":"vd-s1","t":"Chữ số 0 tới 9 thanh đậm","z":"nho","note":"Chữ số cỡ Nhỏ cao 2 ô li (tới đường kẻ 3), gấp đôi thân chữ thường 1 ô li. Nhấn đậm nét sổ và thân cong kéo xuống, giữ mảnh các nét ngang ở số 2, 4, 5, 7.","rows":[["rep","1"],["rep","4"],["rep","7"],["rep","2"],["rep","3"],["rep","5"],["rep","0"],["rep","6"],["rep","8"],["rep","9"],["pair","15 phút tập viết trên 4 ô li"],["pair","30 ngày rèn 29 chữ thường"],["pair","7 ngày từ 6 giờ tới 8 giờ"]]},
        {"id":"vd-s2","t":"Dấu câu tiếng Việt","z":"nho","note":"Đặt dấu câu gọn sát chữ đứng trước, chừa khoảng trống bằng một chữ o trước chữ sau. Dấu chấm than, chấm hỏi và dấu ngoặc đơn cao gọn cỡ chữ số 2 ô li.","rows":[["pair","1. xuân, hạ, thu, đông"],["pair","2. lên mảnh; xuống đậm"],["pair","3. cỡ nhỏ (1 ô li) - 15 phút"],["pair","4. tự hỏi: 'đều chưa?' gọn!"],["pair","5. nhớ: \"chậm, đều tay…\""]]}
      ]
    },
    {
      "part": "Phần 5 · Chữ hoa chuẩn thanh đậm",
      "lessons": [
        {"id":"vd-h1","t":"Nét cơ bản chữ hoa thanh đậm","z":"thuong","note":"Chữ hoa cỡ Thường cao 5 ô li (tới đường kẻ 6). Giữ các vòng xoắn, nét lượn ngang và nét đưa lên thật mảnh; chỉ nhấn đậm ở phần thân chính kéo xuống.","rows":[["stroke","luonngang"],["stroke","luondoc"],["stroke","congtren"],["stroke","congduoi"],["stroke","mocnguoctrai"],["stroke","mocnguoclen"],["stroke","mocxuoiphai"],["stroke","mochaidauhoa"]]},
        {"id":"vd-h2","t":"Chữ hoa nhóm móc ngược lên: A, Ă, Â, M, N","z":"thuong","note":"Năm chữ cùng mở đầu bằng nét móc ngược trái đi lên thật mảnh tới đường kẻ 6, đổi chiều kéo xuống nhấn đậm và giữ đỉnh góc sắc gọn.","rows":[["rep","A"],["rep","Ă"],["rep","Â"],["rep","M"],["rep","N"],["pair","Nam, Mai, An"],["pair","Ăn nói ôn hòa."],["pair","Ân cần, ấm áp."]]},
        {"id":"vd-h3","t":"Chữ hoa nhóm cong dưới: C, E, Ê, G, L, S","z":"thuong","note":"Sáu chữ đều mở đầu bằng vòng cong dưới thật mảnh ở đường kẻ 6, chỉ nhấn đậm ở lưng cong kéo xuống. Riêng chữ G cao 8 ô li (kéo khuyết dưới 3 ô li).","rows":[["rep","C"],["rep","E"],["rep","Ê"],["rep","G"],["rep","L"],["rep","S"],["pair","Cà Mau, Sơn La"],["pair","Gió thu se se."],["pair","Em chăm học."],["pair","Êm đềm quê nhà"]]},
        {"id":"vd-h4","t":"Chữ hoa nhóm cong kín và lượn dọc: O, Ô, Ơ, Q, D, Đ","z":"thuong","note":"Sáu chữ có khung thân bầu dục đứng cao 5 ô li: nhấn đậm ở nửa thân kéo xuống, thả thật mảnh khi vòng lượn vào trong bụng chữ và ở nét ngang Đ, chân Q.","rows":[["rep","O"],["rep","Ô"],["rep","Ơ"],["rep","Q"],["rep","D"],["rep","Đ"],["pair","Đà Lạt, Ô Môn"],["pair","Duy, Oanh, Lan"],["pair","Quanh năm vui."],["pair","Ơn nghĩa sâu."]]},
        {"id":"vd-h5","t":"Chữ hoa nhóm móc ngược xuống: B, P, R, I, K, H","z":"thuong","note":"Nét mở đầu lượn ngang (I, K, H) và vòng xoắn giữa thân (B, R, K) giữ mảnh; nhấn đậm dọc thân móc ngược trái kéo xuống đường chân.","rows":[["rep","B"],["rep","P"],["rep","R"],["rep","I"],["rep","K"],["rep","H"],["pair","Hà Nội, Sa Pa"],["pair","Huế, Rạch Giá"],["pair","Bình, Kiên, Hà"],["pair","In chữ rõ nét."]]},
        {"id":"vd-h6","t":"Chữ hoa nhóm lượn và móc hai đầu: T, V, U, Ư, Y, X","z":"thuong","note":"Hoàn tất 29 chữ hoa chuẩn với T, V, U, Ư, X (5 ô li) và Y (8 ô li). Nhấn đậm thân kéo xuống và giữ mảnh nét mở đầu, nét rê lên và đuôi cuộn.","rows":[["rep","T"],["rep","V"],["rep","U"],["rep","Ư"],["rep","Y"],["rep","X"],["pair","Tây Ninh, Vinh"],["pair","Uyên, Xuân, Vy"],["pair","Yêu quê hương."],["pair","Ước mơ xanh."]]},
        {"id":"vd-h7","t":"Chữ hoa cỡ Nhỏ và câu tục ngữ","z":"nho","note":"Chữ hoa cỡ Nhỏ cao 2 ô li rưỡi (G, Y cao 4 ô li), đi cùng chữ thường 1 ô li. Nguồn: Tục ngữ Việt Nam.","rows":[["pair","A Ă Â B C D Đ E Ê G H I K L M"],["pair","N O Ô Ơ P Q R S T U Ư V X Y"],["pair","Ăn quả nhớ kẻ trồng cây."],["pair","Tiên học lễ, hậu học văn."],["pair","Uống nước nhớ nguồn."],["pair","Ở hiền gặp lành."]]}
      ]
    },
    {
      "part": "Phần 6 · Trình bày đoạn văn và bài thơ",
      "lessons": [
        {"id":"vd-b1","t":"Trình bày tựa bài và đoạn văn xuôi","z":"nho","note":"Giữ cỡ chữ, độ nghiêng và khoảng cách tiếng đồng đều suốt sáu dòng liên tiếp. Nguồn: trích \"Một thứ quà của lúa non: Cốm\" (Thạch Lam, 1910–1942).","rows":[["pair","Một thứ quà của lúa non: Cốm"],["pair","Cơn gió mùa hạ lướt qua vừng"],["pair","sen trên hồ, nhuần thấm cái"],["pair","hương thơm của lá, như báo"],["pair","trước mùa về của một thức quà"],["pair","thanh nhã và tinh khiết."]]},
        {"id":"vd-b2","t":"Trình bày bài thơ lục bát","z":"nho","note":"Viết hoa chữ cái đầu mọi dòng thơ lục bát; khi trình bày trên giấy 4 ô li, câu 6 chữ lùi 2 ô li và câu 8 chữ lùi 1 ô li từ lề đỏ. Nguồn: Ca dao và đồng dao dân gian Việt Nam.","rows":[["pair","Ca dao và đồng dao lục bát"],["pair","Cây khô chưa dễ mọc chồi,"],["pair","Bác mẹ chưa dễ ở đời với ta."],["pair","Chú Cuội ngồi gốc cây đa,"],["pair","Để trâu ăn lúa gọi cha ời ời."]]},
        {"id":"vd-b3","t":"Trình bày thơ bốn chữ và bảy chữ","z":"nho","note":"Thơ 4 chữ và 7 chữ trình bày thẳng theo một trục lề dọc trên giấy (thơ 4 chữ lùi 3 ô li, thơ 7 chữ lùi 1 tới 2 ô li). Nguồn: đồng dao \"Dung dăng dung dẻ\" (dân gian) và 2 câu đầu \"Thu ẩm\" (Nguyễn Khuyến, 1835–1909).","rows":[["pair","Dung dăng dung dẻ"],["pair","Dắt trẻ đi chơi"],["pair","Đến ngõ nhà trời"],["pair","Lạy cậu lạy mợ"],["pair","Năm gian nhà cỏ thấp le te,"],["pair","Ngõ tối đêm sâu đóm lập lòe."]]},
        {"id":"vd-b4","t":"Trình bày tiêu đề bài học và tục ngữ","z":"nho","note":"Kết hợp hài hòa chữ hoa (2 ô li rưỡi), chữ số (2 ô li), chữ thường (1 ô li) và dấu câu trong bố cục bài dạy mẫu. Nguồn câu ghi nhớ: Tục ngữ Việt Nam.","rows":[["pair","Thứ Hai, ngày 16 tháng 11"],["pair","Tập viết: Chữ Việt thanh đậm"],["pair","1. Đúng mẫu, đều độ nghiêng."],["pair","2. Giữ khoảng cách một chữ o."],["pair","Ghi nhớ: Nét chữ nết người."],["pair","Học đi đôi với hành."]]}
      ]
    },
    {
      "part": "Phần 7 · Bài tổng hợp và tự do",
      "lessons": [
        {"id":"vd-t1","t":"Bài tổng hợp và tự chấm 10 điểm","z":"nho","note":"Chép trọn bài trong 15 tới 20 phút rồi tự chấm theo thang 10 điểm trong Sổ tay (mục tiêu từ 8 điểm trở lên). Nguồn: 4 câu đầu \"Muốn làm thằng Cuội\" (Tản Đà, 1889–1939).","rows":[["pair","Muốn làm thằng Cuội"],["pair","Đêm thu buồn lắm! Chị Hằng ơi!"],["pair","Trần thế em nay chán nửa rồi."],["pair","Cung quế đã ai ngồi đó chửa?"],["pair","Cành đa xin chị nhắc lên chơi."],["pair","(Tản Đà)"]]},
        {"id":"free","t":"Viết tự do","z":"nho","note":"Mở Giáo trình, chọn Viết tự do để gõ hoặc dán đoạn văn, bài thơ hay nội dung bài dạy bạn muốn tập trên lưới 4 ô li.","rows":[]}
      ]
    }
  ],
  "DUCTUS": {},
  "SOTAY": {"vd-n1":["Chỉnh tư thế ngồi, cách cầm viết ba ngón và làm quen nguyên tắc lên thanh, xuống đậm qua năm nét thẳng, xiên và hất ở cỡ Thường (2 ô li).",["Ngồi thẳng lưng, không tì ngực vào bàn; xoay trang giấy hoặc máy nhẹ qua trái khoảng 15 tới 20 độ khi tập chữ nghiêng 15 độ để nét kéo xuống đi thẳng về phía mình.","Nét ngang (trên đường kẻ 2, kéo từ trái qua phải) và nét hất (từ đường kẻ 2 đưa nhẹ lên đường kẻ 3): thả nhẹ lực tay để nét thật mảnh.","Nét sổ và hai nét xiên (kéo từ đường kẻ 3 xuống chạm đường chân): tăng lực đều tay cho nét đậm, rồi nhả nhẹ ngay khi dừng viết ở đường chân."],["Bóp chặt thân viết làm nét ngang và nét hất bị đậm gần bằng nét sổ.","Nhấn quá mạnh ngay điểm đặt viết khiến đầu nét phình lớn, không gọn.","Các nét sổ và nét xiên đổ lệch góc nhau, không giữ cùng một độ nghiêng."]],"vd-n2":["Luyện chuyển lực mượt trên ba nét móc và ba nét cong cao 2 ô li, tạo nền trực tiếp cho toàn bộ nhóm chữ thường.",["Nét móc xuôi: đưa nhẹ qua đỉnh tròn ở đường kẻ 3 rồi nhấn đậm kéo thẳng xuống đường chân. Nét móc ngược: nhấn đậm kéo xuống, nhả lực dần trước đường chân rồi uốn mảnh lên đường kẻ 2.","Nét móc hai đầu: kết hợp đỉnh móc xuôi mềm và đáy móc ngược tròn, chỉ nhấn đậm ở phần thân kéo xuống giữa hai khúc quay.","Cong hở phải và cong kín (vòng ngược chiều kim đồng hồ): đậm ở cung cong bên trái, nhả mảnh ở cung cong bên phải; cong hở trái (theo chiều kim đồng hồ): nhấn đậm ở thân cong kéo xuống bên phải."],["Giữ lực nhấn tới tận đáy móc hay đỉnh cong làm góc quay bị vuông, thô.","Vòng nét cong kín theo chiều kim đồng hồ hoặc khép không kín miệng.","Nét đậm chỗ dày chỗ mỏng, không giữ cùng một bề dày dọc theo thân nét."]],"vd-n3":["Hoàn thiện hệ thống nét cơ bản thanh đậm với nét khuyết trên, khuyết dưới cao 5 ô li và nét thắt nhỏ gọn.",["Khuyết trên: từ trên đường kẻ 2 đưa mảnh lên chạm đường kẻ 6, uốn tròn mềm qua đỉnh rồi nhấn đậm kéo thẳng xuống đường chân; hai nhánh giao nhau đúng đường kẻ 3.","Khuyết dưới: từ đường kẻ 3 nhấn đậm kéo xuống 3 ô li dưới đường chân, nhả lực sớm trước đáy rồi đưa mảnh xiên lên giao nhau đúng đường chân, dừng ở đường kẻ 2.","Nét thắt: thả nhẹ tay suốt nét để vòng xoắn nhỏ trên đường kẻ 3 luôn mảnh, còn khe sáng và không bị bết mực."],["Đè lực ở nhánh đưa lên của nét khuyết làm đầu khuyết dày nặng, mất dáng thanh thoát.","Chỗ giao nhau của khuyết trên lệch khỏi đường kẻ 3, hoặc khuyết dưới lệch khỏi đường chân.","Vòng thắt viết quá lớn hoặc nhấn đậm làm bít kín lỗ thắt."]],"vd-c1":["Chuẩn hóa bảy chữ nhóm nét móc thanh đậm ở cỡ Thường: i, u, ư, n, m cao 2 ô li; t cao 3 ô li; p cao 4 ô li (kéo xuống 2 ô li dưới đường chân).",["Chữ i, t, u, ư: đặt ở đường kẻ 2, đưa nét hất mảnh lên đỉnh (đường kẻ 3, riêng t lên đường kẻ 4) rồi nhấn đậm kéo thẳng xuống đường chân, nhả lực uốn móc ngược gọn; gạch ngang t kéo mảnh đúng đường kẻ 3.","Chữ n, m, p: giữ các thân kéo xuống song song và đậm đều nhau; riêng p kéo sổ thẳng đậm xuống 2 ô li dưới đường chân rồi rê mảnh ngược lên đường kẻ 2 để viết nét móc hai đầu.","Dấu râu chữ ư viết mảnh từ trên xuống chạm nhẹ đầu nét móc thứ hai."],["Thân nét móc thứ nhất và thứ hai của u, ư, n, m không song song hoặc độ đậm khác nhau.","Nét gạch ngang chữ t viết đậm, đặt lệch đường kẻ 3 hoặc quá dài.","Không rê viết sát trên nét cũ ở n, m, p làm tách hở chân chữ."]],"vd-c2":["Rèn khuôn cong kín thanh đậm đều nhau cho sáu chữ o, ô, ơ, a, ă, â — nền tảng của toàn bộ nhóm chữ tròn.",["Chữ o, ô, ơ: đặt dưới đường kẻ 3 (bên phải), vòng ngược chiều kim đồng hồ, tăng lực nhấn đậm ở cạnh trái rồi nhả mảnh khi lượn lên khép kín; lượn nhẹ vào trong ở cuối chữ o.","Chữ a, ă, â: viết nét cong kín gọn như chữ o, rồi lia lên đường kẻ 3 sát bên phải nhấn đậm nét móc ngược xuống đường chân, dừng ở đường kẻ 2.","Viết xong thân chữ mới thêm dấu mũ (ô, â), dấu cong nhỏ (ă) canh giữa, hoặc dấu râu (ơ) kéo mảnh từ trên xuống chạm nhẹ lưng phải."],["Chữ o, a bị tròn bè hoặc méo do đổi lực đột ngột ở nửa trái.","Nét móc ngược chữ a đặt tách hở khỏi bụng cong kín hoặc đè sâu vào trong.","Dấu mũ, dấu trăng viết quá đậm hoặc lớn so với thân chữ 2 ô li."]],"vd-c3":["Mở rộng khuôn cong kín sang nhóm thân dài d, đ, q (4 ô li) và hoàn thiện nhóm cong hở c, x, e, ê (2 ô li).",["Chữ d, đ, q: giữ bụng cong kín cao đúng 2 ô li; lia lên đường kẻ 5 (d, đ) kéo thân móc ngược đậm sát mép phải, riêng đ thêm gạch ngang mảnh ở đường kẻ 4; chữ q kéo sổ đậm xuống 2 ô li dưới đường chân.","Chữ c, e, ê: nhấn đậm ở lưng cong bên trái và nhả mảnh dần khi lượn xuống đường chân; với e, ê đưa nét mảnh lên tạo vòng mở rõ ràng ở nửa trên, không bị bít.","Chữ x: viết nét cong hở trái thật mảnh trước, rồi lia qua phải viết nét cong hở phải nhấn đậm và tựa lưng nhẹ vào nét một ở đường kẻ 2."],["Thân móc d, đ hay nét sổ q tách hở khỏi nét cong kín hoặc kéo thiếu độ cao 4 ô li.","Hai nét cong của chữ x cùng nhấn đậm làm giữa chữ bị nặng, thô.","Vòng trên của e, ê bị bít kín do nhấn sớm ngay đoạn đưa lên."]],"vd-c4":["Luyện sự tương phản rõ rệt giữa nét đưa lên mảnh và thân kéo xuống đậm của sáu chữ khuyết l, b, h, k, g, y.",["Chữ l, b: từ trên đường kẻ 2 đưa mảnh lên đường kẻ 6 tạo khuyết trên thon, nhấn đậm kéo xuống đường chân; chữ l uốn móc ngược gọn, chữ b đưa mảnh lên gần đường kẻ 3 thắt vòng nhỏ gọn.","Chữ h, k: viết khuyết trên xuống đường chân, giữ đầu viết rê mảnh ngược lên đường kẻ 2 rồi mới rẽ: chữ h viết móc hai đầu đậm ở thân giữa; chữ k tạo vòng thắt nhỏ mảnh giữa thân rồi móc ngược.","Chữ g, y: kéo khuyết dưới đậm xuống 3 ô li dưới đường chân, nhả lực sớm trước đáy rồi đưa mảnh xiên lên giao đúng đường chân, dừng ở đường kẻ 2."],["Đầu khuyết trên (l, b, h, k) hoặc đáy khuyết dưới (g, y) bị phình lớn hoặc nhọn góc.","Nhấn đậm vào vòng thắt của b, k làm nét bị dày nặng, mất độ thanh.","Khuyết dưới của g, y kéo không đủ 3 ô li dưới đường chân hoặc giao lệch đường chân."]],"vd-c5":["Hoàn tất trọn 29 chữ thường cỡ Thường với ba chữ nét thắt v, r, s thanh thoát, cân đối.",["Chữ v: viết nét móc hai đầu nhấn đậm ở thân kéo xuống, đưa mảnh lên đường kẻ 3 rồi thắt vòng nhỏ nhẹ tay qua phải.","Chữ r: đưa xiên mảnh lên cao hơn đường kẻ 3 nửa ô li, thắt vòng thật mảnh rồi nhấn đậm kéo thân móc ngược xuống đường chân.","Chữ s: đưa xiên mảnh lên cao hơn đường kẻ 3 nửa ô li, thắt vòng nhỏ gọn rồi lượn cong phải nhấn đậm ở lưng cong và nhả mảnh khi cuộn nhẹ ở chân chữ."],["Viết r, s thấp bằng 2 ô li như chữ o hoặc vọt cao tới đường kẻ 4.","Nhấn tay ngay vòng thắt trên đầu r, s hoặc cuối v làm bít kín nét.","Lưng chữ s kéo thẳng cứng, thiếu độ cong mềm và chỗ chuyển lực."]],"vd-c6":["Rèn năm dấu thanh sắc, huyền, hỏi, ngã, nặng gọn gàng, thanh đậm hài hòa và ôn toàn bộ bảng chữ thường cỡ Thường.",["Dấu sắc (từ trên bên phải kéo xiên xuống qua trái) và dấu huyền (từ trên bên trái kéo xiên xuống qua phải): viết ngắn gọn, không kéo dài chạm dòng trên; với chữ í, ì, ỉ, ĩ thì dấu thanh thay cho dấu chấm đầu của i.","Dấu hỏi uốn cong gọn như lưỡi câu nhỏ; dấu ngã lượn sóng mềm ngắn; dấu nặng chấm một điểm gọn ngay dưới chân âm chính (chữ ị vẫn giữ chấm đầu chữ i, chữ ỵ chấm lệch nhẹ qua trái để tránh nét khuyết dưới).","Với chữ có hai tầng dấu (nắng, sớm, cẩn, thận, đỡ), đặt dấu phụ (mũ, trăng, râu) trước rồi đặt dấu thanh gọn phía trên, giữ khe hở rõ không dính chồng lên nhau."],["Dừng giữa tiếng để đặt dấu làm đứt mạch nối chữ.","Viết dấu thanh quá dài hoặc quá đậm, đè dính vào dấu mũ, dấu trăng hay đường kẻ trên.","Quên bỏ dấu chấm đầu chữ i khi viết í, ì, ỉ, ĩ hoặc đặt dấu lệch sang phụ âm đứng cạnh."]],"vd-g1":["Chuyển trọn 29 chữ thường từ cỡ Thường xuống cỡ Nhỏ (cỡ chuẩn của bài thi giáo viên và ghi chép hằng ngày), giữ rõ thanh đậm mà không bít nét.",["Giảm biên độ lực nhấn xuống nhẹ hơn một nửa so với cỡ Thường để nét đậm vẫn rõ tỷ lệ mà không làm dày bết các chữ nhỏ 1 ô li.","Chú ý ba tầng chiều cao trên lưới 4 ô li: nhóm 1 ô li gọn tới đường kẻ 2; nhóm d, đ, p, q cao 2 ô li; nhóm khuyết l, b, h, k lên giữa đường kẻ 3 và 4 (giao ở đường kẻ 2), g, y xuống 1 ô li rưỡi dưới đường chân.","Với năm chữ có vòng thắt (b, k, v, r, s), thả tay thật nhẹ để vòng thắt nhỏ, mảnh và luôn còn khe sáng."],["Quen tay viết lớn lên gần 1 ô li rưỡi tới 2 ô li như cỡ Thường.","Nhấn lực quá mạnh ở cỡ Nhỏ khiến vòng khuyết, vòng chữ e và vòng thắt bị bít kín.","Gồng chặt ngón tay khi thu nhỏ chữ làm nét run và mất độ nghiêng đều."]],"vd-g2":["Rèn kỹ thuật nối chữ liền mạch ở cỡ Nhỏ giữa các chữ có điểm nối thuận (móc ngược, móc hai đầu, nét thắt, khuyết dưới) và giữ khoảng cách đều suốt dòng.",["Từ điểm dừng giữa thân (nửa ô li) của i, u, a, n, m, l, h, k hay từ vòng thắt cao của b, v, đưa viết nhẹ và mảnh sang nét mở đầu của chữ kế tiếp, không nhấc viết giữa tiếng.","Viết trọn thân chữ của cả tiếng rồi mới nhấc viết đặt dấu phụ, gạch ngang t, đ và dấu thanh từ trái qua phải.","Hết mỗi tiếng, canh một khoảng trống bằng đúng bề ngang một chữ o cỡ Nhỏ rồi mới đặt viết tiếng tiếp theo."],["Nhấc viết giữa các chữ trong một tiếng làm nét nối đứt đoạn hoặc gãy khúc.","Đè lực khi đưa nét nối khiến nét nối đậm ngang nét chính, làm tiếng bị dính rối.","Khoảng cách giữa các tiếng lúc sát nhau, lúc thưa rộng, không đồng đều."]],"vd-g3":["Làm chủ kỹ thuật lia viết ở cỡ Nhỏ để ghép mượt nhóm chữ nét cong mà không kéo nét đâm xuyên bụng chữ.",["Sau chữ đứng trước (như b, h, c, đ, t, l), dừng nét nối ngắn gọn rồi nhấc nhẹ đầu viết lia qua phải, đặt dưới đường kẻ 2 một chút và vòng nét cong kín ngược chiều kim đồng hồ.","Canh mép trái của nét cong chạm nhẹ vào điểm dừng chữ trước (hoặc hở thật nhỏ vừa mắt), giữ khoảng cách con chữ trong tiếng đều như lúc nối liền.","Sau các chữ dừng trong lòng chữ (o, ô, ơ, s) hay kéo thẳng xuống (q), cũng lia nhẹ qua phải để mở đầu chữ sau gọn gàng."],["Cố kéo nét nối đâm thẳng vào giữa bụng chữ o, a, c, d làm chữ mất dáng chuẩn.","Lia viết quá xa qua phải khiến một tiếng trông như tách làm hai tiếng rời.","Đè mạnh ngay điểm đặt viết của chữ cong sau khi lia làm mép trên bị chấm mực đậm."]],"vd-g4":["Thực hành đủ 11 phụ âm ghép (ch, gh, gi, kh, ng, ngh, nh, ph, qu, th, tr) và các vần nguyên âm đôi dài ở cỡ Nhỏ.",["Giữ các con chữ trong phụ âm ghép sát gọn, rõ độ chênh chiều cao: h, k, g cao 2 ô li rưỡi; p, q cao 2 ô li; t cao 1 ô li rưỡi; r nhô hơn 1 ô li một chút.","Với các vần nguyên âm đôi dài (tiếng, điểm, mười, buồm, xuôi, vườn, bướm, lượn, buổi), giữ bề ngang và độ nghiêng từng chữ ổn định, không viết nhỏ dần ở cuối tiếng.","Đặt dấu thanh đúng chữ thứ hai khi vần có âm cuối (tiếng, điểm, buồm, bướm, lượn, buổi); khi không có âm cuối (mía, trưa) thì đặt dấu ở chữ đầu."],["Tách rời phụ âm ghép (như n và gh trong nghệ, t và r trong trắng) làm mất sự liền khối.","Đặt nhầm dấu thanh lên chữ đầu của nguyên âm đôi có âm cuối (VD viết sai bườm, đỉêm).","Sót dấu mũ ê, ô hoặc dấu râu ư, ơ khi viết nhanh vần dài bốn chữ cái."]],"vd-g5":["Nắm vững quy tắc bỏ dấu thanh kiểu cũ và rèn đặt gọn các dấu chồng khó trên nguyên âm có mũ, trăng, râu và chữ y ở cỡ Nhỏ.",["Vần oa, oe, uy không có âm cuối: đặt dấu ở âm đầu của vần (hòa, khỏe, thủy); riêng qu là phụ âm đầu nên viết quý. Khi có âm cuối (như hoàn, khoét, huých), đặt dấu ở nguyên âm chính đứng sau.","Với chữ có hai tầng dấu ở cỡ Nhỏ (sẵn, nhẫn, ngẫm, cửa, vững, ẩm, mỡ, hợp), viết dấu phụ nhỏ sát thân chữ trước rồi đặt dấu thanh thật gọn phía trên để không chạm đường kẻ trên.","Với chữ y có dấu (kỳ, kỷ, kỹ, lý, kỵ), đặt dấu thanh trên canh giữa đầu chữ y; riêng dấu nặng trong kỵ chấm gọn lệch nhẹ qua trái để không chạm nét khuyết dưới."],["Đặt sai vị trí dấu ở các tiếng hòa, khỏe, thủy hoặc đặt nhầm lên âm đệm của hoàn.","Viết dấu hỏi, dấu ngã quá lớn ở cỡ Nhỏ làm dính vào dấu mũ, dấu trăng hoặc chạm dòng trên.","Bỏ sót dấu trăng, dấu mũ khi gặp tiếng có hai tầng dấu (như sẵn, nhẫn, ẩm)."]],"vd-s1":["Chuẩn hóa đủ 10 chữ số thanh đậm cao 2 ô li, nghiêng đều 15 độ (hoặc đứng) và ghép hài hòa cùng chữ thường cỡ Nhỏ.",["Nhóm nét thẳng, xiên (1, 4, 7): kéo sổ và xiên xuống đậm, dứt khoát tới đường chân; giữ thật mảnh nét xiên đầu số 1 và các nét ngang của số 4, số 7.","Nhóm nét cong hở trái (2, 3, 5): uốn phần cong gọn trong 1 ô li chiều ngang, nhấn đậm ở thân cong kéo xuống rồi nhả mảnh nét ngang đáy số 2 và nét ngang đỉnh số 5.","Nhóm nét cong kín (0, 6, 8, 9): khép kín gọn vòng cong, giữ bụng dưới số 6 và vòng trên số 9 cân 1 ô li; vòng dưới số 8 hơi lớn hơn vòng trên một chút để chữ số vững dáng."],["Viết chữ số thấp chỉ cao 1 ô li ngang bằng thân chữ thường cỡ Nhỏ.","Kéo các nét ngang của số 2, 4, 5, 7 quá đậm hoặc bè rộng quá 1 ô li.","Vòng của số 0, 6, 9 bị hở miệng, hoặc quên nét gạch ngang giữa thân số 7."]],"vd-s2":["Luyện đủ 12 dấu câu thường dùng trong tiếng Việt (. , ; : ! ? - ( ) \" ' …) đúng độ cao, vị trí và khoảng cách ở cỡ Nhỏ.",["Dấu chấm (.), ba chấm (…), phẩy (,), chấm phẩy (;), hai chấm (:): chấm thật gọn trên đường chân (chấm trên của ; và : nằm dưới đường kẻ 2), đuôi dấu phẩy cong ngắn nhẹ dưới đường chân.","Dấu chấm than (!) và chấm hỏi (?): cao 2 ô li (tới đường kẻ 3), kéo nét thân đậm nhẹ rồi nhả mảnh trước khi dừng, chấm tròn nhỏ sát đường chân; dấu gạch ngang (-) kéo mảnh giữa thân chữ.","Dấu ngoặc đơn ( ) uốn cong mảnh ôm gọn phần chú thích; dấu ngoặc kép \" \" và nháy đơn ' ' đặt mảnh, gọn phía trên đầu chữ."],["Đặt dấu phẩy, chấm, hai chấm, chấm hỏi cách xa chữ đứng trước.","Chấm dấu quá lớn thành hình tròn hoặc kéo đuôi dấu phẩy, chấm hỏi quá dài xuống dòng dưới.","Viết dấu gạch nối, dấu ngoặc quá đậm làm rối mắt khi nhìn tổng thể dòng chữ."]],"vd-h1":["Làm chủ tám nét cơ bản chữ hoa thanh đậm cao 5 ô li để chuẩn bị bước vào trọn bộ 29 chữ hoa chuẩn.",["Nét lượn ngang (giữa đường kẻ 3 và 4), nét móc ngược trái đi lên (từ đường kẻ 2 lên đường kẻ 6) và nét móc xuôi phải (từ đường chân lên đường kẻ 6): giữ lực tay nhẹ để nét mềm và mảnh.","Nét lượn dọc, nét móc ngược trái đi xuống và nét móc hai đầu cuộn trong: đặt nhẹ ở đầu nét, nhấn đậm đều dọc phần thân kéo xuống rồi nhả lực mượt khi uốn cong về đường chân.","Nét cong trên và nét cong dưới: tăng nhẹ lực ở cung kéo xuống và thả thật mảnh ở phần vòng lượn đầu, cuối để chữ hoa thanh thoát."],["Nhấn đậm toàn bộ vòng lượn và nét đưa lên khiến chữ hoa nặng nề, kém tinh tế.","Kéo nét lượn ngang, lượn dọc thẳng cứng như nét sổ chữ thường.","Nhầm chiều giữa nét móc ngược trái đi xuống và nét móc ngược trái đi lên."]],"vd-h2":["Viết chuẩn năm chữ hoa A, Ă, Â, M, N cao 5 ô li với nhịp thanh đậm rõ rệt ở các nét lên mảnh, xuống đậm.",["Chữ A, Ă, Â: nét 1 đưa móc ngược lên mảnh tới đường kẻ 6; đổi chiều kéo liền nét 2 xuống đường chân nhấn đậm rồi nhả mảnh uốn móc dừng ở đường kẻ 2; nét 3 lượn ngang mảnh ở khoảng đường kẻ 3. Xong mới thêm dấu cong (Ă) hoặc dấu mũ (Â) mảnh, canh giữa đỉnh chữ.","Chữ M (liền bốn nét): móc ngược lên mảnh → lượn dọc xuống đậm → xiên lên mảnh tới đường kẻ 6 → móc ngược phải kéo xuống đậm, dừng ở đường kẻ 2.","Chữ N (liền ba nét): móc ngược lên mảnh → kéo xiên xuống đậm tới đường chân → đưa móc xuôi phải mảnh lên đường kẻ 6, uốn đầu móc dừng ở đường kẻ 5."],["Nhấn đậm ngay nét mở đầu đi lên làm chữ A, M, N mất tương phản thanh đậm.","Hai chân chữ A choãi quá rộng, hoặc chữ M bè ngang quá 6 ô li.","Nét lượn ngang của A kéo thẳng cứng hay quá đậm, hoặc dấu Ă, Â chạm dính đỉnh chữ."]],"vd-h3":["Viết liền mạch sáu chữ hoa C, E, Ê, L, S (5 ô li) và G (8 ô li), kiểm soát tốt các vòng xoắn đầu và giữa thân không bị bết đậm.",["Chữ C, E, Ê: đặt ở đường kẻ 6 uốn vòng xoắn trên mảnh, rồi nhấn đậm khi kéo cong trái xuống đường chân và nhả mảnh cuộn vào trong ở đường kẻ 2; riêng E, Ê thắt vòng xoắn nhỏ mảnh ở giữa đường kẻ 3 và 4 (bụng dưới rộng hơn bụng trên).","Chữ G: viết phần đầu như chữ C tới đường kẻ 3, đổi chiều nhấn đậm kéo liền nét khuyết dưới xuống 3 ô li dưới đường chân, nhả lực sớm đưa mảnh lên giao đúng đường chân.","Chữ L, S: giữ vòng xoắn trên đầu mảnh; chữ L nhấn đậm phần thân lượn dọc, nhả mảnh tạo vòng xoắn nhỏ đúng trên đường chân rồi lượn ngang gọn; chữ S nhấn đậm ở thân cong giữa rồi nhả mảnh khi cuộn ở đường kẻ 2."],["Vòng xoắn đầu của C, E, G, L, S hay vòng xoắn giữa chữ E, chân chữ L bị nhấn đậm làm bít kín.","Bụng dưới chữ E hẹp hơn bụng trên khiến dáng chữ chông chênh.","Khuyết dưới chữ G kéo chưa đủ 3 ô li dưới đường chân hoặc giao lệch khỏi đường chân."]],"vd-h4":["Rèn sáu chữ hoa thân cong lớn O, Ô, Ơ, Q, D, Đ cao 5 ô li, giữ độ cân đối giữa chiều cao và bề ngang khoảng 4 ô li.",["Chữ O, Ô, Ơ: từ đường kẻ 6 vòng ngược chiều kim đồng hồ, nhấn đậm ở cung trái xuống đường chân rồi nhả mảnh khi lượn lên và cuộn sâu vào trong bụng chữ tới đường kẻ 4; thêm dấu mũ (Ô) hoặc dấu râu (Ơ) mảnh, gọn.","Chữ Q: viết nét 1 giống chữ O, rồi đặt gần đường kẻ 2 trong lòng chữ kéo nét lượn ngang thật mảnh chạm đường chân và hất nhẹ lên trên đường kẻ 2.","Chữ D, Đ: từ đường kẻ 6 nhấn đậm nét lượn dọc xuống gần đường chân, nhả mảnh uốn vòng xoắn nhỏ trên đường chân rồi vòng cong phải lên đường kẻ 6 (nhả mảnh khi cuộn sâu vào trong tới đường kẻ 5); chữ Đ thêm nét ngang mảnh đúng đường kẻ 3."],["Vòng cong kín O, Q bè ngang hoặc nhấn đậm cả nửa phải làm chữ thiếu độ thanh.","Vòng xoắn chân chữ D, Đ quá lớn hoặc tụt xuống dưới đường chân.","Nét lượn chân chữ Q hay nét gạch ngang chữ Đ kéo quá đậm, thẳng cứng."]],"vd-h5":["Luyện sáu chữ hoa cao 5 ô li dùng chung trục móc ngược trái đi xuống (B, P, R, I, K) và nét mở đầu lượn ngang (I, K, H).",["Chữ B, P, R: nét 1 từ đường kẻ 6 kéo móc ngược trái đậm xuống đường chân, nhả mảnh cuộn vào dừng ở đường kẻ 2. Nét 2 từ đường kẻ 5 uốn cong trên qua đường kẻ 6: P dừng gọn giữa đường kẻ 3 và 4; B thắt vòng xoắn mảnh giữa thân rồi uốn bụng dưới lớn hơn bụng trên; R thắt vòng xoắn mảnh vắt nhẹ qua thân nét 1 rồi kéo móc ngược phải đậm xuống đường chân.","Chữ I, K: mở đầu bằng nét lượn ngang mảnh từ đường kẻ 5 lên đường kẻ 6 rồi đổi chiều kéo móc ngược trái đậm giống nhau; riêng K lia qua phải đường kẻ 5 đưa nét xiên vào giữa thân tạo vòng xoắn nhỏ mảnh rồi nhấn đậm nét móc ngược phải xuống đường chân.","Chữ H: lượn ngang mảnh từ đường kẻ 5 lên đường kẻ 6, kéo liền hai vòng khuyết và nét móc ngược phải (nhấn đậm các đoạn kéo xuống, nhả mảnh đoạn nối lên), cuối cùng thêm nét sổ ngắn mảnh cắt giữa hai thân."],["Vòng xoắn giữa của B, R, K bị nhấn đậm hoặc lớn quá làm rối phần giữa chữ.","Bụng trên chữ B lớn hơn bụng dưới, hoặc chữ I viết bè rộng quá 2 ô li rưỡi.","Hai vòng khuyết chữ H phình lớn chạm dính nhau hoặc quên nét sổ ngắn ở giữa."]],"vd-h6":["Hoàn thiện sáu chữ hoa cuối bảng T, V, U, Ư, Y, X đều viết liền mạch, giữ cân đối hai nửa chữ và độ thanh đậm rõ nét.",["Chữ T (1 nét liền): từ gần đường kẻ 5 lượn ngang mảnh sát đường kẻ 6, thắt vòng xoắn nhỏ mảnh ở đỉnh rồi nhấn đậm kéo cong trái xuống đường chân, nhả mảnh cuộn vào trong ở đường kẻ 2.","Chữ V (liền ba nét): lượn ngang mảnh từ đường kẻ 5 lên đường kẻ 6 → kéo lượn dọc đậm xuống đường chân → đưa móc xuôi phải mảnh lên đường kẻ 6, uốn gọn dừng ở đường kẻ 5.","Chữ U, Ư, Y, X: U, Ư, Y mở đầu bằng móc hai đầu cuộn trong (đậm ở thân kéo xuống), rê mảnh thẳng lên đường kẻ 6 rồi nhấn đậm kéo xuống (U, Ư móc ngược phải dừng ở đường kẻ 2, riêng Ư thêm dấu râu mảnh từ trên xuống chạm nhẹ đầu nét 2; Y kéo khuyết dưới xuống 3 ô li dưới đường chân, giao đúng đường chân); chữ X viết liền một nét hai móc hai đầu tựa lưng nhau, chỉ nhấn đậm đoạn thân kéo xuống."],["Nét lượn đỉnh chữ T quá dài làm đầu chữ bè rộng, hoặc vòng xoắn bị bít.","Không rê thẳng lên đường kẻ 6 ở U, Ư, Y làm tách hở hai thân nét.","Nhấc viết tách chữ X thành hai gạch chéo rời, hoặc khuyết dưới Y giao lệch đường chân."]],"vd-h7":["Thu gọn đủ 29 chữ hoa thanh đậm xuống cỡ Nhỏ và ứng dụng vào bốn câu tục ngữ quen thuộc, giữ vòng xoắn thoáng và chữ đứng thẳng đường chân.",["Canh đỉnh chữ hoa chạm giữa đường kẻ 3 và 4 (2 ô li rưỡi); riêng G, Y kéo khuyết dưới xuống 1 ô li rưỡi dưới đường chân và giao nhau đúng đường chân.","Giảm lực nhấn hơn so với cỡ Thường để mọi vòng xoắn đầu, vòng xoắn giữa và dấu phụ (Ă, Â, Ê, Ô, Ơ, Ư, Đ) ở cỡ Nhỏ luôn mảnh, không bị dính bết.","Khi chép câu tục ngữ, lia viết nhẹ từ chữ hoa sang chữ thường kế tiếp (khoảng cách gần sát vừa mắt), giữ đều khoảng cách một chữ o giữa các tiếng và đặt dấu phẩy, dấu chấm gọn sát chữ cuối."],["Quen tay viết chữ hoa cỡ Nhỏ cao vọt lên 4 tới 5 ô li.","Khoảng cách giữa chữ hoa đầu câu và chữ thường đứng sau bị hở quá xa.","Chữ ở nửa sau câu mất độ nghiêng đều hoặc quên dấu câu cuối dòng."]],"vd-b1":["Luyện trình bày trọn vẹn tựa bài và một đoạn văn xuôi mẫu ở cỡ Nhỏ, giữ nhịp thanh đậm ổn định từ đầu tới cuối đoạn.",["Trên giấy 4 ô li hoặc tập viết PDF, đặt tựa bài canh giữa dòng đầu, cách 1 dòng rồi thụt đầu dòng đoạn văn vào 1 tới 2 ô li; trên màn hình mỗi dòng canh trái nên tập trung giữ thẳng lề và đều chữ.","Chép trọn cụm 3 tới 4 tiếng một nhịp thay vì nhìn từng chữ đơn lẻ để nét nối mượt và tốc độ ổn định.","Chú ý dấu hai chấm (:), dấu phẩy (,), dấu chấm (.) và tên viết hoa Cốm; viết xong toàn bài đọc dò lại từng dấu phụ và dấu thanh."],["Hết dòng không đều, chữ ở cuối đoạn vội dần nên nhỏ lại hoặc nghiêng đổ.","Quên thụt đầu dòng đoạn văn hay đặt tựa bài lệch khi trình bày ra trang giấy thật.","Đặt dấu thanh chạm dòng trên ở các chữ nhiều tầng dấu như lướt, nhuần, thấm, trước, khiết."]],"vd-b2":["Thực hành quy cách trình bày thơ lục bát chuẩn tiểu học qua hai cặp ca dao, đồng dao quen thuộc ở cỡ Nhỏ.",["Khi viết ra vở 4 ô li hoặc tập viết PDF: tựa bài canh giữa, câu 6 chữ lùi vào 2 ô li, câu 8 chữ lùi vào 1 ô li tính từ đường lề đỏ; giữa hai cặp thơ tách riêng có thể cách 1 dòng trống.","Viết hoa đầu mỗi dòng (Cây, Bác, Chú, Để) và tên riêng Cuội đúng chiều cao 2 ô li rưỡi, giữ các chữ thường đứng sau gọn đúng 1 ô li.","Giữ đều khoảng cách giữa các tiếng ở cả câu 6 chữ và câu 8 chữ, không dồn chữ sát lại ở câu 8 chữ."],["Lùi sai số ô giữa câu 6 và câu 8 khi chép thơ lục bát trên giấy ô li.","Dòng 8 chữ viết dồn chật hơn dòng 6 chữ khiến nhịp chữ mất cân đối.","Quên viết hoa chữ đầu dòng thơ, tên riêng Cuội hoặc sót dấu phẩy, dấu chấm cuối câu."]],"vd-b3":["Luyện hai thể thơ canh thẳng trục dọc — đồng dao 4 chữ gọn nhịp và thơ 7 chữ giàu dấu thanh — trên lưới 4 ô li cỡ Nhỏ.",["Khi trình bày ra vở, canh chữ cái đầu mọi dòng thơ thẳng hàng trên cùng một đường kẻ dọc (thơ 4 chữ lùi khoảng 3 ô li, thơ 7 chữ lùi khoảng 1 tới 2 ô li) và chừa 1 dòng trống giữa hai bài.","Ở bốn dòng đồng dao 4 chữ, chú ý độ cao đều của bốn chữ hoa D, Đ, L và nét khuyết của g, y, h, b.","Ở hai câu thơ 7 chữ của Nguyễn Khuyến, kiểm soát gọn dấu hỏi, dấu ngã, dấu mũ và bỏ dấu kiểu cũ trong tiếng lòe."],["Chữ cái đầu các dòng thơ không thẳng hàng dọc trên giấy ô li.","Viết nhầm dấu thanh kiểu mới ở tiếng lòe hoặc làm dính dấu trên các tiếng thấp, tối, đóm.","Chuyển từ dòng 4 chữ sang dòng 7 chữ bị đổi cỡ chữ hoặc đổi góc nghiêng."]],"vd-b4":["Thực hành trình bày một khung tiêu đề bài học, mục đánh số và câu tục ngữ ghi nhớ — mẫu ứng dụng hằng ngày cho giáo viên, sinh viên sư phạm và học sinh.",["Dòng thứ ngày và tên phân môn: giữ chữ hoa (Thứ, Hai, Tập, Chữ, Việt) cao đúng 2 ô li rưỡi, chữ số (16, 11) cao đúng 2 ô li và nổi rõ hơn chữ thường 1 ô li.","Các mục đánh số 1., 2.: đặt số và dấu chấm gọn thẳng trục dọc, chừa đúng một chữ o trước chữ hoa mở đầu nội dung.","Hai câu tục ngữ cuối bài giữ tốc độ viết đều tay, rõ nét thanh đậm và sạch sẽ không gạch xóa."],["Chữ số trong ngày tháng và đánh số mục bị viết nhỏ bằng chữ thường 1 ô li.","Các chữ hoa trong tên bài cao thấp không đồng đều hoặc vòng xoắn bị bết mực.","Khoảng cách sau dấu hai chấm (:) và dấu chấm số mục không nhất quán giữa các dòng."]],"vd-t1":["Bài kiểm tra tổng hợp cuối khóa cỡ Nhỏ (4 ô li), kèm bảng tự chấm 10 điểm theo bốn nhóm tiêu chí hội thi viết chữ đẹp.",["Hẹn giờ 15 tới 20 phút, chép liền mạch tựa bài, bốn câu thơ và tên tác giả; canh chữ hoa cao 2 ô li rưỡi, chữ thường 1 ô li, dấu chấm than (!), dấu chấm hỏi (?), dấu chấm (.) và dấu ngoặc đơn ( ) gọn rõ.","Bảng tự chấm 10 điểm: (1) Đúng mẫu chữ, đúng cỡ và khoảng cách tiếng đều bằng một chữ o: 3 điểm; (2) Kỹ thuật nét thanh đậm rõ, nối chữ liền mạch, độ nghiêng 15 độ (hoặc đứng) đồng nhất, bám đường chân: 3 điểm; (3) Chính tả, vị trí dấu thanh và dấu câu chuẩn xác: 2 điểm; (4) Trình bày cân đối, sạch đẹp, không gạch xóa hay bết mực: 2 điểm.","Nên xuất tập viết PDF in trắng đen trên giấy 4 ô li dày (100 tới 120 g/m²), viết tay bằng viết máy thật rồi chụp hình lưu vào mục Kiểm tra trên giấy; đạt từ 8 điểm trở lên và không lỗi chính tả là hoàn thành xuất sắc nha!"],["Viết vội ở hai câu cuối làm chữ bị đổ góc, mất độ thanh đậm hoặc dính dấu thanh.","Sót dấu chấm than (!), dấu chấm hỏi (?), dấu ngoặc đơn hoặc quên viết hoa tên riêng Cuội, Chị Hằng, Tản Đà.","Chỉ nhìn từng chữ rời khi chấm mà bỏ qua tổng thể độ thẳng hàng và độ sạch của cả trang."]],"free":["Duy trì thói quen luyện viết thanh đậm 15 phút mỗi ngày với nội dung tự chọn phù hợp nhu cầu học tập hoặc giảng dạy.",["Chọn cỡ Nhỏ (1 ô li) khi chép đoạn văn, bài thơ hay tiêu đề giáo án; chuyển sang cỡ Thường (2 ô li) khi muốn sửa kỹ từng chữ cái hoặc chữ hoa còn yếu.","Mỗi dòng nên giữ khoảng 25 tới 30 chữ ở cỡ Nhỏ (tối đa 14 chữ ở cỡ Thường) để trang tập thoáng mắt, dễ kiểm soát độ nghiêng và khoảng cách tiếng.","Viết xong bấm So sánh hoặc nhìn lướt tổng thể cả trang để tự soát đường chân, tỷ lệ thanh đậm và độ sạch của trang viết."],["Dán đoạn quá dài khiến nửa cuối trang bị mỏi tay, chữ mất nhịp thanh đậm.","Viết liền một dòng quá dài làm câu tự ngắt dòng gây rối bố cục thơ hoặc đoạn văn.","Bỏ qua bước tự soi lỗi và đưa những chữ còn yếu vào mục Luyện thêm."]]},
  "NHAPMON": [{"t":"Nét thanh, nét đậm và góc nghiêng 15 độ","p":["Mẫu Chữ Việt thanh đậm dùng chung đường tâm nét chuẩn tiểu học, mặc định <b>nghiêng 15 độ qua phải</b> và có thể chuyển sang <b>kiểu đứng 0 độ</b> khi cần.","Quy tắc cốt lõi là <b>lên mảnh, xuống đậm</b>: đưa viết lên, kéo ngang hoặc viết vòng xoắn trang trí thì thả nhẹ tay cho nét mảnh; kéo xuống thì nhấn đều cho nét đậm và nhả lực dần ngay trước khúc quay.","Trên lưới <b>4 ô li</b>, <b>cỡ Thường</b> (thân chữ 2 ô li, 4 mm khi in PDF) giúp rèn dáng và lực tay; <b>cỡ Nhỏ</b> (thân chữ 1 ô li, 2 mm) là cỡ chuẩn của bài thi giáo viên và ghi chép hằng ngày."],"demo":["~so","~mocnguoc","~congkin"]},{"t":"Tư thế ngồi, cầm viết và chọn ngòi","p":["Ngồi thẳng lưng, không tì ngực vào mép bàn, mắt cách màn hình hay trang giấy khoảng 25 tới 30 cm. Khi tập chữ nghiêng 15 độ, xoay máy hoặc trang giấy nhẹ qua trái khoảng 15 tới 20 độ để nét kéo xuống đi thẳng về phía mình.","Cầm viết bằng ba ngón: ngón cái và ngón trỏ giữ hai bên thân viết (hoặc S Pen), ngón giữa đỡ bên dưới, đầu ngón tay cách ngòi khoảng 2 cm và cổ tay thả lỏng. Thân viết nghiêng khoảng 45 độ so với mặt giấy.","Trên máy, chọn <b>Viết máy</b> để luyện nhịp lực nhấn với S Pen. Khi luyện thêm trên giấy ô li dày (100 tới 120 g/m²), viết ngòi mài tạo thanh đậm nhờ góc đặt viết nên không cần đè mạnh; viết lá tre đàn hồi theo lực ấn cho độ tương phản đậm mảnh sâu hơn."],"demo":["a","n","h"]},{"t":"Bốn bước học và tự kiểm tra","p":["<b>Xem:</b> mở <b>Xem viết chậm</b> để nắm chấm xanh (đặt viết), hướng đưa nét và chấm đỏ (dừng viết). Tập <b>Tự tô từng nét</b> để kiểm tra chiều nét, <b>Nhìn rồi tự viết</b> để thử nhớ, rồi bấm <b>Tô phần này</b> hoặc <b>Chép</b>.","<b>Tô:</b> tô theo chữ mẫu mờ dần qua ba mức (tô rõ, tô mờ, gợi ý chấm đặt viết). Nếu viết lệch, dùng <b>Gôm</b> (Xóa từng đoạn hoặc Xóa cả nét) để sửa gọn.","<b>Chép</b> và <b>Bài ôn:</b> nhìn mẫu tự viết rồi bấm <b>So sánh</b> để kiểm tra độ nghiêng, đường chân và tỷ lệ đậm mảnh; tự chấm <b>Đạt</b> hoặc <b>Luyện thêm</b> để app xếp lịch ôn 1, 3, 7, 14 và 30 ngày.","Duy trì 15 phút mỗi ngày qua <b>Buổi tập hôm nay</b>; cứ 2 tuần xuất tập viết PDF in trắng đen hoặc viết lên giấy ô li câu <b>Kiểm tra trên giấy</b> rồi chụp hình lưu lại để theo dõi tiến bộ."]},{"t":"Nối chữ, khoảng cách và dấu thanh","p":["Viết liền mạch hết thân chữ của cả tiếng rồi mới nhấc viết đặt dấu phụ (dấu mũ, dấu trăng, dấu râu, gạch ngang t, đ) và cuối cùng là dấu thanh từ trái qua phải.","Gặp chữ mở đầu bằng nét cong (o, ô, ơ, a, ă, â, c, d, đ, g, q), lia viết nhẹ qua phải rồi vòng nét cong chạm sát điểm dừng chữ trước, không kéo nét đâm vào bụng chữ.","Giữ khoảng cách giữa hai con chữ trong một tiếng khoảng nửa thân chữ o, giữa hai tiếng bằng một chữ o. Đặt dấu thanh kiểu cũ (hòa, khỏe, thủy), gọn trong nửa đơn vị để không chạm dòng kẻ trên."],"demo":["o","a","g"]},{"t":"Chuyển kỹ năng lên bảng phấn","p":["Cấu tạo chữ, thứ tự nét, quy tắc nối chữ và nhịp lên thanh xuống đậm có thể tập vững trên máy và tập viết PDF; riêng tư thế đứng, cử động cánh tay, vai và cách xoay viên phấn cần tập trực tiếp trên bảng thật.","Đứng cách bảng khoảng 20 tới 30 cm, xoay người chếch qua trái khoảng 30 tới 45 độ để không che tầm nhìn người xem; viết tới đâu đưa cả cánh tay và bước chân ngang theo tới đó thay vì chỉ bẻ cổ tay.","Cầm phấn bằng ba ngón cách đầu phấn 1 tới 2 cm, nghiêng khoảng 45 độ và xoay nhẹ viên phấn sau vài nét để đầu phấn mòn đều, giữ cạnh sắc. Tạo nét thanh bằng cách hơi gập cổ tay lướt cạnh mảnh; tạo nét đậm bằng cách hơi ngửa cổ tay áp mặt vát phấn, không đè quá mạnh dễ gãy.","Khi trình bày bảng lớp, chia mặt bảng thành 2 tới 3 vùng gọn gàng (trái: thứ ngày và ghi nhớ; giữa: tựa bài và nội dung chính; phải: ví dụ hoặc bài tập), dùng tối đa 2 tới 3 màu phấn hài hòa."]}],
  "WORDS": {"u":["tu"],"ư":["ưu tư"],"n":["in"],"m":["tim"],"p":["pin"],"o":["non"],"ô":["tôm"],"ơ":["nơ"],"a":["mưa"],"ă":["năm"],"â":["mâm"],"d":["dưa"],"đ":["đôi"],"q":["qua"],"c":["cơm"],"x":["xôi"],"e":["em"],"ê":["quê"],"l":["lan"],"b":["ban"],"h":["hoa"],"k":["khen"],"g":["giao"],"y":["cây"],"v":["vui"],"r":["rau"],"s":["sen"],"A":["Anh"],"Ă":["Ăn học"],"Â":["Âm vang"],"M":["Minh"],"N":["Ngọc"],"C":["Cà Mau"],"E":["Eo biển"],"Ê":["Êm ái"],"G":["Gò Công"],"L":["Lào Cai"],"S":["Sài Gòn"],"O":["Ong mật"],"Ô":["Ông bà"],"Ơ":["Ơn thầy"],"Q":["Quảng Nam"],"D":["Di Linh"],"Đ":["Đà Nẵng"],"B":["Ba Bể"],"P":["Phú Quốc"],"R":["Rừng xanh"],"I":["Im lặng"],"K":["Kiên Giang"],"H":["Hội An"],"T":["Tây Ninh"],"V":["Vũng Tàu"],"U":["U Minh"],"Ư":["Ươm mầm"],"Y":["Yêu nghề"],"X":["Xuân Lộc"]}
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
