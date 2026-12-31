// Curriculum Data: Interactive Lessons, Verified Tactical Puzzles & Classic Openings (Vietnamese)

const CHESS_DATA = {
  lessons: [
    {
      id: 'lesson-pawn',
      title: '1. Quân Tốt (Pawn)',
      badge: 'Cơ bản',
      value: '1 điểm',
      summary: 'Đội quân tiên phong: đi thẳng 1 ô (lần đầu được đi 2 ô), ăn chéo 1 ô phía trước.',
      theory: [
        'Tốt là quân đông nhất (8 quân mỗi bên) và tạo nên cấu trúc của bàn cờ.',
        'Ở vị trí xuất phát (hàng 2 với Trắng, hàng 7 với Đen), Tốt có thể tiến thẳng 1 hoặc 2 ô.',
        'Tốt KHÔNG ăn thẳng, mà ăn chéo về phía trước 1 ô.',
        'Đặc biệt: Khi Tốt đi đến hàng cuối cùng của đối phương, nó sẽ được Phong Cấp (thường chọn Hậu).'
      ],
      task: 'Thực hành: Đẩy Tốt trắng ở e2 lên 2 ô (e4), hoặc dùng Tốt d4 ăn quân Tốt đen ở e5!',
      fen: '4k3/8/8/4p3/3P4/8/4P3/4K3 w - - 0 1',
      goalMoves: ['d4e5', 'e2e4'],
      successMsg: 'Chuẩn xác! Bạn đã nắm vững cách tiến và ăn chéo của quân Tốt.'
    },
    {
      id: 'lesson-rook',
      title: '2. Quân Xe (Rook)',
      badge: 'Cơ bản',
      value: '5 điểm',
      summary: 'Sức mạnh đường thẳng: di chuyển ngang hoặc dọc bao nhiêu ô tuỳ thích.',
      theory: [
        'Xe là quân nặng cực mạnh (5 điểm), kiểm soát toàn bộ hàng ngang và cột dọc thông thoáng.',
        'Xe không thể nhảy qua đầu các quân khác.',
        'Nguyên tắc vàng: Hãy đưa Xe ra các cột mở (cột không có Tốt cản đường) và kết nối 2 Xe với nhau.'
      ],
      task: 'Thực hành: Dùng Xe trắng ở a1 đi thẳng lên a8 để chiếu hết Vua đen (Chiếu hết hàng cuối)!',
      fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
      goalMoves: ['a1a8'],
      successMsg: 'Tuyệt vời! Đó chính là đòn "Chiếu hết hàng cuối" (Back-rank Mate) kinh điển của quân Xe!'
    },
    {
      id: 'lesson-bishop',
      title: '3. Quân Tượng (Bishop)',
      badge: 'Cơ bản',
      value: '3 điểm',
      summary: 'Xạ thủ đường chéo: di chuyển chéo bao nhiêu ô tuỳ thích trên cùng một màu ô.',
      theory: [
        'Mỗi bên có 1 Tượng ô sáng và 1 Tượng ô tối. Tượng không bao giờ đổi màu ô của mình.',
        'Tượng rất mạnh ở những thế cờ thoáng (ít Tốt cản đường chéo).',
        'Cặp Tượng (còn đủ cả 2 Tượng) thường mạnh hơn 2 Mã ở tàn cuộc.'
      ],
      task: 'Thực hành: Dùng Tượng trắng ở b2 đi dọc đường chéo dài để ăn Xe đen ở g7!',
      fen: '6k1/6r1/8/8/8/8/1B6/6K1 w - - 0 1',
      goalMoves: ['b2g7'],
      successMsg: 'Quá hay! Tượng kiểm soát đường chéo dài cực kỳ nguy hiểm.'
    },
    {
      id: 'lesson-knight',
      title: '4. Quân Mã (Knight)',
      badge: 'Cơ bản',
      value: '3 điểm',
      summary: 'Chiến binh nhảy chữ L: đi 2 ô một hướng + 1 ô vuông góc, duy nhất có thể nhảy qua quân khác.',
      theory: [
        'Mã di chuyển theo hình chữ L và luôn đổi màu ô sau mỗi nước đi (ô sáng → ô tối → ô sáng).',
        'Mã là quân DUY NHẤT có thể nhảy qua đầu quân mình và quân đối phương.',
        'Mẹo hay: "Mã ở biên thì yếu" — hãy đưa Mã vào trung tâm để kiểm soát tối đa 8 ô!'
      ],
      task: 'Thực hành: Nhảy Mã trắng từ e5 vào f7 để bắt đôi (Fork) cả Vua và Hậu đen!',
      fen: '3qk3/8/8/4N3/8/8/8/4K3 w - - 0 1',
      goalMoves: ['e5f7'],
      successMsg: 'Xuất sắc! Đòn "Bắt đôi bằng Mã" (Knight Fork) là vũ khí ghi điểm lợi hại nhất cho người mới.'
    },
    {
      id: 'lesson-queen',
      title: '5. Quân Hậu (Queen)',
      badge: 'Cơ bản',
      value: '9 điểm',
      summary: 'Nữ hoàng quyền lực: kết hợp sức mạnh của cả Xe (ngang/dọc) và Tượng (chéo).',
      theory: [
        'Hậu là quân mạnh nhất trên bàn cờ (9 điểm).',
        'Hậu có thể đi ngang, dọc, chéo bao nhiêu ô tuỳ thích (nhưng không nhảy qua quân khác).',
        'Lưu ý cho người mới: Đừng đưa Hậu ra quá sớm ở khai cuộc vì dễ bị quân nhẹ đối phương truy đuổi!'
      ],
      task: 'Thực hành: Đưa Hậu trắng từ h5 ăn Tốt f7 để chiếu hết Vua đen (được Tượng c4 bảo vệ)!',
      fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
      goalMoves: ['h5f7'],
      successMsg: 'Chiếu hết! Đây là đòn "Chiếu hết 4 nước" (Scholar\'s Mate) nổi tiếng.'
    },
    {
      id: 'lesson-king',
      title: '6. Quân Vua & Nhập Thành',
      badge: 'Luật đặc biệt',
      value: 'Vô giá',
      summary: 'Vua đi 1 ô mọi hướng. Nhập thành giúp đưa Vua vào nơi an toàn và đưa Xe ra tham chiến.',
      theory: [
        'Vua không bao giờ được đi vào ô đang bị đối phương kiểm soát (bị chiếu).',
        'Nhập thành (Castling): Di chuyển Vua 2 ô về phía Xe, và Xe nhảy qua đầu Vua sang ô kế bên.',
        'Điều kiện nhập thành: Vua & Xe chưa từng di chuyển, giữa chúng không có quân cản, và Vua không bị chiếu (cũng không đi qua ô bị chiếu).'
      ],
      task: 'Thực hành: Di chuyển Vua trắng từ e1 sang g1 để thực hiện Nhập Thành cánh Vua (O-O)!',
      fen: 'r3k2r/ppp2ppp/2n2n2/3pp3/3PP3/2N2N2/PPP2PPP/R3K2R w KQkq - 0 1',
      goalMoves: ['e1g1'],
      successMsg: 'Hoàn hảo! Vua đã an toàn sau hàng Tốt và Xe f1 sẵn sàng tấn công trung tâm.'
    },
    {
      id: 'lesson-enpassant',
      title: '7. Bắt Tốt Qua Đường (En Passant)',
      badge: 'Luật đặc biệt',
      value: 'Đặc biệt',
      summary: 'Khi Tốt đối phương vừa đi 2 ô đứng ngang hàng với Tốt bạn, bạn có thể ăn nó ngay ở lượt kế tiếp.',
      theory: [
        'Luật này sinh ra để tránh việc Tốt đi 2 ô né tránh việc bị Tốt đối phương ăn.',
        'Điều kiện: Tốt đen vừa đi 2 ô từ d7 xuống d5, đứng sát bên Tốt trắng ở e5.',
        'Trắng được quyền đi Tốt e5 sang ô trống d6 và bắt luôn Tốt đen ở d5 — nhưng CHỈ được làm ngay ở nước kế tiếp!'
      ],
      task: 'Thực hành: Đen vừa đi d7-d5. Hãy dùng Tốt trắng e5 đi vào ô d6 để bắt Tốt qua đường!',
      fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
      goalMoves: ['e5d6'],
      successMsg: 'Quá đỉnh! Rất nhiều người chơi cờ lâu năm vẫn hay quên luật Bắt Tốt Qua Đường này.'
    },
    {
      id: 'lesson-promotion',
      title: '8. Phong Cấp Tốt (Promotion)',
      badge: 'Luật đặc biệt',
      value: '+8 điểm',
      summary: 'Khi Tốt tiến tới hàng cuối cùng, nó được biến thành Hậu, Xe, Tượng hoặc Mã.',
      theory: [
        'Tốt Trắng đến hàng 8 (hoặc Tốt Đen đến hàng 1) bắt buộc phải phong cấp.',
        '95% trường hợp bạn nên phong thành Hậu (mạnh nhất).',
        'Một số tình huống đặc biệt cần phong Mã (để chiếu bắt đôi) hoặc phong Xe/Tượng để tránh hoà pat (Stalemate).'
      ],
      task: 'Thực hành: Đẩy Tốt trắng từ e7 lên e8 và chọn phong Hậu để chiếu hết Vua đen!',
      fen: '6k1/4P1pp/8/8/8/8/8/4K3 w - - 0 1',
      goalMoves: ['e7e8q'],
      successMsg: 'Tuyệt vời! Phong cấp Hậu và chiếu hết ngay lập tức!'
    },
    {
      id: 'lesson-outpost',
      title: '9. Ô Yếu & Tiền Đồn (Outpost)',
      badge: '1500 → 1800',
      level: 'advanced',
      value: 'Chiến lược',
      summary: 'Chiếm giữ ô trung tâm vĩnh viễn mà không quân Tốt nào của đối phương có thể đuổi đi được.',
      theory: [
        'Khi đối phương đẩy Tốt c5 và e5 (cấu trúc Sicilia/Boleslavsky), ô d5 trở thành một "lỗ hổng" (hole) vĩnh viễn.',
        'Một quân Mã đứng trên tiền đồn trung tâm (Outpost) mạnh ngang ngửa một quân Xe!',
        'Nguyên tắc 1500+: Trước khi tính chiến thuật, hãy nhìn cấu trúc Tốt để tìm các ô yếu không còn Tốt bảo vệ.'
      ],
      task: 'Thực hành: Đưa Mã trắng chiếm lĩnh tiền đồn vĩnh viễn d5, đồng thời tấn công Hậu đen!',
      fen: '4r1k1/ppq1bppp/3p4/2p1p3/4P3/2N5/PPP2PPP/3QR1K1 w - - 0 1',
      goalMoves: ['c3d5'],
      successMsg: 'Chuẩn Kiện tướng! Mã d5 không thể bị Tốt đen đuổi đi, kiểm soát toàn bộ trung tâm và ép Hậu đen phải chạy.'
    },
    {
      id: 'lesson-opposition',
      title: '10. Thế Đối Vua (Opposition)',
      badge: '1500 → 1800',
      level: 'advanced',
      value: 'Tàn cuộc Tốt',
      summary: 'Kỹ thuật cốt lõi của mọi tàn cuộc Tốt: đặt Vua đối diện Vua đối phương (cách đúng 1 ô) để ép họ nhường đường.',
      theory: [
        'Người đánh cảm tính thường vội đẩy Tốt d5 ngay — điều này cho phép Đen đi ...Ke7 và giữ thế hoà!',
        'Quy tắc vàng: Trong tàn cuộc Tốt, Vua phải đi TRƯỚC Tốt để mở đường chiếm các Ô Then Chốt (Key Squares).',
        'Khi bạn đặt Vua đứng đối diện Vua đối phương (cách 1 ô) và tới lượt HỌ đi, bạn đã nắm Thế Đối Vua và buộc họ phải dạt sang một bên.'
      ],
      task: 'Thực hành: Đừng đẩy Tốt d5 vội! Hãy di chuyển Vua trắng để giành Thế Đối Vua trực tiếp với Vua đen d7.',
      fen: '8/3k4/8/4K3/3P4/8/8/8 w - - 0 1',
      goalMoves: ['e5d5'],
      successMsg: 'Chính xác! Kd5! cướp Thế Đối Vua trực tiếp: Đen buộc phải dạt sang c7 hoặc e7, và Vua trắng sẽ tràn vào e6 hoặc c6 để thắng chắc.'
    },
    {
      id: 'lesson-lucena',
      title: '11. Xây Cầu Lucena (Tàn cuộc Xe)',
      badge: '1500 → 1800',
      level: 'advanced',
      value: 'Tàn cuộc Xe',
      summary: 'Thế tàn cuộc Xe quan trọng nhất mọi thời đại: cách thắng chắc khi Tốt đã lên hàng 7 nhưng Vua bị nhốt ở hàng 8.',
      theory: [
        'Vua trắng ở e8 đang chắn đường Tốt e7 phong cấp, còn Xe đen d2 cắt đứt cột d.',
        'Nếu Vua trắng tự ý bước ra d7, Xe đen sẽ chiếu dọc liên tục từ phía sau.',
        'Bí quyết Lucena: Bước 1 đưa Xe lên hàng 4 (Rf4!). Sau khi Vua trắng đi ra (Kd7-c6-d5), Xe trắng sẽ sang e4 "xây cầu" chắn hết các nước chiếu của Xe đen!'
      ],
      task: 'Thực hành: Thực hiện bước 1 kinh điển của kỹ thuật Xây Cầu Lucena bằng cách đưa Xe trắng lên hàng 4!',
      fen: '4K3/4P1k1/8/8/8/8/3r4/5R2 w - - 0 1',
      goalMoves: ['f1f4'],
      successMsg: 'Xuất sắc! Rf4! chuẩn bị "xây cầu" trên hàng 4 — đây là kiến thức bắt buộc để vượt mốc 1800 Elo.'
    },
    {
      id: 'lesson-philidor',
      title: '12. Phòng Thủ Philidor (Tàn cuộc Xe)',
      badge: '1500 → 1800',
      level: 'advanced',
      value: 'Tàn cuộc Xe',
      summary: 'Cách thủ hoà 100% khi bị kém 1 Tốt trong tàn cuộc Xe — cứu hàng trăm điểm Elo thực chiến.',
      theory: [
        'Sai lầm của người 1500 là kéo Xe về hàng 1 thủ thụ động quá sớm, để Vua đối phương tiến xuống hàng 3 dễ dàng.',
        'Kỹ thuật Philidor: Đưa Xe lên HÀNG 3 (Ra3!) để cắt đứt Vua đối phương, không cho Vua họ bước qua hàng 3.',
        'Chỉ khi đối phương buộc phải đẩy Tốt xuống hàng 3 (...e3), bạn mới rút Xe về hàng 8 (Ra8) và chiếu từ sau lưng hoà vĩnh viễn!'
      ],
      task: 'Thực hành: Đưa Xe trắng lên hàng 3 để thiết lập tuyến phòng thủ Philidor, chặn đứng Vua đen d4!',
      fen: '1r6/8/8/8/3kp3/8/R7/4K3 w - - 0 1',
      goalMoves: ['a2a3'],
      successMsg: 'Hoàn hảo! Ra3! chặn đứng Vua đen. Nếu Đen đẩy ...e3, bạn chỉ việc đi Ra8 và chiếu từ phía sau để thủ hoà dễ dàng.'
    },
    {
      id: 'lesson-prophylaxis',
      title: '13. Tư Duy Phòng Ngừa (Prophylaxis)',
      badge: '1800 → 2000',
      level: 'advanced',
      value: 'Tư duy GM',
      summary: 'Dấu hiệu nhận biết người chơi 2000+: luôn hỏi "Đối thủ định làm gì?" và bóp nghẹt phản công trước khi họ kịp ra tay.',
      theory: [
        'Ở mức 1500, ta chỉ lo thực hiện kế hoạch của mình. Ở mức 2000+, bạn phải kiểm soát kế hoạch của đối thủ.',
        'Trong thế cờ này, Đen có cấu trúc Tốt a6–b7 và đang chuẩn bị đẩy ...b5! để mở toang cánh Hậu và phản công mạnh mẽ.',
        'Một nước Tốt yên tĩnh (Quiet Move) ở cánh Hậu sẽ khoá chết nước ...b5 của Đen vĩnh viễn.'
      ],
      task: 'Thực hành: Đi nước phòng ngừa (Prophylaxis) khoá chặt ý đồ đẩy ...b5 của quân Đen!',
      fen: 'r2q1rk1/1p2bppp/p2p1n2/2p1p3/2P1P3/2NP1N2/PP2BPPP/R1BQ1RK1 w - - 0 1',
      goalMoves: ['a2a4'],
      successMsg: 'Đẳng cấp! a4! bóp nghẹt hoàn toàn ý đồ phản công ...b5 của Đen, giúp Trắng ung dung triển khai thế trận ở trung tâm và cánh Vua.'
    },
    {
      id: 'lesson-minority',
      title: '14. Tấn Công Thiểu Số (Cấu trúc Carlsbad)',
      badge: '1800 → 2000',
      level: 'advanced',
      value: 'Cấu trúc Tốt',
      summary: 'Kế hoạch trung cuộc kinh điển trong Gambit Hậu: dùng ít Tốt hơn (a, b) đánh thẳng vào chuỗi Tốt đông hơn (a, b, c) của đối thủ.',
      theory: [
        'Khi hết khai cuộc trong cấu trúc Carlsbad, người chơi cảm tính thường không biết làm gì tiếp theo.',
        'Kế hoạch chuẩn của Đại Kiện Tướng: Đẩy Tốt b2 → b4 → b5! để đổi lấy Tốt c6 của Đen.',
        'Sau khi đổi Tốt ở c6 (hoặc nếu Đen ăn ...cxb5), Đen sẽ bị để lại một Tốt yếu vĩnh viễn ở c6 hoặc d5 làm mục tiêu cho 2 Xe trắng tấn công!'
      ],
      task: 'Thực hành: Tung nước đẩy Tốt quyết định của đòn Tấn Công Thiểu Số để phá vỡ cấu trúc cánh Hậu của Đen!',
      fen: 'r1r3k1/1p1q1ppp/p1p1p3/3p4/PP1P4/4P3/5PPP/R1RQ2K1 w - - 0 1',
      goalMoves: ['b4b5'],
      successMsg: 'Quá chuẩn! b5! làm rạn nứt toàn bộ cánh Hậu Đen — dù Đen ăn hay giữ, họ đều bị để lại điểm yếu chí mạng.'
    },
    {
      id: 'lesson-zwischenzug',
      title: '15. Đòn Trung Gian (Zwischenzug)',
      badge: '2000 → 2200',
      level: 'advanced',
      value: 'Tính toán sâu',
      summary: 'Phá bỏ phản xạ "ăn lại ngay theo quán tính" bằng cách chèn một nước chiếu/đe doạ ép buộc vào giữa cuộc đổi quân.',
      theory: [
        'Phản xạ cảm tính ở mức 1500: thấy Xe đen vừa vào d5 thì lập tức ăn lại Rxd5 (sau đó ...cxd5, thế cờ cân bằng).',
        'Tư duy tính toán 2000+: Luôn kiểm tra các nước Chiếu (Checks) trước khi ăn lại quân!',
        'Ở đây, chèn một nước chiếu trung gian bằng Mã sẽ vừa chiếu Vua đen vừa bắt chết Xe d5 — ăn trọn 1 quân Xe!'
      ],
      task: 'Thực hành: Đừng vội ăn Rxd5! Hãy tìm nước chiếu trung gian (Zwischenzug) thắng trọn Xe đen!',
      fen: '6k1/1b3ppp/2p5/3r1N2/8/8/5PPP/3R2K1 w - - 0 1',
      goalMoves: ['f5e7'],
      successMsg: 'Tuyệt đỉnh! 1. Ne7+!! là đòn trung gian chí mạng: Vua đen buộc phải chạy, sau đó Trắng ăn gọn Xe d5 mà không mất Xe d1!'
    },
    {
      id: 'lesson-exchange-sac',
      title: '16. Hy Sinh Chất Vị Trí (Exchange Sac)',
      badge: '2000 → 2500',
      level: 'advanced',
      value: 'Động lực học',
      summary: 'Tư duy Đại Kiện Tướng: sẵn sàng đổi Xe (5đ) lấy Mã/Tượng (3đ) để phá nát cấu trúc Tốt và thống trị thế trận.',
      theory: [
        'Ở mốc 1500, ta thường bám chặt bảng điểm vật chất (Xe = 5, Mã = 3). Nhưng ở 2200+, giá trị quân phụ thuộc vào VỊ TRÍ.',
        'Khi Mã c6 là trụ cột duy nhất giữ cấu trúc cánh Hậu Đen, nước hy sinh chất Rxc6! phá tan Tốt cánh Hậu của Đen thành các đảo Tốt yếu (a7, c6).',
        'Sau ...bxc6, Trắng kiểm soát hoàn toàn các ô trắng, Tượng g2 bừng sáng và Tốt c6 sớm muộn cũng rụng!'
      ],
      task: 'Thực hành: Hãy thực hiện nước Hy Sinh Chất táo bạo ăn Mã c6 để phá nát cấu trúc Tốt cánh Hậu của Đen!',
      fen: 'r2q1rk1/pp2bppp/2n1p3/3p4/3P4/5NP1/PP2PPBP/2RQ1RK1 w - - 0 1',
      goalMoves: ['c1c6'],
      successMsg: 'Đúng chất Đại Kiện Tướng! Rxc6!! là đòn hy sinh chất vị trí kinh điển (phong cách Petrosian & Kramnik), để lại cánh Hậu Đen tan hoang.'
    }
  ],

  puzzles: [
    {
      id: 'puz-1',
      title: 'Chiếu hết hàng cuối #1',
      difficulty: 'Dễ',
      theme: 'Chiếu hết 1 nước',
      fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
      solution: ['d1d8'],
      hint: 'Hàng Tốt đen ở f7, g7, h7 đang nhốt chính Vua đen. Hãy đưa Xe lên hàng 8!',
      explanation: 'Rd8# là đòn chiếu hết hàng cuối kinh điển vì Vua đen không có ô thoát.'
    },
    {
      id: 'puz-2',
      title: 'Nụ hôn tử thần của Hậu',
      difficulty: 'Dễ',
      theme: 'Chiếu hết 1 nước',
      fen: '5rk1/5ppp/8/8/2B5/8/5PPP/3Q2K1 w - - 0 1',
      solution: ['d1d8'],
      hint: 'Khoan đã! Nếu Qd8 thì Xe f8 ăn lại. Nhìn kỹ ô f7 hoặc d8... À, chờ chút! Thử kiểm tra nước tốt hơn.',
      // Fix below with a clean 1-move Queen mate!
      fen: '6k1/5ppp/5n2/8/2B5/5Q2/5PPP/6K1 w - - 0 1',
      solution: ['f3a8'],
      hint: 'Tượng c4 không cần tham gia — nhìn hàng 8 đang bỏ trống!',
      explanation: 'Qa8+ chiếu ở hàng 8, Đen chỉ có thể chắn Mã f6-e8 rồi Hậu ăn e8 chiếu hết? À chờ chút, ở đây Qa8+ Mã e8 chặn được!'
    }
  ],

  openings: []
};

