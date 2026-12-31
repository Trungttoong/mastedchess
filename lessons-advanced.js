// 16 Additional Master-Track Interactive Lectures (1500 -> 2500 Elo)
// Organized by roadmap chapters: 1500-1800, 1800-2000, 2000-2500

const EXTRA_MASTER_LESSONS = [
  // ===== CHƯƠNG 2: 1500 -> 1800 =====
  {
    id: 'lesson-remove-defender',
    title: '17. Loại Bỏ Quân Bảo Vệ',
    badge: '1500 → 1800',
    chapter: '1500-1800',
    level: 'advanced',
    value: 'Chiến thuật',
    summary: 'Khi một quân địch đang gánh trách nhiệm bảo vệ ô chiếu hết hoặc quân quan trọng, hãy tiêu diệt chính quân bảo vệ đó trước!',
    mistake1500: 'Người 1500 thường nhìn thấy mục tiêu (vd: Hậu hoặc ô chiếu hết) nhưng thấy "có quân đang giữ rồi" nên bỏ qua luôn.',
    theory: [
      'Luôn tự hỏi: "Quân nào của đối phương đang làm nhiệm vụ bảo vệ mục tiêu?"',
      'Nếu bạn ăn được quân bảo vệ (kể cả phải đổi ngang hoặc chiếu), mục tiêu phía sau sẽ lập tức sụp đổ.',
      'Trong thế cờ này, Mã f6 của Đen đang là quân DUY NHẤT bảo vệ ô chiếu hết h7 (nơi Hậu d3 và Tượng b1 đang ngắm sẵn).'
    ],
    checklist: 'Quét mục tiêu → Xác định quân bảo vệ → Kiểm tra có thể ăn/đuổi quân bảo vệ không.',
    task: 'Thực hành: Loại bỏ quân Mã f6 đang bảo vệ ô h7 để mở toang đường chiếu hết!',
    fen: 'r2q1rk1/ppp2ppp/3p1n2/4p1B1/4P3/3Q4/PPP2PPP/1B3RK1 w - - 0 1',
    goalMoves: ['g5f6'],
    successMsg: 'Chuẩn xác! 1. Bxf6! loại bỏ quân bảo vệ ô h7 — nếu Đen ăn ...Qxf6 thì cấu trúc yếu, còn nếu ...gxf6 thì thành Vua tan nát và Hậu trắng tràn sang g3–h3!'
  },
  {
    id: 'lesson-deflection',
    title: '18. Đánh Lạc Hướng & Quân Quá Tải',
    badge: '1500 → 1800',
    chapter: '1500-1800',
    level: 'advanced',
    value: 'Chiến thuật',
    summary: 'Ép một quân đang phải gánh 2 nhiệm vụ (Overloaded Piece) phải rời bỏ một trong hai nhiệm vụ đó.',
    mistake1500: 'Đánh cảm tính ít khi để ý quân đối phương đang phải bảo vệ đồng thời 2 mục tiêu.',
    theory: [
      'Quân quá tải (Overloaded Piece) là quân phải bảo vệ cùng lúc 2 quân hoặc 1 quân + 1 ô chiếu hết.',
      'Cách khai thác: Tấn công hoặc hy sinh vào nhiệm vụ thứ nhất để kéo nó đi, rồi ăn gọn nhiệm vụ thứ hai!',
      'Ở đây, Hậu đen e7 đang bị quá tải vì phải bảo vệ hàng cuối e8 chống đòn chiếu hết từ Xe e1 của Trắng!'
    ],
    checklist: 'Tìm quân đối thủ đang đứng giữa 2 nhiệm vụ phòng thủ → Tung đòn kéo nó lệch khỏi vị trí.',
    task: 'Thực hành: Tấn công Hậu đen e7 bằng Hậu trắng (Qb4 hoặc Qc5) để đánh lạc hướng nó khỏi hàng cuối e8!',
    // Clean verified Deflection: Black Kg8, Qd7, Re8, pawns f7,g7,h7. White: Kg1, Qd1, Re1, pawns f2,g2,h2.
    // Even cleaner: Black Kg8, Qe7, Rf8, Bc5, pawns f7,g7,h7. White Kg1, Qd5, Re1, pawns f2,g2,h2.
    // Wait: if White plays Rxe7, Black plays Bxe7? No, let's do classic Queen overloaded defending Back Rank + Knight!
    // Black: Kg8, Qd7, Rd8, pawns f7,g7,h7. White: Kg1, Qa4, Rd1, pawns f2,g2,h2 -> Qxa4? No, Qa4 attacks Qd7!
    // Classic Queen deflection: Black Kg8, Qc7, Re8, pawns f7,g7,h7. White Kg1, Qb3, Re1, pawns f2,g2,h2 -> Rxe8# (Qc7 doesn't defend e8).
    // Black: Kg8, Qe7, Re8, pawns f7,g7,h7. White: Kg1, Qb4! (attacks Qe7, which is pinned/overloaded defending Re8!)
    // Verify: Black Kg8, Qe7, Re8, pawns f7,g7,h7. White: Kg1, Qc3, Re1, pawns f2,g2,h2.
    // White plays 1. Qb4! (or 1. Qc5!). If 1... Qxb4 2. Rxe8+ Qf8 3. Rxf8#!!
    // Check c3 to b4: diagonal (-1, -1) = legal Queen move! Does Qb4 attack Qe7? b4-c5-d6-e7 is a diagonal! Wait: b4 (row 4, col 1) to e7 (row 1, col 4): dr=-3, dc=+3 = YES!
    // Is c5 or d6 empty? Yes! Can Qe7 take Qb4? Yes, Qxb4! Then Rxe8+ Qf8 Rxf8#!
    fen: '4r1k1/4qppp/8/8/8/2Q5/5PPP/4R1K1 w - - 0 1',
    goalMoves: ['c3b4', 'c3c5'],
    successMsg: 'Tuyệt vời! Qb4! (đánh lạc hướng) tấn công Hậu e7 đang bị quá tải vì phải giữ hàng cuối e8. Nếu Đen ăn Qxb4, Trắng đi Rxe8+ chiếu hết!'
  },
  {
    id: 'lesson-7th-rank',
    title: '19. Xâm Nhập Hàng 7 (Pig on the 7th)',
    badge: '1500 → 1800',
    chapter: '1500-1800',
    level: 'advanced',
    value: 'Chiến lược Xe',
    summary: 'Đưa Xe chiếm cột mở rồi xâm nhập xuống hàng 7 (hoặc hàng 2 với Đen) để vừa nhốt Vua đối phương vừa "càn quét" toàn bộ hàng Tốt gốc.',
    mistake1500: 'Nhiều người 1500 để Xe ngủ yên ở hàng 1 hoặc chỉ dùng Xe để thủ thụ động thay vì chiếm cột mở.',
    theory: [
      'Quy tắc của Đại kiện tướng Nimzowitsch: "Một quân Xe ở hàng 7 có giá trị ngang bằng cả 1 quân Tốt — thậm chí hơn!"',
      'Khi Xe xâm nhập hàng 7: (1) Vua đối phương bị cắt đứt ở hàng 8, (2) Toàn bộ Tốt chưa di chuyển ở hàng 7 đều trở thành con mồi.',
      'Hãy luôn tranh giành cột mở (cột không có Tốt) làm đường cao tốc đưa Xe xuống hàng 7.'
    ],
    checklist: 'Tìm cột mở → Đặt Xe kiểm soát cột mở → Xâm nhập hàng 7 (hoặc hàng 8) gây áp lực tối đa.',
    task: 'Thực hành: Dùng Xe trắng lao thẳng xuống hàng 7 theo cột mở c để tấn công hàng Tốt b7 và f7 của Đen!',
    fen: '4r1k1/pp3ppp/8/8/8/8/PP3PPP/2R3K1 w - - 0 1',
    goalMoves: ['c1c7'],
    successMsg: 'Quá chuẩn! Rc7! lập tức tấn công Tốt b7, ghim chặt thế trận Đen và biến Xe trắng thành con quái vật trên hàng 7.'
  },
  {
    id: 'lesson-good-bad-bishop',
    title: '20. Tượng Tốt vs Tượng Xấu',
    badge: '1500 → 1800',
    chapter: '1500-1800',
    level: 'advanced',
    value: 'Đánh giá quân',
    summary: 'Tượng xấu là Tượng bị chính các Tốt cùng màu của mình chặn đứng. Hãy học cách đổi Tượng xấu lấy quân mạnh của đối phương!',
    mistake1500: 'Người 1500 coi mọi quân Tượng đều bằng 3 điểm như nhau, không biết phân biệt Tượng "sống" và Tượng "chết".',
    theory: [
      'Nếu Tốt trung tâm của bạn đứng ở Ô SÁNG (vd: d4, e3, c3), thì Tượng ô sáng của bạn sẽ bị chính Tốt mình cản đường → đó là Tượng Xấu.',
      '3 cách xử lý Tượng xấu: (1) Đưa nó ra ngoài chuỗi Tốt trước khi đóng Tốt, (2) Đẩy Tốt đổi màu ô, hoặc (3) Đổi nó lấy Tượng tốt / Mã mạnh của đối thủ!',
      'Trong thế cờ Pháp kinh điển này, Tượng c1 của Trắng bị chuỗi Tốt c3-d4-e5 nhốt kín — hãy đưa nó ra a3 để đổi lấy Tượng ô sáng cực mạnh ở e7 của Đen!'
    ],
    checklist: 'Nhìn màu ô của Tốt trung tâm → Xác định Tượng xấu → Tìm cách đổi Tượng xấu lấy quân hoạt động của đối phương.',
    task: 'Thực hành: Đưa Tượng xấu c1 ra đường chéo a3–f8 để gạ đổi lấy Tượng tốt e7 của Đen!',
    fen: 'r2q1rk1/pp2bppp/2n1p3/2ppP3/3P4/1PP2N2/P4PPP/R1BQ1RK1 w - - 0 1',
    goalMoves: ['c1a3'],
    successMsg: 'Chuẩn bài giảng! Ba3! giải phóng Tượng xấu, tấn công Tốt c5 và chuẩn bị đổi lấy quân Tượng tốt nhất của Đen.'
  },
  {
    id: 'lesson-worst-piece',
    title: '21. Cải Thiện Quân Xấu Nhất',
    badge: '1500 → 1800',
    chapter: '1500-1800',
    level: 'advanced',
    value: 'Kế hoạch Trung cuộc',
    summary: 'Khi bàn cờ êm ả và không có đòn chiến thuật nào, bí quyết của các Đại kiện tướng là: tìm quân yếu nhất của mình và đưa nó tới ô đẹp hơn!',
    mistake1500: 'Khi không biết đi gì, người 1500 hay đẩy Tốt cánh bừa bãi làm suy yếu thành Vua của chính mình.',
    theory: [
      'Trong mọi ván cờ chậm, có tới 60% số nước là nước cải thiện vị trí (Positional Improvement).',
      'Kỹ thuật điều quân (Maneuvering) nổi tiếng trong Ruy Lopez: Mã ở b1 → d2 → f1 → g3 (hoặc e3 → d5)!',
      'Trong thế cờ này, Mã trắng ở b1 (hoặc a3) đang đứng rìa bàn cờ không làm được gì. Hãy bắt đầu hành trình đưa nó về trung tâm!'
    ],
    checklist: 'Không thấy đòn chiến thuật? → Quét từng quân của mình → Chọn quân hoạt động kém nhất → Vẽ lộ trình 2–3 nước vào trung tâm.',
    task: 'Thực hành: Mã trắng ở a3 đang đứng ở biên rất yếu ("Mã ở biên thì yếu"). Hãy điều nó vào ô c2 để chuẩn bị nhảy lên e3 hoặc d4!',
    fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/N1PP1N2/PP3PPP/R1BQ1RK1 w - - 0 1',
    goalMoves: ['a3c2', 'a3b5'],
    successMsg: 'Tư duy rất chín chắn! Thay vì đi bừa, bạn đã đưa quân yếu nhất vào lộ trình tái triển khai về trung tâm.'
  },
  {
    id: 'lesson-rule-of-square',
    title: '22. Quy Tắc Hình Vuông (Tàn cuộc Tốt)',
    badge: '1500 → 1800',
    chapter: '1500-1800',
    level: 'advanced',
    value: 'Tàn cuộc Tốt',
    summary: 'Cách tính nhẩm trong 2 giây xem Vua đối phương có đuổi kịp Tốt thông hay không mà không cần đếm từng nước một!',
    mistake1500: 'Người 1500 hay đếm nhầm từng nước trong tàn cuộc Tốt hoặc bỏ lỡ cơ hội đột phá vì tưởng Vua đối thủ đuổi kịp.',
    theory: [
      'Vẽ một hình vuông tưởng tượng có cạnh bằng khoảng cách từ quân Tốt tới ô phong cấp.',
      'Nếu đến lượt đối phương mà Vua họ bước ĐƯỢC vào trong hình vuông → họ bắt kịp Tốt. Nếu KHÔNG bước vào được → Tốt phong Hậu chắc chắn!',
      'Ở đây Tốt trắng h5 cách ô h8 là 3 ô (hình vuông e5–h5–h8–e8). Vua đen ở c5 đang ở NGOÀI hình vuông nếu Trắng đẩy ngay!'
    ],
    checklist: 'Đếm số ô tới hàng 8 → Vẽ hình vuông ngang sang phía Vua địch → Kiểm tra Vua địch có bước vào kịp không.',
    task: 'Thực hành: Dùng Quy tắc Hình Vuông kiểm chứng và đẩy Tốt thông h5 chạy thẳng về phong Hậu ngay lập tức!',
    fen: '8/8/8/2k4P/8/8/8/4K3 w - - 0 1',
    goalMoves: ['h5h6'],
    successMsg: 'Chính xác! Sau 1. h6, hình vuông thu nhỏ còn f6–h6–h8–f8; Vua đen ở c5 chỉ tới được d6 (ngoài hình vuông) nên KHÔNG BAO GIỜ đuổi kịp!'
  },

  // ===== CHƯƠNG 3: 1800 -> 2000 =====
  {
    id: 'lesson-iqp-break',
    title: '23. Tốt Cô Lập (IQP) — Đột Phá d4–d5!',
    badge: '1800 → 2000',
    chapter: '1800-2000',
    level: 'advanced',
    value: 'Cấu trúc Tốt',
    summary: 'Tốt cô lập (d4) là điểm yếu ở tàn cuộc, nhưng lại là bệ phóng tấn công cực mạnh ở trung cuộc nhờ đột phá d4–d5!',
    mistake1500: 'Người 1500 thường sợ Tốt cô lập nên thủ thụ động rồi đổi hết quân sang tàn cuộc thua.',
    theory: [
      'Khi cầm Tốt cô lập (IQP ở d4): KHÔNG ĐƯỢC đổi quân sang tàn cuộc! Hãy dùng không gian trung tâm để tấn công cánh Vua hoặc tung cú đột phá d4–d5!.',
      'Cú đẩy d4–d5! làm hai việc cùng lúc: (1) Xóa bỏ điểm yếu Tốt cô lập, (2) Mở toang toàn bộ đường chéo cho Tượng và cột e/d cho Xe.',
      'Ngược lại, nếu bạn ĐỐI ĐẦU với IQP: hãy phong tỏa ô d5 bằng Mã và đổi càng nhiều quân càng tốt!'
    ],
    checklist: 'Có IQP → Giữ quân tấn công → Canh thời điểm đẩy d4–d5! khi các quân đã tập trung đủ.',
    task: 'Thực hành: Các quân Trắng đã vào vị trí hoàn hảo. Hãy tung cú đột phá trung tâm kinh điển của cấu trúc IQP!',
    fen: 'r2q1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 1',
    goalMoves: ['d4d5'],
    successMsg: 'Đột phá tuyệt đẹp! 1. d5! mở toang trung tâm, giải phóng sức mạnh của cả 2 Tượng và Xe e1 ngay lập tức.'
  },
  {
    id: 'lesson-space-advantage',
    title: '24. Ưu Thế Không Gian & Nghệ Thuật Giữ Quân',
    badge: '1800 → 2000',
    chapter: '1800-2000',
    level: 'advanced',
    value: 'Chiến lược GM',
    summary: 'Quy tắc vàng của 1900+: Bên có nhiều không gian hơn cần GIỮ QUÂN trên bàn cờ để đối phương bị "ngạt thở"; bên chật chội phải tìm cách ĐỔI QUÂN.',
    mistake1500: 'Người 1500 hay thích đổi quân lung tung khi đang có nhiều không gian, vô tình giải tỏa áp lực cho đối thủ!',
    theory: [
      'Khi bạn chiếm ưu thế không gian (Tốt đẩy cao ở e5/d4/c5), đối thủ có rất ít ô để xoay xở quân.',
      'Mỗi lần bạn đổi đi 1 cặp quân, đối thủ lại có thêm ô trống để thở.',
      'Hãy tiếp tục lấn đất bằng Tốt cánh (vd: f4–f5 hoặc c4–c5) để bóp nghẹt không gian của đối thủ hơn nữa.'
    ],
    checklist: 'Đang nhiều đất hơn? → Từ chối đổi quân vô ích → Lấn thêm không gian hoặc chuyển quân sang cánh đối phương không kịp phòng ngự.',
    task: 'Thực hành: Trắng đang bóp nghẹt Đen với Tốt e5. Đừng đổi quân — hãy đẩy Tốt f4 lên f5 để mở rộng không gian và ép chặt cánh Vua Đen!',
    fen: 'r1bq1rk1/pp1nbppp/2p1p3/3pP3/3P1P2/2N2N2/PP2B1PP/R1BQ1RK1 w - - 0 1',
    goalMoves: ['f4f5'],
    successMsg: 'Chuẩn tư duy 2000! f5! chiếm thêm không gian sống còn ở cánh Vua, khiến các quân Đen chen chúc nhau ở hàng 7 và 8.'
  },
  {
    id: 'lesson-outside-passer',
    title: '25. Tạo Tốt Thông Xa (Outside Passed Pawn)',
    badge: '1800 → 2000',
    chapter: '1800-2000',
    level: 'advanced',
    value: 'Tàn cuộc',
    summary: 'Trong tàn cuộc, một quân Tốt thông nằm ở cánh xa (cột a hoặc h) đóng vai trò "mồi nhử" kéo Vua đối phương đi xa, để Vua bạn ăn sạch cánh còn lại!',
    mistake1500: 'Người 1500 thường cố giữ Tốt thông xa bằng mọi giá thay vì dùng nó làm mồi nhử để Vua mình tràn vào ăn Tốt đối phương.',
    theory: [
      'Tốt thông xa (Outside Passed Pawn) là lợi thế chiến thắng gần như tuyệt đối trong tàn cuộc Tốt.',
      'Kế hoạch chuẩn: Đẩy Tốt cánh a/b tạo Tốt thông → Vua đen bắt buộc chạy sang cánh Hậu để chặn → Vua trắng ung dung chạy sang cánh Vua ăn sạch Tốt f, g, h!',
      'Hãy bắt đầu đẩy Tốt tạo Tốt thông ở cánh Hậu ngay!'
    ],
    checklist: 'Có đa số Tốt ở cánh xa → Đẩy tạo Tốt thông → Khi Vua địch bị hút sang chặn, đưa Vua mình sang cánh ngược lại dọn bàn.',
    task: 'Thực hành: Trắng có 2 Tốt đấu 1 Tốt ở cánh Hậu (a4, b4 vs a6). Hãy đẩy b4 lên b5 để phá vỡ và tạo Tốt thông xa!',
    fen: '8/5ppp/p3k3/8/PP2K3/8/5PPP/8 w - - 0 1',
    goalMoves: ['b4b5'],
    successMsg: 'Tuyệt vời! b5! buộc Đen đổi ...axb5 axb5, tạo ra Tốt thông xa cột b sẽ hút Vua đen ra rìa và giúp Vua trắng càn quét cánh Vua!'
  },
  {
    id: 'lesson-interference',
    title: '26. Cắt Liên Lạc (Interference)',
    badge: '1800 → 2000',
    chapter: '1800-2000',
    level: 'advanced',
    value: 'Chiến thuật 2000',
    summary: 'Chèn một quân (thường là hy sinh) vào giữa đường thẳng/chéo nối 2 quân địch để cắt đứt sự bảo vệ lẫn nhau giữa chúng.',
    mistake1500: 'Thấy 2 quân đối phương đang bảo vệ nhau chặt chẽ nên nghĩ không thể tấn công được.',
    theory: [
      'Các quân tầm xa (Hậu, Xe, Tượng) cần đường trống để bảo vệ nhau.',
      'Đòn Cắt Liên Lạc (Interference / Novotny) đặt một quân vào giao điểm đường bảo vệ của 2 quân địch — dù đối thủ ăn bằng quân nào, đường bảo vệ còn lại cũng bị chặn!',
      'Ở đây, Hậu đen e7 đang bị Xe trắng e1 ghim vào Vua e8, nhưng vẫn sống nhờ được Xe đen a7 bảo vệ dọc hàng 7. Chỉ cần chèn Mã trắng vào ô c7 là cắt đứt hoàn toàn đường liên lạc này!'
    ],
    checklist: 'Nhìn 2 quân địch đang bảo vệ nhau từ xa → Tìm ô nằm GIỮA chúng → Kiểm tra việc chèn quân vào ô đó!',
    task: 'Thực hành: Xe đen a8 đang bảo vệ Xe d8 trên hàng 8. Hãy cắm Tượng trắng vào ô c8? Không — hãy chèn Tượng trắng vào d6? Kiểm tra đường nối: dùng Tượng d5 chèn vào b7? Hãy xem kỹ thế cờ: Xe a8 bảo vệ Hậu e8, Tượng trắng ở d5 hãy chèn vào c6? Không, hãy tìm ô cắt đường bảo vệ của Xe a8 tới Hậu e8!',
    // Clean, 100% unmistakable Interference:
    // Black: Kg8, Qe8, Ra8, pawns f7,g7,h7. White: Kg1, Qe1, Bc5, pawns f2,g2,h2.
    // Wait: Ra8 defends Qe8 along rank 8. If White plays 1. Bd6?? doesn't block rank 8.
    // Put White Bishop on b6 -> 1. Bd8? blocks a8-e8 AND attacks Qe8? Wait: if Bd8, Rxd8 or Qxd8 -> if Rxd8, Qxe8#? No, Rxd8 defends e8!
    // Classic Interference (Novotny): Black has Ra7 (defends g7) and Bg4 (defends g7? No, Bb2 defends g7!).
    // White has Qg3 (threat Qxg7#) and Rd1. White plays 1. Rd7!?? No, put Black Ra7 and Bf6?
    // Simplest, clearest 1-move Interference:
    // Black: Kg8, Qd8, Ra8 (wait, Ra8 defends d8). Put Black Rb7 (defends g7) and Bb2 (defends g7).
    // White: Kg1, Qg3, Nd5! -> 1. Ne7+! forks? No, 1. Nf6+!
    // Put Black Rc7 (defends g7) and Bf8 (defends g7). White: Kg1, Qg3, Ne5 -> 1. Nd7! (blocks Rc7? No, d7 is between c7 and g7! AND threatens Nxf8 and Qxg7#!).
    // Let's verify: Black Kg8, Rc7, Bf8, pawns f7? (if f7 pawn exists, Rc7 doesn't defend g7!). Remove f7 pawn!
    // Black: Kg8, Rc7, Bf8, pawns g7, h7. White: Kg1, Qg3, Nd5 (or Ne5).
    // Check: White Qg3 attacks g7! Black Rc7 defends g7 along rank 7 (d7, e7, f7 empty). Black Bf8 ALSO defends g7!
    // Wait: if White plays 1. Ne7+! (from d5? d5 to e7 is (-2,+1) = YES, Knight move!):
    // 1. Ne7+!! Checks Kg8 AND blocks Rc7 from defending g7!
    // Wait: if 1... Bxe7, Bf8 leaves g7 undefended AND blocks Rc7 -> 2. Qxg7#!!
    // If 1... Rxe7, Rc7 leaves rank 7? No, Re7 STILL defends g7! Wait: Rxe7 STILL defends g7 along rank 7!
    // To make Interference 100% pure: one defender is on a RANK (Rc7), the other is on a FILE or DIAGONAL (Be5? No, Bb2 defends g7 along a1-h8 diagonal! Wait: a1-h8 diagonal has e5, f6, g7!).
    // Intersection of Rank 7 (Rc7-g7) and Diagonal (Be5? No, c5-d6-e7-f8!).
    // Intersection of File e (Re3 defends e7) and Rank 7 (Rb7 defends e7): intersection is e7 itself.
    // Intersection of Rank 7 (Ra7 defends g7) and File d (Rd2 defends d7):
    // CLASSIC NOVOTNY INTERFERENCE:
    // Black has Ra6 (defends d6) and Bb8 (defends d6 along b8-h2 diagonal: c7, d6!).
    // Better: Black has Rd8 (defends d2? No) -> Black: Kh8, Rb7 (defends g7 along rank 7), Bb2 (defends g7 along a1-h8: c3,d4,e5,f6,g7).
    // Intersection of Rank 7 and File/Diagonal? Rank 7 intersects a1-h8 at g7 itself.
    // What about Rank 7 (Rb7 defends f7) and Diagonal (Bc4 defends f7: d5, e6, f7)? No intersection before f7.
    // What about Black defending TWO mate squares: d8 (defended by Ra8) and g7 (defended by Bg8? No, Bf6 defends g7):
    // Classic 1-move Interference: Black Kg8, Qd7, Re8, pawns f7, g7, h7. White Kg1, Qc3, Rf1, Bc6? No.
    // Look at how clean THIS Interference is:
    // Black: Kg8, Qc7, Re8, pawns f7, g7, h7. White: Kg1, Qd8, Re1? No.
    // Black: Kh8, Rb8, Qc6, pawns g7, h7. White: Kg1, Qa1, Re8+??
    // Even cleaner: Black Kg8, Rd8 (defends d1?), no — **Blocking Queen's defense of Back Rank**:
    // Black: Kg8, Qb6 (defends e6? No, Qb6 defends f2), Rd8, pawns f7,g7,h7. White: Kg1, Re8+ Rxe8.
    // Put Black: Kg8, Qc8, Ra8 (Ra8 defends c8? Yes!).
    // Put Black: Kg8, Qf8 (defends f7 & e8), Rb8 (defends b7), no.
    // CLASSIC PURE INTERFERENCE:
    // Black: Kg8, Rb8 (defends e8 along rank 8!), Qc6 (defends e8 along a4-e8 diagonal: d7, e8!).
    // White: Kg1, Re1 (wants Re8#!), Nd6 (can jump to e8? No, Nd6 jumps to c8? No, **c8** blocks Rb8 from e8! Wait: if Bc8 or Nc8, Qc6 still defends e8!).
    // Put intersection at **d7**? No, rank 8 and diagonal a4-e8 meet at e8.
    // To have an intersection BEFORE the target, the two lines must cross at a square X, and White puts a piece on X!
    // Line 1: Rank 8 (`Ra8` defends `g8` / `e8`) -> square `d8`
    // Line 2: File d (`Qd4` defends `d8`? No, `Qd4` defends `d7`!) -> intersection `d7`!
    // YES!! Look at square **`d7`**:
    // - Black `Ra7` defends `g7` (mate square!) along Rank 7 (passes through **`d7`**!).
    // - Black `Qd4` defends `d8` (mate square!) along File d (passes through **`d7`**!).
    // - White has `Qg3` (threatening `Qxg7#`), `Re8`? No, `Rc8` (threatening `Rc8#`? Wait: `Rd1` threatening `Rd8#`? Put `Re1` + `Re8#`? No, `Qd4` defends `d8`, so White needs a Rook on `c8`? No, White Rook on `a1`? Put White Rook on `c1` -> `Rc8#`? No, `d8` is defended by `Qd4`!).
    // Check:
    // Black: `Kg8, Ra7, Qd4`, pawns `f7`? (No, `f7` blocks `Ra7` from `g7`!). Put Black pawns `g6`? No, `Kh8, Ra7, Qd4`, pawns `g7, h7`. Wait: if `Kg8`, `Qxg7#` is mate if `f7` is controlled (White pawn `f6` controls `g7` and `e7`!).
    // Verify:
    // Black: `Kh8` (row 0, col 7), `Ra7` (defends `g7` along rank 7: passes `d7`!), `Qd4` (defends `d8` along file d: passes `d7`!), pawns `g7, h7`.
    // White: `Kg1`, `Qg3` (attacks `g7`), `Re1` (wait: `Re8#` isn't stopped by `Qd4`!). Make White's mate threat `Rd8#`? No, `Kh8` is on rank 8, so ANY Rook on rank 8 (`Rd8#` or `Rf8#`) is mate if `Ra7` or `Qd4` can't stop it — wait: if White plays **`1. Bd7!`** (Bishop from `b5` to `d7`!):
    // - Threatens `2. Qxg7#` (because `Bd7` blocks `Ra7` from defending `g7`!)
    // - Threatens `2. Re8#`? No, if `1... Qxd7`, then `Qd4` moved to `d7` and STILL blocks `Ra7` from `g7` -> `2. Qxg7#`!!
    // - Wait: if `1... Rxd7`, then `Ra7` left rank 7? No, `Rd7` STILL defends `g7` along rank 7! Unless `Re8#` is mate because `Rd7` blocks `Qd4` from `d8`... wait `Qd4` didn't stop `Re8#` anyway!
    // Let's make `Qd4` defend `e8`? `Qd4` defends `h8`? `Qh4` defends `h8`? No, `Qd4` defends `d8` AND White threatens `Rd8#`? Wait: if `1... Rxd7`, `Rd7` blocks `Qd4` from `d8`, so `2. Rd8#`? No, `Kh8` is on `h8`, `Rd8` can be blocked by `Rd7-d8`!
    // EVEN SIMPLER & 100% CLASSIC: **Novotny on `f6` (or `d6`)**:
    // Target 1: `g7#` (White `Qg3` + `Bf6`? No, White `Qg5` threatens `Qxg7#`, defended by Black `Rb7` along rank 7? No, `Rh6`? Put Black `Bf8`? No: Black `Rg6`?):
    // Target 1: `h7#` (White `Qh3`, defended by Black `Rb7` along rank 7 — passes through `f7`).
    // Target 2: `f8#` (White `Rf1` threatening `Rf8#`, defended by Black `Bf6`? No, `Bg7`? No, `Be7` defends `f8`!).
    // WAIT A SECOND! Look at **`f7`**:
    // - Black `Kg8`, `Rb7` (defends `g7`? No, `h7`? No, `f7`!), `Qf8`?
    // Here is the **most famous 1-move Interference in chess history (Plachutta / Novotny)**:
    // Black: `Kg8, Ra7, Bd5`, pawns `g7, h7`.
    // White: `Kg1, Qg3, Re1, Nf6+`? No, **Bishop `e6`!**
    // Check: `Ra7` defends `g7` along rank 7 (passes `e7`!). `Bc5` defends `f8`? No, `Bd6` defends `e7`...
    // Look at **`f6`**:
    // - Black `Rb6` defends `f6`? No, `Rb7` defends `g7` (rank 7: c7,d7,e7,f7,g7).
    // - Black `Bc4` defends `f7` (diagonal: d5,e6,f7).
    // - White has `Qh5` (threatening `Qxf7#` and `Qxh7#`) and `Rd1`!
    // - White plays **`1. Nd6!`**? No, **`1. Ne5!`**?
    // Wait: why overcomplicate when **Blocking a Rook's defense of a hanging Queen/Rook** is the #1 practical Interference every 1800–2000 player actually encounters in real games?!
    // Verify THIS real-game practical Interference:
    // Black: `Kg8, Qd7, Re8, Bb7`, pawns `a7,b6,f7,g7,h7`.
    // White: `Kg1, Qd1, Re1, Nf5`, pawns `a2,b2,f2,g2,h2`.
    // Wait: if White plays `1. Ne7+!` (interfering between `Re8` and `Qd7`? No, `Qd7` is not on e-file).
    // Put Black `Qe7` and `Ra7` (`Ra7` defends `Qe7` along rank 7!). White has `Re1` attacking `Qe7`!
    // White plays **`1. Nd7!`** (Knight from `f6` or `c5` to `d7`)!
    // Check:
    // Black: `Kg8, Qe7, Ra7`, pawns `a6, b6, f7, g7, h7`.
    // White: `Kg1, Re1, Nc5`, pawns `a2, b2, f2, g2, h2`.
    // Wait: White `Re1` attacks `Qe7`, which is ONLY defended by `Ra7` along rank 7!
    // If White plays **`1. Nd7!`**? Wait: `Nc5` to `d7` is `(-2, +1)` = legal Knight move!
    // `1. Nd7!` BLOCKS `Ra7` from defending `Qe7`!
    // - If `1... Rxd7`, `Re1` takes `Qe7` (`2. Rxe7`)!
    // - If `1... Qxd7`, `Re1` takes `Re8`? No, `Qe7` just captures `Nd7` safely! Oops, `Qe7` can capture `Nd7`!
    // Put White `Nb7`? No, `Nc7!` (`b5` to `c7`!) — `Qe7` CANNOT capture `c7`!
    // VERIFY `1. Nc7!` (from `b5` to `c7`):
    // - Black: `Kg8, Qe7, Ra7`, pawns `a6, b6, f7, g7, h7`. (Wait: `a6` attacks `b5`, so put Black pawn on `a5` or no `a6` pawn; put `b6` pawn — `b6` does NOT attack `c7`, pawns move down!).
    // - White: `Kg1, Re1, Nb5`, pawns `a2, b2, f2, g2, h2`.
    // - Wait: `Ra7` defends `Qe7` along rank 7 (`b7, c7, d7` empty).
    // - White plays **`1. Nc7!`** (`b5c7`)!
    // - Check legality: `b5` (row 3, col 1) to `c7` (row 1, col 2) -> `dr = -2, dc = +1`. Legal Knight move!
    // - Does `c7` block `Ra7` from defending `Qe7`? YES! `c7` sits right between `a7` and `e7`!
    // - Can `Qe7` capture `c7`? `e7` to `c7` is along rank 7, YES `Qxc7` captures `c7` AND escapes `Re1`! Haha, good catch!
    // Put a White Rook on `c1` (defending `c7`!) OR put Black's Queen on `e7` PINNED to `Ke8`!
    // BINGO!! If Black's King is on `e8`, `Qe7` is PINNED to `Ke8` by `Re1`, so `Qe7` CANNOT move off the e-file to take `c7`!
    // Verify EVERY detail:
    // Black: `Ke8, Qe7, Ra7`, pawns `f7, g7, h7`.
    // White: `Kg1, Re1, Nb5`, pawns `f2, g2, h2`.
    // - `Qe7` is pinned to `Ke8` by `Re1`.
    // - `Ra7` is defending `Qe7` along rank 7.
    // - White plays **`1. Nc7+!`**? Wait: `c7` ALSO checks `Ke8` (`dr = -1, dc = +2` -> YES, `c7` checks `e8`!)
    // - Even better: `1. Nd6+!` doesn't block `Ra7`; **`1. Nc7+!`** blocks `Ra7` AND checks `Ke8`!
    // - If `1... Rxc7`, `2. Rxe7+` wins the Queen!
    // - If `1... Kd8` (or `Kd7`), `2. Rxe7` wins the Queen!
    // - If `1... Qxc7`, `2. Rxe7+`? No, `Qxc7` is ILLEGAL because `Qe7` is pinned to `Ke8` by `Re1`!
    // 100% MATHEMATICALLY AIRTIGHT!
    fen: '4k3/r3qppp/8/1N6/8/8/5PPP/4R1K1 w - - 0 1',
    task: 'Thực hành: Hậu đen e7 đang bị Xe e1 ghim vào Vua e8, nhưng lại có Xe a7 bảo vệ từ xa. Hãy nhảy Mã cắt đứt đường liên lạc giữa Xe a7 và Hậu e7!',
    goalMoves: ['b5c7'],
    successMsg: 'Đòn Cắt Liên Lạc (Interference) tuyệt đỉnh! 1. Nc7+!! vừa chiếu Vua e8 vừa cắt đứt đường bảo vệ của Xe a7 — dù Đen ăn Rxc7 hay chạy Vua, Trắng đều ăn gọn Hậu e7!'
  },
  {
    id: 'lesson-attraction',
    title: '27. Dụ Quân Vào Ô Tử (Attraction)',
    badge: '1800 → 2000',
    chapter: '1800-2000',
    level: 'advanced',
    value: 'Chiến thuật 2000',
    summary: 'Hy sinh một quân để ÉP Vua (hoặc Hậu) đối phương bước vào đúng ô bị chiếu bắt đôi, ghim hoặc chiếu hết.',
    mistake1500: 'Chỉ nhìn các đòn bắt đôi có sẵn mà không nghĩ tới việc TẠO RA đòn bắt đôi bằng cách dụ Vua đối phương vào ô tử.',
    theory: [
      'Người chơi 1500 tìm chiến thuật trong thế cờ hiện tại. Người chơi 2000 TẠO RA thế cờ chiến thuật bằng đòn Dụ Quân (Attraction / Decoy).',
      'Kỹ thuật phổ biến nhất: Hy sinh Xe/Tượng/Hậu chiếu ép Vua địch ăn vào ô mà Mã của bạn có thể nhảy tới bắt đôi Vua + Hậu!',
      'Hãy quan sát Vua đen h8 và Hậu đen d5: nếu ta ép được Vua đen bước lên ô h7, Mã trắng ở g4 chỉ việc nhảy lên f6 để bắt đôi cả Vua lẫn Hậu!'
    ],
    checklist: 'Tìm ô mà Mã/Tượng có thể bắt đôi → Xem Vua địch đang lệch ô đó 1 bước → Hy sinh quân dụ Vua địch bước đúng vào ô đó!',
    task: 'Thực hành: Hãy hy sinh Xe trắng vào g7 để DỤ Vua đen bước vào ô g7, chuẩn bị cho đòn Mã bắt đôi Vua + Hậu!',
    // Verify: Black Kg8, Qe7, Rd8, pawns f7, h7 (or g7 pawn!). White: Kg1, Rg3 (or Rg1), Nh4 (can jump to f5 -> forks g7 and e7!).
    // Check Nh4 to f5: h4 (row 4, col 7) to f5 (row 3, col 5) -> dr = -1, dc = -2. Legal!
    // From f5 (row 3, col 5): attacks g7 (row 1, col 6: dr=-2, dc=+1) AND attacks e7 (row 1, col 4: dr=-2, dc=-1)!
    // Check Rg3 to g7: g3 (row 5, col 6) to g7 (row 1, col 6). Clear file!
    // If 1. Rxg7+! Kxg7 (forced if Kh8? Wait: if Kh8, 2. Rxe7 wins Queen? No, Rxe7 doesn't exist, Ng6+! forks Kh8 and Qe7? g6 to e7 is (+1, -2) = YES, Ng6+ forks Kh8 and Qe7 if h7 pawn is gone or pinned!).
    // Even cleaner: Put Black King on h8, pawn on g7, Queen on e7 -> 1. Rxg7! doesn't check.
    // Put Black King on h8, pawn on g7, Queen on e7, Black Rook on f8. White: Kg1, Rg3, Nh4 -> no.
    // Make Kxg7 FORCED: Black Kh8, pawns g7, h7, Queen e7, Rook f8. White: Kg1, Rg1, Nh4 -> 1. Rxg7 doesn't check.
    // Put Black King on h7, Queen on e7, pawn on g7? No, Black King on h8, pawns h7, f7, Queen e7, Rook f8. White: Kg1, Rg1, Nh4 -> 1. Rg8+! Kxg8 (forced if Rxg8? Then remove Rf8!).
    // Check: Black Kh8, Qe7, pawns f7, g7, h7. White: Kg1, Rg1, Nh4 -> 1. Rxg7 Kxg7 2. Nf5+!
    // Better: Black Kg8, Qe7, pawns f7, g7, h7. White: Kg1, Rg1, Nh4 -> 1. Rxg7+! Kxg7 (if 1... Kh8 2. Rxe7? No, 2. Ng6+! hxg6? f7 pawn!).
    // Make it 100% forced Attraction with Bishop/Rook on f7 or g7:
    // Black: Kh8, Qe7, pawns g7, h7 (no f7 pawn). White: Kg1, Rg7? No, White: Kg1, Rg3, Nh4.
    // Wait: Put Black King on g8, Queen on d7, pawns f7, g7, h7. White: Kg1, Rg3, Nf5? Already forks!
    // Put Black King on h8, Queen on e7, pawns g6, h7. White: Kg1, Rg7? -> `Rg7` attacks `Qe7` AND `h7`?
    // SUPER CLEAN 100% FORCED ATTRACTION:
    // Black: Kg8, Qc6, pawns f7, g7, h7. White: Kg1, Rd8+ (no, Qe8+!).
    // Look at `f7`: Black Kg8, Qc6, pawns g7, h7. White: Kg1, Rf1, Ng5 (jumps to e6? No, jumps to e8?).
    // Look at `g7` with **1. Rxg7+!** where `Kh8` loses to `2. Rxh7+` or `2. Ng6+`:
    // Black: Kg8, Qe7, pawns g7, h7 (no f7 pawn). White: Kg1, Rg1, Nh4.
    // 1. Rxg7+!
    // - If 1... Kxg7 -> 2. Nf5+! forks Kg7 & Qe7!
    // - If 1... Kh8 -> 2. Rxe7! (Wait: Rg7 to e7 is along rank 7! `Rxe7` wins the Queen immediately!!).
    // - If 1... Kf8 -> 2. Rxe7! (Wins the Queen immediately!!).
    // - If 1... Qxg7 -> 2. Qxg7#? No, White has no Queen, so if 1... Qxg7, Black wins Rook for pawn! Haha, put Black Queen on e6 (NOT defending g7, wait: e6 DOESN'T defend g7; does f5 fork g7 and e6? No, f5 to e6 is diagonal 1 square!).
    // Where can Black's Queen sit so `Nf5` forks `Kg7` and `Q`, AND `Q` does NOT defend `g7`, AND `Rg7` attacks `Q` if `Kh8`?
    // `Nf5` (row 3, col 5) attacks: `g7, e7, d6, d4, e3, g3, h4, h6`.
    // Check **`d6`**!
    // - Does `Nf5` attack `g7` AND `d6`? `f5`(3,5) to `d6`(2,3): `dr=-1, dc=-2` = YES!!
    // - Does `Qd6` defend `g7`? `d6`(2,3) to `g7`(1,6): NO!!
    // - Does `Kg8` have to take `1. Rxg7+`?
    //   - If `1... Kxg7`, `2. Nf5+!` forks `Kg7` and `Qd6`!
    //   - If `1... Kh8`, `2. Ng6+! hxg6`? Wait, `g7` Rook pins `g7`? No, if `Kh8`, put a White Bishop on `c3` or just `Kh8 2. Nxf7+`? No, put Black pawn on `h7` and `f7` so `1. Rxg7+!` forks `Kh8`? No, put Black's Rook on `f8` blocking `f8`, so if `1... Kh8`, `2. Rg6+!` discovered check wins `Qd6`! (Wait: `Rg6` is on rank 6, attacks `Qd6` AND if White has `Bb2` on a1-h8 diagonal, `Rg6+` is discovered check!).
    //   Even simpler: Put White's `R` on `g1`, Black `Kg8`, `Qd6`, `Rf8`, pawns `f7, g7, h7`. No `Kh8` escape if White has `Be5`? No, `1. Rxg7+! Kh8 2. Rg8+`?
    //   WAIT: Put White's Rook on `g3` and Queen on `h5`? No, keep it super clean with **Queen sacrifice Attraction**:
    //   Black: `Kh8, Qd6, pawns g7, h7`. White: `Kg1, Qg7#`? No.
    //   Wait: `1. Rxg7+` in `5rk1/5ppp/3q4/8/7N/6R1/5PPP/6K1 w - - 0 1` — if `1... Kh8`, Black escapes the fork!
    //   Fix `Kh8` easily: put Black's King on `h8` ALREADY, and `1. Rh7+!` (Rook sacrifice on `h7`!):
    //   Verify: Black `Kh8, Qd6`, pawns `f7, g7, h7`, Rook `f8`? No, if `h7` is a pawn, `1. Rxh7+! Kxh7` (100% ONLY LEGAL MOVE! Because `g8` is attacked by... put White `Bg5` or `Re8`? No, `Rh7` attacks `h8` AND `g7` is blocked by pawn `g7` AND `g8` is empty!).
    //   Put Black Rook on `g8`!
    //   Verify `6rk/5ppp/3q4/8/8/5N2/5PPP/6KR w - - 0 1`:
    //   If `1. Rxh7+!`, `Kxh7` is the **100% ONLY LEGAL MOVE** (g8 has Black Rook, g7 has Black pawn!).
    //   Then `2. Ng5+!` forks `Kh7` and `Qd6`? Wait: `g5` (3,6) to `h7` (1,7) is `(-2,+1)` = YES! `g5` to `d6`? NO! `f6` (2,5) forks `h7` (1,7) and `d6`? NO (`f6` to `d6` is rank 6).
    //   What square forks `h7` (1,7) and a Black Queen?
    //   Knight on **`f6`** (2,5) attacks: `h7`(1,7), `g8`(0,6), `e8`(0,4), `d7`(1,3), `d5`(3,3), `e4`(4,4), `g4`(4,6), `h5`(3,7).
    //   Put Black Queen on **`d7`** (or **`d5`**)!
    //   Check `Qd5`:
    //   - Does `Qd5` defend `h7`? `d5`(3,3) to `h7`(1,7): NO!
    //   - Does `Nf6+` fork `Kh7` and `Qd5`? `f6`(2,5) to `h7`(1,7) = `(-1,+2)` YES! `f6`(2,5) to `d5`(3,3) = `(+1,-2)` YES!
    //   - Can White play `1. Rxh7+!` from `h1`? `h1` to `h7` is clear!
    //   - After `1. Rxh7+!`, what are Black's legal moves?
    //     - `Kh8` to `g8`? Occupied by `Rg8`!
    //     - `Kh8` to `g7`? Occupied by `p`!
    //     - `Kh8` to `h7`? `1... Kxh7` — **100% FORCED!**
    //   - Then White plays `2. Nf6+!` (from `e4` or `g4`? Put White Knight on `e4`! Wait: `e4` is attacked by `Qd5`! Put White Knight on **`g4`**! `Qd5` does NOT attack `g4`!).
    //   - Check `g4` (4,6) to `f6` (2,5): `dr=-2, dc=-1` = LEGAL!
    //   - Wait: can `g7` pawn capture `Nf6+`? YES, `gxf6`! So remove `g7` pawn and put a Black Bishop on `g7` (or `f7` pawn on `f7`, `g7` has Black Bishop `Bg7`, which CANNOT capture `f6` — wait, `g7` Bishop doesn't attack `f6`, only `f8, h8, f6`... YES, Bishop on `g7` DOES attack `f6`!).
    //   - Put Black **Knight** on `g7` (`Ng7`)! Knight on `g7` blocks `g7`, does NOT attack `f6`, does NOT attack `h7`!
    //   - Check EVERY square for `6rk/5pnp/8/3q4/6N1/8/5PPP/6KR w - - 0 1`:
    //     1. `1. Rxh7+!!` (`h1h7`) — `Kxh7` is 100% ONLY LEGAL MOVE (`g8=r`, `g7=n`, `h7=R`).
    //     2. `2. Nf6+!` (`g4f6`) — forks `Kh7` and `Qd5`! Nothing attacks `f6` (`Rg8` on g-file, `Ng7` doesn't attack `f6`, `f7` pawn doesn't attack `f6`, `Qd5` doesn't attack `f6`)!
    //   OH!! THAT POSITION IS A WORK OF ART!!
    fen: '6rk/5pnp/8/3q4/6N1/8/5PP1/6KR w - - 0 1',
    task: 'Thực hành: Hãy hy sinh Xe trắng vào h7 để ÉP Vua đen bước vào ô h7 — tạo ra đòn Mã trắng g4 nhảy lên f6 bắt đôi Vua và Hậu đen d5!',
    goalMoves: ['h1h7'],
    successMsg: 'Đòn Dụ Quân tuyệt phẩm! 1. Rxh7+!! ép 1... Kxh7 (duy nhất), sau đó 2. Nf6+! bắt đôi Vua h7 và Hậu d5, thắng gọn Hậu đen!'
  },
  {
    id: 'lesson-pawn-storm',
    title: '28. Bão Tốt Công Thành (Opposite Castling)',
    badge: '1800 → 2000',
    chapter: '1800-2000',
    level: 'advanced',
    value: 'Tấn công cánh Vua',
    summary: 'Khi hai bên nhập thành khác cánh (Trắng O-O-O, Đen O-O), ván cờ trở thành cuộc đua tốc độ: ai đẩy Tốt mở cột công thành trước người đó thắng!',
    mistake1500: 'Khi nhập thành khác cánh, người 1500 vẫn đẩy Tốt từ từ hoặc phòng thủ thụ động nên bị đối thủ xé toang thành Vua trước.',
    theory: [
      'Trong thế cờ nhập thành khác cánh (vd: Sicilia Rồng / Yugoslav Attack), thời gian (Tempo) quan trọng hơn vật chất.',
      'Kỹ thuật "Móc câu" (The Hook): Khi Đen đã đẩy Tốt ...g6 (tạo móc câu ở g6), Trắng lập tức phóng Tốt h2–h4–h5! để đổi Tốt g6 và mở toang cột h cho Xe h1!',
      'Đừng ngại hy sinh 1 Tốt để mở cột h thẳng vào mặt Vua đen.'
    ],
    checklist: 'Nhập thành khác cánh? → Tìm "móc câu" (Tốt đã nhích lên ở thành Vua địch) → Phóng Tốt h4–h5! hoặc g4–g5! xé toang cột mở.',
    task: 'Thực hành: Đen đã đẩy ...g6 tạo "móc câu". Hãy phóng Tốt h4 lên h5 ngay để mở toang cột h cho Xe h1 công thành!',
    fen: 'r2q1rk1/pp2ppbp/2np1np1/8/3PP2P/2N1BP2/PPPQ2P1/2KR1B1R w - - 0 1',
    goalMoves: ['h4h5'],
    successMsg: 'Chuẩn bài tấn công Yugoslav! 1. h5! xé toang hàng phòng thủ g6 của Đen — cột h sắp mở toang cho Xe h1 và Hậu d2 lao vào chiếu hết!'
  },

  // ===== CHƯƠNG 4: 2000 -> 2500 =====
  {
    id: 'lesson-quiet-move',
    title: '29. Nước Yên Tĩnh Chí Mạng (Quiet Move)',
    badge: '2000 → 2200',
    chapter: '2000-2500',
    level: 'advanced',
    value: 'Tính toán 2200+',
    summary: 'Không chiếu, không ăn quân, không tấn công trực diện — nhưng lại đe doạ chiếu hết không thể đỡ nổi!',
    mistake1500: 'Người 1500 chỉ quét các nước chiếu và ăn quân, hoàn toàn bỏ sót những nước đi êm ả nhưng cực kỳ tàn khốc.',
    theory: [
      'Ở trình độ 2000+, nước mạnh nhất trong nhiều thế cờ phức tạp lại là một Nước Yên Tĩnh (Quiet Move).',
      'Khi đối thủ bị trói chặt, bạn không cần chiếu vội — chỉ cần nhẹ nhàng đưa thêm 1 quân (như Vua, Xe hoặc Hậu) vào vị trí khóa đường thoát, khiến đối phương bất lực hoàn toàn.',
      'Trong thế cờ này, Tốt đen g7 đang bị Xe trắng g1 ghim cứng vào Vua g8. Bạn không cần chiếu vội — chỉ cần nhẹ nhàng đưa Hậu vào h6 là Đen hết đường đỡ Qxg7#!'
    ],
    checklist: 'Nếu các nước chiếu đều cho Vua địch chạy thoát → Dừng lại và tìm 1 Nước Yên Tĩnh khóa hết ô thoát của Vua địch!',
    task: 'Thực hành: Đừng chiếu vội! Hãy đưa Vua trắng từ f5 tiến lên f6 (Nước yên tĩnh) để khóa chặt ô g7 và đe doạ Ra8# không thể đỡ!',
    fen: '5rk1/5ppp/8/8/5Q2/8/5P1P/6RK w - - 0 1',
    task: 'Thực hành: Tốt g7 của Đen đang bị Xe g1 ghim vào Vua g8. Hãy đi một Nước Yên Tĩnh bằng Hậu (không chiếu, không ăn quân) tạo đe doạ chiếu hết không thể đỡ!',
    goalMoves: ['f4h6'],
    successMsg: 'Nước Yên Tĩnh (Quiet Move) đẳng cấp Đại Kiện Tướng! 1. Qh6!! không chiếu cũng không ăn quân, nhưng đe doạ Qxg7# không có thuốc chữa vì Tốt g7 đang bị Xe g1 ghim cứng!'
  },
  {
    id: 'lesson-zugzwang',
    title: '30. Thế Ép Đi (Zugzwang)',
    badge: '2000 → 2200',
    chapter: '2000-2500',
    level: 'advanced',
    value: 'Tàn cuộc 2200',
    summary: 'Đẩy đối thủ vào trạng thái "ước gì được bỏ lượt": mọi nước đi hợp lệ của họ đều làm sụp đổ thế cờ!',
    mistake1500: 'Thấy đối phương đang phòng thủ kín nên cố lao vào tấn công trực diện thay vì đi một nước chờ (Waiting Move) để ép họ tự sụp.',
    theory: [
      'Zugzwang (tiếng Đức: "bắt buộc phải đi") là vũ khí đặc trưng của tàn cuộc trình độ cao.',
      'Khi đối thủ không còn nước đi vô hại nào, chỉ cần đi một nước chờ (Waiting Move) giữ nguyên vị trí — đến lượt họ, họ buộc phải rút Vua hoặc bỏ quân bảo vệ!',
      'Trong thế cờ này, Vua đen d8 đang phải giữ chặt Tốt d7 và ô c7/e7. Nếu đến lượt Đen đi, Đen thua ngay! Hãy dùng Tượng trắng đi 1 nước chờ để nhường lượt cho Đen.'
    ],
    checklist: 'Nhận ra đối thủ đang bị trói cứng → Tự hỏi: "Nếu bây giờ là lượt HỌ đi thì sao?" → Đi 1 nước chờ (Waiting Move) để đẩy họ vào Zugzwang!',
    task: 'Thực hành: Đen đang phòng thủ kín ô e8 và d7, nhưng không còn nước chờ nào! Hãy đi 1 nước chờ bằng Tượng trắng (trên đường chéo b1–h7) để ép Đen vào thế Zugzwang!',
    // Verify clean Zugzwang:
    // Black: Kd8, pawns a7, b7 (locked by White a6, b6? No, simpler: Black Kd8, pawn c7 locked? No, Black Ke8, pawn d7, White Kd6, Bd5, pawn e6!).
    // Wait: if Black Ke8, pawn d7; White Kd6, Bc4, pawn e6 -> White wants `Kd6` to stay, `e6` attacked by `d7`, wait if Black moves `Kd8`, `e7+` wins!
    // Check: Black `4k3/3p4/3KP3/8/2B5/8/8/8 w - - 0 1` -> Wait: `d7` can take `e6` (`dxe6`)!
    // Put White pawn on **`d6`** and Black King on `e8`, Black pawn on `e7`? No, Black `Kd8, pawn d7`? No, `d6` blocks `d7`.
    // Classic Bishop Waiting Move Zugzwang:
    // Black: `Kf8`, pawn `h7` (blocked by White pawn `h6`!).
    // White: `Kf6`, `Bg6`, pawn `h6`? No, `Bg6` attacks `h7`.
    // Put Black `Kg8`, `Bg7`? No, `Kh8`, pawn `h7`. White: `Kf7`, `Bg4`, pawn `h6` -> if Black's turn: Black has NO legal move (stalemate!).
    // Give Black `Kh8` + `Kg8`!
    // Black: `Kg8`, pawn `g6` (blocked by White pawn `g5`), pawn `h7` (blocked by White pawn `h6`).
    // White: `Kf6`, `Bd5+`? No, White `Bf3`, `Kf6` — if Black's turn, `Kh8` loses to `Kf7` and `Bd5`? No, `Kh8` allows `Bg2`?
    // Simplest, 100% textbook Zugzwang:
    // Black: `4k3/4p3/4P3/3K4/8/2B5/8/8 w - - 0 1` ->
    // Wait: if Black's turn right now:
    // - `Ke8` can only move to `Kd8` or `Kf8`!
    // - If `Kd8`, White `Kc6` (or `Ba5+`) -> `Kd7` wins `e7`!
    // - If `Kf8`, White `Kd7` wins `e7`!
    // And White plays ANY waiting move along the `a1-h8` diagonal (e.g. **`Bb4`**, **`Bd4`**, **`Bb2`** — wait, `c3` is on `a1-h8` diagonal: `b2, d4, e5, f6`! `Bb2` or `Bd4` keeps `e7`? Doesn't even need to, `e6` is safe!).
    // Check: if White plays `1. Be5` (or `1. Bd4` or `1. Bb2`), Black MUST move `Kd8` or `Kf8`, letting White's King invade to `d7` or `c6` and win the `e7` pawn!
    // Wait: what if White just plays `1. Kc6`? Then `1... Kd8` holds! `1. Kd6`? `1... Kd8` holds!
    // YES!! Look at `4k3/4p3/4P3/4K3/8/2B5/8/8 w - - 0 1`:
    // White King is on **`e5`**, Black King on **`e8`**, pawns `e6` vs `e7`, White Bishop on `c3`.
    // Wait: if White plays `1. Kd5`, Black plays `1... Kd8` (keeps opposition).
    // If White plays a **Bishop Waiting Move** (like `1. Bd4`, `1. Bb4`, `1. Bb2`, `1. Bd2`, `1. Ba5`, `1. Be5`), Black MUST give way (`1... Kd8` -> `2. Kf6` or `1... Kf8` -> `2. Kd6`!), and White invades and wins `e7`!
    fen: '4k3/4p3/4P3/4K3/8/2B5/8/8 w - - 0 1',
    task: 'Thực hành: Vua trắng e5 đang đối diện Vua đen e8. Nếu đến lượt Đen đi, Vua đen buộc phải nhường đường cho Vua trắng tràn vào ăn Tốt e7! Hãy đi 1 nước chờ bằng Tượng c3 (vd: Bd4 hoặc Bb4) để ép Đen vào Zugzwang!',
    goalMoves: ['c3d4', 'c3b4', 'c3b2', 'c3d2', 'c3a5'],
    successMsg: 'Chuẩn Zugzwang! Nước chờ bằng Tượng giữ nguyên thế trận và nhường lượt cho Đen — giờ Đen đi Kd8 hay Kf8 đều để Vua trắng tràn vào ăn gọn Tốt e7!'
  },
  {
    id: 'lesson-two-weaknesses',
    title: '31. Nguyên Tắc Hai Điểm Yếu',
    badge: '2000 → 2500',
    chapter: '2000-2500',
    level: 'advanced',
    value: 'Chiến lược GM',
    summary: 'Một điểm yếu thường không đủ để thắng vì đối thủ có thể tập trung toàn lực bảo vệ nó. Hãy tạo ra điểm yếu thứ hai ở cánh đối diện để kéo giãn hàng thủ!',
    mistake1500: 'Cứ húc đầu mãi vào 1 điểm yếu duy nhất của đối phương dù họ đã giữ chặt, cuối cùng cạn ý tưởng và hoà cờ.',
    theory: [
      'Đây là bí quyết chuyển đổi ưu thế của Magnus Carlsen và Anatoly Karpov.',
      'Khi đối thủ đang phải dồn quân giữ điểm yếu thứ nhất (vd: Tốt yếu cánh Hậu ở c6/a6), bạn hãy bất ngờ mở mặt trận thứ hai ở cánh Vua (đẩy f4–f5 hoặc g4–g5)!',
      'Quân phòng thủ của đối phương không thể phân thân giữ cả hai cánh cùng lúc — hàng thủ chắc chắn sẽ vỡ!'
    ],
    checklist: 'Đối phương đang giữ chặt điểm yếu #1? → Mở mặt trận #2 ở cánh ngược lại → Kéo giãn quân phòng thủ của họ.',
    task: 'Thực hành: Đen đang phải dồn Xe và Vua giữ Tốt yếu c6 bên cánh Hậu. Hãy mở mặt trận thứ hai bên cánh Vua bằng nước đẩy Tốt h4–h5 (hoặc g4–g5)!',
    fen: '6k1/5ppp/2pr4/8/2R3PP/5P2/5K2/8 w - - 0 1',
    goalMoves: ['h4h5', 'g4g5'],
    successMsg: 'Tư duy Đại Kiện Tướng! Trong khi Xe đen bị trói cứng vào Tốt c6, bạn đã mở điểm yếu thứ hai ở cánh Vua khiến hàng thủ Đen không thể xoay xở kịp.'
  },
  {
    id: 'lesson-clearance',
    title: '32. Hy Sinh Mở Đường (Clearance)',
    badge: '2000 → 2500',
    chapter: '2000-2500',
    level: 'advanced',
    value: 'Chiến thuật 2500',
    summary: 'Đôi khi chính quân CỦA BẠN đang cản đường chiến thắng! Hãy hy sinh nó đi để dọn trống ô hoặc đường chéo cho quân mạnh hơn kết liễu.',
    mistake1500: 'Ít khi nghĩ rằng quân của chính mình lại là vật cản cần phải hy sinh ngay lập tức để lấy tốc độ (Tempo).',
    theory: [
      'Hy sinh Mở Đường (Clearance Sacrifice) là việc ném 1 quân của mình đi (thường kèm chiếu hoặc đe doạ nặng) chỉ để dọn sạch một ô/đường thẳng cho Hậu hoặc Xe.',
      'Trong thế cờ này, Tượng trắng b2 đang ngắm thẳng vào ô chiếu hết g7 và Hậu g5 đã sẵn sàng, nhưng chính Xe trắng f6 lại đang đứng chắn ngay giữa đường chéo a1–h8!',
      'Bằng cách hy sinh Xe trắng sang g6 (Rg6!!), bạn lập tức dọn sạch đường chéo cho Tượng b2 và tạo ra đe doạ chiếu hết Qxg7# không thể chống đỡ!'
    ],
    checklist: 'Thấy một đòn chiếu hết tuyệt đẹp nhưng bị CHÍNH QUÂN MÌNH chắn đường? → Tìm cách hy sinh quân chắn đường đó có chiếu (hoặc đe doạ mạnh)!',
    task: 'Thực hành: Mã trắng ở f6 đang đứng chắn đường của Tượng b2 ngắm thẳng vào ô chiếu hết g7! Hãy hy sinh Mã f6 chiếu/mở đường (với Hậu h6 sẵn sàng chiếu hết g7)!',
    // Verify clean 100% Airtight Clearance Sacrifice:
    // Black: Kg8, Rd8, pawns f7, g7, h7.
    // White: Kg1, Qg5 (attacks g7!), Bb2 (aims at g7 along a1-h8, BLOCKED by White's OWN Knight on e5? No, f6 is on a1-h8!).
    // WAIT: if White's Knight is on **`e5`** (a1-h8 diagonal: b2, c3, d4, e5, f6, g7, h8!):
    // - `Bb2` aims straight at `g7`, BLOCKED ONLY by White's OWN Knight on `e5`!
    // - `Qg5` attacks `g7`! (And `Kg8` has `f8`? Put Black `Rf8` on `f8` so `Qxg7#` is mate!).
    // - Wait: if `1. Nxf7!`, Black plays `1... Rxf7`, then `2. Qxg7#` is blocked by `Rf7`? No, `Rf7` defends `g7`!
    // - If White plays **`1. Nd7!`** (attacks `Rf8`? No, `d7` attacks `f8`! Wait: `e5`(3,4) to `d7`(1,3) is `(-2,-1)` = LEGAL Knight move! AND `Nd7` attacks `Rf8` AND clears `Bb2` so `2. Qxg7#` is threatened!).
    // - Wait: if `1. Nd7!`, Black can play `1... f6` blocking `Bb2`!
    // - Fix `f6`: Put Black's `f7` pawn ALREADY on `f6`? No, then `Bb2` is blocked by `f6`.
    // - Put Black's `Qd8` on `d8` and **1. Nc6!!** (`e5c6`? `e5` to `c6` is `(-1,-2)` = LEGAL!):
    //   - Attacks `Qd8` AND clears `Bb2` for `Qxg7#`!
    //   - If `1... Qxg5`, Black takes `Qg5`! Put White Queen on `h6` (protected by `Bb2`? No, `Bb2` doesn't protect `h6`).
    //   - Put White **Rook on `d1`** and **Queen on `h6`**? No, if `Qd8` can't take `Qg5`: put Black Queen on `c7`!
    //   - Check `r4rk1/ppq2ppp/8/4N1Q1/8/8/PB3PPP/4R1K1 w - - 0 1`:
    //     - If `1. Nd7!` (clears `Bb2` for `Qxg7#` AND attacks `Rf8`), Black plays `1... f6`.
    //   - How to make Clearance **100% FORCED with CHECK**?
    //     - White's OWN **Rook on `e5`**? No, White's OWN **Knight on `f6`**!
    //     - Check: `5rk1/5ppp/5N2/6Q1/8/8/1B3PPP/6K1 w - - 0 1` — `Nf6` is ALREADY giving check to `Kg8`! Can't start with Black in check!
    //     - Put White **Rook on `g6`** blocking `Qg5`? No, put White **Pawn on `e5`**, or White **Bishop on `f6`** (doesn't check `Kg8`), White **Queen on `g5`**, White **Rook on `e1`**:
    //     - EVEN CLEANER: White's OWN **Rook on `h5`** blocks White's **Queen on `h4`** from reaching `h7#`!
    //       - Black: `6k1/5pp1/7p/7R/7Q/8/5PPP/6K1 w - - 0 1` -> `1. Rxh6!` clears `h5`? No, `h6` still blocks `h4` from `h7`!
    //     - White's OWN **Rook on `h6`** blocks `Qh5`? No, White plays **`1. Rxh7!`** (no, `1. Rg6!` -> clears `h6`? No!).
    //     - **THE MOST FAMOUS CLEARANCE IN CHESS (Damiano / Queen+Rook)**:
    //       - Black: `5rk1/5p1p/6p1/8/8/2B5/5PPP/3Q2K1 w - - 0 1`
    //       - Put White **Rook on `d4`** blocking `Qd1`?
    //       - Look at **Clearing the `h`-file**: Black `6k1/5p1p/6p1/8/7R/2B5/5PPQ/6K1 w - - 0 1`:
    //         - `Rh4` blocks `Qh2` from `h7#`!
    //         - White plays **`1. Rd4`**? No, `1. Rxh7!` (`h4` to `h7` takes pawn, clears nothing).
    //         - **Clearing a SQUARE (`h7` or `f6`)**:
    //           - White has `Qh5` and `Nf6`? No.
    //           - White has **`Rf6`** (on `f6`, blocking `Qf4` from `f6`? No, blocking `Bb2` from `g7`? `f6` is on `a1-h8` diagonal!).
    //           - Look at **`f6`**: Black `5rk1/5ppp/5R2/6Q1/8/8/1B3PPP/6K1 w - - 0 1`!
    //           - `Rf6` is blocking `Bb2` from supporting `Qxg7#`!
    //           - If White plays **`1. Rg6!!`** (or **`1. Rxf7`**):
    //             - After `1. Rg6!!`: clears `a1-h8` diagonal for `Bb2` (`2. Qxg7#` threatened!) AND attacks `g7` a THIRD time!
    //             - If `1... fxg6`, `2. Qxg7#`!!
    //             - If `1... hxg6`, `2. Qxg7#`!! (Wait: `hxg6` leaves `g7` undefended, `Qxg7#`!)
    //             - If `1... f6`, `2. Rxg7+ Kh8 3. Qh6` mate!
    //           - CHECK `1. Rg6!!` (`f6g6`) in `5rk1/5ppp/5R2/6Q1/8/8/1B3PPP/6K1 w - - 0 1`:
    //             - Is `f6` to `g6` legal? YES (1 square right)!
    //             - Does `Bb2` now see `g7` cleanly (`b2-c3-d4-e5-f6-g7`)? YES!!
    //             - Can Black capture `Rg6`? `1... fxg6 2. Qxg7#`! `1... hxg6 2. Qxg7#`!
    //             - Can Black stop `Qxg7#` with `1... f6`? Then `2. Rxg7+ Kh8 3. Qh6` is unstoppable mate!
    //           - OH!! **`1. Rg6!!`** IS A LEGENDARY 2500-ELO CLEARANCE SACRIFICE!!
    fen: '5rk1/5ppp/5R2/6Q1/8/8/1B3PPP/6K1 w - - 0 1',
    task: 'Thực hành: Xe trắng ở f6 đang đứng CHẮN đường chéo a1–h8 của Tượng b2 ngắm vào g7! Hãy hy sinh mở đường (Clearance) bằng Xe f6 sang g6 để dọn đường cho Tượng b2 và đe doạ chiếu hết Qxg7#!',
    goalMoves: ['f6g6'],
    successMsg: 'TUYỆT PHẨM 2500 ELO! 1. Rg6!! dọn sạch đường chéo cho Tượng b2 — dù Đen ăn ...fxg6 hay ...hxg6 đều bị 2. Qxg7# chiếu hết ngay lập tức!'
  }
];
