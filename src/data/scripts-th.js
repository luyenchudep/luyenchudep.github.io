/* Giáo trình Sao Mai Tập Viết (th, chữ tiểu học): mẫu chữ viết trong trường tiểu học, Quyết định 31/2002/QĐ-BGD&ĐT, chữ đứng nét đều.
   Cấu trúc: docs/KIEN_TRUC.md mục 5.1.1. Tọa độ nét theo đơn vị chữ (1 = chiều cao chữ o, y lên trên, y = 0 là đường chân).
   Bài ghép tiếng, từ ngữ và cỡ Nhỏ (th-g*, th-v*, th-nh*) hiện từ khi có nối chữ (bản 0.12): TH_DU_BAI = true. */
const TH_DU_BAI = true;
SCRIPTS.th = {
  "name": "Sao Mai Tập Viết",
  "font": "TH",
  "XH": {"thuong":26,"nho":13},
  "nmTitle": "Nhập môn · Sao Mai Tập Viết (chữ tiểu học)",
  "pen": {"pressure":false,"width":2.6,"contrast":"med","color":"k"},
  "chuan": "Mẫu chữ viết trong trường tiểu học (Quyết định 31/2002/QĐ-BGD&ĐT), kiểu chữ đứng, nét đều",
  "CO": {"thuong":2,"nho":1},
  "CAO": {
    "b": 2.5,
    "g": 2.5,
    "h": 2.5,
    "k": 2.5,
    "l": 2.5,
    "y": 2.5,
    "t": 1.5,
    "r": 1.25,
    "s": 1.25,
    "d": 2,
    "đ": 2,
    "p": 2,
    "q": 2,
    "so": 2,
    "khac": 1
  },
  "COURSE": [
    {
      "part": "Phần 1 · Làm quen",
      "lessons": [
        {
          "id": "th-lq1",
          "t": "Ngồi ngay ngắn, làm quen 4 ô li",
          "z": "thuong",
          "nd": 2,
          "note": "Ngồi thẳng lưng, cầm viết bằng ba ngón tay. Đặt viết đúng chấm xanh, kéo ngang theo đường kẻ 2 tới chấm đỏ.",
          "rows": [["stroke","ngang"],["blank",2]]
        }
      ]
    },
    {
      "part": "Phần 2 · Nét cơ bản",
      "lessons": [
        {
          "id": "th-n1",
          "t": "Nét ngang, nét sổ thẳng",
          "z": "thuong",
          "nd": 2,
          "note": "Nét ngang kéo từ trái qua phải trên đường kẻ 2. Nét sổ kéo thẳng từ đường kẻ 3 xuống chạm đường chân.",
          "rows": [["stroke","ngang"],["stroke","so"],["blank",2]]
        },
        {
          "id": "th-n2",
          "t": "Nét xiên trái, nét xiên phải, nét hất",
          "z": "thuong",
          "nd": 2,
          "note": "Hai nét xiên kéo từ đường kẻ 3 xuống đường chân. Nét hất đưa nhẹ từ đường kẻ 2 lên đường kẻ 3.",
          "rows": [["stroke","xientrai"],["stroke","xienphai"],["stroke","hat"],["blank",2]]
        },
        {
          "id": "th-n3",
          "t": "Nét móc xuôi, móc ngược, móc hai đầu",
          "z": "thuong",
          "nd": 2,
          "note": "Đầu móc uốn tròn, thân nét kéo thẳng đứng theo đường kẻ dọc.",
          "rows": [["stroke","mocxuoi"],["stroke","mocnguoc"],["stroke","mochaidau"],["blank",2]]
        },
        {
          "id": "th-n4",
          "t": "Nét cong hở phải, cong hở trái, cong kín",
          "z": "thuong",
          "nd": 2,
          "note": "Cong hở phải và cong kín đi ngược chiều kim đồng hồ. Cong hở trái đi theo chiều kim đồng hồ.",
          "rows": [["stroke","conghophai"],["stroke","conghotrai"],["stroke","congkin"],["blank",2]]
        },
        {
          "id": "th-n5",
          "t": "Nét khuyết trên, khuyết dưới, nét thắt",
          "z": "thuong",
          "nd": 2,
          "note": "Nét khuyết cao 5 ô li, giao nhau đúng đường kẻ. Nét thắt là một vòng nhỏ, gọn.",
          "rows": [["stroke","khuyettren"],["stroke","khuyetduoi"],["stroke","that"],["blank",2]]
        }
      ]
    },
    {
      "part": "Phần 3 · Chữ số",
      "lessons": [
        {
          "id": "th-s1",
          "t": "Chữ số 1, 4, 7",
          "z": "thuong",
          "nd": 2,
          "note": "Chữ số cỡ Thường cao 4 ô li (tới đường kẻ 5). Kéo nét thẳng, nét xiên rõ góc.",
          "rows": [["rep","1"],["rep","4"],["rep","7"],["pair","14 17 41 47 71"]]
        },
        {
          "id": "th-s2",
          "t": "Chữ số 2, 3, 5",
          "z": "thuong",
          "nd": 2,
          "note": "Số 2, 3, 5 cao 4 ô li, rộng khoảng 2 ô li. Uốn phần cong tròn đều, không bè ngang.",
          "rows": [["rep","2"],["rep","3"],["rep","5"],["pair","12 23 35 45 57"]]
        },
        {
          "id": "th-s3",
          "t": "Chữ số 0, 6, 8, 9 và ôn 10 chữ số",
          "z": "thuong",
          "nd": 2,
          "note": "Số 0, 6, 8, 9 cao 4 ô li. Giữ các vòng cong khép kín, gọn và cân hai nửa.",
          "rows": [["rep","0"],["rep","6"],["rep","8"],["rep","9"],["pair","10 60 68 89 90"],["pair","16 28 39 50 76"]]
        }
      ]
    },
    {
      "part": "Phần 4 · Chữ thường (nhóm 1) và dấu thanh",
      "lessons": [
        {
          "id": "th-c1",
          "t": "Nhóm nét móc: i, t",
          "z": "thuong",
          "nd": 2,
          "note": "Chữ i cao 2 ô li, chữ t cao 3 ô li. Viết xong thân chữ mới chấm i, gạch ngang t.",
          "rows": [["rep","i"],["rep","t"]]
        },
        {
          "id": "th-c2",
          "t": "Nhóm nét móc: u, ư",
          "z": "thuong",
          "nd": 2,
          "note": "Chữ u gồm nét hất và hai nét móc ngược song song. Chữ ư thêm dấu râu viết từ trên xuống.",
          "rows": [["rep","u"],["rep","ư"]]
        },
        {
          "id": "th-c3",
          "t": "Nhóm nét móc: n, m, p",
          "z": "thuong",
          "nd": 3,
          "note": "Ba chữ đều kết thúc bằng nét móc hai đầu. Chữ p cao 4 ô li, kéo xuống dưới đường chân 2 ô li.",
          "rows": [["rep","n"],["rep","m"],["rep","p"],["pair","in tin im tim pin"]]
        },
        {
          "id": "th-c4",
          "t": "Nhóm nét cong kín: o, ô, ơ",
          "z": "thuong",
          "nd": 3,
          "note": "Nét cong kín tròn đều như quả trứng, cao 2 ô li. Dấu mũ canh giữa, dấu râu viết từ trên xuống.",
          "rows": [["rep","o"],["rep","ô"],["rep","ơ"],["pair","tô tôm to"],["pair","mơ non nơ to"]]
        },
        {
          "id": "th-d1",
          "t": "Dấu sắc, dấu huyền",
          "z": "thuong",
          "nd": 3,
          "note": "Viết xong cả tiếng mới đặt dấu, gọn trong 1 ô li trên âm chính. Chữ i thêm sắc, huyền thì bỏ dấu chấm đầu.",
          "rows": [["stroke","dausac"],["stroke","dauhuyen"],["rep","ó ò ú ù"],["pair","nón mới tô mì"],["pair","túi tím múi mít"],["pair","mời mứt mít"]]
        },
        {
          "id": "th-c5",
          "t": "Nhóm nét cong kín: a, ă, â",
          "z": "thuong",
          "nd": 3,
          "note": "Viết nét cong kín tròn như chữ o, rồi lia lên đường kẻ 3 viết nét móc ngược sát bên phải.",
          "rows": [["rep","a"],["rep","ă"],["rep","â"],["pair","má mua táo"],["pair","mầm non áo ấm"],["pair","mắt nai tắm mát"]]
        },
        {
          "id": "th-d2",
          "t": "Dấu hỏi, dấu ngã, dấu nặng",
          "z": "thuong",
          "nd": 3,
          "note": "Dấu hỏi, dấu ngã gọn trong 1 ô li trên âm chính. Dấu nặng là một chấm nhỏ ngay dưới âm chính.",
          "rows": [["stroke","dauhoi"],["stroke","daunga"],["stroke","daunang"],["rep","ỏ õ ọ"],["pair","tủ mới mũ tím"],["pair","nụ mận nở to"],["pair","mạ non mũi tàu"]]
        }
      ]
    },
    {
      "part": "Phần 5 · Chữ thường (nhóm 2) và ôn bảng chữ",
      "lessons": [
        {
          "id": "th-c6",
          "t": "Nhóm nét cong kín: d, đ, q",
          "z": "thuong",
          "nd": 3,
          "note": "Ba chữ đều cao 4 ô li: d, đ vươn lên đường kẻ 5; q kéo thẳng xuống dưới đường chân 2 ô li.",
          "rows": [["rep","d"],["rep","đ"],["rep","q"],["pair","dưa đỏ đàn nai"],["pair","đôi đũa quạt nan"]]
        },
        {
          "id": "th-c7",
          "t": "Nhóm nét cong hở: c, x",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ c cong mở qua phải. Chữ x gồm hai nét cong tựa lưng nhẹ vào nhau ở đường kẻ 2.",
          "rows": [["rep","c"],["rep","x"],["pair","cô tư mua xôi"],["pair","cỏ non xóm núi"]]
        },
        {
          "id": "th-c8",
          "t": "Nhóm nét cong hở: e, ê",
          "z": "thuong",
          "nd": 3,
          "note": "Đặt viết dưới đường kẻ 2 một chút, đưa lên tạo vòng nhỏ trên lưng rồi uốn cong xuống. Chữ ê thêm dấu mũ.",
          "rows": [["rep","e"],["rep","ê"],["pair","mẹ đi xe đạp"],["pair","em đếm đèn nến"]]
        },
        {
          "id": "th-c9",
          "t": "Nhóm nét khuyết: l, b",
          "z": "thuong",
          "nd": 3,
          "note": "Nét khuyết trên cao 5 ô li (chạm đường kẻ 6), giao nhau ở đường kẻ 3. Chữ b kết thúc bằng nét thắt nhỏ.",
          "rows": [["rep","l"],["rep","b"],["pair","bà bế em bé"],["pair","bé lên lớp một"]]
        },
        {
          "id": "th-c10",
          "t": "Nhóm nét khuyết: h, k",
          "z": "thuong",
          "nd": 3,
          "note": "Viết nét khuyết trên tới đường chân, rê ngược lên trên nét cũ rồi mới rẽ viết tiếp: h móc hai đầu, k thắt giữa.",
          "rows": [["rep","h"],["rep","k"],["pair","bé học bài"],["pair","nhà bé có khế"],["pair","hoa đào nở đẹp"]]
        },
        {
          "id": "th-c11",
          "t": "Nhóm nét khuyết: y, g",
          "z": "thuong",
          "nd": 3,
          "note": "Nét khuyết dưới kéo xuống 3 ô li dưới đường chân rồi vòng lên, giao nhau đúng đường chân.",
          "rows": [["rep","y"],["rep","g"],["pair","cây cao bóng mát"],["pair","gà mẹ gọi gà con"]]
        },
        {
          "id": "th-c12",
          "t": "Nhóm nét thắt: v, r, s",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ v cao 2 ô li; chữ r, s cao 2 ô li rưỡi (nhô hơn đường kẻ 3 nửa ô li). Vòng thắt nhỏ, gọn.",
          "rows": [["rep","v"],["rep","r"],["rep","s"],["pair","vườn rau xanh mát"],["pair","sóc con trèo cây"]]
        },
        {
          "id": "th-c13",
          "t": "Ôn bảng chữ thường và dấu thanh hiếm",
          "z": "thuong",
          "nd": 2,
          "note": "Ôn trọn 29 chữ thường và rèn đặt gọn các dấu chồng khó (ẵ, ẩ, ẫ, ỡ, ợ, ử, ỳ, ỷ, ỹ). Xong hết 29 chữ rồi, giỏi quá nha!",
          "rows": [["pair","bãi biển kỳ nghỉ hè"],["pair","bé viết kỹ và cẩn thận"],["pair","chị kiên nhẫn đỡ bà đi chợ"],["pair","kỷ niệm sẵn sàng ở cửa sổ"]]
        }
      ]
    },
    {
      "part": "Phần 6 · Ghép tiếng và vần",
      "lessons": [
        {
          "id": "th-g1",
          "t": "Nối chữ liền mạch",
          "z": "thuong",
          "nd": 3,
          "note": "Từ điểm dừng chữ trước đưa viết liền qua chữ sau, không nhấc viết. Giữa hai tiếng chừa rộng bằng một chữ o.",
          "rows": [["pair","mẹ bế em bé"],["pair","búp bê mền êm"],["pair","tết đến bên thềm"]]
        },
        {
          "id": "th-g2",
          "t": "Nối với chữ có nét cong và bỏ dấu thanh",
          "z": "thuong",
          "nd": 3,
          "note": "Gặp o, a, d, q thì lia viết qua phải rồi vòng nét cong chạm nhẹ chữ trước. Tiếng hòa, khỏe, thủy bỏ dấu ở chữ đầu của vần.",
          "rows": [["pair","ca hát bó hoa"],["pair","đỏ cam cỏ non"],["pair","hòa khỏe thủy quý"]]
        },
        {
          "id": "th-g3",
          "t": "Chữ ghép: ch, gh, gi, kh, ng, ngh, nh, ph, qu, th, tr",
          "z": "thuong",
          "nd": 3,
          "note": "Giữ hai, ba chữ trong phụ âm ghép sát gọn như một khối, đúng độ cao từng chữ (h, k, g 5 ô li; p, q 4 ô li; t 3 ô li).",
          "rows": [["pair","cha mẹ nhà mới ghế gỗ"],["pair","thỏ trắng phở gà khế chín"],["pair","giỏ quà củ nghệ ngủ ngon"]]
        },
        {
          "id": "th-g4",
          "t": "Nhóm vần có âm cuối i, y, o, u",
          "z": "thuong",
          "nd": 2,
          "note": "Nhóm vần ai, ay, ao, âu, eo, êu, iu, ưu, ưi, ôi, ơi, ui kết thúc bằng nét cong hoặc nét móc mềm.",
          "rows": [["pair","ngôi sao trái đào cái kéo"],["pair","con sếu nhỏ xíu chú cừu"],["pair","gửi thư bơi lội bầu trời"],["pair","bãi cát túi vải ngày hội"]]
        },
        {
          "id": "th-g5",
          "t": "Nhóm vần có âm cuối n, m",
          "z": "thuong",
          "nd": 2,
          "note": "Âm cuối n, m kết thúc bằng nét móc hai đầu. Giữ các chân nét đứng đều trên đường chân.",
          "rows": [["pair","bàn học mầm non nấm rơm"],["pair","đêm rằm mềm ấm con tôm"],["pair","trái nhãn xóm nhỏ bún riêu"],["pair","đèn pin chim sâu cơn mưa"]]
        },
        {
          "id": "th-g6",
          "t": "Nhóm vần có âm cuối t, p",
          "z": "thuong",
          "nd": 2,
          "note": "Chú ý độ cao ở cuối tiếng: t cao 3 ô li (lên đường kẻ 4), p cao 4 ô li (kéo xuống dưới đường chân 2 ô li).",
          "rows": [["pair","hạt lúa mật ong vịt con"],["pair","bánh tét đôi dép xôi nếp"],["pair","lớp học trái ớt bắt nhịp"],["pair","chóp núi hộp sữa mứt gừng"],["pair","búp sen sút bóng xe đạp"]]
        },
        {
          "id": "th-g7",
          "t": "Nhóm vần có âm cuối c, ch, ng, nh",
          "z": "thuong",
          "nd": 2,
          "note": "Gặp c, g cuối tiếng thì lia nhẹ rồi vòng nét cong. Kéo khuyết trên h, khuyết dưới g đủ 5 ô li.",
          "rows": [["pair","bác sĩ mắc áo bậc thang"],["pair","con ốc cục gôm mực tím"],["pair","kẻng trống con ếch lịch tết"],["pair","vầng trăng dòng kênh bình minh"],["pair","cành chanh bông súng rừng xanh"]]
        },
        {
          "id": "th-g8",
          "t": "Nhóm vần có nguyên âm đôi",
          "z": "thuong",
          "nd": 2,
          "note": "Vần iê, yê, uô, ươ có âm cuối thì đặt dấu thanh trên chữ thứ hai (tiệc, điểm, tiếng, chuối, bướm, trượt).",
          "rows": [["pair","mía ngọt bữa tiệc điểm mười"],["pair","tiếng chim tấm thiệp yêu quý"],["pair","trái chuối con chuột cuốc đất"],["pair","cánh buồm chú bướm trái mướp"],["pair","cầu trượt hươu sao vườn ươm"]]
        },
        {
          "id": "th-g9",
          "t": "Nhóm vần có âm đệm o, u",
          "z": "thuong",
          "nd": 2,
          "note": "Vần oa, oe, uy có âm cuối thì dấu thanh đặt trên chữ đứng sau (khoác, xoài, khoảng, hoạt, tuyết, thuyền).",
          "rows": [["pair","áo khoác trái xoài bé ngoan"],["pair","khoảng sân hoạt bát xoay vòng"],["pair","hoa huệ mùa xuân xuất phát"],["pair","đêm khuya bóng tuyết thuyền buồm"]]
        }
      ]
    },
    {
      "part": "Phần 7 · Từ ngữ và cụm từ",
      "lessons": [
        {
          "id": "th-v1",
          "t": "Từ hai tiếng",
          "z": "thuong",
          "nd": 3,
          "note": "Sau mỗi tiếng chừa một khoảng trống rộng bằng một chữ o. Viết xong từng tiếng mới đặt dấu.",
          "rows": [["pair","ông bà ba mẹ"],["pair","cặp sách đèn bàn"],["pair","hoa hồng con mèo"]]
        },
        {
          "id": "th-v2",
          "t": "Cụm từ ba tiếng",
          "z": "thuong",
          "nd": 3,
          "note": "Viết đều tay từ đầu tới cuối dòng, giữ tất cả các chữ đứng thẳng hàng trên đường chân.",
          "rows": [["pair","bé đi học"],["pair","mẹ nấu cơm"],["pair","bà kể chuyện"]]
        },
        {
          "id": "th-v3",
          "t": "Cụm từ về gia đình và trường lớp",
          "z": "thuong",
          "nd": 2,
          "note": "Cụm từ dài 5 tới 6 tiếng: giữ nhịp tay chậm rãi, xong mỗi tiếng nhấc viết kiểm tra dấu rồi mới viết tiếp.",
          "rows": [["pair","xếp sách vở ngay ngắn"],["pair","tập viết chữ thật đẹp"],["pair","quây quần bên mâm cơm"],["pair","giúp mẹ tưới hoa trong vườn"]]
        },
        {
          "id": "th-v4",
          "t": "Cụm từ về thiên nhiên và bốn mùa",
          "z": "thuong",
          "nd": 2,
          "note": "Ôn nối chữ và nhiều vần khó (ươm, ươi, ôi, anh, ông) trong các cụm từ giàu hình ảnh.",
          "rows": [["pair","nắng sớm trên cánh đồng lúa"],["pair","đàn bướm bay quanh khóm hoa"],["pair","cơn mưa rào mùa hạ mát rượi"],["pair","gió thu thổi nhẹ qua hàng tre"]]
        }
      ]
    },
    {
      "part": "Phần 8 · Chuyển sang cỡ Nhỏ",
      "lessons": [
        {
          "id": "th-nh1",
          "t": "Cỡ Nhỏ: chữ cao 1 tới 2 ô li",
          "z": "nho",
          "nd": 2,
          "note": "Từ bài này, thân chữ cao 1 ô li. Chữ t cao 1 ô li rưỡi; d, đ, p, q cao 2 ô li. Viết chậm và nhẹ tay.",
          "rows": [["pair","i u ư t n m p"],["pair","o ô ơ a ă â"],["pair","d đ q c x e ê"]]
        },
        {
          "id": "th-nh2",
          "t": "Cỡ Nhỏ: nét khuyết, nét thắt, chữ số",
          "z": "nho",
          "nd": 2,
          "note": "Chữ l, b, h, k, y, g cao 2 ô li rưỡi. Chữ r, s nhô hơn 1 ô li một chút. Chữ số cao 2 ô li.",
          "rows": [["pair","l b h k y g"],["pair","v r s"],["pair","0 1 2 3 4 5 6 7 8 9"]]
        },
        {
          "id": "th-nh3",
          "t": "Cỡ Nhỏ: tập chép từ ngữ",
          "z": "nho",
          "nd": 3,
          "note": "Giữ chữ thẳng hàng, khoảng cách giữa hai tiếng bằng một chữ o cỡ Nhỏ. Viết cỡ Nhỏ giỏi lắm rồi đó nha!",
          "rows": [["pair","con rùa quyển vở"],["pair","cây viết cái bàn"],["pair","đi học mỗi ngày"]]
        },
        {
          "id": "th-nh4",
          "t": "Cỡ Nhỏ: cụm từ dài, chữ số và dấu phẩy",
          "z": "nho",
          "nd": 2,
          "note": "Chữ số cao 2 ô li đứng cùng chữ thường 1 ô li. Dấu phẩy đặt sát chân chữ trước, nhỏ gọn.",
          "rows": [["pair","7 ngày trong một tuần"],["pair","12 tháng trong một năm"],["pair","4 mùa xuân, hạ, thu, đông"],["pair","10 ngón tay sạch sẽ"]]
        }
      ]
    },
    {
      "part": "Phần 9 · Chữ hoa",
      "lessons": [
        {
          "id": "th-h0",
          "t": "Nét cơ bản chữ hoa",
          "z": "thuong",
          "nd": 2,
          "note": "Chữ hoa cỡ Thường cao 5 ô li (tới đường kẻ 6). Xem viết chậm từng nét trước khi tô để đưa tay mềm và đúng chiều.",
          "rows": [["stroke","luonngang"],["stroke","luondoc"],["stroke","congtren"],["stroke","congduoi"],["stroke","mocnguoctrai"],["stroke","mocnguoclen"],["stroke","mocxuoiphai"],["stroke","mochaidauhoa"],["blank",2]]
        },
        {
          "id": "th-h1",
          "t": "Chữ hoa: A, Ă, Â",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ A cao 5 ô li: viết nét móc ngược lên đường kẻ 6, đổi chiều kéo xuống rồi lượn ngang đường kẻ 3. Xong mới thêm dấu Ă, Â.",
          "rows": [["rep","A"],["rep","Ă"],["rep","Â"],["pair","An Anh Ăn Ân"],["pair","Ăn quả nhớ kẻ trồng cây."]]
        },
        {
          "id": "th-h2",
          "t": "Chữ hoa: B, C",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ B gồm 2 nét, có vòng xoắn nhỏ giữa thân (bụng dưới lớn hơn bụng trên). Chữ C viết liền 1 nét, vòng xoắn lớn trên đầu.",
          "rows": [["rep","B"],["rep","C"],["pair","Bình An Ba Bể Cúc"],["pair","Có công mài sắt, có ngày nên kim."]]
        },
        {
          "id": "th-h3",
          "t": "Chữ hoa: D, Đ",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ D viết liền 1 nét, có vòng xoắn nhỏ ngay trên đường chân. Chữ Đ thêm nét ngang ngắn trên đường kẻ 3.",
          "rows": [["rep","D"],["rep","Đ"],["pair","Duy Dũng Côn Đảo"],["pair","Đi một ngày đàng, học một sàng khôn."]]
        },
        {
          "id": "th-h4",
          "t": "Chữ hoa: E, Ê",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ E viết liền 1 nét với vòng xoắn lớn trên đầu và vòng xoắn nhỏ giữa thân. Chữ Ê thêm dấu mũ canh giữa.",
          "rows": [["rep","E"],["rep","Ê"],["pair","Em bé Ê Đê"],["pair","Em chăm chỉ tập viết mỗi ngày."]]
        },
        {
          "id": "th-h5",
          "t": "Chữ hoa: G, H",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ G cao 8 ô li (kéo khuyết dưới xuống 3 ô li dưới đường chân). Chữ H cao 5 ô li, nhớ nét sổ ngắn cắt giữa hai vòng khuyết.",
          "rows": [["rep","G"],["rep","H"],["pair","Hà Giang Hội An"],["pair","Gần mực thì đen, gần đèn thì rạng."]]
        },
        {
          "id": "th-h6",
          "t": "Chữ hoa: I, K, L",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ I và K dùng chung hai nét đầu. Chữ L viết liền 1 nét, có vòng xoắn trên đầu và vòng xoắn nhỏ trên đường chân.",
          "rows": [["rep","I"],["rep","K"],["rep","L"],["pair","Ích Kiên Giang Đà Lạt"],["pair","Lá lành đùm lá rách."]]
        },
        {
          "id": "th-h7",
          "t": "Chữ hoa: M, N",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ M và N cùng đặt viết ở đường kẻ 2, viết liền tay qua các điểm đổi chiều trên đường kẻ 6 và đường chân.",
          "rows": [["rep","M"],["rep","N"],["pair","Mai Nam Nghệ An"],["pair","Một cây làm chẳng nên non."]]
        },
        {
          "id": "th-h8",
          "t": "Chữ hoa: O, Ô, Ơ",
          "z": "thuong",
          "nd": 3,
          "note": "Ba chữ chung nét cong kín cao 5 ô li, dáng bầu dục đứng, cuối nét lượn sâu vào trong bụng chữ tới đường kẻ 4.",
          "rows": [["rep","O"],["rep","Ô"],["rep","Ơ"],["pair","Oanh Ông Ơn"],["pair","Ở hiền gặp lành."]]
        },
        {
          "id": "th-h9",
          "t": "Chữ hoa: P, Q, R",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ P và R chung nét móc ngược trái và nét cong trên. Chữ Q là chữ O thêm nét lượn ngang mềm ở chân chữ.",
          "rows": [["rep","P"],["rep","Q"],["rep","R"],["pair","Phú Quý Rạch Giá"],["pair","Quê em có dòng sông xanh mát."]]
        },
        {
          "id": "th-h10",
          "t": "Chữ hoa: S, T",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ S và T đều viết liền 1 nét, cao 5 ô li, có vòng xoắn trên đầu và phần cuối uốn vào trong dừng ở đường kẻ 2.",
          "rows": [["rep","S"],["rep","T"],["pair","Sa Pa Tây Ninh"],["pair","Thương người như thể thương thân."]]
        },
        {
          "id": "th-h11",
          "t": "Chữ hoa: U, Ư",
          "z": "thuong",
          "nd": 3,
          "note": "Đặt ở đường kẻ 5 viết nét móc hai đầu, rồi rê viết thẳng lên đường kẻ 6 mới kéo xuống. Chữ Ư thêm dấu râu từ trên xuống.",
          "rows": [["rep","U"],["rep","Ư"],["pair","Uyên Ứng Hòa"],["pair","Uống nước nhớ nguồn."]]
        },
        {
          "id": "th-h12",
          "t": "Chữ hoa: V, X, Y",
          "z": "thuong",
          "nd": 3,
          "note": "Chữ V, X cao 5 ô li; chữ Y cao 8 ô li (kéo khuyết dưới xuống 3 ô li dưới đường chân). Sắp xong hết bảng chữ hoa rồi đó nha!",
          "rows": [["rep","V"],["rep","X"],["rep","Y"],["pair","Vân Xuân Yên Bái"],["pair","Xuân về, trăm hoa đua nở."]]
        }
      ]
    },
    {
      "part": "Phần 10 · Chữ hoa cỡ Nhỏ và thơ dân gian",
      "lessons": [
        {
          "id": "th-hnh1",
          "t": "Cỡ Nhỏ: Chữ hoa A tới H và tục ngữ",
          "z": "nho",
          "nd": 3,
          "note": "Chữ hoa cỡ Nhỏ cao 2 ô li rưỡi (chữ G cao 4 ô li). Thân chữ thường đứng sau cao 1 ô li, viết chậm và đều tay.",
          "rows": [["pair","A Ă Â B C D Đ E Ê G H"],["pair","Bầu ơi thương lấy bí cùng."],["pair","Học ăn, học nói, học gói, học mở."]]
        },
        {
          "id": "th-hnh2",
          "t": "Cỡ Nhỏ: Chữ hoa I tới R và tục ngữ",
          "z": "nho",
          "nd": 3,
          "note": "Giữ 11 chữ hoa I tới R cao đều 2 ô li rưỡi, thẳng hàng trên đường chân. Xong cả tiếng mới đặt dấu.",
          "rows": [["pair","I K L M N O Ô Ơ P Q R"],["pair","Kiến tha lâu cũng đầy tổ."],["pair","Nước chảy đá mòn."]]
        },
        {
          "id": "th-hnh3",
          "t": "Cỡ Nhỏ: Chữ hoa S tới Y và câu ứng dụng",
          "z": "nho",
          "nd": 3,
          "note": "Chữ Y cao 4 ô li (kéo khuyết dưới 1 ô li rưỡi). Chú ý dấu chấm than (!) ở cuối câu cảm. Viết đều nét giỏi lắm nha!",
          "rows": [["pair","S T U Ư V X Y"],["pair","Tiên học lễ, hậu học văn."],["pair","Vườn nhà bà có nhiều hoa thơm, trái ngọt."],["pair","Suỵt, em bé đang ngủ!"]]
        },
        {
          "id": "th-hnh4",
          "t": "Cỡ Nhỏ: Ca dao về công ơn cha mẹ",
          "z": "nho",
          "nd": 2,
          "note": "Chép trọn bốn câu thơ lục bát (6 chữ rồi 8 chữ). Nhớ viết hoa đầu mỗi dòng thơ và tên núi Thái Sơn.",
          "rows": [["pair","Công cha như núi Thái Sơn,"],["pair","Nghĩa mẹ như nước trong nguồn chảy ra."],["pair","Một lòng thờ mẹ kính cha,"],["pair","Cho tròn chữ hiếu mới là đạo con."]]
        },
        {
          "id": "th-hnh5",
          "t": "Cỡ Nhỏ: Đồng dao vui và dấu chấm hỏi",
          "z": "nho",
          "nd": 2,
          "note": "Bài đồng dao vui về chú mèo và chú chuột. Chú ý uốn gọn dấu chấm hỏi (?) sát sau chữ cuối câu hỏi.",
          "rows": [["pair","Con mèo mà trèo cây cau,"],["pair","Hỏi thăm chú chuột đi đâu vắng nhà?"],["pair","Chú chuột đi chợ đường xa,"],["pair","Mua mắm mua muối giỗ cha chú mèo."]]
        },
        {
          "id": "th-hnh6",
          "t": "Cỡ Nhỏ: Viết câu có đủ dấu câu",
          "z": "nho",
          "nd": 2,
          "note": "Luyện tổng hợp dấu hai chấm (:), dấu phẩy (,), dấu chấm hỏi (?), dấu chấm than (!) và dấu chấm (.). Hoàn thành cả giáo trình rồi đó nha!",
          "rows": [["pair","Mẹ hỏi: Hôm nay con học chữ gì?"],["pair","Bé đáp: Con học viết thơ lục bát!"],["pair","Chữ viết rõ ràng, sạch sẽ."]]
        }
      ]
    },
    {
      "part": "Phần 11 · Tự do",
      "lessons": [
        {
          "id": "free",
          "t": "Bài tự do",
          "z": "thuong",
          "note": "Mở Giáo trình, chọn Bài tự do để gõ từ, câu hay đoạn thơ bé thích tập.",
          "rows": null
        }
      ]
    }
  ],
  "STROKES": {
    "ngang": {"ten":"Nét ngang","w":0.8,"d":[["M",0,0.5],["L",0.8,0.5]]},
    "so": {"ten":"Nét sổ thẳng","w":0.3,"d":[["M",0.15,1],["L",0.15,0]]},
    "xientrai": {"ten":"Nét xiên trái","w":0.6,"d":[["M",0.05,1],["L",0.55,0]]},
    "xienphai": {"ten":"Nét xiên phải","w":0.6,"d":[["M",0.55,1],["L",0.05,0]]},
    "hat": {"ten":"Nét hất","w":0.4,"d":[["M",0,0.5],["C",0.1,0.62,0.2,0.8,0.3,1]]},
    "mocxuoi": {
      "ten": "Nét móc xuôi",
      "w": 0.6,
      "d": [["M",0,0.7],["C",0.08,0.9,0.2,1,0.33,1],["C",0.46,1,0.52,0.9,0.52,0.72],["L",0.52,0]]
    },
    "mocnguoc": {
      "ten": "Nét móc ngược",
      "w": 0.6,
      "d": [["M",0.08,1],["L",0.08,0.28],["C",0.08,0.08,0.18,0,0.3,0],["C",0.44,0,0.5,0.2,0.54,0.5]]
    },
    "mochaidau": {
      "ten": "Nét móc hai đầu",
      "w": 1,
      "d": [
        ["M",0,0.7],
        ["C",0.08,0.9,0.2,1,0.33,1],
        ["C",0.46,1,0.52,0.9,0.52,0.72],
        ["L",0.52,0.28],
        ["C",0.52,0.08,0.62,0,0.74,0],
        ["C",0.88,0,0.94,0.2,0.98,0.5]
      ]
    },
    "conghophai": {
      "ten": "Nét cong hở phải",
      "w": 0.7,
      "d": [
        ["M",0.586,0.854],
        ["C",0.461,1.049,0.259,1.049,0.134,0.854],
        ["C",0.009,0.658,0.009,0.342,0.134,0.146],
        ["C",0.259,-0.049,0.461,-0.049,0.586,0.146]
      ]
    },
    "conghotrai": {
      "ten": "Nét cong hở trái",
      "w": 0.7,
      "d": [
        ["M",0.094,0.854],
        ["C",0.219,1.049,0.421,1.049,0.546,0.854],
        ["C",0.671,0.658,0.671,0.342,0.546,0.146],
        ["C",0.421,-0.049,0.219,-0.049,0.094,0.146]
      ]
    },
    "congkin": {
      "ten": "Nét cong kín",
      "w": 0.8,
      "d": [
        ["M",0.611,0.883],
        ["C",0.459,1.061,0.232,1.033,0.104,0.821],
        ["C",-0.024,0.61,-0.004,0.294,0.149,0.117],
        ["C",0.301,-0.061,0.528,-0.033,0.656,0.179],
        ["C",0.784,0.39,0.764,0.706,0.611,0.883]
      ]
    },
    "khuyettren": {
      "ten": "Nét khuyết trên",
      "w": 0.6,
      "d": [
        ["M",0,0.5],
        ["C",0.2,1.291,0.44,1.8,0.44,2.2],
        ["C",0.44,2.42,0.36,2.5,0.27,2.5],
        ["C",0.17,2.5,0.14,2.38,0.14,2.15],
        ["L",0.14,0]
      ]
    },
    "khuyetduoi": {
      "ten": "Nét khuyết dưới",
      "w": 0.8,
      "d": [
        ["M",0.42,1],
        ["L",0.42,-1.15],
        ["C",0.42,-1.4,0.34,-1.5,0.24,-1.5],
        ["C",0.12,-1.5,0.06,-1.4,0.08,-1.2],
        ["C",0.12,-0.75,0.36,0.057,0.72,0.5]
      ]
    },
    "that": {
      "ten": "Nét thắt",
      "w": 0.6,
      "d": [
        ["M",0,0.6],
        ["C",0.06,0.85,0.2,1,0.32,1],
        ["C",0.42,1,0.44,0.88,0.36,0.8],
        ["C",0.3,0.74,0.24,0.8,0.3,0.86],
        ["C",0.38,0.92,0.5,0.9,0.6,0.86]
      ]
    },
    "luonngang": {
      "ten": "Nét lượn ngang",
      "w": 1.8,
      "d": [["M",0.1,1.2],["C",0.36,1.48,0.64,1.46,0.9,1.25],["C",1.16,1.04,1.44,1.02,1.7,1.3]]
    },
    "luondoc": {
      "ten": "Nét lượn dọc",
      "w": 0.8,
      "d": [["M",0.46,2.5],["C",0.24,2.18,0.24,1.66,0.4,1.25],["C",0.56,0.84,0.56,0.32,0.34,0]]
    },
    "congtren": {
      "ten": "Nét cong trên",
      "w": 1.7,
      "d": [
        ["M",0.1,2],
        ["C",0.2,2.38,0.54,2.5,0.9,2.5],
        ["C",1.34,2.5,1.62,2.26,1.62,1.88],
        ["C",1.62,1.48,1.24,1.28,0.7,1.35]
      ]
    },
    "congduoi": {
      "ten": "Nét cong dưới",
      "w": 1.2,
      "d": [
        ["M",0.14,2.5],
        ["C",0.14,2.16,0.34,1.9,0.58,1.9],
        ["C",0.84,1.9,1.02,2.04,1.02,2.22],
        ["C",1.02,2.4,0.88,2.5,0.66,2.5]
      ]
    },
    "mocnguoctrai": {
      "ten": "Nét móc ngược trái (đi xuống)",
      "w": 1,
      "d": [
        ["M",0.86,2.5],
        ["C",0.76,2.15,0.74,1.15,0.68,0.48],
        ["C",0.651,0.158,0.56,0,0.38,0],
        ["C",0.2,0,0.08,0.1,0.08,0.28],
        ["C",0.08,0.42,0.16,0.5,0.28,0.5]
      ]
    },
    "mocnguoclen": {
      "ten": "Nét móc ngược trái đi lên",
      "w": 1.2,
      "d": [
        ["M",0.06,0.5],
        ["C",0.04,0.18,0.14,0,0.32,0],
        ["C",0.54,0,0.7,0.65,0.84,1.45],
        ["C",0.931,1.97,0.99,2.32,1.02,2.5]
      ]
    },
    "mocxuoiphai": {
      "ten": "Nét móc xuôi phải",
      "w": 1.1,
      "d": [
        ["M",0.1,0],
        ["C",0.24,0.58,0.48,1.48,0.62,2.1],
        ["C",0.688,2.401,0.74,2.5,0.84,2.5],
        ["C",0.96,2.5,1.06,2.32,1.04,2]
      ]
    },
    "mochaidauhoa": {
      "ten": "Nét móc hai đầu cuộn trong",
      "w": 1.8,
      "d": [
        ["M",0.24,2],
        ["C",0.1,2.04,0.06,2.14,0.06,2.26],
        ["C",0.06,2.42,0.2,2.5,0.38,2.5],
        ["C",0.58,2.5,0.68,2.36,0.68,2.14],
        ["L",0.68,0.48],
        ["C",0.68,0.16,0.86,0,1.16,0],
        ["C",1.48,0,1.66,0.28,1.66,0.75]
      ]
    },
    "dausac": {"ten":"Dấu sắc","w":0.5,"dau":1,"d":[["M",0.36,0.44],["L",0.14,0.1]]},
    "dauhuyen": {"ten":"Dấu huyền","w":0.5,"dau":1,"d":[["M",0.14,0.44],["L",0.36,0.1]]},
    "dauhoi": {
      "ten": "Dấu hỏi",
      "w": 0.5,
      "dau": 1,
      "d": [["M",0.1,0.36],["C",0.14,0.48,0.38,0.48,0.38,0.34],["C",0.38,0.24,0.25,0.22,0.25,0.1]]
    },
    "daunga": {
      "ten": "Dấu ngã",
      "w": 0.5,
      "dau": 1,
      "d": [["M",0.04,0.2],["C",0.1,0.36,0.2,0.34,0.25,0.26],["C",0.3,0.18,0.4,0.16,0.46,0.32]]
    },
    "daunang": {"ten":"Dấu nặng","w":0.5,"dau":1,"d":[["M",0.25,0.27],["L",0.26,0.25]]}
  },
  "CHU": {
    "0": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.654,1.94],["C",0.42,2.129,0.162,1.861,0.077,1.342],["C",-0.008,0.823,0.113,0.249,0.346,0.06],["C",0.58,-0.129,0.838,0.139,0.923,0.658],["C",1.008,1.177,0.887,1.751,0.654,1.94]]}]
        }
      ]
    },
    "1": {
      "rong": 0.8,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"xienphai","d":[["M",0.2,1.5],["L",0.6,2]]},{"loai":"so","lien":1,"d":[["M",0.6,2],["L",0.6,0]]}]
        }
      ]
    },
    "2": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghotrai","d":[["M",0.08,1.5],["C",0.12,1.9,0.4,2.02,0.56,2],["C",0.82,1.96,0.92,1.7,0.84,1.48]]},{"loai":"xienphai","lien":1,"d":[["M",0.84,1.48],["C",0.72,1.2,0.4,0.8,0.06,0]]},{"loai":"ngang","lien":1,"d":[["M",0.06,0],["L",0.96,0]]}]
        }
      ]
    },
    "3": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghotrai","d":[["M",0.1,1.7],["C",0.2,1.98,0.5,2.02,0.68,1.96],["C",0.9,1.88,0.92,1.5,0.7,1.22],["C",0.62,1.12,0.52,1.08,0.42,1.06]]},{"loai":"conghotrai","lien":1,"d":[["M",0.42,1.06],["C",0.95,1,1,0.3,0.7,0.08],["C",0.46,-0.08,0.14,0,0.06,0.3]]}]
        }
      ]
    },
    "4": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"xienphai","d":[["M",0.66,2],["L",0,0.5]]},{"loai":"ngang","lien":1,"d":[["M",0,0.5],["L",0.98,0.5]]},{"loai":"so","d":[["M",0.72,1.5],["L",0.72,0]]}]
        }
      ]
    },
    "5": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"so","d":[["M",0.16,2],["L",0.16,1.08]]},{"loai":"conghotrai","lien":1,"d":[["M",0.16,1.08],["C",0.4,1.319,0.86,1.297,0.9,0.668],["C",0.94,0.038,0.4,-0.201,0.06,0.19]]},{"loai":"ngang","d":[["M",0.16,2],["L",0.9,2]]}]
        }
      ]
    },
    "6": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.86,1.875],["C",0.72,2.063,0.4,2.063,0.24,1.708],["C",0.04,1.292,0.02,0.563,0.16,0.25],["C",0.3,-0.062,0.7,-0.104,0.86,0.25],["C",1,0.583,0.84,1,0.48,1],["C",0.24,1,0.08,0.833,0.08,0.563]]}]
        }
      ]
    },
    "7": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"ngang","d":[["M",0.06,2],["L",0.94,2]]},{"loai":"xienphai","lien":1,"d":[["M",0.94,2],["L",0.34,0]]},{"loai":"ngang","d":[["M",0.4,1],["L",0.84,1]]}]
        }
      ]
    },
    "8": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.8,1.75],["C",0.74,2.079,0.22,2.101,0.16,1.706],["C",0.1,1.289,0.9,1.179,0.92,0.476],["C",0.94,-0.094,0.12,-0.204,0.08,0.432],["C",0.06,0.959,0.86,1.267,0.8,1.75]]}]
        }
      ]
    },
    "9": {
      "rong": 1,
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.806,1.75],["C",0.696,1.989,0.451,2.071,0.26,1.933],["C",0.069,1.795,0.003,1.489,0.114,1.25],["C",0.224,1.011,0.469,0.929,0.66,1.067],["C",0.851,1.205,0.917,1.511,0.806,1.75]]},{"loai":"conghotrai","d":[["M",0.86,1.5],["C",0.9,0.9,0.84,0.1,0.5,0],["C",0.3,-0.04,0.14,0.08,0.08,0.24]]}]
        }
      ]
    },
    "a": {
      "rong": 1.06,
      "vao": [0.62,0.86],
      "ra": [1.06,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.631,0.883],["C",0.479,1.061,0.252,1.033,0.124,0.821],["C",-0.004,0.61,0.016,0.294,0.169,0.117],["C",0.321,-0.061,0.548,-0.033,0.676,0.179],["C",0.804,0.39,0.784,0.706,0.631,0.883]]},{"loai":"mocnguoc","d":[["M",0.76,1],["L",0.76,0.28],["C",0.76,0.08,0.86,0,0.98,0],["C",1.02,0,1.06,0.2,1.06,0.5]]}]
        }
      ]
    },
    "ă": {
      "rong": 1.06,
      "vao": [0.62,0.86],
      "ra": [1.06,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.631,0.883],["C",0.479,1.061,0.252,1.033,0.124,0.821],["C",-0.004,0.61,0.016,0.294,0.169,0.117],["C",0.321,-0.061,0.548,-0.033,0.676,0.179],["C",0.804,0.39,0.784,0.706,0.631,0.883]]},{"loai":"mocnguoc","d":[["M",0.76,1],["L",0.76,0.28],["C",0.76,0.08,0.86,0,0.98,0],["C",1.02,0,1.06,0.2,1.06,0.5]]},{"loai":"trang","dau":1,"d":[["M",0.24,1.4],["C",0.27,1.18,0.53,1.18,0.56,1.4]]}]
        }
      ]
    },
    "â": {
      "rong": 1.06,
      "vao": [0.62,0.86],
      "ra": [1.06,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.631,0.883],["C",0.479,1.061,0.252,1.033,0.124,0.821],["C",-0.004,0.61,0.016,0.294,0.169,0.117],["C",0.321,-0.061,0.548,-0.033,0.676,0.179],["C",0.804,0.39,0.784,0.706,0.631,0.883]]},{"loai":"mocnguoc","d":[["M",0.76,1],["L",0.76,0.28],["C",0.76,0.08,0.86,0,0.98,0],["C",1.02,0,1.06,0.2,1.06,0.5]]},{"loai":"mu","dau":1,"d":[["M",0.23,1.2],["L",0.4,1.42],["L",0.57,1.2]]}]
        }
      ]
    },
    "b": {
      "rong": 0.9,
      "vao": [0,0.5],
      "ra": [0.9,0.86],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"khuyettren","d":[["M",0,0.5],["C",0.2,1.291,0.44,1.8,0.44,2.2],["C",0.44,2.42,0.36,2.5,0.27,2.5],["C",0.17,2.5,0.14,2.38,0.14,2.15],["L",0.14,0.28]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.14,0.28],["C",0.16,0.05,0.34,-0.02,0.48,0.04],["C",0.66,0.12,0.7,0.6,0.62,0.88]]},{"loai":"that","lien":1,"d":[["M",0.62,0.88],["C",0.58,0.98,0.48,0.94,0.54,0.86],["C",0.6,0.8,0.76,0.84,0.9,0.86]]}]
        }
      ]
    },
    "c": {
      "rong": 0.74,
      "vao": [0.66,0.86],
      "ra": [0.66,0.16],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghophai","d":[["M",0.64,0.821],["C",0.55,0.979,0.403,1.04,0.271,0.973],["C",0.138,0.907,0.046,0.728,0.04,0.522],["C",0.034,0.316,0.115,0.125,0.243,0.042],["C",0.371,-0.041,0.521,0.001,0.62,0.146]]}]
        }
      ]
    },
    "d": {
      "rong": 1.06,
      "vao": [0.62,0.86],
      "ra": [1.06,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.631,0.883],["C",0.479,1.061,0.252,1.033,0.124,0.821],["C",-0.004,0.61,0.016,0.294,0.169,0.117],["C",0.321,-0.061,0.548,-0.033,0.676,0.179],["C",0.804,0.39,0.784,0.706,0.631,0.883]]},{"loai":"mocnguoc","d":[["M",0.76,2],["L",0.76,0.28],["C",0.76,0.08,0.86,0,0.98,0],["C",1.02,0,1.06,0.2,1.06,0.5]]}]
        }
      ]
    },
    "đ": {
      "rong": 1.06,
      "vao": [0.62,0.86],
      "ra": [1.06,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.631,0.883],["C",0.479,1.061,0.252,1.033,0.124,0.821],["C",-0.004,0.61,0.016,0.294,0.169,0.117],["C",0.321,-0.061,0.548,-0.033,0.676,0.179],["C",0.804,0.39,0.784,0.706,0.631,0.883]]},{"loai":"mocnguoc","d":[["M",0.76,2],["L",0.76,0.28],["C",0.76,0.08,0.86,0,0.98,0],["C",1.02,0,1.06,0.2,1.06,0.5]]},{"loai":"ngang","dau":1,"d":[["M",0.54,1.5],["L",0.98,1.5]]}]
        }
      ]
    },
    "e": {
      "rong": 0.74,
      "vao": [0,0.21],
      "ra": [0.74,0.25],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghophai","d":[["M",0,0.21],["C",0.18,0.4,0.54,0.62,0.54,0.82],["C",0.54,0.94,0.46,1,0.36,1],["C",0.22,1,0.14,0.86,0.1,0.62],["C",0.06,0.38,0.14,0,0.38,0],["C",0.56,0,0.68,0.1,0.74,0.25]]}]
        }
      ]
    },
    "ê": {
      "rong": 0.74,
      "vao": [0,0.21],
      "ra": [0.74,0.25],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghophai","d":[["M",0,0.21],["C",0.18,0.4,0.54,0.62,0.54,0.82],["C",0.54,0.94,0.46,1,0.36,1],["C",0.22,1,0.14,0.86,0.1,0.62],["C",0.06,0.38,0.14,0,0.38,0],["C",0.56,0,0.68,0.1,0.74,0.25]]},{"loai":"mu","dau":1,"d":[["M",0.19,1.2],["L",0.36,1.42],["L",0.53,1.2]]}]
        }
      ]
    },
    "g": {
      "rong": 1.06,
      "vao": [0.62,0.86],
      "ra": [1.06,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.631,0.883],["C",0.479,1.061,0.252,1.033,0.124,0.821],["C",-0.004,0.61,0.016,0.294,0.169,0.117],["C",0.321,-0.061,0.548,-0.033,0.676,0.179],["C",0.804,0.39,0.784,0.706,0.631,0.883]]},{"loai":"khuyetduoi","d":[["M",0.76,1],["L",0.76,-1.15],["C",0.76,-1.4,0.68,-1.5,0.58,-1.5],["C",0.46,-1.5,0.4,-1.4,0.42,-1.2],["C",0.46,-0.75,0.7,0.057,1.06,0.5]]}]
        }
      ]
    },
    "h": {
      "rong": 0.96,
      "vao": [0,0.5],
      "ra": [0.96,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"khuyettren","d":[["M",0,0.5],["C",0.2,1.291,0.44,1.8,0.44,2.2],["C",0.44,2.42,0.36,2.5,0.27,2.5],["C",0.17,2.5,0.14,2.38,0.14,2.15],["L",0.14,0]]},{"loai":"mochaidau","lien":1,"d":[["M",0.14,0],["L",0.14,0.55],["C",0.16,0.85,0.29,1,0.42,1],["C",0.58,1,0.62,0.9,0.62,0.75],["L",0.62,0.28],["C",0.62,0.08,0.72,0,0.82,0],["C",0.9,0,0.96,0.2,0.96,0.5]]}]
        }
      ]
    },
    "i": {
      "rong": 0.62,
      "vao": [0,0.5],
      "ra": [0.62,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0,0.5],["C",0.1,0.62,0.2,0.8,0.28,1]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.28,1],["L",0.28,0.28],["C",0.28,0.08,0.38,0,0.5,0],["C",0.58,0,0.62,0.2,0.62,0.5]]},{"loai":"cham","dau":1,"d":[["M",0.28,1.4],["L",0.29,1.38]]}]
        }
      ]
    },
    "k": {
      "rong": 0.98,
      "vao": [0,0.5],
      "ra": [0.98,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"khuyettren","d":[["M",0,0.5],["C",0.2,1.291,0.44,1.8,0.44,2.2],["C",0.44,2.42,0.36,2.5,0.27,2.5],["C",0.17,2.5,0.14,2.38,0.14,2.15],["L",0.14,0]]},{"loai":"that","lien":1,"d":[["M",0.14,0],["L",0.14,0.52],["C",0.14,0.82,0.28,1,0.42,1],["C",0.56,1,0.62,0.88,0.56,0.72],["C",0.5,0.56,0.34,0.48,0.22,0.48],["C",0.16,0.48,0.14,0.51,0.14,0.56],["C",0.14,0.62,0.2,0.65,0.26,0.61],["C",0.41,0.51,0.62,0.44,0.62,0.22]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.62,0.22],["C",0.62,0.04,0.72,0,0.8,0],["C",0.9,0,0.96,0.2,0.98,0.5]]}]
        }
      ]
    },
    "l": {
      "rong": 0.56,
      "vao": [0,0.5],
      "ra": [0.56,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"khuyettren","d":[["M",0,0.5],["C",0.2,1.291,0.44,1.8,0.44,2.2],["C",0.44,2.42,0.36,2.5,0.27,2.5],["C",0.17,2.5,0.14,2.38,0.14,2.15],["L",0.14,0.28]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.14,0.28],["C",0.14,0.08,0.24,0,0.34,0],["C",0.44,0,0.56,0.2,0.56,0.5]]}]
        }
      ]
    },
    "m": {
      "rong": 1.5,
      "vao": [0,0.72],
      "ra": [1.5,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocxuoi","d":[["M",0,0.72],["C",0.05,0.92,0.13,1,0.21,1],["C",0.26,1,0.28,0.94,0.28,0.8],["L",0.28,0]]},{"loai":"mocxuoi","lien":1,"d":[["M",0.28,0],["L",0.28,0.55],["C",0.3,0.85,0.43,1,0.56,1],["C",0.68,1,0.72,0.9,0.72,0.75],["L",0.72,0]]},{"loai":"mochaidau","lien":1,"d":[["M",0.72,0],["L",0.72,0.55],["C",0.74,0.85,0.87,1,1,1],["C",1.12,1,1.16,0.9,1.16,0.75],["L",1.16,0.28],["C",1.16,0.08,1.26,0,1.36,0],["C",1.44,0,1.5,0.2,1.5,0.5]]}]
        }
      ]
    },
    "n": {
      "rong": 1.08,
      "vao": [0,0.72],
      "ra": [1.08,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocxuoi","d":[["M",0,0.72],["C",0.05,0.92,0.13,1,0.21,1],["C",0.26,1,0.28,0.94,0.28,0.8],["L",0.28,0]]},{"loai":"mochaidau","lien":1,"d":[["M",0.28,0],["L",0.28,0.55],["C",0.3,0.85,0.43,1,0.56,1],["C",0.7,1,0.74,0.9,0.74,0.75],["L",0.74,0.28],["C",0.74,0.08,0.84,0,0.94,0],["C",1.02,0,1.08,0.2,1.08,0.5]]}]
        }
      ]
    },
    "o": {
      "rong": 0.8,
      "vao": [0.62,0.86],
      "ra": [0.62,0.82],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.58,0.933],["C",0.441,1.045,0.265,1.015,0.15,0.86],["C",0.034,0.705,0.007,0.462,0.082,0.265],["C",0.158,0.068,0.318,-0.035,0.475,0.011],["C",0.632,0.057,0.748,0.243,0.759,0.465],["C",0.77,0.688,0.674,0.894,0.523,0.97],["C",0.6,0.95,0.66,0.86,0.58,0.8]]}]
        }
      ]
    },
    "ô": {
      "rong": 0.8,
      "vao": [0.62,0.86],
      "ra": [0.62,0.82],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.58,0.933],["C",0.441,1.045,0.265,1.015,0.15,0.86],["C",0.034,0.705,0.007,0.462,0.082,0.265],["C",0.158,0.068,0.318,-0.035,0.475,0.011],["C",0.632,0.057,0.748,0.243,0.759,0.465],["C",0.77,0.688,0.674,0.894,0.523,0.97],["C",0.6,0.95,0.66,0.86,0.58,0.8]]},{"loai":"mu","dau":1,"d":[["M",0.23,1.2],["L",0.4,1.42],["L",0.57,1.2]]}]
        }
      ]
    },
    "ơ": {
      "rong": 1,
      "vao": [0.62,0.86],
      "ra": [0.62,0.82],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.58,0.933],["C",0.441,1.045,0.265,1.015,0.15,0.86],["C",0.034,0.705,0.007,0.462,0.082,0.265],["C",0.158,0.068,0.318,-0.035,0.475,0.011],["C",0.632,0.057,0.748,0.243,0.759,0.465],["C",0.77,0.688,0.674,0.894,0.523,0.97],["C",0.6,0.95,0.66,0.86,0.58,0.8]]},{"loai":"rau","dau":1,"d":[["M",0.765,1.194],["C",0.955,1.154,0.955,0.904,0.655,0.854]]}]
        }
      ]
    },
    "p": {
      "rong": 1.08,
      "vao": [0,0.5],
      "ra": [1.08,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0,0.5],["C",0.1,0.62,0.2,0.8,0.28,1]]},{"loai":"so","lien":1,"d":[["M",0.28,1],["L",0.28,-1]]},{"loai":"mochaidau","lien":1,"d":[["M",0.28,-1],["L",0.28,0.55],["C",0.3,0.85,0.43,1,0.56,1],["C",0.7,1,0.74,0.9,0.74,0.75],["L",0.74,0.28],["C",0.74,0.08,0.84,0,0.94,0],["C",1.02,0,1.08,0.2,1.08,0.5]]}]
        }
      ]
    },
    "q": {
      "rong": 0.86,
      "vao": [0.62,0.86],
      "ra": [0.76,-1],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.631,0.883],["C",0.479,1.061,0.252,1.033,0.124,0.821],["C",-0.004,0.61,0.016,0.294,0.169,0.117],["C",0.321,-0.061,0.548,-0.033,0.676,0.179],["C",0.804,0.39,0.784,0.706,0.631,0.883]]},{"loai":"so","d":[["M",0.76,1],["L",0.76,-1]]}]
        }
      ]
    },
    "r": {
      "rong": 0.96,
      "vao": [0,0.5],
      "ra": [0.96,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0,0.5],["C",0.1,0.72,0.26,0.95,0.26,1.16]]},{"loai":"that","lien":1,"d":[["M",0.26,1.16],["C",0.26,1.22,0.22,1.25,0.175,1.25],["C",0.13,1.25,0.09,1.2,0.09,1.13],["C",0.09,1.04,0.18,1,0.34,1.02],["C",0.5,1.04,0.62,1.02,0.62,0.88]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.62,0.88],["L",0.62,0.28],["C",0.62,0.08,0.72,0,0.82,0],["C",0.9,0,0.96,0.2,0.96,0.5]]}]
        }
      ]
    },
    "s": {
      "rong": 0.74,
      "vao": [0,0],
      "ra": [0.24,0.26],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"xienphai","d":[["M",0,0],["C",0.08,0.34,0.26,0.9,0.26,1.16]]},{"loai":"that","lien":1,"d":[["M",0.26,1.16],["C",0.26,1.22,0.22,1.25,0.175,1.25],["C",0.13,1.25,0.09,1.2,0.09,1.13],["C",0.09,1.03,0.22,1.01,0.36,0.96]]},{"loai":"conghotrai","lien":1,"d":[["M",0.36,0.96],["C",0.64,0.86,0.72,0.5,0.64,0.22],["C",0.58,0.01,0.44,0,0.34,0],["C",0.2,0,0.12,0.08,0.14,0.18],["C",0.15,0.23,0.19,0.27,0.24,0.26]]}]
        }
      ]
    },
    "t": {
      "rong": 0.66,
      "vao": [0,0.5],
      "ra": [0.66,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0,0.5],["C",0.1,0.62,0.2,0.8,0.3,1]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.3,1],["L",0.3,1.5],["L",0.3,0.28],["C",0.3,0.08,0.4,0,0.52,0],["C",0.6,0,0.66,0.2,0.66,0.5]]},{"loai":"ngang","d":[["M",0.04,1],["L",0.58,1]]}]
        }
      ]
    },
    "u": {
      "rong": 1.2,
      "vao": [0,0.5],
      "ra": [1.2,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0,0.5],["C",0.1,0.62,0.2,0.8,0.28,1]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.28,1],["L",0.28,0.28],["C",0.28,0.08,0.38,0,0.5,0],["C",0.64,0,0.86,0.18,0.86,0.5]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.86,0.5],["L",0.86,1],["L",0.86,0.28],["C",0.86,0.08,0.96,0,1.08,0],["C",1.16,0,1.2,0.2,1.2,0.5]]}]
        }
      ]
    },
    "ư": {
      "rong": 1.2,
      "vao": [0,0.5],
      "ra": [1.2,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0,0.5],["C",0.1,0.62,0.2,0.8,0.28,1]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.28,1],["L",0.28,0.28],["C",0.28,0.08,0.38,0,0.5,0],["C",0.64,0,0.86,0.18,0.86,0.5]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.86,0.5],["L",0.86,1],["L",0.86,0.28],["C",0.86,0.08,0.96,0,1.08,0],["C",1.16,0,1.2,0.2,1.2,0.5]]},{"loai":"rau","dau":1,"d":[["M",0.97,1.26],["C",1.16,1.22,1.16,0.97,0.86,0.92]]}]
        }
      ]
    },
    "v": {
      "rong": 0.92,
      "vao": [0,0.72],
      "ra": [0.92,0.88],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mochaidau","d":[["M",0,0.72],["C",0.05,0.92,0.13,1,0.21,1],["C",0.26,1,0.28,0.94,0.28,0.8],["L",0.28,0.3],["C",0.28,0.08,0.4,0,0.5,0],["C",0.66,0,0.72,0.5,0.68,0.94]]},{"loai":"that","lien":1,"d":[["M",0.68,0.94],["C",0.64,1.04,0.54,0.98,0.6,0.9],["C",0.66,0.84,0.8,0.86,0.92,0.88]]}]
        }
      ]
    },
    "x": {
      "rong": 0.86,
      "vao": [0.04,0.84],
      "ra": [0.84,0.16],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghotrai","d":[["M",0.047,0.821],["C",0.101,0.982,0.189,1.042,0.268,0.97],["C",0.347,0.898,0.4,0.71,0.4,0.5],["C",0.4,0.29,0.347,0.102,0.268,0.03],["C",0.189,-0.042,0.101,0.018,0.047,0.179]]},{"loai":"conghophai","d":[["M",0.789,0.821],["C",0.729,0.982,0.632,1.042,0.545,0.97],["C",0.458,0.898,0.4,0.71,0.4,0.5],["C",0.4,0.29,0.458,0.102,0.545,0.03],["C",0.632,-0.042,0.729,0.018,0.789,0.179]]}]
        }
      ]
    },
    "y": {
      "rong": 1.16,
      "vao": [0,0.5],
      "ra": [1.16,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0,0.5],["C",0.1,0.62,0.2,0.8,0.28,1]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.28,1],["L",0.28,0.28],["C",0.28,0.08,0.38,0,0.5,0],["C",0.64,0,0.86,0.18,0.86,0.5]]},{"loai":"khuyetduoi","lien":1,"d":[["M",0.86,0.5],["L",0.86,1],["L",0.86,-1.15],["C",0.86,-1.4,0.78,-1.5,0.68,-1.5],["C",0.56,-1.5,0.5,-1.4,0.52,-1.2],["C",0.56,-0.75,0.8,0.057,1.16,0.5]]}]
        }
      ]
    },
    "A": {
      "rong": 2.3,
      "vao": [0.14,1],
      "ra": [2.26,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocnguoclen","d":[["M",0.14,1],["C",0,0.72,0.02,0,0.36,0],["C",0.62,0,0.84,0.55,1.06,1.35],["C",1.203,1.87,1.32,2.3,1.38,2.5]]},{"loai":"mocnguoc","lien":1,"d":[["M",1.38,2.5],["L",1.64,0.45],["C",1.679,0.143,1.76,0,1.92,0],["C",2.1,0,2.22,0.18,2.26,0.5]]},{"loai":"luonngang","d":[["M",0.56,0.98],["C",0.76,1.14,1.02,1.12,1.27,1],["C",1.52,0.88,1.78,0.88,1.98,1.04]]}]
        }
      ]
    },
    "Ă": {
      "rong": 2.3,
      "vao": [0.14,1],
      "ra": [2.26,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocnguoclen","d":[["M",0.14,1],["C",0,0.72,0.02,0,0.36,0],["C",0.62,0,0.84,0.55,1.06,1.35],["C",1.203,1.87,1.32,2.3,1.38,2.5]]},{"loai":"mocnguoc","lien":1,"d":[["M",1.38,2.5],["L",1.64,0.45],["C",1.679,0.143,1.76,0,1.92,0],["C",2.1,0,2.22,0.18,2.26,0.5]]},{"loai":"luonngang","d":[["M",0.56,0.98],["C",0.76,1.14,1.02,1.12,1.27,1],["C",1.52,0.88,1.78,0.88,1.98,1.04]]},{"loai":"trang","dau":1,"d":[["M",1.06,3],["C",1.13,2.52,1.63,2.52,1.7,3]]}]
        }
      ]
    },
    "Â": {
      "rong": 2.3,
      "vao": [0.14,1],
      "ra": [2.26,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocnguoclen","d":[["M",0.14,1],["C",0,0.72,0.02,0,0.36,0],["C",0.62,0,0.84,0.55,1.06,1.35],["C",1.203,1.87,1.32,2.3,1.38,2.5]]},{"loai":"mocnguoc","lien":1,"d":[["M",1.38,2.5],["L",1.64,0.45],["C",1.679,0.143,1.76,0,1.92,0],["C",2.1,0,2.22,0.18,2.26,0.5]]},{"loai":"luonngang","d":[["M",0.56,0.98],["C",0.76,1.14,1.02,1.12,1.27,1],["C",1.52,0.88,1.78,0.88,1.98,1.04]]},{"loai":"mu","dau":1,"d":[["M",1.06,2.65],["L",1.38,3.02],["L",1.7,2.65]]}]
        }
      ]
    },
    "B": {
      "rong": 2,
      "vao": [0.86,2.5],
      "ra": [0.92,0.52],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocnguoctrai","d":[["M",0.86,2.5],["C",0.76,2.15,0.74,1.15,0.68,0.48],["C",0.651,0.158,0.56,0,0.38,0],["C",0.2,0,0.08,0.1,0.08,0.28],["C",0.08,0.42,0.16,0.5,0.28,0.5]]},{"loai":"congtren","d":[["M",0.32,2],["C",0.42,2.38,0.74,2.5,1.08,2.5],["C",1.48,2.5,1.74,2.26,1.74,1.92],["C",1.74,1.52,1.36,1.24,0.94,1.31],["C",0.82,1.33,0.71,1.36,0.71,1.42],["C",0.71,1.52,0.92,1.54,1.12,1.42],["C",1.52,1.18,1.94,1.06,1.94,0.72],["C",1.94,0.28,1.66,0,1.26,0],["C",0.98,0,0.86,0.22,0.92,0.52]]}]
        }
      ]
    },
    "C": {
      "rong": 2,
      "vao": [1.06,2.5],
      "ra": [1.6,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congduoi","d":[["M",1.06,2.5],["C",1.06,2.16,1.18,1.9,1.36,1.9],["C",1.58,1.9,1.74,2.02,1.74,2.2],["C",1.74,2.38,1.58,2.5,1.36,2.5],["C",0.72,2.5,0.08,2.02,0.08,1.18],["C",0.08,0.44,0.46,0,1,0],["C",1.5,0,1.86,0.16,1.86,0.44],["C",1.86,0.68,1.7,0.72,1.6,0.5]]}]
        }
      ]
    },
    "D": {
      "rong": 2,
      "vao": [0.64,2.5],
      "ra": [0.74,2],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luondoc","d":[["M",0.64,2.5],["C",0.56,2.05,0.56,1,0.44,0.3],["C",0.398,0.055,0.34,0,0.22,0],["C",0.12,0,0.06,0.06,0.06,0.16],["C",0.06,0.28,0.16,0.36,0.32,0.32],["C",0.576,0.256,0.68,0,1,0],["C",1.56,0,1.94,0.54,1.94,1.25],["C",1.94,1.96,1.56,2.5,1.04,2.5],["C",0.64,2.5,0.32,2.42,0.32,2.22],["C",0.32,2.04,0.5,1.96,0.74,2]]}]
        }
      ]
    },
    "Đ": {
      "rong": 2,
      "vao": [0.64,2.5],
      "ra": [0.74,2],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luondoc","d":[["M",0.64,2.5],["C",0.56,2.05,0.56,1,0.44,0.3],["C",0.398,0.055,0.34,0,0.22,0],["C",0.12,0,0.06,0.06,0.06,0.16],["C",0.06,0.28,0.16,0.36,0.32,0.32],["C",0.576,0.256,0.68,0,1,0],["C",1.56,0,1.94,0.54,1.94,1.25],["C",1.94,1.96,1.56,2.5,1.04,2.5],["C",0.64,2.5,0.32,2.42,0.32,2.22],["C",0.32,2.04,0.5,1.96,0.74,2]]},{"loai":"ngang","dau":1,"d":[["M",0.12,1],["L",0.92,1]]}]
        }
      ]
    },
    "E": {
      "rong": 1.9,
      "vao": [0.94,2.5],
      "ra": [1.54,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congduoi","d":[["M",0.94,2.5],["C",0.94,2.22,1.08,2,1.28,2],["C",1.48,2,1.58,2.1,1.58,2.25],["C",1.58,2.4,1.44,2.5,1.26,2.5],["C",0.72,2.5,0.3,2.28,0.3,1.92],["C",0.3,1.56,0.52,1.24,0.88,1.24],["C",1,1.24,1.06,1.28,1.06,1.34],["C",1.06,1.4,1,1.44,0.9,1.44],["C",0.56,1.44,0.08,1.12,0.08,0.72],["C",0.08,0.24,0.42,0,0.92,0],["C",1.44,0,1.8,0.2,1.8,0.54],["C",1.8,0.8,1.62,0.82,1.54,0.5]]}]
        }
      ]
    },
    "Ê": {
      "rong": 1.9,
      "vao": [0.94,2.5],
      "ra": [1.54,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congduoi","d":[["M",0.94,2.5],["C",0.94,2.22,1.08,2,1.28,2],["C",1.48,2,1.58,2.1,1.58,2.25],["C",1.58,2.4,1.44,2.5,1.26,2.5],["C",0.72,2.5,0.3,2.28,0.3,1.92],["C",0.3,1.56,0.52,1.24,0.88,1.24],["C",1,1.24,1.06,1.28,1.06,1.34],["C",1.06,1.4,1,1.44,0.9,1.44],["C",0.56,1.44,0.08,1.12,0.08,0.72],["C",0.08,0.24,0.42,0,0.92,0],["C",1.44,0,1.8,0.2,1.8,0.54],["C",1.8,0.8,1.62,0.82,1.54,0.5]]},{"loai":"mu","dau":1,"d":[["M",0.68,2.65],["L",1,3.02],["L",1.32,2.65]]}]
        }
      ]
    },
    "G": {
      "rong": 2,
      "vao": [0.98,2.5],
      "ra": [1.96,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congduoi","d":[["M",0.98,2.5],["C",0.98,2.16,1.12,1.9,1.32,1.9],["C",1.54,1.9,1.66,2.04,1.66,2.2],["C",1.66,2.38,1.52,2.5,1.3,2.5],["C",0.6,2.5,0.08,2.02,0.08,1.18],["C",0.08,0.44,0.42,0,0.9,0],["C",1.32,0,1.54,0.36,1.54,1]]},{"loai":"khuyetduoi","lien":1,"d":[["M",1.54,1],["L",1.54,-1.1],["C",1.54,-1.38,1.44,-1.5,1.3,-1.5],["C",1.14,-1.5,1.06,-1.36,1.08,-1.14],["C",1.12,-0.7,1.551,0.178,1.96,0.5]]}]
        }
      ]
    },
    "H": {
      "rong": 2.35,
      "vao": [0.18,2],
      "ra": [2.26,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.18,2],["C",0.06,2.16,0.14,2.46,0.36,2.46],["C",0.56,2.46,0.72,2.3,0.94,2.5]]},{"loai":"khuyetduoi","lien":1,"d":[["M",0.94,2.5],["C",0.84,2.08,0.72,1.12,0.62,0.46],["C",0.57,0.13,0.48,0,0.34,0],["C",0.18,0,0.08,0.08,0.08,0.22],["C",0.08,0.34,0.2,0.4,0.38,0.54],["C",0.65,0.75,0.9,0.9,1.14,1.08],["C",1.5,1.35,1.9,1.72,1.9,2.2],["C",1.9,2.4,1.82,2.5,1.72,2.5],["C",1.6,2.5,1.56,2.38,1.56,2.16],["L",1.56,0.44],["C",1.56,0.14,1.68,0,1.88,0],["C",2.1,0,2.22,0.18,2.26,0.5]]},{"loai":"so","d":[["M",1.14,1.48],["L",1.14,0.55]]}]
        }
      ]
    },
    "I": {
      "rong": 1.1,
      "vao": [0.18,2],
      "ra": [0.36,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.18,2],["C",0.06,2.16,0.14,2.46,0.36,2.46],["C",0.56,2.46,0.72,2.3,0.94,2.5]]},{"loai":"mocnguoctrai","lien":1,"d":[["M",0.94,2.5],["C",0.84,2.15,0.82,1.15,0.76,0.48],["C",0.731,0.158,0.64,0,0.46,0],["C",0.28,0,0.16,0.1,0.16,0.28],["C",0.16,0.42,0.24,0.5,0.36,0.5]]}]
        }
      ]
    },
    "K": {
      "rong": 2.15,
      "vao": [0.18,2],
      "ra": [2.1,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.18,2],["C",0.06,2.16,0.14,2.46,0.36,2.46],["C",0.56,2.46,0.72,2.3,0.94,2.5]]},{"loai":"mocnguoctrai","lien":1,"d":[["M",0.94,2.5],["C",0.84,2.15,0.82,1.15,0.76,0.48],["C",0.731,0.158,0.64,0,0.46,0],["C",0.28,0,0.16,0.1,0.16,0.28],["C",0.16,0.42,0.24,0.5,0.36,0.5]]},{"loai":"mocxuoi","d":[["M",1.98,2],["C",2.02,2.32,1.9,2.5,1.72,2.5],["C",1.5,2.5,1.38,1.16,1.02,1.22],["C",0.9,1.24,0.76,1.26,0.76,1.32],["C",0.76,1.4,0.92,1.44,1.12,1.34],["C",1.4,1.2,1.5,0.88,1.5,0.44],["C",1.5,0.14,1.62,0,1.78,0],["C",1.96,0,2.06,0.18,2.1,0.5]]}]
        }
      ]
    },
    "L": {
      "rong": 2.15,
      "vao": [0.9,2.5],
      "ra": [2.1,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congduoi","d":[["M",0.9,2.5],["C",0.9,2.18,1.04,1.92,1.24,1.92],["C",1.46,1.92,1.62,2.04,1.62,2.22],["C",1.62,2.4,1.46,2.5,1.22,2.5],["C",0.84,2.5,0.66,2.2,0.66,1.72],["C",0.66,1.24,0.54,0.72,0.44,0.34],["C",0.37,0.074,0.34,0,0.22,0],["C",0.12,0,0.06,0.06,0.06,0.16],["C",0.06,0.28,0.18,0.38,0.34,0.34],["C",0.692,0.252,0.86,0,1.18,0],["C",1.56,0,1.84,0.18,2.1,0.5]]}]
        }
      ]
    },
    "M": {
      "rong": 2.8,
      "vao": [0.04,0.5],
      "ra": [2.76,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocnguoclen","d":[["M",0.04,0.5],["C",0.02,0.18,0.12,0,0.3,0],["C",0.52,0,0.67,0.65,0.8,1.45],["C",0.885,1.97,0.94,2.3,0.98,2.5]]},{"loai":"luondoc","lien":1,"d":[["M",0.98,2.5],["C",1.06,1.8,1.08,0.8,1,0]]},{"loai":"xienphai","lien":1,"d":[["M",1,0],["C",1.26,0.55,1.76,1.95,2.02,2.5]]},{"loai":"mocnguoc","lien":1,"d":[["M",2.02,2.5],["L",2.04,0.44],["C",2.043,0.131,2.16,0,2.36,0],["C",2.58,0,2.7,0.18,2.76,0.5]]}]
        }
      ]
    },
    "N": {
      "rong": 2.35,
      "vao": [0.04,0.5],
      "ra": [2.34,2],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocnguoclen","d":[["M",0.04,0.5],["C",0.02,0.18,0.12,0,0.3,0],["C",0.52,0,0.68,0.65,0.82,1.45],["C",0.911,1.97,0.97,2.32,1,2.5]]},{"loai":"xientrai","lien":1,"d":[["M",1,2.5],["L",1.62,0]]},{"loai":"mocxuoiphai","lien":1,"d":[["M",1.62,0],["C",1.7,0.65,1.84,1.55,1.92,2.1],["C",1.964,2.403,2.04,2.5,2.14,2.5],["C",2.26,2.5,2.36,2.32,2.34,2]]}]
        }
      ]
    },
    "O": {
      "rong": 2,
      "vao": [1,2.5],
      "ra": [1.18,1.62],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",1,2.5],["C",0.481,2.5,0.06,1.94,0.06,1.25],["C",0.06,0.56,0.481,0,1,0],["C",1.519,0,1.94,0.56,1.94,1.25],["C",1.94,1.94,1.54,2.46,1.04,2.46],["C",0.74,2.46,0.62,2.18,0.68,1.82],["C",0.728,1.532,0.94,1.44,1.18,1.62]]}]
        }
      ]
    },
    "Ô": {
      "rong": 2,
      "vao": [1,2.5],
      "ra": [1.18,1.62],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",1,2.5],["C",0.481,2.5,0.06,1.94,0.06,1.25],["C",0.06,0.56,0.481,0,1,0],["C",1.519,0,1.94,0.56,1.94,1.25],["C",1.94,1.94,1.54,2.46,1.04,2.46],["C",0.74,2.46,0.62,2.18,0.68,1.82],["C",0.728,1.532,0.94,1.44,1.18,1.62]]},{"loai":"mu","dau":1,"d":[["M",0.68,2.65],["L",1,3.02],["L",1.32,2.65]]}]
        }
      ]
    },
    "Ơ": {
      "rong": 2.2,
      "vao": [1,2.5],
      "ra": [1.18,1.62],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",1,2.5],["C",0.481,2.5,0.06,1.94,0.06,1.25],["C",0.06,0.56,0.481,0,1,0],["C",1.519,0,1.94,0.56,1.94,1.25],["C",1.94,1.94,1.54,2.46,1.04,2.46],["C",0.74,2.46,0.62,2.18,0.68,1.82],["C",0.728,1.532,0.94,1.44,1.18,1.62]]},{"loai":"rau","dau":1,"d":[["M",1.92,2.54],["C",2.14,2.48,2.12,2.18,1.66,2.14]]}]
        }
      ]
    },
    "P": {
      "rong": 1.9,
      "vao": [0.86,2.5],
      "ra": [0.88,1.35],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocnguoctrai","d":[["M",0.86,2.5],["C",0.76,2.15,0.74,1.15,0.68,0.48],["C",0.651,0.158,0.56,0,0.38,0],["C",0.2,0,0.08,0.1,0.08,0.28],["C",0.08,0.42,0.16,0.5,0.28,0.5]]},{"loai":"congtren","d":[["M",0.32,2],["C",0.42,2.38,0.76,2.5,1.12,2.5],["C",1.56,2.5,1.84,2.26,1.84,1.88],["C",1.84,1.48,1.46,1.28,0.88,1.35]]}]
        }
      ]
    },
    "Q": {
      "rong": 2.25,
      "vao": [1,2.5],
      "ra": [2.2,0.54],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",1,2.5],["C",0.481,2.5,0.06,1.94,0.06,1.25],["C",0.06,0.56,0.481,0,1,0],["C",1.519,0,1.94,0.56,1.94,1.25],["C",1.94,1.94,1.54,2.46,1.04,2.46],["C",0.74,2.46,0.62,2.18,0.68,1.82],["C",0.728,1.532,0.94,1.44,1.18,1.62]]},{"loai":"luonngang","d":[["M",0.62,0.36],["C",0.78,0.6,1.04,0.56,1.28,0.32],["C",1.43,0.17,1.54,0,1.68,0],["C",1.86,0,2.03,0.25,2.2,0.54]]}]
        }
      ]
    },
    "R": {
      "rong": 2.2,
      "vao": [0.86,2.5],
      "ra": [2.16,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mocnguoctrai","d":[["M",0.86,2.5],["C",0.76,2.15,0.74,1.15,0.68,0.48],["C",0.651,0.158,0.56,0,0.38,0],["C",0.2,0,0.08,0.1,0.08,0.28],["C",0.08,0.42,0.16,0.5,0.28,0.5]]},{"loai":"congtren","d":[["M",0.32,2],["C",0.42,2.38,0.74,2.5,1.08,2.5],["C",1.48,2.5,1.74,2.26,1.74,1.92],["C",1.74,1.52,1.36,1.24,0.94,1.31],["C",0.82,1.33,0.71,1.36,0.71,1.42],["C",0.71,1.52,0.92,1.54,1.12,1.42],["C",1.47,1.21,1.6,0.92,1.6,0.44],["C",1.6,0.14,1.7,0,1.86,0],["C",2.04,0,2.14,0.18,2.16,0.5]]}]
        }
      ]
    },
    "S": {
      "rong": 1.7,
      "vao": [0.82,2.5],
      "ra": [0.5,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congduoi","d":[["M",0.82,2.5],["C",0.82,2.2,0.92,1.96,1.08,1.96],["C",1.26,1.96,1.38,2.08,1.38,2.24],["C",1.38,2.4,1.26,2.5,1.08,2.5],["C",0.68,2.5,0.44,2.26,0.44,1.92],["C",0.44,1.54,0.76,1.42,1.06,1.28],["C",1.39,1.126,1.58,0.96,1.58,0.68],["C",1.58,0.22,1.26,0,0.82,0],["C",0.36,0,0.1,0.14,0.1,0.36],["C",0.1,0.56,0.3,0.62,0.5,0.5]]}]
        }
      ]
    },
    "T": {
      "rong": 2,
      "vao": [0.28,1.94],
      "ra": [1.58,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.28,1.94],["C",0.08,2.08,0.12,2.42,0.44,2.46],["C",0.68,2.49,0.92,2.3,1.2,2.3],["C",1.3,2.3,1.36,2.34,1.36,2.4],["C",1.36,2.46,1.3,2.5,1.2,2.5],["C",0.76,2.5,0.16,1.72,0.16,0.92],["C",0.16,0.34,0.48,0,0.98,0],["C",1.48,0,1.84,0.16,1.84,0.44],["C",1.84,0.68,1.68,0.72,1.58,0.5]]}]
        }
      ]
    },
    "U": {
      "rong": 2.25,
      "vao": [0.24,2],
      "ra": [2.2,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mochaidauhoa","d":[["M",0.24,2],["C",0.1,2.04,0.06,2.14,0.06,2.26],["C",0.06,2.42,0.2,2.5,0.38,2.5],["C",0.58,2.5,0.68,2.36,0.68,2.14],["L",0.68,0.48],["C",0.68,0.16,0.86,0,1.16,0],["C",1.48,0,1.66,0.28,1.66,0.75]]},{"loai":"mocnguoc","lien":1,"d":[["M",1.66,0.75],["L",1.66,2.5],["L",1.66,0.44],["C",1.66,0.14,1.76,0,1.92,0],["C",2.1,0,2.18,0.18,2.2,0.5]]}]
        }
      ]
    },
    "Ư": {
      "rong": 2.25,
      "vao": [0.24,2],
      "ra": [2.2,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mochaidauhoa","d":[["M",0.24,2],["C",0.1,2.04,0.06,2.14,0.06,2.26],["C",0.06,2.42,0.2,2.5,0.38,2.5],["C",0.58,2.5,0.68,2.36,0.68,2.14],["L",0.68,0.48],["C",0.68,0.16,0.86,0,1.16,0],["C",1.48,0,1.66,0.28,1.66,0.75]]},{"loai":"mocnguoc","lien":1,"d":[["M",1.66,0.75],["L",1.66,2.5],["L",1.66,0.44],["C",1.66,0.14,1.76,0,1.92,0],["C",2.1,0,2.18,0.18,2.2,0.5]]},{"loai":"rau","dau":1,"d":[["M",1.98,2.54],["C",2.16,2.5,2.12,2.28,1.66,2.32]]}]
        }
      ]
    },
    "V": {
      "rong": 2.1,
      "vao": [0.18,2],
      "ra": [2.06,2],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.18,2],["C",0.06,2.16,0.14,2.46,0.36,2.46],["C",0.56,2.46,0.72,2.3,0.94,2.5]]},{"loai":"luondoc","lien":1,"d":[["M",0.94,2.5],["C",0.84,1.95,1.06,0.7,1.02,0]]},{"loai":"mocxuoiphai","lien":1,"d":[["M",1.02,0],["C",1.26,0.35,1.5,1.35,1.66,2.1],["C",1.724,2.4,1.78,2.5,1.88,2.5],["C",2,2.5,2.08,2.32,2.06,2]]}]
        }
      ]
    },
    "X": {
      "rong": 2.15,
      "vao": [0.16,2],
      "ra": [1.98,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mochaidauhoa","d":[["M",0.16,2],["C",0.18,2.34,0.34,2.5,0.56,2.5],["C",0.84,2.5,0.96,1.98,0.94,1.3],["C",0.924,0.756,0.76,0,0.44,0],["C",0.28,0,0.18,0.06,0.24,0.14],["C",0.48,0.46,0.78,0.87,1.06,1.25],["C",1.34,1.63,1.64,2.04,1.88,2.36],["C",1.94,2.44,1.84,2.5,1.68,2.5],["C",1.36,2.5,1.16,1.9,1.18,1.2],["C",1.196,0.64,1.32,0,1.58,0],["C",1.82,0,1.98,0.2,1.98,0.5]]}]
        }
      ]
    },
    "Y": {
      "rong": 2.15,
      "vao": [0.24,2],
      "ra": [2.08,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"mochaidauhoa","d":[["M",0.24,2],["C",0.1,2.04,0.06,2.14,0.06,2.26],["C",0.06,2.42,0.2,2.5,0.38,2.5],["C",0.58,2.5,0.68,2.36,0.68,2.14],["L",0.68,0.48],["C",0.68,0.16,0.86,0,1.16,0],["C",1.48,0,1.66,0.28,1.66,0.75]]},{"loai":"khuyetduoi","lien":1,"d":[["M",1.66,0.75],["L",1.66,2.5],["L",1.66,-1.1],["C",1.66,-1.38,1.56,-1.5,1.42,-1.5],["C",1.26,-1.5,1.18,-1.36,1.2,-1.14],["C",1.24,-0.7,1.671,0.178,2.08,0.5]]}]
        }
      ]
    },
    "f": {
      "rong": 0.64,
      "vao": [0,0.5],
      "ra": [0.64,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"khuyettren","d":[["M",0,0.5],["C",0.2,1.291,0.44,1.8,0.44,2.2],["C",0.44,2.42,0.36,2.5,0.27,2.5],["C",0.17,2.5,0.14,2.38,0.14,2.15],["L",0.14,0]]},{"loai":"khuyetduoi","lien":1,"d":[["M",0.14,0],["L",0.14,-1.15],["C",0.14,-1.38,0.17,-1.5,0.27,-1.5],["C",0.36,-1.5,0.44,-1.42,0.44,-1.2],["C",0.44,-0.8,0.34,-0.3,0.14,0]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.14,0],["C",0.26,0,0.48,0.18,0.64,0.5]]}]
        }
      ]
    },
    "j": {
      "rong": 0.66,
      "vao": [0.08,0.5],
      "ra": [0.66,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0.08,0.5],["C",0.18,0.62,0.28,0.8,0.36,1]]},{"loai":"khuyetduoi","lien":1,"d":[["M",0.36,1],["L",0.36,-1.15],["C",0.36,-1.4,0.28,-1.5,0.18,-1.5],["C",0.06,-1.5,0,-1.4,0.02,-1.2],["C",0.06,-0.75,0.3,0.057,0.66,0.5]]},{"loai":"cham","dau":1,"d":[["M",0.36,1.4],["L",0.37,1.38]]}]
        }
      ]
    },
    "w": {
      "rong": 1.5,
      "vao": [0,0.5],
      "ra": [1.5,0.88],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"hat","d":[["M",0,0.5],["C",0.1,0.62,0.2,0.8,0.28,1]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.28,1],["L",0.28,0.28],["C",0.28,0.08,0.37,0,0.49,0],["C",0.62,0,0.8,0.18,0.8,0.5]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.8,0.5],["L",0.8,1],["L",0.8,0.3],["C",0.8,0.08,0.92,0,1.03,0],["C",1.22,0,1.3,0.5,1.26,0.94]]},{"loai":"that","lien":1,"d":[["M",1.26,0.94],["C",1.22,1.04,1.12,0.98,1.18,0.9],["C",1.24,0.84,1.38,0.86,1.5,0.88]]}]
        }
      ]
    },
    "z": {
      "rong": 0.84,
      "vao": [0.02,0.8],
      "ra": [0.84,0.42],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.02,0.8],["C",0.05,0.94,0.13,1,0.24,1],["C",0.4,1,0.56,0.98,0.68,1]]},{"loai":"xienphai","lien":1,"d":[["M",0.68,1],["L",0.08,0]]},{"loai":"mocnguoc","lien":1,"d":[["M",0.08,0],["L",0.62,0],["C",0.72,0,0.8,0.14,0.84,0.42]]}]
        }
      ]
    },
    "F": {
      "rong": 1.9,
      "vao": [0.22,2],
      "ra": [1.54,1.28],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.22,2],["C",0.08,2.18,0.16,2.48,0.42,2.48],["C",0.62,2.48,0.72,2.4,0.86,2.4],["C",1.16,2.4,1.48,2.5,1.84,2.5]]},{"loai":"mocnguoctrai","d":[["M",0.86,2.4],["C",0.77,2.08,0.74,1.15,0.68,0.48],["C",0.651,0.158,0.56,0,0.38,0],["C",0.2,0,0.08,0.1,0.08,0.28],["C",0.08,0.42,0.16,0.5,0.28,0.5]]},{"loai":"luonngang","d":[["M",0.48,1.22],["C",0.68,1.32,0.88,1.3,1.04,1.25],["C",1.2,1.2,1.38,1.2,1.54,1.28]]}]
        }
      ]
    },
    "J": {
      "rong": 1.4,
      "vao": [0.18,2],
      "ra": [1.36,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.18,2],["C",0.06,2.16,0.14,2.46,0.36,2.46],["C",0.56,2.46,0.72,2.3,0.94,2.5]]},{"loai":"khuyetduoi","lien":1,"d":[["M",0.94,2.5],["L",0.94,-1.1],["C",0.94,-1.38,0.84,-1.5,0.7,-1.5],["C",0.54,-1.5,0.46,-1.36,0.48,-1.14],["C",0.52,-0.7,0.951,0.178,1.36,0.5]]}]
        }
      ]
    },
    "W": {
      "rong": 2.8,
      "vao": [0.16,2],
      "ra": [2.74,2],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.16,2],["C",0.05,2.16,0.12,2.46,0.32,2.46],["C",0.5,2.46,0.64,2.3,0.84,2.5]]},{"loai":"luondoc","lien":1,"d":[["M",0.84,2.5],["C",0.76,1.95,0.98,0.7,0.96,0]]},{"loai":"xienphai","lien":1,"d":[["M",0.96,0],["C",1.16,0.45,1.44,1.75,1.62,2.5]]},{"loai":"luondoc","lien":1,"d":[["M",1.62,2.5],["C",1.56,1.95,1.8,0.7,1.78,0]]},{"loai":"mocxuoiphai","lien":1,"d":[["M",1.78,0],["C",2,0.35,2.22,1.35,2.36,2.1],["C",2.416,2.4,2.46,2.5,2.56,2.5],["C",2.68,2.5,2.76,2.32,2.74,2]]}]
        }
      ]
    },
    "Z": {
      "rong": 2,
      "vao": [0.24,2],
      "ra": [1.94,0.5],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.24,2],["C",0.1,2.16,0.16,2.48,0.46,2.48],["C",0.78,2.48,1.06,2.34,1.38,2.38],["C",1.54,2.4,1.66,2.45,1.74,2.5]]},{"loai":"xienphai","lien":1,"d":[["M",1.74,2.5],["C",1.26,1.72,0.66,0.78,0.18,0]]},{"loai":"luonngang","lien":1,"d":[["M",0.18,0],["C",0.42,0.18,0.72,0.18,1.02,0.08],["C",1.2,0.02,1.3,0,1.42,0],["C",1.66,0,1.82,0.2,1.94,0.5]]}]
        }
      ]
    },
    ".": {
      "rong": 0.16,
      "vao": [0.08,0.05],
      "ra": [0.09,0.03],
      "cach": [{"ten":"Cách 1","net":[{"loai":"cham","d":[["M",0.08,0.05],["L",0.09,0.03]]}]}]
    },
    ",": {
      "rong": 0.2,
      "vao": [0.14,0.06],
      "ra": [0.04,-0.3],
      "cach": [{"ten":"Cách 1","net":[{"loai":"conghotrai","d":[["M",0.14,0.06],["C",0.15,-0.06,0.11,-0.2,0.04,-0.3]]}]}]
    },
    ";": {
      "rong": 0.2,
      "vao": [0.13,0.75],
      "ra": [0.04,-0.3],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"cham","d":[["M",0.13,0.75],["L",0.14,0.73]]},{"loai":"conghotrai","d":[["M",0.14,0.06],["C",0.15,-0.06,0.11,-0.2,0.04,-0.3]]}]
        }
      ]
    },
    ":": {
      "rong": 0.16,
      "vao": [0.08,0.75],
      "ra": [0.09,0.03],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"cham","d":[["M",0.08,0.75],["L",0.09,0.73]]},{"loai":"cham","d":[["M",0.08,0.05],["L",0.09,0.03]]}]
        }
      ]
    },
    "!": {
      "rong": 0.18,
      "vao": [0.09,2],
      "ra": [0.1,0.03],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"so","d":[["M",0.09,2],["L",0.09,0.44]]},{"loai":"cham","d":[["M",0.09,0.05],["L",0.1,0.03]]}]
        }
      ]
    },
    "?": {
      "rong": 0.96,
      "vao": [0.08,1.56],
      "ra": [0.47,0.03],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghotrai","d":[["M",0.08,1.56],["C",0.08,1.84,0.24,2,0.48,2],["C",0.72,2,0.88,1.82,0.88,1.54],["C",0.88,1.18,0.46,1.1,0.46,0.76],["L",0.46,0.44]]},{"loai":"cham","d":[["M",0.46,0.05],["L",0.47,0.03]]}]
        }
      ]
    },
    "-": {
      "rong": 0.64,
      "vao": [0.04,0.5],
      "ra": [0.6,0.5],
      "cach": [{"ten":"Cách 1","net":[{"loai":"ngang","d":[["M",0.04,0.5],["L",0.6,0.5]]}]}]
    },
    "–": {
      "rong": 1.08,
      "vao": [0.04,0.5],
      "ra": [1.04,0.5],
      "cach": [{"ten":"Cách 1","net":[{"loai":"ngang","d":[["M",0.04,0.5],["L",1.04,0.5]]}]}]
    },
    "—": {
      "rong": 1.76,
      "vao": [0.04,0.5],
      "ra": [1.72,0.5],
      "cach": [{"ten":"Cách 1","net":[{"loai":"ngang","d":[["M",0.04,0.5],["L",1.72,0.5]]}]}]
    },
    "(": {
      "rong": 0.54,
      "vao": [0.48,2.2],
      "ra": [0.48,-0.4],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghophai","d":[["M",0.48,2.2],["C",0.2,1.84,0.08,1.38,0.08,0.9],["C",0.08,0.42,0.2,-0.04,0.48,-0.4]]}]
        }
      ]
    },
    ")": {
      "rong": 0.54,
      "vao": [0.06,2.2],
      "ra": [0.06,-0.4],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghotrai","d":[["M",0.06,2.2],["C",0.34,1.84,0.46,1.38,0.46,0.9],["C",0.46,0.42,0.34,-0.04,0.06,-0.4]]}]
        }
      ]
    },
    "[": {
      "rong": 0.56,
      "vao": [0.5,2.2],
      "ra": [0.5,-0.4],
      "cach": [{"ten":"Cách 1","net":[{"loai":"so","d":[["M",0.5,2.2],["L",0.1,2.2],["L",0.1,-0.4],["L",0.5,-0.4]]}]}]
    },
    "]": {
      "rong": 0.56,
      "vao": [0.06,2.2],
      "ra": [0.06,-0.4],
      "cach": [{"ten":"Cách 1","net":[{"loai":"so","d":[["M",0.06,2.2],["L",0.46,2.2],["L",0.46,-0.4],["L",0.06,-0.4]]}]}]
    },
    "\"": {
      "rong": 0.48,
      "vao": [0.1,2.48],
      "ra": [0.38,2.02],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"so","d":[["M",0.1,2.48],["L",0.1,2.02]]},{"loai":"so","d":[["M",0.38,2.48],["L",0.38,2.02]]}]
        }
      ]
    },
    "'": {
      "rong": 0.2,
      "vao": [0.1,2.48],
      "ra": [0.1,2.02],
      "cach": [{"ten":"Cách 1","net":[{"loai":"so","d":[["M",0.1,2.48],["L",0.1,2.02]]}]}]
    },
    "“": {
      "rong": 0.56,
      "vao": [0.22,2.5],
      "ra": [0.4,2.02],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghophai","d":[["M",0.22,2.5],["C",0.08,2.38,0.04,2.16,0.12,2.02]]},{"loai":"conghophai","d":[["M",0.5,2.5],["C",0.36,2.38,0.32,2.16,0.4,2.02]]}]
        }
      ]
    },
    "”": {
      "rong": 0.56,
      "vao": [0.14,2.48],
      "ra": [0.32,2],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghotrai","d":[["M",0.14,2.48],["C",0.22,2.34,0.18,2.12,0.04,2]]},{"loai":"conghotrai","d":[["M",0.42,2.48],["C",0.5,2.34,0.46,2.12,0.32,2]]}]
        }
      ]
    },
    "‘": {
      "rong": 0.28,
      "vao": [0.22,2.5],
      "ra": [0.12,2.02],
      "cach": [{"ten":"Cách 1","net":[{"loai":"conghophai","d":[["M",0.22,2.5],["C",0.08,2.38,0.04,2.16,0.12,2.02]]}]}]
    },
    "’": {
      "rong": 0.28,
      "vao": [0.14,2.48],
      "ra": [0.04,2],
      "cach": [{"ten":"Cách 1","net":[{"loai":"conghotrai","d":[["M",0.14,2.48],["C",0.22,2.34,0.18,2.12,0.04,2]]}]}]
    },
    "…": {
      "rong": 0.9,
      "vao": [0.08,0.05],
      "ra": [0.81,0.03],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"cham","d":[["M",0.08,0.05],["L",0.09,0.03]]},{"loai":"cham","d":[["M",0.44,0.05],["L",0.45,0.03]]},{"loai":"cham","d":[["M",0.8,0.05],["L",0.81,0.03]]}]
        }
      ]
    },
    "/": {
      "rong": 0.9,
      "vao": [0.84,2.2],
      "ra": [0.06,-0.3],
      "cach": [{"ten":"Cách 1","net":[{"loai":"xienphai","d":[["M",0.84,2.2],["L",0.06,-0.3]]}]}]
    },
    "\\": {
      "rong": 0.9,
      "vao": [0.06,2.2],
      "ra": [0.84,-0.3],
      "cach": [{"ten":"Cách 1","net":[{"loai":"xientrai","d":[["M",0.06,2.2],["L",0.84,-0.3]]}]}]
    },
    "&": {
      "rong": 1.5,
      "vao": [1.38,0],
      "ra": [1.42,1.04],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",1.38,0],["C",1.06,0.42,0.36,1.24,0.36,1.64],["C",0.36,1.88,0.48,2,0.66,2],["C",0.84,2,0.96,1.88,0.96,1.66],["C",0.96,1.32,0.08,1.06,0.08,0.54],["C",0.08,0.18,0.3,0,0.6,0],["C",0.94,0,1.18,0.52,1.42,1.04]]}]
        }
      ]
    },
    "@": {
      "rong": 1.76,
      "vao": [0.94,1.176],
      "ra": [1.5,0.18],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.94,1.176],["C",0.822,1.304,0.645,1.284,0.546,1.131],["C",0.446,0.979,0.462,0.752,0.58,0.624],["C",0.698,0.496,0.875,0.516,0.974,0.669],["C",1.074,0.821,1.058,1.048,0.94,1.176]]},{"loai":"conghophai","d":[["M",1.04,1.26],["L",1.04,0.74],["C",1.04,0.56,1.16,0.5,1.32,0.5],["C",1.56,0.5,1.7,0.72,1.7,0.98],["C",1.7,1.48,1.36,1.8,0.88,1.8],["C",0.4,1.8,0.06,1.42,0.06,0.9],["C",0.06,0.38,0.42,0,0.9,0],["C",1.16,0,1.36,0.06,1.5,0.18]]}]
        }
      ]
    },
    "#": {
      "rong": 1.32,
      "vao": [0.52,2],
      "ra": [1.2,0.66],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"xienphai","d":[["M",0.52,2],["L",0.28,0]]},{"loai":"xienphai","d":[["M",1.04,2],["L",0.8,0]]},{"loai":"ngang","d":[["M",0.12,1.34],["L",1.26,1.34]]},{"loai":"ngang","d":[["M",0.06,0.66],["L",1.2,0.66]]}]
        }
      ]
    },
    "%": {
      "rong": 1.48,
      "vao": [0.44,1.952],
      "ra": [1.28,0.672],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"congkin","d":[["M",0.44,1.952],["C",0.325,2.051,0.178,1.992,0.112,1.82],["C",0.046,1.648,0.085,1.428,0.2,1.328],["C",0.315,1.229,0.462,1.288,0.528,1.46],["C",0.594,1.632,0.555,1.852,0.44,1.952]]},{"loai":"xienphai","d":[["M",1.24,2],["L",0.24,0]]},{"loai":"congkin","d":[["M",1.28,0.672],["C",1.165,0.771,1.018,0.712,0.952,0.54],["C",0.886,0.368,0.925,0.148,1.04,0.048],["C",1.155,-0.051,1.302,0.008,1.368,0.18],["C",1.434,0.352,1.395,0.572,1.28,0.672]]}]
        }
      ]
    },
    "+": {
      "rong": 1.08,
      "vao": [0.06,0.9],
      "ra": [0.54,0.42],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"ngang","d":[["M",0.06,0.9],["L",1.02,0.9]]},{"loai":"so","d":[["M",0.54,1.38],["L",0.54,0.42]]}]
        }
      ]
    },
    "=": {
      "rong": 1.08,
      "vao": [0.06,1.12],
      "ra": [1.02,0.68],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"ngang","d":[["M",0.06,1.12],["L",1.02,1.12]]},{"loai":"ngang","d":[["M",0.06,0.68],["L",1.02,0.68]]}]
        }
      ]
    },
    "*": {
      "rong": 0.88,
      "vao": [0.44,2.1],
      "ra": [0.111,1.53],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"so","d":[["M",0.44,2.1],["L",0.44,1.34]]},{"loai":"xientrai","d":[["M",0.111,1.91],["L",0.769,1.53]]},{"loai":"xienphai","d":[["M",0.769,1.91],["L",0.111,1.53]]}]
        }
      ]
    },
    "<": {
      "rong": 1.04,
      "vao": [0.96,1.38],
      "ra": [0.96,0.42],
      "cach": [{"ten":"Cách 1","net":[{"loai":"xienphai","d":[["M",0.96,1.38],["L",0.08,0.9],["L",0.96,0.42]]}]}]
    },
    ">": {
      "rong": 1.04,
      "vao": [0.08,1.38],
      "ra": [0.08,0.42],
      "cach": [{"ten":"Cách 1","net":[{"loai":"xientrai","d":[["M",0.08,1.38],["L",0.96,0.9],["L",0.08,0.42]]}]}]
    },
    "_": {
      "rong": 1.08,
      "vao": [0.02,-0.25],
      "ra": [1.06,-0.25],
      "cach": [{"ten":"Cách 1","net":[{"loai":"ngang","d":[["M",0.02,-0.25],["L",1.06,-0.25]]}]}]
    },
    "~": {
      "rong": 1.08,
      "vao": [0.06,0.84],
      "ra": [1.02,0.96],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"luonngang","d":[["M",0.06,0.84],["C",0.18,1.08,0.38,1.08,0.54,0.9],["C",0.7,0.72,0.9,0.72,1.02,0.96]]}]
        }
      ]
    },
    "^": {
      "rong": 0.92,
      "vao": [0.08,1.48],
      "ra": [0.84,1.48],
      "cach": [{"ten":"Cách 1","net":[{"loai":"mu","d":[["M",0.08,1.48],["L",0.46,2],["L",0.84,1.48]]}]}]
    },
    "|": {
      "rong": 0.2,
      "vao": [0.1,2.2],
      "ra": [0.1,-0.4],
      "cach": [{"ten":"Cách 1","net":[{"loai":"so","d":[["M",0.1,2.2],["L",0.1,-0.4]]}]}]
    },
    "$": {
      "rong": 1.04,
      "vao": [0.88,1.66],
      "ra": [0.52,-0.3],
      "cach": [
        {
          "ten": "Cách 1",
          "net": [{"loai":"conghotrai","d":[["M",0.88,1.66],["C",0.84,1.9,0.7,2,0.52,2],["C",0.28,2,0.12,1.82,0.12,1.54],["C",0.12,1.18,0.42,1.1,0.54,1.04],["C",0.74,0.94,0.94,0.82,0.94,0.5],["C",0.94,0.18,0.74,0,0.5,0],["C",0.28,0,0.14,0.14,0.1,0.36]]},{"loai":"so","d":[["M",0.52,2.3],["L",0.52,-0.3]]}]
        }
      ]
    }
  },
  "DUCTUS": {},
  "SOTAY": {
    "th-lq1": [
      "Ngồi thẳng lưng, cầm viết nhẹ tay và quen mắt với lưới 4 ô li. Ở cỡ Thường, thân chữ đứng trên đường chân và cao 2 ô li.",
      ["Ngồi thẳng lưng, không tì ngực vào bàn, mắt cách màn hình hay trang giấy chừng một gang tay lớn. Cầm viết bằng ba ngón: ngón cái và ngón trỏ giữ hai bên, ngón giữa đỡ bên dưới.","Mở Xem viết chậm để nhận biết chấm xanh (đặt viết) và chấm đỏ (dừng viết).","Kéo nét ngang trên đường kẻ 2 từ trái qua phải, rồi tự kéo thêm ở 2 dòng trống cuối bài."],
      ["Cúi sát mặt xuống bàn hoặc tì ngực vào mép bàn.","Bóp viết quá chặt, cầm sát đầu ngòi làm tay nhanh mỏi.","Kéo vượt chấm đỏ hoặc kéo xiên lệch khỏi đường kẻ 2."]
    ],
    "th-n1": [
      "Luyện nét ngang và nét sổ thẳng đều tay. Hai nét này có mặt trong nhiều chữ như t, đ, p, q và các chữ số.",
      ["Nét ngang: đặt viết trên đường kẻ 2, kéo thẳng từ trái qua phải, giữ nét nằm gọn trên đường kẻ rồi dừng viết.","Nét sổ thẳng: đặt viết trên đường kẻ 3, kéo thẳng từ trên xuống theo đường kẻ dọc, dừng đúng đường chân."],
      ["Kéo nét ngang từ phải qua trái hoặc xiên lên, xiên xuống.","Kéo nét sổ thẳng từ dưới lên hoặc bị nghiêng, cong.","Kéo vượt xuống dưới đường chân hay dừng quá sớm."]
    ],
    "th-n2": [
      "Phân biệt hai nét xiên (kéo từ trên xuống) và nét hất (đưa nhẹ từ dưới lên, nét mở đầu của i, t, u, ư, p, y).",
      ["Nét xiên trái: đặt viết trên đường kẻ 3, kéo thẳng xiên xuống qua phải, dừng ở đường chân.","Nét xiên phải: đặt viết trên đường kẻ 3, kéo thẳng xiên xuống qua trái, dừng ở đường chân.","Nét hất: đặt viết trên đường kẻ 2, đưa nhẹ từ dưới lên hơi cong qua phải, dừng ở đường kẻ 3."],
      ["Kéo nét xiên từ dưới lên thay vì kéo từ đường kẻ 3 xuống.","Kéo nét xiên quá nghiêng hoặc thẳng đứng giống nét sổ.","Nét hất đặt sát đường chân hoặc kéo vượt quá đường kẻ 3."]
    ],
    "th-n3": [
      "Ba nét móc là gốc của các chữ i, t, u, ư, n, m, p. Giữ đầu móc tròn và thân nét thẳng đứng.",
      ["Nét móc xuôi: uốn lên chạm đường kẻ 3 rồi kéo thẳng xuống đường chân.","Nét móc ngược: kéo thẳng xuống gần đường chân, uốn cong qua phải, dừng ở đường kẻ 2.","Nét móc hai đầu: ghép đầu móc xuôi với chân móc ngược, thân giữa thẳng đứng."],
      ["Đầu móc nhọn hoặc dẹt vì không uốn tròn.","Thân nét bị nghiêng qua trái hay qua phải.","Bụng móc hai đầu quá rộng làm chữ bè ra."]
    ],
    "th-n4": [
      "Ba nét cong đều cao 2 ô li, uốn tròn đều. Nắm đúng chiều vòng để viết chuẩn nhóm o, a, c, d, đ, q, x.",
      ["Cong hở phải: đặt dưới đường kẻ 3 (bên phải), vòng lên chạm đường kẻ 3, cong qua trái xuống đường chân rồi lượn lên, dừng dưới đường kẻ 2.","Cong hở trái: đặt dưới đường kẻ 3 (bên trái), vòng lên chạm đường kẻ 3, cong qua phải xuống đường chân rồi lượn lên, dừng dưới đường kẻ 2.","Cong kín: đặt dưới đường kẻ 3 (bên phải), vòng ngược chiều kim đồng hồ chạm đường kẻ 3 và đường chân, khép kín đúng chỗ đặt viết."],
      ["Vòng nét cong hở phải hay cong kín theo chiều kim đồng hồ.","Nét cong bị méo, dẹt hoặc kéo quá rộng ra hai bên.","Nét cong kín chưa chạm đường chân hoặc hở miệng."]
    ],
    "th-n5": [
      "Luyện nét khuyết trên, khuyết dưới (cao 5 ô li) và nét thắt nhỏ cho các chữ l, b, h, k, y, g, v, r, s.",
      ["Khuyết trên: đặt trên đường kẻ 2 một chút, đưa cong lên chạm đường kẻ 6, uốn tròn đầu rồi kéo thẳng xuống đường chân; giao nhau ở đường kẻ 3.","Khuyết dưới: đặt ở đường kẻ 3, kéo thẳng xuống 3 ô li dưới đường chân, uốn tròn đáy đưa xiên lên; giao nhau ở đường chân, dừng ở đường kẻ 2.","Nét thắt: đặt trên đường kẻ 2 một chút, đưa cong lên chạm đường kẻ 3, xoắn vòng nhỏ rồi đưa nhẹ qua phải."],
      ["Chỗ giao nhau của nét khuyết bị lệch khỏi đường kẻ 3 hoặc đường chân.","Đầu nét khuyết bị nhọn hoặc phình quá lớn.","Vòng thắt quá lớn làm nét bị rối."]
    ],
    "th-s1": [
      "Viết đúng ba chữ số 1, 4, 7 cao 4 ô li, từ đường chân tới đường kẻ 5.",
      ["Số 1: đặt gần đường kẻ 4, đưa xiên ngắn lên chạm đường kẻ 5, kéo liền thẳng xuống đường chân.","Số 4: từ đường kẻ 5 kéo xiên qua trái tới trên đường kẻ 2, kéo ngang qua phải; lia lên gần đường kẻ 4 kéo nét sổ thẳng xuống đường chân.","Số 7: từ đường kẻ 5 kéo ngang qua phải rồi kéo liền nét xiên xuống đường chân; lia tới đường kẻ 3 gạch ngang ngắn cắt giữa nét xiên."],
      ["Viết chữ số thấp chỉ cao 2 ô li như chữ o.","Nét xiên đầu của số 1 quá dài hoặc cong.","Quên gạch ngang giữa số 7, hoặc nét sổ số 4 chưa chạm đường chân."]
    ],
    "th-s2": [
      "Viết ba chữ số 2, 3, 5 có nét cong hở trái cân đối và ôn ghép cùng 1, 4, 7.",
      ["Số 2: đặt ở đường kẻ 4, vòng lên chạm đường kẻ 5, lượn xiên qua trái tới đường chân rồi kéo liền nét ngang qua phải.","Số 3: đặt trên đường kẻ 4 một chút, uốn nét cong hở trái tới gần đường kẻ 3 rồi uốn liền nét cong thứ hai chạm đường chân.","Số 5: từ đường kẻ 5 kéo thẳng xuống gần đường kẻ 3 rồi uốn liền nét cong hở trái chạm đường chân; lia lại đường kẻ 5 kéo nét ngang qua phải."],
      ["Phần cong của số 2, 3, 5 kéo bè rộng quá 2 ô li.","Nét ngang đáy số 2 bị cong hoặc không sát đường chân.","Quên nét ngang trên cùng của số 5 hoặc kéo lệch khỏi đầu nét sổ."]
    ],
    "th-s3": [
      "Hoàn thiện bốn chữ số 0, 6, 8, 9 cao 4 ô li và ôn ghép đủ 10 chữ số từ 0 tới 9.",
      ["Số 0: đặt dưới đường kẻ 5 một chút, vòng ngược chiều kim đồng hồ chạm đường chân rồi khép kín. Số 6: đặt gần đường kẻ 5, vòng qua trái xuống đường chân rồi khép bụng tròn ở nửa dưới.","Số 8: đặt giữa đường kẻ 4 và 5, vòng lên đường kẻ 5 qua trái, lượn chéo xuống đường chân rồi vòng lên khép kín chỗ đặt viết.","Số 9: viết nét cong kín ở nửa trên (đường kẻ 5 xuống đường kẻ 3), rồi từ mép phải đường kẻ 4 kéo cong xuống đường chân."],
      ["Vòng cong của số 0, 6, 9 bị hở miệng.","Vòng trên của số 8 lớn hơn vòng dưới làm số mất cân.","Nhầm chiều số 6 và số 9, hoặc bụng tròn số 6 vượt quá đường kẻ 3."]
    ],
    "th-c1": [
      "Viết đúng chữ i (2 ô li) và chữ t (3 ô li) từ nét hất nối liền nét móc ngược.",
      ["Chữ i: đặt ở đường kẻ 2, hất lên đường kẻ 3 rồi kéo liền nét móc ngược xuống đường chân, dừng ở đường kẻ 2; lia lên trên đường kẻ 3 chấm một chấm nhỏ thẳng đầu nét móc.","Chữ t: đặt ở đường kẻ 2, hất lên chạm đường kẻ 4 rồi kéo liền nét móc ngược xuống đường chân, dừng ở đường kẻ 2; lia lên đường kẻ 3 gạch ngang ngắn cắt qua thân."],
      ["Viết chữ t thấp bằng chữ i (2 ô li) hoặc cao quá tới đường kẻ 5.","Chấm chữ i quá lớn hoặc chấm lệch sang một bên.","Gạch ngang chữ t đặt lệch đường kẻ 3 hoặc kéo quá dài."]
    ],
    "th-c2": [
      "Viết chữ u và chữ ư cao 2 ô li, giữ hai thân móc song song và dấu râu gọn gàng.",
      ["Chữ u: đặt ở đường kẻ 2, hất lên đường kẻ 3, kéo móc ngược thứ nhất xuống đường chân rồi đưa lên đường kẻ 3; kéo thẳng xuống viết móc ngược thứ hai, dừng ở đường kẻ 2.","Chữ ư: viết giống chữ u, rồi lia lên góc trên bên phải đường kẻ 3 kéo dấu râu nhỏ từ trên xuống chạm nhẹ đầu nét móc thứ hai."],
      ["Hai thân móc ngược bị nghiêng hoặc chụm đáy vào nhau.","Khoảng giữa hai nét móc quá hẹp hay quá rộng.","Viết dấu râu của ư từ dưới lên hoặc vẽ quá lớn."]
    ],
    "th-c3": [
      "Viết ba chữ n, m (2 ô li), p (4 ô li) và ghép những tiếng có nghĩa đầu tiên: in, tin, im, tim, pin.",
      ["Chữ n: đặt giữa đường kẻ 2 và 3, viết nét móc xuôi xuống đường chân; rê ngược lên trên đường kẻ 2 rồi viết nét móc hai đầu, dừng ở đường kẻ 2.","Chữ m: viết hai nét móc xuôi nối tiếp rồi rê ngược lên viết nét móc hai đầu, giữ các chân nét đều nhau trên đường chân.","Chữ p: đặt ở đường kẻ 2, hất lên đường kẻ 3, kéo thẳng xuống dưới đường chân 2 ô li; rê ngược lên đường kẻ 2 rồi viết nét móc hai đầu."],
      ["Không rê viết trên nét cũ mà tách ra sớm làm thân chữ bị hở.","Đầu móc chữ m, n bị nhọn hoặc các chân không đều.","Nét sổ chữ p quá ngắn hoặc tụt sâu quá 2 ô li dưới đường chân."]
    ],
    "th-c4": [
      "Viết tròn chữ o, ô, ơ (cao 2 ô li, rộng 1 ô li rưỡi) — nền tảng cho nhóm a, d, đ, q, g.",
      ["Chữ o: đặt dưới đường kẻ 3 một chút (bên phải), vòng ngược chiều kim đồng hồ chạm đường chân rồi khép kín.","Chữ ô: viết xong o, lia lên trên viết dấu mũ gồm hai nét xiên ngắn chạm nhau ở giữa.","Chữ ơ: viết xong o, lia lên góc trên bên phải kéo dấu râu từ trên xuống chạm nhẹ lưng chữ o."],
      ["Vòng chữ o theo chiều kim đồng hồ hoặc khép không kín miệng.","Dấu mũ ô quá lớn, đặt lệch một bên.","Viết dấu râu chữ ơ từ dưới lên."]
    ],
    "th-d1": [
      "Học sớm dấu sắc và dấu huyền để ghép ngay các từ gần gũi (nón mới, tô mì, túi tím, múi mít).",
      ["Dấu sắc: đặt phía trên bên phải âm chính, kéo xiên ngắn xuống qua trái. Dấu huyền: đặt phía trên bên trái, kéo xiên ngắn xuống qua phải.","Luôn viết trọn cả tiếng rồi mới lia viết đặt dấu; với í và ì, dấu thanh thay luôn cho chấm đầu chữ i.","Với chữ có mũ hay râu (ô, ơ, ư), viết mũ/râu trước rồi đặt dấu thanh gọn phía trên, không chạm dính vào nhau."],
      ["Nhầm chiều dấu sắc và dấu huyền, hoặc kéo ngược từ dưới lên.","Viết dấu quá dài chạm dòng trên hoặc đặt lệch sang phụ âm đầu.","Vẫn chấm đầu chữ i khi đã đặt dấu sắc hoặc dấu huyền (í, ì)."]
    ],
    "th-c5": [
      "Viết ba chữ a, ă, â cao 2 ô li và ghép cụm từ có dấu sắc, huyền (má mua táo, mầm non, áo ấm).",
      ["Chữ a: viết nét cong kín tròn đều, lia lên đường kẻ 3 sát bên phải kéo thẳng nét móc ngược chạm đường chân, dừng ở đường kẻ 2.","Chữ ă: viết xong a, lia lên trên viết dấu cong nhỏ từ trái qua phải, canh giữa và không chạm đường kẻ 3.","Chữ â: viết xong a, lia lên trên viết dấu mũ nhỏ canh giữa; khi có dấu sắc, huyền (ấm, mầm) thì đặt gọn trên dấu mũ."],
      ["Nét móc ngược đặt tách rời khỏi nét cong kín hoặc đè sâu vào bụng chữ a.","Dấu của ă, â quá lớn, nằm lệch một bên hoặc dính vào thân chữ.","Đặt dấu thanh đè lên dấu cong của ă hay dấu mũ của â."]
    ],
    "th-d2": [
      "Hoàn thành đủ 5 dấu thanh để từ các bài sau ghép được mọi từ ngữ quen thuộc của bé.",
      ["Viết trọn thân chữ trong tiếng trước rồi mới lia viết đặt dấu phụ (mũ, râu, trăng) và cuối cùng là dấu thanh.","Dấu hỏi uốn cong gọn như lưỡi câu nhỏ; dấu ngã là gợn sóng mềm trên âm chính, cao hơn dấu mũ một chút nếu chữ có mũ.","Dấu nặng chấm một điểm nhỏ, gọn ngay dưới chân âm chính (với chữ ị vẫn giữ chấm đầu chữ i)."],
      ["Dấu hỏi, dấu ngã quá lớn làm chạm dòng trên hoặc dính vào dấu mũ.","Chấm dấu nặng quá lớn như hình tròn hoặc đặt lệch sang chữ bên cạnh.","Dừng giữa tiếng để đặt dấu làm đứt nét nối."]
    ],
    "th-c6": [
      "Viết đúng ba chữ d, đ, q cao 4 ô li từ nét cong kín cao 2 ô li.",
      ["Chữ d: viết nét cong kín tròn đều; lia lên đường kẻ 5 sát bên phải, kéo thẳng xuống đường chân rồi uốn nét móc ngược dừng ở đường kẻ 2.","Chữ đ: viết giống chữ d, rồi lia lên ngay trên đường kẻ 4 gạch một nét ngang ngắn cắt đều qua thân nét móc.","Chữ q: viết nét cong kín, lia lên đường kẻ 3 sát bên phải kéo nét sổ thẳng xuống dưới đường chân 2 ô li."],
      ["Nét móc của d, đ cao vượt đường kẻ 5 hoặc tách hở khỏi nét cong kín.","Gạch ngang chữ đ quá dài, đặt lệch đường kẻ 4 hoặc quên gạch.","Nét sổ chữ q kéo chưa đủ 2 ô li dưới đường chân."]
    ],
    "th-c7": [
      "Viết chữ c và chữ x cao 2 ô li từ hai nét cong hở đã học.",
      ["Chữ c: đặt dưới đường kẻ 3 (bên phải), vòng chạm đường kẻ 3, cong qua trái xuống đường chân rồi lượn nhẹ lên dưới đường kẻ 2.","Chữ x: viết nét cong hở trái trước (bên trái), rồi lia qua phải viết nét cong hở phải chạm nhẹ vào lưng nét một ở đường kẻ 2."],
      ["Chữ c kéo khép miệng gần thành chữ o hoặc quá hẹp.","Hai nét cong của chữ x tách rời nhau hoặc chồng chéo lên nhau.","Viết chữ x bằng hai nét xiên thẳng cứng thay vì hai nét cong mềm."]
    ],
    "th-c8": [
      "Viết liền một mạch chữ e và chữ ê cao 2 ô li với vòng nhỏ rõ ràng ở nửa trên.",
      ["Chữ e: đặt dưới đường kẻ 2 một chút, đưa cong qua phải gần đường kẻ 3, vòng tròn chạm đường kẻ 3 rồi lượn qua trái xuống đường chân, dừng dưới đường kẻ 2.","Chữ ê: viết xong chữ e, lia lên đầu chữ viết dấu mũ nhỏ canh giữa, không chạm đường kẻ 3."],
      ["Vòng nhỏ phía trên chữ e bị bít kín hoặc mở quá rộng.","Lưng chữ e bị gãy góc, không cong đều xuống đường chân.","Dấu mũ chữ ê quá lớn hoặc đặt lệch một bên."]
    ],
    "th-c9": [
      "Viết liền mạch không nhấc viết hai chữ l và b cao 5 ô li.",
      ["Chữ l: đặt trên đường kẻ 2 một chút, đưa lên chạm đường kẻ 6 tạo vòng khuyết thon, kéo thẳng xuống gần đường chân (giao nhau ở đường kẻ 3) rồi uốn nét móc ngược dừng ở đường kẻ 2.","Chữ b: viết nét khuyết trên như chữ l, uốn bụng lên gần đường kẻ 3 rồi xoắn vòng thắt nhỏ đưa nhẹ qua phải."],
      ["Đầu khuyết chưa chạm đường kẻ 6 hoặc chỗ giao nét lệch khỏi đường kẻ 3.","Chân chữ l kéo thẳng cứng, không uốn tròn.","Vòng thắt chữ b quá lớn hoặc tụt thấp xuống đường kẻ 2."]
    ],
    "th-c10": [
      "Viết chữ h và chữ k cao 5 ô li với thao tác rê viết ngược lên từ đường chân.",
      ["Cả hai chữ: đặt trên đường kẻ 2 một chút, viết nét khuyết trên chạm đường kẻ 6 rồi kéo thẳng xuống đường chân (giao nhau ở đường kẻ 3).","Giữ đầu viết chạm giấy, rê ngược lên tới đường kẻ 2 rồi rẽ viết tiếp: chữ h nối nét móc hai đầu; chữ k tạo vòng thắt nhỏ giữa thân rồi uốn móc ngược."],
      ["Không rê trên nét cũ mà tách ra sớm làm thân chữ bị hở.","Chỗ giao nét khuyết quá cao hoặc quá thấp so với đường kẻ 3.","Vòng thắt của chữ k quá lớn hoặc tụt sát đường chân."]
    ],
    "th-c11": [
      "Viết chữ y và chữ g cao 5 ô li (2 ô li trên và 3 ô li dưới đường chân) với vòng khuyết dưới thon gọn.",
      ["Chữ y: đặt ở đường kẻ 2, viết nét hất nối nét móc ngược đưa lên đường kẻ 3, rồi kéo thẳng xuống 3 ô li dưới đường chân, uốn tròn đáy đưa lên giao đúng đường chân, dừng ở đường kẻ 2.","Chữ g: viết nét cong kín tròn như chữ o, lia lên đường kẻ 3 sát bên phải viết nét khuyết dưới xuống 3 ô li dưới đường chân, vòng lên dừng ở đường kẻ 2."],
      ["Nét khuyết dưới kéo chưa đủ 3 ô li dưới đường chân hoặc đáy bị nhọn.","Hai nét khuyết dưới không giao nhau đúng đường chân.","Nét khuyết dưới của chữ g tách hở khỏi nét cong kín."]
    ],
    "th-c12": [
      "Hoàn thành 29 chữ thường với nhóm nét thắt v (2 ô li), r và s (2 ô li rưỡi).",
      ["Chữ v: viết nét móc hai đầu, đưa lên tới đường kẻ 3, xoắn vòng thắt nhỏ rồi đưa nhẹ qua phải.","Chữ r: đưa xiên lên cao hơn đường kẻ 3 nửa ô li, xoắn vòng thắt nhỏ rồi kéo nét móc ngược xuống đường chân.","Chữ s: đưa xiên lên cao hơn đường kẻ 3 nửa ô li, xoắn vòng thắt nhỏ rồi lượn cong mềm xuống đường chân."],
      ["Viết r, s thấp bằng chữ o (2 ô li) hoặc cao quá tới đường kẻ 4.","Vòng thắt quá lớn làm mất gọn đầu chữ.","Lưng chữ s kéo thẳng đơ, thiếu độ cong mềm."]
    ],
    "th-c13": [
      "Củng cố 29 chữ thường và luyện các dấu thanh ít gặp trên nguyên âm có mũ, trăng, râu và chữ y.",
      ["Viết trọn cả tiếng rồi mới lia viết đặt dấu phụ (trăng, mũ, râu) trước, dấu thanh sau.","Với chữ có hai tầng dấu (sẵn, cẩn, nhẫn, đỡ, cửa), giữ dấu thanh nhỏ gọn và không đè lên dấu mũ, dấu râu.","Với chữ y có dấu (kỳ, kỷ, kỹ), đặt dấu canh giữa phía trên hai đầu nét móc của chữ y."],
      ["Viết sót dấu phụ khi tiếng có cả mũ/trăng và dấu hỏi/ngã (VD quên trăng của sẵn, quên mũ của cẩn).","Đặt dấu thanh lệch sang chữ bên cạnh hoặc dính vào dấu mũ.","Các chữ trong tiếng cao thấp chưa đúng chuẩn ô li."]
    ],
    "th-g1": [
      "Luyện đưa viết liền mạch giữa các chữ có điểm nối thuận (b, m, k, n, t với e, ê, i, u) và canh khoảng cách đều giữa hai tiếng.",
      ["Từ điểm dừng ở đường kẻ 2 (hay vòng thắt của b), đưa viết liền qua nét mở đầu của chữ sau, không nhấc viết giữa chừng.","Viết xong cả tiếng mới lia viết đặt chấm i, gạch t, dấu mũ ê và dấu thanh.","Sau mỗi tiếng, chừa một khoảng trống rộng bằng một chữ o rồi mới viết tiếng tiếp theo."],
      ["Nhấc viết giữa các chữ trong một tiếng làm nét nối rời, gãy khúc.","Khoảng cách giữa các tiếng lúc sát quá, lúc thưa quá.","Nối từ vòng thắt chữ b (đường kẻ 3) kéo tụt xuống thấp mới đưa lên."]
    ],
    "th-g2": [
      "Luyện kỹ thuật lia viết sang chữ mở đầu bằng nét cong kín và nhớ quy tắc bỏ dấu kiểu cũ (hòa, khỏe, thủy).",
      ["Sau chữ đứng trước (như c, b, đ, h), lia viết qua phải dưới đường kẻ 3 rồi vòng nét cong kín ngược chiều kim đồng hồ cho lưng nét cong chạm nhẹ điểm dừng trước.","Tiếng có vần oa, oe, uy không có âm cuối thì đặt dấu thanh ở chữ đầu của vần: hòa, khỏe, thủy (riêng qu là phụ âm đầu nên viết quý)."],
      ["Kéo nét nối đâm xuyên vào bụng chữ o, a hoặc đặt hai chữ hở xa nhau.","Đặt dấu sai vị trí ở các tiếng hòa, khỏe, thủy."]
    ],
    "th-g3": [
      "Viết liền gọn đủ 11 phụ âm ghép tiếng Việt trong các từ ngữ quen thuộc của bé.",
      ["Nối liền các chữ trong phụ âm ghép (ch, nh, th, tr, ph, kh, gh, ngh), chỉ lia nhẹ khi gặp chữ cong kín (g, a, o, ô, ơ).","Canh đúng độ cao chênh nhau trong cùng một tiếng: h, k, g cao 5 ô li; p, q cao 4 ô li; t cao 3 ô li; r cao 2 ô li rưỡi."],
      ["Tách chữ ghép ra quá xa khiến một tiếng trông như hai tiếng rời.","Viết khuyết của g, h, k chưa đủ 5 ô li khi ghép cạnh chữ 2 ô li."]
    ],
    "th-g4": [
      "Luyện các vần kết thúc bằng i, y, o, u; chú ý đặt dấu thanh đúng trên âm chính đứng trước.",
      ["Đưa viết liền mạch sang i, u, y ở cuối tiếng; với âm cuối o (sao, đào, kéo), lia qua phải rồi vòng chữ o sát điểm dừng chữ trước.","Đặt dấu thanh ngay trên âm chính đứng đầu vần (đào, kéo, sếu, xíu, cừu, gửi, bãi, vải)."],
      ["Đặt dấu thanh lệch sang chữ i, u, o ở cuối vần thay vì âm chính.","Chữ o ở cuối vần đặt tách xa chữ đứng trước."]
    ],
    "th-g5": [
      "Luyện các vần kết thúc bằng n, m (an, ăm, âm, en, êm, in, im, om, ôm, ơm, ơn, un) đều chân, thoáng chữ.",
      ["Sau nguyên âm tròn (o, ô, ơ), lia nhẹ qua trái đầu nét móc xuôi của n, m; sau nguyên âm có móc (a, ă, â, i, u), nối liền sang n, m.","Giữ đều khoảng trống giữa các nét móc của m, n để cuối tiếng không bị dính chụm."],
      ["Chữ m, n cuối tiếng viết quá sát hoặc thiếu một chân móc.","Quên dấu trăng, dấu mũ khi viết nhanh các vần ăm, âm, êm, ôm."]
    ],
    "th-g6": [
      "Luyện nhóm vần khép t, p (at, ăt, ât, et, it, ơt, ut, ưt; ap, ep, êp, ip, op, ôp, ơp, up) đúng độ cao và nét gạch t.",
      ["Nối liền sang nét hất của t, p (riêng sau o, ô, ơ thì lia ngắn rồi mới viết t, p).","Kéo thân chữ t lên đúng đường kẻ 4, thân chữ p xuống đúng 2 ô li dưới đường chân; viết xong cả tiếng mới gạch ngang t và đặt dấu."],
      ["Viết chữ t cuối tiếng thấp chỉ bằng chữ o hoặc quên gạch ngang.","Kéo sổ chữ p ngắn chưa đủ 2 ô li dưới đường chân."]
    ],
    "th-g7": [
      "Luyện các vần kết thúc bằng c, ch, ng, nh (ac, ăc, âc, ôc, uc, ưc, êch, ich, ang, ăng, âng, eng, ong, ông, ung, ưng, anh, ênh, inh).",
      ["Từ nguyên âm sang c hoặc g: lia viết qua phải rồi vòng nét cong chạm nhẹ nét cuối của nguyên âm.","Giữ vòng khuyết trên của h (ch, nh) chạm đường kẻ 6 và vòng khuyết dưới của g (ng) kéo đủ 3 ô li dưới đường chân."],
      ["Lưng chữ c, g tách xa nguyên âm làm tiếng bị đứt đoạn.","Vòng khuyết trên của h hay khuyết dưới của g phình lớn hoặc kéo thiếu ô li."]
    ],
    "th-g8": [
      "Viết đều tay các vần dài có nguyên âm đôi (ia, iêc, iêm, iêng, iêp, yêu, uôc, uôi, uôm, uôt, ươm, ươn, ươp, ươt, ươu) và đặt dấu đúng chữ thứ hai.",
      ["Giữ các con chữ trong vần dài (3 tới 4 chữ) đều cỡ 2 ô li, không viết nhỏ dần ở cuối tiếng.","Đặt dấu thanh ngay trên ê, ô, ơ (VD tiệc, điểm, tiếng, thiệp, chuối, chuột, cuốc, buồm, bướm, mướp, trượt); riêng mía không có âm cuối nên dấu đặt trên i."],
      ["Đặt nhầm dấu thanh lên chữ đầu của nguyên âm đôi (VD viết sai thừơng, chùối).","Bỏ sót dấu mũ ô, ê hoặc dấu râu ư, ơ khi viết vần dài."]
    ],
    "th-g9": [
      "Luyện các vần có âm đệm o, u (oac, oai, oan, oang, oat, oay, uê, uân, uât, uya, uyên, uyêt) và phân biệt vị trí dấu thanh.",
      ["Viết gọn âm đệm o, u sát nguyên âm chính; riêng o nối sang a thì lia ngắn để lưng chữ a chạm nhẹ chữ o.","Vần có âm cuối đặt dấu trên nguyên âm chính (khoác, xoài, khoảng, hoạt, xuất, tuyết, thuyền); vần huệ, khuya không có âm cuối (huệ dấu ở ê)."],
      ["Đặt nhầm dấu lên âm đệm o, u (VD viết sai xòai, khỏang, tủyết).","Hai chữ o và a viết tách xa nhau làm tiếng bị rỗng giữa."]
    ],
    "th-v1": [
      "Rèn khoảng cách đều bằng một chữ o giữa hai tiếng trong từ ghép quen thuộc.",
      ["Đọc nhẩm trọn từ trước khi đặt viết, viết liền mạch tiếng thứ nhất rồi đặt đủ dấu phụ, dấu thanh.","Canh khoảng trống rộng bằng một chữ o rồi viết tiếng thứ hai, giữ cùng độ cao và thẳng đường chân."],
      ["Hai tiếng dính sát vào nhau hoặc cách quá xa nhau.","Sót dấu phụ, dấu thanh khi chuyển nhanh sang tiếng thứ hai."]
    ],
    "th-v2": [
      "Viết trọn cụm từ ba tiếng đều cỡ, đều khoảng cách và đủ dấu thanh.",
      ["Đọc trọn cụm từ trước khi viết để nhớ đủ chữ và đủ dấu.","Chừa đúng một chữ o sau mỗi tiếng, giữ nét đều tới hết dòng."],
      ["Càng về cuối dòng chữ càng nhỏ dần hoặc trượt khỏi đường chân.","Khoảng cách giữa các tiếng lúc rộng lúc hẹp."]
    ],
    "th-v3": [
      "Rèn sức bền cổ tay khi viết cụm từ dài gần gũi về gia đình và học tập ở cỡ Thường.",
      ["Đọc thầm từng cụm 2–3 tiếng một để không phải ngẩng lên nhìn mẫu liên tục.","Giữ đều độ cao các chữ khuyết (h, g, b, y, l) và chữ 4 ô li (p, q, đ) xen giữa hàng chữ 2 ô li."],
      ["Viết vội ở hai tiếng cuối làm nét bị nghiêng hoặc quên dấu.","Gồng chặt ngón tay khi viết dòng dài làm bé nhanh mỏi."]
    ],
    "th-v4": [
      "Luyện viết liền mạch cụm từ dài về thiên nhiên, củng cố toàn bộ chữ thường và vần trước khi sang cỡ Nhỏ.",
      ["Chú ý đặt dấu đúng chỗ ở các tiếng có nguyên âm đôi (bướm, rượi) và âm đệm (quanh).","Viết xong mỗi dòng cùng bé dò lại: đứng đường chân chưa, có sót dấu nào không."],
      ["Chữ càng về cuối dòng càng sát nhau vì sợ hết dòng.","Đặt dấu thanh lệch trên các vần dài (rượi, bướm, sớm)."]
    ],
    "th-nh1": [
      "Chuyển từ cỡ Thường xuống cỡ Nhỏ (giảm một nửa chiều cao): thân chữ gọn trong 1 ô li.",
      ["Chữ cao 1 ô li (i, u, ư, n, m, o, ô, ơ, a, ă, â, c, x, e, ê): đứng gọn giữa đường chân và đường kẻ 2.","Chữ t cao 1 ô li rưỡi (giữa đường kẻ 2 và 3), gạch ngang đúng đường kẻ 2.","Chữ cao 2 ô li: d, đ lên đường kẻ 3; p, q kéo xuống 1 ô li dưới đường chân."],
      ["Quen tay viết lớn lên tới đường kẻ 3 như cỡ Thường.","Bóp viết chặt khi thu nhỏ chữ làm nét run.","Dấu phụ của ă, â, ô, ê, ơ, ư viết quá lớn so với thân chữ 1 ô li."]
    ],
    "th-nh2": [
      "Thu gọn nhóm chữ nét khuyết (2 ô li rưỡi), nét thắt (v 1 ô li; r, s nhô hơn 1 ô li một chút) và 10 chữ số (2 ô li).",
      ["Khuyết trên (l, b, h, k): chạm giữa đường kẻ 3 và 4, giao nhau ở đường kẻ 2. Khuyết dưới (y, g): xuống 1 ô li rưỡi dưới đường chân, giao đúng đường chân.","Vòng thắt của b, k, v, r, s viết thật nhỏ gọn để không bị bít kín ở cỡ Nhỏ.","Chữ số 0 tới 9 cao đều 2 ô li (tới đường kẻ 3), rộng gọn trong 1 ô li."],
      ["Nét khuyết kéo vọt lên đường kẻ 4 hoặc phình quá lớn.","Vòng thắt bít kín nét khi thu nhỏ chữ.","Chữ số cao thấp không đều hoặc bè rộng quá 1 ô li."]
    ],
    "th-nh3": [
      "Ghép các chữ cỡ Nhỏ thành từ và cụm từ ngắn rõ nét, dấu thanh nhỏ gọn không chạm dòng trên.",
      ["Nối liền các chữ trong mỗi tiếng, lia nhẹ khi gặp chữ cong kín (o, a, đ, q).","Đặt dấu phụ và dấu thanh nhỏ gọn ngay trên hoặc dưới âm chính, không viết lớn như cỡ Thường."],
      ["Các tiếng ở cỡ Nhỏ đứng quá sát nhau, khó đọc.","Dấu thanh viết quá lớn, chạm vào dòng kẻ phía trên.","Càng về cuối dòng chữ càng phình lớn trở lại cỡ Thường."]
    ],
    "th-nh4": [
      "Luyện viết hỗn hợp chữ số (2 ô li) với chữ thường (1 ô li) và làm quen dấu phẩy ở cỡ Nhỏ.",
      ["Giữ chữ số (7, 12, 4, 10) cao đúng 2 ô li, rõ hơn thân chữ thường 1 ô li đứng sau.","Dấu phẩy đặt sát chân chữ đứng trước, kéo cong nhẹ xuống dưới đường chân một chút rồi chừa khoảng trống trước tiếng kế tiếp."],
      ["Viết chữ số nhỏ bằng chữ thường (1 ô li).","Đặt dấu phẩy cách xa chữ phía trước hoặc kéo đuôi quá dài."]
    ],
    "th-h0": [
      "Làm quen 8 nét mềm của chữ hoa trong khung cao 5 ô li (đường chân tới đường kẻ 6).",
      ["Lượn ngang (giữa đường kẻ 3–4, đi từ trái qua phải) và lượn dọc (từ đường kẻ 6 xuống đường chân): giữ độ uốn mềm, không kéo thẳng cứng.","Cong trên (từ đường kẻ 5 vòng qua đường kẻ 6 dừng giữa 3–4) và cong dưới (từ đường kẻ 6 võng gần đường kẻ 5 rồi lên đường kẻ 6): uốn tròn, không gãy góc.","Móc ngược trái đi xuống (từ đường kẻ 6 xuống đường chân cuộn vào trong dừng đường kẻ 2) khác chiều móc ngược trái đi lên (từ đường kẻ 2 lượn chạm đường chân rồi xiên lên đường kẻ 6).","Móc xuôi phải (từ đường chân lên đường kẻ 6 uốn qua phải dừng đường kẻ 5) và móc hai đầu cuộn trong (từ đường kẻ 5 cuộn lên đường kẻ 6, xuống đường chân, hất giữa 2–3)."],
      ["Kéo nét lượn ngang, lượn dọc thẳng cứng như nét chữ thường.","Nhầm chiều nét móc ngược trái đi xuống và đi lên.","Kéo chưa chạm đủ đường kẻ 6 hoặc đường chân."]
    ],
    "th-h1": [
      "Viết A, Ă, Â cao 5 ô li, rộng khoảng 4 ô li rưỡi và nối sang chữ thường ở đường kẻ 2.",
      ["Chữ A (3 nét): đặt ở đường kẻ 3 viết móc ngược trái đi lên chạm đường kẻ 6; đổi chiều kéo liền móc ngược phải xuống đường chân dừng ở đường kẻ 2; lia lên khoảng đường kẻ 3 kéo nét lượn ngang.","Chữ Ă, Â: viết xong 3 nét chữ A rồi thêm dấu cong dưới (đường kẻ 7) hoặc dấu mũ (đỉnh chạm đường kẻ 7), canh giữa đỉnh chữ."],
      ["Hai chân chữ A choãi quá rộng hoặc chụm quá hẹp.","Nét lượn ngang kéo thẳng cứng hoặc lệch khỏi đường kẻ 3.","Dấu của Ă, Â quá lớn hay chạm dính vào đỉnh chữ A."]
    ],
    "th-h2": [
      "Viết B (2 nét) và C (1 nét liền) cao 5 ô li, rộng 3 ô li rưỡi tới 4 ô li.",
      ["Chữ B: nét 1 đặt ở đường kẻ 6 kéo móc ngược trái xuống đường chân cuộn vào dừng đường kẻ 2; nét 2 đặt đường kẻ 5 vòng qua đường kẻ 6, thắt vòng xoắn nhỏ giữa đường kẻ 3–4 rồi uốn bụng dưới lớn hơn chạm đường chân, dừng ở đường kẻ 2.","Chữ C: viết liền 1 nét từ đường kẻ 6, uốn vòng xoắn lớn trên đầu rồi cong trái xuống chạm đường chân, cuộn vào trong dừng ở đường kẻ 2."],
      ["Bụng trên chữ B lớn hơn bụng dưới hoặc vòng xoắn giữa quá lớn.","Vòng xoắn đầu chữ C bị dẹt kín, lưng chữ gãy khúc.","Đặt chữ thường sau B, C quá xa làm tiếng bị hở."]
    ],
    "th-h3": [
      "Viết D (1 nét liền) và Đ (2 nét) cao 5 ô li, rộng khoảng 4 ô li.",
      ["Chữ D: đặt ở đường kẻ 6 kéo nét lượn dọc xuống sát đường chân, uốn vòng xoắn nhỏ trên đường chân rồi vòng nét cong phải lên đường kẻ 6, lượn sâu vào trong dừng ở đường kẻ 5.","Chữ Đ: viết giống chữ D rồi lia xuống đường kẻ 3 gạch nét ngang ngắn cắt cân đối qua thân dọc."],
      ["Vòng xoắn chân chữ D, Đ quá lớn hoặc tụt xuống dưới đường chân.","Phần cuối nét cong dừng sớm ở ngoài, không lượn sâu vào trong.","Nét ngang chữ Đ quá dài hoặc đặt lệch khỏi đường kẻ 3."]
    ],
    "th-h4": [
      "Viết E (1 nét liền) và Ê (2 nét) cao 5 ô li, giữ rõ hai vòng xoắn trên đầu và giữa thân.",
      ["Chữ E: đặt ở đường kẻ 6 viết vòng xoắn lớn trên đầu (gọn hơn chữ C), xuống giữa đường kẻ 3–4 thắt vòng xoắn nhỏ rồi uốn nét cong dưới rộng hơn chạm đường chân, dừng ở đường kẻ 2.","Chữ Ê: viết giống chữ E rồi thêm dấu mũ nhỏ canh giữa, đỉnh mũ chạm đường kẻ 7."],
      ["Vòng xoắn giữa thân bị bít kín hoặc tụt thấp gần đường chân.","Phần cong dưới hẹp hơn phần cong trên làm chữ chông chênh.","Dấu mũ chữ Ê quá lớn hoặc dính sát đỉnh chữ."]
    ],
    "th-h5": [
      "Viết G (cao 8 ô li: 5 trên, 3 dưới) và H (cao 5 ô li) với các vòng khuyết thon gọn.",
      ["Chữ G (liền 2 nét): đặt ở đường kẻ 6 viết phần đầu giống chữ C tới đường kẻ 3, đổi chiều kéo liền nét khuyết dưới xuống 3 ô li dưới đường chân, vòng lên giao đúng đường chân, dừng ở đường kẻ 2.","Chữ H (3 nét): đặt ở đường kẻ 5 lượn lên đường kẻ 6, đổi chiều viết liền hai nét khuyết (ngược rồi xuôi) và móc ngược phải dừng ở đường kẻ 2; lia lên dưới đường kẻ 4 kéo nét sổ ngắn cắt giữa."],
      ["Khuyết dưới chữ G kéo chưa đủ 3 ô li dưới đường chân hoặc giao lệch đường chân.","Hai vòng khuyết chữ H phình lớn, chạm dính nhau.","Quên nét sổ ngắn ở giữa chữ H hoặc kéo quá dài."]
    ],
    "th-h6": [
      "Viết ba chữ I, K, L cao 5 ô li; chú ý nét chung của I–K và vòng xoắn chân của L.",
      ["Chữ I (liền 2 nét): đặt ở đường kẻ 5 lượn lên đường kẻ 6, đổi chiều kéo móc ngược trái xuống đường chân cuộn vào trong dừng ở đường kẻ 2.","Chữ K: viết giống chữ I, rồi lia lên đường kẻ 5 (bên phải) kéo xiên vào giữa đường kẻ 3–4 lồng vòng xoắn nhỏ vào thân nét 2, nối liền móc ngược phải dừng ở đường kẻ 2.","Chữ L (1 nét liền): từ đường kẻ 6 uốn vòng xoắn lớn trên đầu, kéo lượn dọc xuống tạo vòng xoắn nhỏ trên đường chân rồi lượn ngang dừng ở đường kẻ 2."],
      ["Chữ I viết bè quá rộng (hơn 2 ô li rưỡi).","Vòng xoắn giữa chữ K tách hở khỏi thân nét 2.","Vòng xoắn chân chữ L tụt dưới đường chân hoặc nét lượn chân thẳng cứng."]
    ],
    "th-h7": [
      "Viết liền tay không nhấc viết hai chữ M và N cao 5 ô li (M dừng đường kẻ 2 nối liền được; N dừng đường kẻ 5 nên lia xuống).",
      ["Chữ M (liền 4 nét): từ đường kẻ 2 viết móc ngược trái đi lên đường kẻ 6 → lượn dọc xuống đường chân → xiên lên đường kẻ 6 → móc ngược phải xuống đường chân dừng ở đường kẻ 2.","Chữ N (liền 3 nét): từ đường kẻ 2 viết móc ngược trái lên đường kẻ 6 giống M → kéo xiên xuống đường chân → đưa móc xuôi phải lên đường kẻ 6, uốn đầu móc dừng ở đường kẻ 5."],
      ["Nhấc viết rời từng nét ở đường kẻ 6 hay đường chân.","Chữ M kéo bè quá 6 ô li hoặc các chân đứng không đều trên đường chân.","Hai thân chữ N quá sát nhau hoặc nét 3 kéo thẳng mất đầu móc."]
    ],
    "th-h8": [
      "Viết O, Ô, Ơ cao 5 ô li, rộng khoảng 4 ô li theo chiều ngược kim đồng hồ.",
      ["Chữ O (1 nét liền): đặt ở đường kẻ 6 vòng ngược chiều kim đồng hồ chạm đường chân, lên gần chỗ đặt viết rồi lượn sâu vào trong bụng chữ, dừng khoảng đường kẻ 4.","Chữ Ô, Ơ: viết xong chữ O rồi thêm dấu mũ canh giữa (đỉnh chạm đường kẻ 7) hoặc dấu râu cong nhỏ viết từ trên xuống chạm nhẹ lưng phải (giữa đường kẻ 5–6)."],
      ["Vòng theo chiều kim đồng hồ hoặc viết tròn bè ngang.","Dừng sớm ở mép ngoài, không lượn sâu vào bụng chữ.","Viết dấu râu Ơ từ dưới lên hoặc dấu mũ Ô quá lớn."]
    ],
    "th-h9": [
      "Viết ba chữ P, Q, R cao 5 ô li, mỗi chữ 2 nét rõ ràng.",
      ["Chữ P: nét 1 đặt đường kẻ 6 kéo móc ngược trái xuống đường chân dừng đường kẻ 2; nét 2 đặt đường kẻ 5 vòng cong trên qua đường kẻ 6 rồi uốn vào gần thân nét 1, dừng giữa đường kẻ 3–4.","Chữ Q: nét 1 viết giống chữ O hoa; nét 2 đặt gần đường kẻ 2 trong lòng chữ kéo lượn ngang mềm chạm đường chân rồi hất nhẹ lên trên đường kẻ 2.","Chữ R: viết nét 1 và phần đầu nét 2 giống chữ P, tới giữa đường kẻ 3–4 thắt vòng xoắn nhỏ vắt nhẹ qua thân nét 1 rồi kéo liền móc ngược phải xuống đường chân, dừng ở đường kẻ 2."],
      ["Nét cong trên của P, R bị hẹp hoặc thấp dưới đường kẻ 6.","Nét lượn chân chữ Q thẳng đơ hoặc tụt dưới đường chân.","Vòng xoắn giữa thân chữ R quá lớn."]
    ],
    "th-h10": [
      "Viết liền 1 mạch không nhấc viết hai chữ S và T cao 5 ô li.",
      ["Chữ S: đặt ở đường kẻ 6 viết nét cong dưới tạo vòng xoắn lớn trên đầu, lượn mềm qua bụng phải xuống đường chân rồi uốn vào trong dừng ở đường kẻ 2.","Chữ T: đặt gần đường kẻ 5 lượn lên nét ngang ngắn sát đường kẻ 6, vòng ngược cắt qua tạo vòng xoắn nhỏ giữa đầu chữ rồi kéo cong trái lớn xuống đường chân, uốn vào trong dừng ở đường kẻ 2."],
      ["Thân chữ S kéo thẳng cứng hoặc nghiêng đổ.","Nét lượn trên đầu chữ T kéo quá dài làm đầu chữ bè rộng.","Vòng xoắn đầu chữ S, T bị bít kín."]
    ],
    "th-h11": [
      "Viết U và Ư cao 5 ô li, rộng 4 tới 4 ô li rưỡi với thao tác rê viết thẳng lên đường kẻ 6.",
      ["Chữ U (liền 2 nét): đặt ở đường kẻ 5 viết nét móc hai đầu cuộn trong (dừng giữa đường kẻ 2–3); giữ viết chạm giấy rê thẳng lên đường kẻ 6 rồi kéo thẳng xuống đường chân viết móc ngược phải, dừng ở đường kẻ 2.","Chữ Ư: viết giống chữ U rồi lia lên trên đường kẻ 6 (bên phải) kéo dấu râu nhỏ từ trên xuống chạm nhẹ gần đầu nét 2."],
      ["Không rê thẳng lên đường kẻ 6 mà tách sớm làm hở khe giữa hai nét.","Hai thân nét bị choãi rộng hoặc chụm đáy vào nhau.","Viết dấu râu chữ Ư từ dưới lên hoặc đặt rời xa thân."]
    ],
    "th-h12": [
      "Hoàn thành đủ 29 chữ hoa với V, X (5 ô li) và Y (8 ô li), cả ba đều viết liền mạch.",
      ["Chữ V (liền 3 nét): từ đường kẻ 5 lượn lên đường kẻ 6 → kéo lượn dọc xuống đường chân → đưa móc xuôi phải lên đường kẻ 6, dừng ở đường kẻ 5.","Chữ X (1 nét liền): từ đường kẻ 5 viết móc hai đầu trái xuống đường chân, lượn chéo lên đường kẻ 6 rồi kéo móc hai đầu phải xuống đường chân, dừng ở đường kẻ 2.","Chữ Y (liền 2 nét): viết nét 1 giống chữ U rồi rê thẳng lên đường kẻ 6, đổi chiều kéo nét khuyết dưới xuống 3 ô li dưới đường chân, giao đúng đường chân, dừng ở đường kẻ 2."],
      ["Hai nửa chữ V hoặc X mở quá rộng, không cân đối.","Nhấc viết tách chữ X thành hai gạch chéo rời nhau.","Khuyết dưới chữ Y kéo thiếu 3 ô li dưới đường chân hoặc giao lệch đường chân."]
    ],
    "th-hnh1": [
      "Thu gọn nhóm chữ hoa A tới H xuống cỡ Nhỏ (2 ô li rưỡi, G cao 4 ô li) và chép trọn hai câu tục ngữ.",
      ["Giữ đỉnh chữ hoa chạm giữa đường kẻ 3 và 4; các vòng xoắn của B, C, D, Đ, E, Ê và nét khuyết của G, H nhỏ gọn, còn khe sáng.","Khi chép câu: canh chữ hoa đầu câu cao 2 ô li rưỡi, chữ thường 1 ô li, dấu phẩy và dấu chấm gọn sát chữ trước."],
      ["Quen tay viết chữ hoa cỡ Nhỏ cao vọt lên 4–5 ô li.","Bóp viết chặt làm các vòng xoắn bị bít kín.","Quên dấu phẩy, dấu chấm hoặc cách tiếng không đều."]
    ],
    "th-hnh2": [
      "Thu gọn 11 chữ hoa I tới R ở cỡ Nhỏ (cao 2 ô li rưỡi, rộng gọn khoảng 2 ô li) và chép tục ngữ.",
      ["Chữ I gọn khoảng 1 ô li, chữ M rộng khoảng 2 ô li rưỡi tới 3 ô li; dấu mũ Ô, dấu râu Ơ và nét lượn chân Q viết thật gọn.","Chép trọn câu thẳng hàng trên đường chân, giữ dấu thanh nhỏ gọn không chạm dòng trên."],
      ["Chữ M, N kéo bè ngang làm dòng chữ chật chội.","Dấu mũ Ô hay dấu thanh viết quá lớn ở cỡ Nhỏ.","Cuối câu chữ nghiêng hoặc trượt khỏi đường chân."]
    ],
    "th-hnh3": [
      "Hoàn thiện 7 chữ hoa cuối bảng (S tới Y) ở cỡ Nhỏ và chép câu có dấu phẩy, dấu chấm, dấu chấm than.",
      ["Viết liền mạch S, T, V, X cao 2 ô li rưỡi; U, Ư, Y vẫn rê thẳng lên giữa đường kẻ 3–4, khuyết dưới Y xuống 1 ô li rưỡi và giao đúng đường chân.","Tiếng Suỵt đặt dấu nặng ngay dưới chữ y; dấu chấm than (!) đặt gọn sát sau chữ cuối câu."],
      ["Khuyết dưới chữ Y kéo sâu chạm dòng dưới.","Thu nhỏ S, T, X bị gãy góc, mất độ lượn mềm.","Quên dấu chấm than hoặc viết vội ở cuối câu dài."]
    ],
    "th-hnh4": [
      "Rèn chép trọn một đoạn ca dao lục bát quen thuộc ở cỡ Nhỏ, giữ đều nhịp tay suốt bốn dòng thơ.",
      ["Đọc thuộc từng cặp câu 6–8 chữ trước khi viết để viết mạch lạc, ít phải ngẩng lên nhìn mẫu.","Viết hoa đúng chữ đầu mỗi dòng (Công, Nghĩa, Một, Cho) và tên riêng Thái Sơn; canh chữ hoa cao 2 ô li rưỡi, chữ thường 1 ô li."],
      ["Quên viết hoa chữ đầu dòng thơ hoặc tên riêng Thái Sơn.","Dòng 8 chữ viết dồn sát nhau hơn dòng 6 chữ.","Bỏ sót dấu phẩy, dấu chấm ở cuối câu thơ."]
    ],
    "th-hnh5": [
      "Chép bài đồng dao dân gian bốn dòng và luyện đặt dấu chấm hỏi (?) gọn gàng ở cỡ Nhỏ.",
      ["Viết đều tay các vần khó trong bài (mèo, trèo, cau, chuột, chợ, muối, giỗ) và đặt dấu đúng chữ thứ hai của uô.","Dấu chấm hỏi (?) đặt sát sau chữ nhà, phần cong trên tròn gọn và dấu chấm nằm ngay trên đường chân."],
      ["Đặt dấu hỏi tách xa chữ cuối câu hoặc viết nghiêng ngả.","Đặt nhầm dấu thanh ở các tiếng chuột, muối."]
    ],
    "th-hnh6": [
      "Tổng kết giáo trình Sao Mai: chép đoạn đối thoại ngắn có đủ năm dấu câu thường gặp ở tiểu học.",
      ["Dấu hai chấm (:) gồm hai chấm nhỏ đặt thẳng hàng, sát chữ đứng trước; sau dấu hai chấm chừa khoảng trống rồi viết hoa chữ đầu lời nói.","Viết xong cả ba dòng, cùng ba mẹ đọc dò lại độ cao chữ hoa (2 ô li rưỡi), độ thẳng hàng và đủ năm dấu câu."],
      ["Chấm hai dấu của dấu hai chấm quá lớn hoặc đặt lệch nhau.","Quên viết hoa chữ đầu sau dấu hai chấm trong lời thoại.","Viết vội ở dòng cuối làm chữ lớn nhỏ không đều."]
    ],
    "free": [
      "Tự gõ nội dung bé thích (tên bé, tên người thân, câu ngắn hay bài thơ) để luyện viết trên lưới 4 ô li.",
      ["Gõ mỗi cụm từ hay câu thơ trên một dòng riêng để chữ thoáng, dễ tô.","Dùng cỡ Thường cho bé mới tập, chuyển sang cỡ Nhỏ khi bé đã quen viết chữ 1 ô li."],
      ["Gõ một đoạn quá dài trên cùng một dòng làm câu bị ngắt xuống nhiều hàng.","Chọn nội dung quá nhiều chữ khó làm bé nhanh mỏi tay."]
    ]
  },
  "NHAPMON": [
    {
      "t": "Ngồi đúng tư thế",
      "p": [
        "Lưng thẳng, ngực không tì vào mép bàn, hai chân đặt vững trên sàn.",
        "Mắt cách màn hình hoặc trang giấy khoảng 25 tới 30 cm, chừng một gang tay lớn của người lớn.",
        "Sao Mai là chữ đứng nên đặt giấy hoặc máy thẳng trước ngực, mép dưới song song với mép bàn. Tay không cầm viết giữ nhẹ góc giấy hoặc máy.",
        "<b>Bé thuận tay trái</b>: đặt giấy hoặc máy lệch qua bên trái người một chút, rồi xoay nhẹ qua phải theo chiều kim đồng hồ. Bàn tay để dưới dòng đang viết, cổ tay thẳng, không vòng lên trên, để nhìn rõ chữ và không quệt tay vào nét vừa viết."
      ]
    },
    {
      "t": "Cầm viết bằng ba ngón tay",
      "p": [
        "Ngón cái và ngón trỏ giữ hai bên thân viết (hoặc S Pen), ngón giữa đỡ bên dưới. Cổ tay thả lỏng, không bóp chặt.",
        "Đầu ngón tay cách ngòi khoảng 2 cm để nhìn rõ ngòi và đường kẻ.",
        "Trước khi viết, ba mẹ và bé có thể cùng xòe rồi nắm bàn tay năm lần cho ngón tay dẻo."
      ]
    },
    {
      "t": "Lưới 4 ô li",
      "p": [
        "<b>Đường chân</b> là đường kẻ đậm, nơi các chữ đứng thẳng hàng. Mỗi dòng chia 4 ô li.",
        "<b>Cỡ Thường</b>: thân chữ cao 2 ô li, dùng khi mới tập. <b>Cỡ Nhỏ</b>: thân chữ cao 1 ô li, dùng khi tay đã vững.",
        "Giữa hai tiếng chừa một khoảng rộng bằng một chữ o."
      ],
      "demo": ["~so","~congkin","~khuyettren"]
    },
    {
      "t": "Bốn bước học mỗi bài",
      "p": [
        "<b>Xem</b>: Xem viết chậm để biết điểm đặt viết, chiều đưa viết và thứ tự từng nét. Sau đó bấm <b>Tự tô từng nét</b> để app kiểm tra chiều viết, rồi <b>Nhìn rồi tự viết</b> để thử nhớ.",
        "<b>Tô</b>: tô chậm theo nét đứt, hết một nét mới nhấc viết. Lỡ lệch thì dùng Gôm sửa lại. Chữ mẫu nhạt dần qua ba bậc: tô rõ, tô mờ, rồi chỉ còn chấm gợi ý chỗ đặt viết.",
        "<b>Chép</b> và <b>Bài ôn</b>: nhìn chữ mẫu tự viết, rồi ôn lại cả bài để tay nhớ nét. Chép xong bấm <b>So sánh</b> để xem chữ lệch chỗ nào, rồi tự chấm <b>Đạt</b> hoặc <b>Luyện thêm</b>.",
        "<b>Buổi tập hôm nay</b> trong Giáo trình xếp sẵn 15 phút: khởi động, bài mới, bài ôn."
      ]
    },
    {
      "t": "Dành cho ba mẹ",
      "p": [
        "Trẻ 6, 7 tuổi chỉ tập trung tốt khoảng 15 tới 20 phút mỗi lần. Mỗi ngày một bài ngắn tốt hơn ngồi viết liền một giờ.",
        "Khen cụ thể điều bé làm tốt hôm nay: ngồi thẳng, chữ o tròn, nhớ đặt dấu. Không so sánh bé với bạn khác.",
        "Có thể xuất tập viết PDF, in trắng đen khổ A4 hoặc A5 để bé tập thêm trên giấy bằng viết chì."
      ]
    }
  ],
  "WORDS": {
    "n": ["in","tin"],
    "m": ["tim","im"],
    "p": ["pin"],
    "o": ["to","no"],
    "ô": ["tô","tôm"],
    "ơ": ["nơ","mơ"],
    "a": ["nai","táo"],
    "ă": ["năm","mắt"],
    "â": ["mâm","nấm"],
    "d": ["dưa","dâu"],
    "đ": ["màu đỏ","đôi đũa"],
    "q": ["quà","quạt"],
    "c": ["con cá","con cua"],
    "x": ["cái xô","xôi đậu"],
    "e": ["mẹ","cái xe"],
    "ê": ["con dê","tập đếm"],
    "l": ["lá me","lúa non"],
    "b": ["em bé","con bò"],
    "h": ["hoa đào","cái hộp"],
    "k": ["cái kéo","con kiến"],
    "y": ["y tá","cái yếm"],
    "g": ["con gà","cái gối"],
    "v": ["con vịt","cái võng"],
    "r": ["con rùa","cái rổ"],
    "s": ["con sóc","cuốn sách"],
    "A": ["An","Anh"],
    "Ă": ["Ăn cơm"],
    "Â": ["Ân cần","Ấm áp"],
    "B": ["Bình","Ba Bể"],
    "C": ["Cúc","Cầu vồng"],
    "D": ["Duy","Dũng"],
    "Đ": ["Đức","Côn Đảo"],
    "E": ["Em ngoan"],
    "Ê": ["Ê Đê","Êm ái"],
    "G": ["Giang","Gò Công"],
    "H": ["Hội An","Hòa Bình"],
    "I": ["In tranh","Ích lợi"],
    "K": ["Kiên","Khánh"],
    "L": ["Lan","Đà Lạt"],
    "M": ["Mai","Cà Mau"],
    "N": ["Nam","Hà Nội"],
    "O": ["Oanh","Ong mật"],
    "Ô": ["Ông nội","Ô tô"],
    "Ơ": ["Ơn nghĩa","Ở hiền"],
    "P": ["Phúc","Phượng"],
    "Q": ["Quân","Quê nhà"],
    "R": ["Rạch Giá","Rừng cây"],
    "S": ["Sa Pa","Sài Gòn"],
    "T": ["Tâm","Tây Ninh"],
    "U": ["Uyên","U Minh"],
    "Ư": ["Ước mơ","Ứng Hòa"],
    "V": ["Vân","Vũng Tàu"],
    "X": ["Xuân","Xanh mát"],
    "Y": ["Yên Bái","Yêu mẹ"]
  }
};