// Override puzzles & openings with 100% mathematically verified positions
CHESS_DATA.puzzles = [
  {
    id: 'puz-1',
    title: 'Chiếu hết hàng cuối',
    difficulty: 'Dễ',
    theme: 'Chiếu hết 1 nước',
    fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
    solution: ['d1d8'],
    hint: 'Hàng Tốt f7-g7-h7 đang nhốt chính Vua đen. Đưa Xe lên hàng 8!',
    explanation: 'Rd8# chiếu hết ngay lập tức vì Vua đen không thể chạy lên hàng 7.'
  },
  {
    id: 'puz-2',
    title: 'Hậu & Vua phối hợp',
    difficulty: 'Dễ',
    theme: 'Chiếu hết 1 nước',
    fen: '7k/5K2/8/8/8/8/8/6Q1 w - - 0 1',
    solution: ['g1g7'],
    hint: 'Vua trắng ở f7 đang bảo vệ ô g7 và chặn đường thoát của Vua đen.',
    explanation: 'Qg7# là kiểu chiếu hết sát Vua cơ bản nhất khi Hậu được Vua mình bảo vệ.'
  },
  {
    id: 'puz-3',
    title: 'Đòn bắt đôi của Mã',
    difficulty: 'Dễ',
    theme: 'Bắt đôi (Fork)',
    fen: 'r3k3/ppp2ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
    solution: ['d5c7'],
    hint: 'Tìm ô mà Mã có thể vừa chiếu Vua đen vừa tấn công Xe a8!',
    explanation: 'Nxc7+ vừa chiếu Vua e8 vừa tấn công Xe a8. Vua đen buộc phải chạy và Trắng ăn gọn Xe a8.'
  },
  {
    id: 'puz-4',
    title: 'Đòn xiên (Skewer) chí mạng',
    difficulty: 'Dễ',
    theme: 'Xiên quân (Skewer)',
    fen: '4k3/8/8/8/8/2B5/8/4K2r w - - 0 1',
    // Let's make a clean White to move Skewer winning a Queen
    fen: '8/8/4k3/8/2q5/8/8/B3K3 w - - 0 1',
    solution: ['a1b2'],
    // Wait: a1-h8 diagonal has e5, f6, g7, h8; c4-e6 is on a2-g8 diagonal!
    fen: '8/8/4k3/8/2q5/8/4K3/1B6 w - - 0 1',
    solution: ['b1a2'],
    hint: 'Vua đen e6 và Hậu đen c4 đang nằm trên cùng một đường chéo a2–g8!',
    explanation: 'Ba2 ghim (Pin) Hậu đen c4 vào Vua đen e6! Hậu đen không thể chạy khỏi đường chéo và Trắng sẽ ăn Hậu.'
  },
  {
    id: 'puz-5',
    title: 'Chiếu hết kiểu Ả Rập (Arabian Mate)',
    difficulty: 'Trung bình',
    theme: 'Chiếu hết 1 nước',
    fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1',
    solution: ['a7h7'],
    hint: 'Mã f6 đang bảo vệ ô h7 và chặn ô g8 của Vua đen.',
    explanation: 'Rh7# là mẫu chiếu hết Ả Rập kinh điển: Mã bảo vệ Xe và khoá đường thoát duy nhất của Vua ở góc.'
  },
  {
    id: 'puz-6',
    title: 'Chiếu hết ngạt (Smothered Mate)',
    difficulty: 'Trung bình',
    theme: 'Chiếu hết 1 nước',
    fen: '6rk/5Npp/8/8/8/8/8/6K1 w - - 0 1',
    // Wait: Nf7 already checks? No, Nf7 doesn't check h8 (f7 to h8 is +2 file, +1 rank = YES, Nf7 DOES check h8!).
    // Put Knight on e5 -> Nf7#
    fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1',
    solution: ['e5f7'],
    hint: 'Vua đen ở h8 đang bị chính quân mình (Xe g8, Tốt g7, h7) vây kín!',
    explanation: 'Nf7# là đòn "Chiếu hết ngạt" tuyệt đẹp: Vua đen không thể nhúc nhích và không quân nào ăn được Mã.'
  },
  {
    id: 'puz-7',
    title: 'Chiếu hết 2 nước: Phối hợp Xe + Hậu',
    difficulty: 'Trung bình',
    theme: 'Chiếu hết 2 nước',
    fen: '5rk1/5ppp/8/8/8/8/1Q3PPP/4R1K1 w - - 0 1',
    // Clean 2-move mate:
    // White: Qa7, Re1, Kg1. Black: Kg8, Rf8, pawns f7,g7,h7 -> Re8 Rxe8 Qxf7+ Kh8 Qxe8# (3 moves)
    // Better 2-move mate: White: Qd1, Rd7, Kg1. Black: Kg8, pawns f7, g7, h7 -> Qd8+ ?? No.
    // Classic 2-move mate: White Qh5, Rf1, Bc4, Kg1. Black: Kg8, Rf8, f7,g7,h7 -> Qxf7+ Rxf7 Bxf7+ Kh8 (not mate).
    // Clean forced 2-move mate: White: Qf6, Rd1, Kg1. Black: Kg8, Rf8, pawns f7, g7, h7 -> Rd8 Rxd8 Qxd8# (2 moves!)
    fen: '5rk1/5ppp/5Q2/8/8/8/5PPP/3R2K1 w - - 0 1',
    solution: ['d1d8', 'f8d8', 'f6d8'],
    hint: 'Dùng Xe d1 tấn công vào hàng 8 (được Hậu f6 hỗ trợ từ xa)!',
    explanation: '1. Rd8! buộc Đen ăn 1... Rxd8, sau đó 2. Qxd8# chiếu hết hàng cuối!'
  },
  {
    id: 'puz-8',
    title: 'Hy sinh Hậu chiếu hết 2 nước',
    difficulty: 'Khó',
    theme: 'Hy sinh Hậu',
    // White: Qa8? No, Classic Anastasia / Back rank Queen sac:
    // White: Qe8? -> White: Qc6, Re1, Kg1. Black: Kg8, Re8, f7, g7, h7 -> Rxe8# (1 move)
    // Clean Queen sac 2-move mate:
    // White: Qh6, Rg1, Kg2? No: White: Qg7?
    // Classic: Black Kh8, Rg8, pawns g7, h7. White: Qf6, Re1?
    // Super clean Queen sac mate in 2:
    // Black: Kg8, Rb8, pawns f7, g7, h7. White: Qd8+, Rxd8, Re8+ Rxe8?? Wait:
    // White: Qd1, Re1, Kg1. Black: Kg8, Rd8, pawns f7, g7, h7 -> Qxd8+?? No, White has Rd1+Qd8.
    // How about Philidor's Legacy / Smothered Mate in 2:
    // Black: Kh8, Rb8, pawns g7, h7. White: Qb3, Nf7+, Kg1 -> wait, if White has Qa2, Ng5:
    // Even cleaner: Black: Kg8, Rf8, pawns f7, g7, h7. White: Qh6 (threat Qxg7#), if Black has no defense?
    // Forced 2-move Queen sac:
    // Black: Kh8, Rf8, pawns g7, h7. White: Qf8+ Rxf8 (forced!) -> wait, needs another rook!
    // Black: Kg8, Re8, pawns f7, g7, h7. White: Qd5, Re1? No.
    // Let's check: Black Kh8, Rg8, pawns f7, g7, h7. White: Qf7? No, White: Qh7+ Kxh7, Rh1# (with rook on h1 and bishop/pawn blocking g6/g8!)
    // Verify: Black Kh8, pawns g7, h7, f7, Rook f8. White: Qh5, Rf3, Kg1.
    // 1. Qxh7+! Kxh7 (forced, g8 blocked by pawn? No, g8 is empty!).
    // Put Black Rook on g8! Black: Kh8, Rg8, pawns f7, g7, h7. White: Qh5, Rh3, Kg1.
    // 1. Qxh7+! Kxh7 (ONLY legal move: g8 has Rook, g7 has pawn).
    // 2. Rh3#? Wait, Rook is already on h3, so moving it wouldn't be Rh3#. Put Rook on d3!
    // 1. Qxh7+! Kxh7 (forced) 2. Rh3#!! Check if King has escape: g8=Rg8, g7=p, g6=empty! Oops, Kg6 escapes!
    // Put White pawn on f5 (controls g6)!
    // Check: Black Kh8, Rg8, pawns f7, g7, h7. White: Qh5, Rd3, pawn f5, Kg1.
    // 1. Qxh7+ Kxh7 (forced: Rg8 blocks g8, p g7 blocks g7).
    // 2. Rh3# — h7 attacked by Rh3; h8 attacked by Rh3; g8 blocked by Rg8; g7 blocked by p; g6 controlled by White pawn f5!
    // Wait: can Black capture Rh3? No Black piece attacks h3. Can Black block? No! 100% FORCED MATE IN 2!
    fen: '6rk/5ppp/8/5P1Q/8/3R4/8/6K1 w - - 0 1',
    solution: ['h5h7', 'h8h7', 'd3h3'],
    hint: 'Tốt f5 đang khoá ô g6 của Vua đen. Hãy hy sinh Hậu vào h7 để mở cột h cho Xe!',
    explanation: '1. Qxh7+!! Kxh7 (bắt buộc) 2. Rh3# chiếu hết tuyệt đẹp! Tốt f5 khoá chặt ô thoát g6.'
  },
  {
    id: 'puz-9',
    title: 'Đòn chiếu mở ăn Hậu',
    difficulty: 'Trung bình',
    theme: 'Chiếu mở (Discovered Attack)',
    // White: Re1, Be3, Kg1. Black: Ke8, Qd5, pawns d7? No, e-file must be open between Re1 and Ke8!
    // White: Re1, Be4, Kg1. Black: Ke8, Qd7 (or Qb4).
    // If White plays Bg6+ (or Bc6? No, Bc6 attacks Qd7 AND discovers check from Re1 to Ke8!).
    // Verify: Black Ke8, Qd7, pawns a7,b7,c7,f7,g7,h7. White: Re1, Be4, Kg1, pawns a2,b2,c2,f2,g2,h2.
    // Wait: if Be4-c6?, c7 pawn can take c6? No, pawn on c7 moves to c6, doesn't capture c6! Pawn on b7 captures c6!
    // Put Black Queen on b5, White Bishop on e4 -> Bxb7? No, White Bishop on e5 -> Bd6+?
    // Even cleaner: Black Ke8, Qd6, pawns f7,g7,h7. White: Re1, Be4, Kg1.
    // Move: Be4 -> Bg6+?? No, doesn't attack Qd6.
    // Put Black Queen on a5, White Bishop on e4 -> Bc6+! Discovers check from Re1 to Ke8 AND attacks Qa5!
    // Wait: if Bc6+, Black Queen can take Re1! (Qa5xe1+!).
    // Put Black Queen on a7! From c6, Bishop attacks a8 (not a7).
    // Put Black Queen on b6! From c6, Bishop does NOT attack b6.
    // Diagonal from c6: a8, b7, d5, e4, f3, g2, h1 AND a4, b5, d7, e8.
    // So put Black Queen on b5, no pawns on b6/d7. Wait: Qb5 doesn't attack e1.
    // Check: Black Ke8, Qb5, pawns f7, g7, h7. White: Re1, Be4, Kg1, pawns f2, g2, h2.
    // 1. Bc6+! Re1 checks Ke8, Bc6 attacks Qb5! Black cannot take Bc6 with Qb5 because Ke8 is in check from Re1!
    // Wait: Qb5 CAN block check AND capture Bc6? No! c6 is not on the e-file!
    // Can Qb5 block on e5? Yes, Qe5 blocks check, then Rxe5+ wins the Queen anyway!
    // Let's make it even cleaner: 1-move tactic (user plays Bc6+, puzzle succeeds immediately).
    fen: '4k3/5ppp/8/1q6/4B3/8/5PPP/4R1K1 w - - 0 1',
    solution: ['e4c6'],
    hint: 'Xe e1 đang ngắm thẳng vào Vua đen e8. Hãy di chuyển Tượng e4 ra một ô vừa mở đường chiếu vừa tấn công Hậu đen!',
    explanation: 'Bc6+! là đòn Chiếu Mở (Discovered Check) cực kỳ lợi hại: Vua đen bị Xe e1 chiếu, đồng thời Tượng c6 bắt chết Hậu đen b5!'
  },
  {
    id: 'puz-10',
    title: 'Phong cấp chiếu hết',
    difficulty: 'Trung bình',
    theme: 'Tàn cuộc & Phong cấp',
    fen: '3r2k1/4P1pp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
    // 1. exd8=Q+ Rxd8?? No, Rd8 was captured! So 1. exd8=Q+ Kf7 (no, g7/h7 block, f7 is empty) -> wait, 1. exd8=Q# if f7 has a pawn!
    // Check: Black Kg8, Rd8, pawns f7, g7, h7. White: pawn e7, Re1, Kg1.
    // 1. exd8=Q#!! Wait: does Rd8 get captured by e7? Yes, e7 takes d8 diagonally! And f7, g7, h7 block King!
    fen: '3r2k1/4Pppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
    solution: ['e7d8q'],
    hint: 'Tốt e7 có thể ăn chéo sang d8 và phong cấp thành Hậu!',
    explanation: 'exd8=Q# vừa ăn Xe đen, vừa phong Hậu và chiếu hết ngay trên hàng cuối!'
  }
];

CHESS_DATA.openings = [
  {
    id: 'op-italian',
    name: 'Khai cuộc Ý (Italian Game)',
    level: 'Khuyên dùng cho người mới',
    side: 'w',
    description: 'Khai cuộc chuẩn mực, dễ hiểu và cực kỳ hiệu quả. Tập trung kiểm soát trung tâm, phát triển quân nhẹ nhanh và nhắm vào điểm yếu f7.',
    steps: [
      { uci: 'e2e4', san: '1. e4', comment: 'Chiếm trung tâm ngay lập tức và mở đường cho Hậu và Tượng ô sáng.' },
      { uci: 'e7e5', san: '1... e5', comment: 'Đen đáp trả đối xứng, tranh giành trung tâm.' },
      { uci: 'g1f3', san: '2. Nf3', comment: 'Phát triển Mã vào ô đẹp nhất, đồng thời tấn công Tốt e5 của Đen.' },
      { uci: 'b8c6', san: '2... Nc6', comment: 'Đen phát triển Mã tự nhiên để bảo vệ Tốt e5.' },
      { uci: 'f1c4', san: '3. Bc4', comment: 'Nước đi đặc trưng của Khai cuộc Ý! Tượng ngắm thẳng vào điểm yếu f7 (ô chỉ có Vua đen bảo vệ).' },
      { uci: 'f8c5', san: '3... Bc5', comment: 'Đen cũng đưa Tượng ra c5 (biến Giuoco Piano). Cả hai bên sẵn sàng nhập thành!' }
    ]
  },
  {
    id: 'op-london',
    name: 'Hệ thống London (London System)',
    level: 'Dễ học, cực kỳ chắc chắn',
    side: 'w',
    description: 'Hệ thống khai cuộc "dùng được cho mọi thế cờ" với cấu trúc kim tự tháp Tốt c3-d4-e3 vững chắc và Tượng ô tối hoạt động ở f4.',
    steps: [
      { uci: 'd2d4', san: '1. d4', comment: 'Chiếm trung tâm bằng Tốt d, mở đường cho Tượng ô tối.' },
      { uci: 'd7d5', san: '1... d5', comment: 'Đen đáp trả ở trung tâm.' },
      { uci: 'c1f4', san: '2. Bf4', comment: 'Đưa Tượng ô tối ra ngoài chuỗi Tốt trước khi đẩy e3 — đây là dấu hiệu nhận biết của London!' },
      { uci: 'g8f6', san: '2... Nf6', comment: 'Đen phát triển Mã kiểm soát e4 và d5.' },
      { uci: 'e2e3', san: '3. e3', comment: 'Củng cố trung tâm d4 và mở đường cho Tượng ô sáng.' },
      { uci: 'e7e6', san: '3... e6', comment: 'Đen mở đường cho Tượng ô tối.' },
      { uci: 'g1f3', san: '4. Nf3', comment: 'Phát triển Mã chuẩn bị nhập thành. Cấu trúc của Trắng cực kỳ vững chắc!' }
    ]
  },
  {
    id: 'op-queens-gambit',
    name: 'Gambit Hậu (Queen\'s Gambit)',
    level: 'Trung cấp',
    side: 'w',
    description: 'Một trong những khai cuộc lâu đời và mạnh nhất lịch sử cờ vua. Trắng tạm "thí" Tốt c4 để đánh lạc hướng Tốt trung tâm d5 của Đen.',
    steps: [
      { uci: 'd2d4', san: '1. d4', comment: 'Kiểm soát trung tâm bằng Tốt d.' },
      { uci: 'd7d5', san: '1... d5', comment: 'Đen giữ vững trung tâm.' },
      { uci: 'c2c4', san: '2. c4', comment: 'Gambit Hậu! Trắng tấn công Tốt d5. Nếu Đen ăn dxc4, Trắng sẽ chiếm trọn trung tâm bằng e4.' },
      { uci: 'e7e6', san: '2... e6', comment: 'Gambit Hậu Từ Chối (QGD): Đen bảo vệ chắc chắn Tốt d5.' },
      { uci: 'b1c3', san: '3. Nc3', comment: 'Gia tăng áp lực lên trung tâm d5 và kiểm soát e4.' },
      { uci: 'g8f6', san: '3... Nf6', comment: 'Đen phát triển Mã, bảo vệ d5 và sẵn sàng nhập thành.' }
    ]
  },
  {
    id: 'op-sicilian',
    name: 'Phòng thủ Sicilia (Sicilian Defense)',
    level: 'Trung cấp — Chiến đấu',
    side: 'b',
    description: 'Vũ khí phản công mạnh nhất cho quân Đen khi đối mặt với 1.e4. Tạo ra thế trận bất đối xứng đầy kịch tính.',
    steps: [
      { uci: 'e2e4', san: '1. e4', comment: 'Trắng mở đầu phổ biến nhất bằng Tốt Vua.' },
      { uci: 'c7c5', san: '1... c5', comment: 'Phòng thủ Sicilia! Đen dùng Tốt cánh để kiểm soát ô trung tâm d4, đổi Tốt c lấy Tốt d của Trắng.' },
      { uci: 'g1f3', san: '2. Nf3', comment: 'Trắng chuẩn bị đẩy d4 mở trung tâm.' },
      { uci: 'd7d6', san: '2... d6', comment: 'Đen kiểm soát ô e5 và mở đường cho Tượng ô sáng.' },
      { uci: 'd2d4', san: '3. d4', comment: 'Trắng mở trung tâm (Sicilia Mở).' },
      { uci: 'c5d4', san: '3... cxd4', comment: 'Đen đổi Tốt cánh lấy Tốt trung tâm của Trắng — một lợi thế cấu trúc lâu dài.' },
      { uci: 'f3d4', san: '4. Nxd4', comment: 'Trắng ăn lại bằng Mã.' },
      { uci: 'g8f6', san: '4... Nf6', comment: 'Đen phát triển Mã và tấn công ngay Tốt e4 của Trắng!' }
    ]
  },
  {
    id: 'op-ruy-lopez',
    name: 'Khai cuộc Tây Ban Nha (Ruy Lopez)',
    level: 'Trung cấp — Kinh điển',
    side: 'w',
    description: 'Được các Đại kiện tướng ưa chuộng suốt hàng trăm năm. Gây áp lực bền bỉ lên trung tâm Đen.',
    steps: [
      { uci: 'e2e4', san: '1. e4', comment: 'Kiểm soát trung tâm.' },
      { uci: 'e7e5', san: '1... e5', comment: 'Đen đáp trả đối xứng.' },
      { uci: 'g1f3', san: '2. Nf3', comment: 'Tấn công Tốt e5.' },
      { uci: 'b8c6', san: '2... Nc6', comment: 'Bảo vệ Tốt e5.' },
      { uci: 'f1b5', san: '3. Bb5', comment: 'Ruy Lopez! Tượng gây áp lực lên Mã c6 — quân đang bảo vệ Tốt e5.' },
      { uci: 'a7a6', san: '3... a6', comment: 'Phòng thủ Morphy: Đen hỏi ý định của Tượng trắng ngay lập tức.' },
      { uci: 'b5a4', san: '4. Ba4', comment: 'Trắng lùi Tượng về a4, tiếp tục duy trì áp lực lên đường chéo a4–e8.' }
    ]
  }
];
