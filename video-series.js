// Seri Video Bài Giảng Sâu (1500 -> 2500 Elo) — Tiếng Việt
// Each episode has multi-step scenes with board moves, SVG arrows, highlights, Vietnamese narration, and interactive quiz checkpoints.

const VIDEO_SERIES = [
  {
    id: 'vid-ep1',
    number: 1,
    title: 'Tập 1: Phá Bỏ Đánh Cảm Tính & Đòn Trung Gian',
    eloTag: '1500 → 1750 Elo',
    duration: '~3 phút',
    summary: 'Tại sao phản xạ "ăn lại ngay" ở mức 1500 làm bạn bỏ lỡ hàng loạt đòn thắng nhanh? Học quy trình quét CCT (Chiếu – Ăn quân – Đe doạ) qua đòn Trung gian (Zwischenzug).',
    startFen: '6k1/1b3ppp/2p5/3r1N2/8/8/5PPP/3R2K1 w - - 0 1',
    side: 'w',
    scenes: [
      {
        title: '1. Chẩn đoán thói quen 1500',
        narration: 'Chào mừng bạn đến với Tập 1 của Seri 1500 lên 2500 Elo. Hãy nhìn thế cờ này: quân Đen vừa đưa Xe vào ô d5. Phản xạ quen thuộc của người chơi 1500 là gì? Thấy Xe đối phương ăn vào thì lập tức lấy Xe d1 ăn lại d5 ngay lập tức!',
        arrows: [{ from: 'd1', to: 'd5', color: 'red' }, { from: 'c6', to: 'd5', color: 'red' }],
        highlights: ['d5']
      },
      {
        title: '2. Tại sao ăn lại ngay là bỏ lỡ?',
        narration: 'Nếu bạn đi theo cảm tính, ăn Xe d1 lên d5, quân Đen chỉ việc lấy Tốt c6 ăn lại d5. Cả hai bên ngang quân, ván cờ trở về thế cân bằng và bạn vừa đánh rơi một chiến thắng tức thì.',
        arrows: [{ from: 'd1', to: 'd5', color: 'gold' }, { from: 'c6', to: 'd5', color: 'gold' }],
        highlights: ['c6', 'd5']
      },
      {
        title: '3. Quy trình 2000+: Quét nước Chiếu trước!',
        narration: 'Trước khi ăn lại bất kỳ quân nào, người chơi trình độ cao luôn dừng 3 giây để quét các nước Chiếu ép buộc. Hãy nhìn Vua đen ở g8, Xe đen ở d5, và quân Mã trắng cực đẹp ở f5!',
        arrows: [{ from: 'f5', to: 'e7', color: 'blue' }],
        highlights: ['f5', 'g8', 'd5']
      },
      {
        title: '4. Thử thách tương tác: Tìm đòn Trung gian!',
        narration: 'Bây giờ đến lượt bạn! Video sẽ tạm dừng. Đừng vội ăn Xe d5 — hãy đi nước Chiếu Trung Gian bằng Mã trắng để bắt chết Xe đen!',
        quiz: {
          goalMoves: ['f5e7'],
          prompt: '🎯 Tìm nước Chiếu Trung Gian (Zwischenzug) thắng trọn Xe đen!',
          successMsg: 'Chính xác tuyệt đối! 1. Ne7+!! là đòn trung gian chí mạng.'
        },
        highlights: ['f5', 'e7']
      },
      {
        title: '5. Phân tích đòn 1. Ne7+!!',
        move: 'f5e7',
        narration: 'Tuyệt vời! Nước Mã e7 chiếu Vua đen g8, đồng thời tấn công trực diện Xe đen d5. Quân Đen không thể cứu Xe d5 vì Vua đang bị chiếu bắt buộc phải chạy!',
        arrows: [{ from: 'e7', to: 'g8', color: 'green' }, { from: 'e7', to: 'd5', color: 'green' }],
        highlights: ['e7']
      },
      {
        title: '6. Quân Đen buộc phải chạy Vua',
        move: 'g8f8',
        narration: 'Vua đen buộc phải dạt sang f8 hoặc h8. Lúc này, Xe đen ở d5 hoàn toàn bơ vơ và không còn được ai cứu kịp.',
        arrows: [{ from: 'e7', to: 'd5', color: 'green' }, { from: 'd1', to: 'd5', color: 'green' }],
        highlights: ['f8', 'd5']
      },
      {
        title: '7. Thu hoạch trọn vẹn 1 quân Xe!',
        move: 'e7d5',
        narration: 'Mã trắng ăn gọn Xe d5! Trắng giờ hơn hẳn một quân Xe và dễ dàng thắng ván cờ. Hãy nhớ bài học cốt lõi: Không bao giờ ăn lại quân theo quán tính trước khi quét hết các nước chiếu!',
        arrows: [{ from: 'd1', to: 'd8', color: 'green' }],
        highlights: ['d5']
      }
    ]
  },

  {
    id: 'vid-ep2',
    number: 2,
    title: 'Tập 2: Tiền Đồn (Outpost) & Khai Thác Tốt Lạc Hậu',
    eloTag: '1500 → 1800 Elo',
    duration: '~3.5 phút',
    summary: 'Cách đọc cấu trúc Tốt để tìm ra "lỗ hổng vĩnh viễn", cắm Mã vào tiền đồn trung tâm và biến ưu thế vị trí thành thế trận nghiền nát đối thủ.',
    startFen: '4r1k1/ppq1bppp/3p4/2p1p3/4P3/2N5/PPP2PPP/3QR1K1 w - - 0 1',
    side: 'w',
    scenes: [
      {
        title: '1. Học cách đọc Cấu trúc Tốt',
        narration: 'Ở Tập 2, chúng ta học kỹ năng quan trọng nhất để lên 1800: đọc cấu trúc Tốt. Hãy nhìn hai Tốt đen ở c5 và e5. Vì cả hai Tốt này đều đã đẩy lên hàng 5, chúng không bao giờ lùi lại được nữa!',
        arrows: [{ from: 'c5', to: 'd4', color: 'red' }, { from: 'e5', to: 'd4', color: 'red' }],
        highlights: ['c5', 'e5', 'd5', 'd6']
      },
      {
        title: '2. Hai điểm yếu chết người: Ô d5 và Tốt d6',
        narration: 'Hậu quả là Đen tự tạo ra hai vết thương vĩnh viễn: thứ nhất là lỗ hổng ô d5 không còn Tốt nào kiểm soát; thứ hai là Tốt d6 bị tụt lại phía sau, gọi là Tốt lạc hậu trên cột nửa mở d!',
        arrows: [{ from: 'd1', to: 'd6', color: 'gold' }],
        highlights: ['d5', 'd6']
      },
      {
        title: '3. Thử thách tương tác: Chiếm lĩnh Tiền đồn!',
        narration: 'Đến lượt bạn thực hành! Hãy đưa quân Mã trắng chiếm lấy ô tiền đồn vĩnh viễn d5, đồng thời tấn công ngay Hậu đen ở c7.',
        quiz: {
          goalMoves: ['c3d5'],
          prompt: '🎯 Cắm Mã vào ô tiền đồn vĩnh viễn d5!',
          successMsg: 'Chuẩn Kiện tướng! Mã d5 là con bạch tuộc thống trị cả bàn cờ.'
        },
        arrows: [{ from: 'c3', to: 'd5', color: 'blue' }],
        highlights: ['c3', 'd5']
      },
      {
        title: '4. Sức mạnh của "Mã Bạch Tuộc" ở d5',
        move: 'c3d5',
        narration: 'Xuất sắc! Mã d5 kiểm soát tới 8 ô sâu trong lòng địch, vừa tấn công Hậu c7 vừa đe doạ Tượng e7. Quân Đen không có quân Tốt nào để đuổi con Mã này đi cả!',
        arrows: [{ from: 'd5', to: 'c7', color: 'green' }, { from: 'd5', to: 'e7', color: 'green' }, { from: 'd5', to: 'f6', color: 'blue' }],
        highlights: ['d5']
      },
      {
        title: '5. Hậu đen buộc phải rút lui',
        move: 'c7d8',
        narration: 'Hậu đen đành lùi về d8 để giữ Tượng e7 và Tốt d6. Bây giờ kế hoạch tiếp theo của Trắng là gì? Đừng đi lung tung — hãy dồn quân tấn công điểm yếu thứ hai là Tốt lạc hậu d6!',
        arrows: [{ from: 'd1', to: 'd6', color: 'gold' }, { from: 'e1', to: 'e3', color: 'blue' }],
        highlights: ['d6']
      },
      {
        title: '6. Chuyển Xe chồng cột d (Doubling Rooks)',
        move: 'd1d3',
        narration: 'Hậu trắng lên d3, nhường đường cho Xe e1 chuẩn bị chuyển sang d1. Bạn thấy đấy: khi hiểu cấu trúc Tốt, mọi nước đi trung cuộc đều trở nên cực kỳ rõ ràng và có mục đích!',
        arrows: [{ from: 'e1', to: 'd1', color: 'green' }, { from: 'd3', to: 'd6', color: 'green' }],
        highlights: ['d3', 'd5', 'd6']
      }
    ]
  },

  {
    id: 'vid-ep3',
    number: 3,
    title: 'Tập 3: Tàn Cuộc Xe — Xây Cầu Lucena Từ A Đến Z',
    eloTag: '1600 → 1900 Elo',
    duration: '~4 phút',
    summary: 'Học trọn vẹn 6 bước kinh điển của thế Lucena — kỹ thuật tàn cuộc Xe quan trọng nhất lịch sử cờ vua giúp bạn thắng chắc mọi tàn cuộc hơn 1 Tốt.',
    startFen: '4K3/4P1k1/8/8/8/8/2r5/5R2 w - - 0 1',
    side: 'w',
    scenes: [
      {
        title: '1. Nhận diện thế cờ Lucena',
        narration: 'Chào mừng đến với Tập 3: Kỹ thuật Xây Cầu Lucena. Đây là thế cờ bạn bắt buộc phải thuộc lòng để vượt mốc 1800. Tốt trắng đã lên tới e7, Vua đen bị Xe f1 cắt đứt ở cột g, nhưng Vua trắng lại đang bị chính mình nhốt ở ô e8.',
        arrows: [{ from: 'f1', to: 'f8', color: 'green' }, { from: 'c2', to: 'c8', color: 'red' }],
        highlights: ['e8', 'e7', 'g7']
      },
      {
        title: '2. Tại sao không đưa Vua ra ngay?',
        narration: 'Nếu Vua trắng tự ý bước ra d7 ngay bây giờ, Xe đen sẽ rút xuống hàng 1 và chiếu dọc liên tục từ phía sau khiến Vua trắng không có chỗ trốn. Để chặn các nước chiếu đó, ta cần chuẩn bị một "cây cầu" ở hàng 4!',
        arrows: [{ from: 'f1', to: 'f4', color: 'blue' }],
        highlights: ['f1', 'f4']
      },
      {
        title: '3. Thử thách tương tác: Bước 1 của Lucena!',
        narration: 'Hãy thực hiện nước đi kinh điển đầu tiên: đưa Xe trắng lên hàng 4 để chuẩn bị xây cầu, đồng thời vẫn cắt đứt Vua đen bên cột g!',
        quiz: {
          goalMoves: ['f1f4'],
          prompt: '🎯 Đưa Xe trắng lên hàng 4 chuẩn bị Xây Cầu Lucena!',
          successMsg: 'Chính xác! 1. Rf4! là nước đi then chốt mở màn kỹ thuật Lucena.'
        },
        highlights: ['f1', 'f4']
      },
      {
        title: '4. Thực hiện 1. Rf4! — Chuẩn bị cầu',
        move: 'f1f4',
        narration: 'Hoàn hảo! Xe trắng đứng ở f4 sẵn sàng trượt sang e4 làm lá chắn bất cứ lúc nào. Quân Đen đành chờ ở hàng cuối.',
        arrows: [{ from: 'f4', to: 'e4', color: 'green' }],
        highlights: ['f4']
      },
      {
        title: '5. Đen chờ đợi, Vua trắng bước ra!',
        move: 'c2c1',
        narration: 'Xe đen lùi xuống c1 sẵn sàng chiếu từ phía sau. Bây giờ Vua trắng tự tin bước ra d7 để nhường đường cho Tốt e7 phong Hậu!',
        arrows: [{ from: 'e8', to: 'd7', color: 'green' }],
        highlights: ['c1']
      },
      {
        title: '6. Vua trắng thoát khỏi ô e8',
        move: 'e8d7',
        narration: 'Trắng đi Vua d7, đe doạ phong Hậu ngay nước sau. Xe đen buộc phải bắt đầu chuỗi nước chiếu dọc!',
        arrows: [{ from: 'c1', to: 'd1', color: 'red' }],
        highlights: ['d7']
      },
      {
        title: '7. Đen chiếu — Vua trắng đi xuống hàng 6',
        move: 'c1d1',
        narration: 'Đen chiếu ở d1! Chú ý nguyên tắc: Vua trắng phải đi XUỐNG tiến về phía cây cầu hàng 4, chứ không quay lại e8.',
        arrows: [{ from: 'd7', to: 'e6', color: 'green' }],
        highlights: ['d1', 'e6']
      },
      {
        title: '8. Vua trắng xuống e6, Đen tiếp tục chiếu',
        move: 'd7e6',
        narration: 'Vua trắng sang e6! Đen tiếp tục chiếu ở e1 để kéo dài thời gian.',
        arrows: [{ from: 'd1', to: 'e1', color: 'red' }],
        highlights: ['e6']
      },
      {
        title: '9. Vua trắng tiến xuống hàng 5 (Ke5!)',
        move: 'd1e1',
        narration: 'Đen chiếu e1! Sau khi Vua trắng đi d6 rồi e5, Xe đen chiếu e1 thêm một lần nữa — và khoảnh khắc Xây Cầu đã tới!',
        arrows: [{ from: 'e6', to: 'e5', color: 'green' }, { from: 'f4', to: 'e4', color: 'gold' }],
        highlights: ['e1', 'e5', 'e4']
      },
      {
        title: '10. Vua trắng tiến tới e5 đối diện cây cầu',
        move: 'e6d6',
        narration: 'Vua trắng sang d6, tiếp tục tiến gần hàng 4. Đen buộc phải chiếu d1 lần nữa!',
        arrows: [{ from: 'e1', to: 'd1', color: 'red' }],
        highlights: ['d6']
      },
      {
        title: '11. Đen chiếu d1 — Vua trắng vào e5',
        move: 'e1d1',
        narration: 'Đen chiếu d1. Vua trắng bước sang e5!',
        arrows: [{ from: 'd6', to: 'e5', color: 'green' }],
        highlights: ['d1', 'e5']
      },
      {
        title: '12. Đen chiếu cuối cùng ở e1',
        move: 'd6e5',
        narration: 'Vua trắng đứng ở e5 — ngay trên ô xây cầu e4! Nếu Đen chiếu e1...',
        arrows: [{ from: 'd1', to: 'e1', color: 'red' }, { from: 'f4', to: 'e4', color: 'gold' }],
        highlights: ['e5', 'e4']
      },
      {
        title: '13. XÂY CẦU 6. Re4!! — Phong Hậu chiến thắng!',
        move: 'd1e1',
        narration: 'Đen chiếu e1, và Trắng lập tức trượt Xe sang e4 để XÂY CẦU! Hãy xem nước kết liễu ngay sau đây!',
        arrows: [{ from: 'f4', to: 'e4', color: 'green' }],
        highlights: ['e4']
      },
      {
        title: '14. Hoàn tất cây cầu Re4!!',
        move: 'f4e4',
        narration: 'Xe e4 chặn đứng hoàn toàn các nước chiếu của Đen! Nếu Đen đổi Xe thì Tốt e7 phong Hậu ngay lập tức. Đó là toàn bộ kỹ thuật Xây Cầu Lucena chuẩn sách giáo khoa!',
        arrows: [{ from: 'e7', to: 'e8', color: 'gold' }],
        highlights: ['e4', 'e7', 'e8']
      }
    ]
  },

  {
    id: 'vid-ep4',
    number: 4,
    title: 'Tập 4: Cấu Trúc Carlsbad — Đòn Tấn Công Thiểu Số',
    eloTag: '1800 → 2000 Elo',
    duration: '~3.5 phút',
    summary: 'Bí quyết trung cuộc của Gambit Hậu: tại sao dùng 2 Tốt (a, b) đánh vào 3 Tốt (a, b, c) của đối thủ lại là kế hoạch chiến lược đáng sợ nhất?',
    startFen: 'r1r3k1/1p1q1ppp/p1p1p3/3p4/PP1P4/4P3/5PPP/R1RQ2K1 w - - 0 1',
    side: 'w',
    scenes: [
      {
        title: '1. Cấu trúc Carlsbad là gì?',
        narration: 'Ở mức 1800 đến 2000, bạn sẽ gặp cấu trúc Tốt Carlsbad này rất thường xuyên từ Gambit Hậu Từ Chối. Hãy nhìn cánh Hậu: Trắng chỉ có 2 Tốt a4 và b4, còn Đen có tới 3 Tốt a6, b7 và c6.',
        arrows: [{ from: 'b4', to: 'b5', color: 'blue' }],
        highlights: ['a4', 'b4', 'a6', 'b7', 'c6']
      },
      {
        title: '2. Ý tưởng thiên tài của "Tấn công thiểu số"',
        narration: 'Nghe có vẻ ngược đời, nhưng mục tiêu của Trắng là dùng Tốt b4 đẩy lên b5 để ĐỔI lấy Tốt c6 của Đen. Khi Tốt c6 biến mất, Tốt b7 hoặc d5 của Đen sẽ trở thành mục tiêu yếu ớt vĩnh viễn!',
        arrows: [{ from: 'b4', to: 'b5', color: 'green' }, { from: 'c1', to: 'c6', color: 'gold' }],
        highlights: ['c6', 'b7', 'd5']
      },
      {
        title: '3. Thử thách tương tác: Phát động tấn công!',
        narration: 'Tất cả Xe trắng đã đặt sẵn sau cánh Hậu. Hãy đi nước Tốt then chốt để kích hoạt đòn Tấn Công Thiểu Số ngay bây giờ!',
        quiz: {
          goalMoves: ['b4b5'],
          prompt: '🎯 Tung nước đẩy Tốt phá vỡ cấu trúc cánh Hậu Đen!',
          successMsg: 'Chuẩn bài Đại Kiện Tướng! 1. b5! đặt Đen vào thế tiến thoái lưỡng nan.'
        },
        highlights: ['b4', 'b5']
      },
      {
        title: '4. Đòn 1. b5! bẻ gãy cánh Hậu Đen',
        move: 'b4b5',
        narration: 'Tuyệt vời! Quân Đen giờ rơi vào thế khó xử: nếu giữ nguyên thì Trắng ăn bxc6 để lại Tốt yếu c6; còn nếu Đen ăn axb5 thì sao?',
        arrows: [{ from: 'a6', to: 'b5', color: 'red' }, { from: 'c6', to: 'b5', color: 'red' }],
        highlights: ['b5', 'c6']
      },
      {
        title: '5. Nếu Đen ăn ...axb5',
        move: 'a6b5',
        narration: 'Giả sử Đen chọn ăn axb5 để tránh bị tách Tốt c6. Trắng lập tức ăn lại axb5!',
        arrows: [{ from: 'a4', to: 'b5', color: 'green' }],
        highlights: ['b5']
      },
      {
        title: '6. Mở cột a và cô lập hoàn toàn Tốt c6!',
        move: 'a4b5',
        narration: 'Hãy nhìn hậu quả cho Đen: cột a đã mở toang cho Xe trắng a1, Tốt c6 bị cô lập và bị Xe c1 nhắm bắn liên tục, còn ô c5 trở thành tiền đồn tuyệt đẹp cho Trắng. Đó chính là sức mạnh của kế hoạch dài hạn theo cấu trúc Tốt!',
        arrows: [{ from: 'a1', to: 'a8', color: 'green' }, { from: 'c1', to: 'c6', color: 'green' }],
        highlights: ['c6', 'b5']
      }
    ]
  },

  {
    id: 'vid-ep5',
    number: 5,
    title: 'Tập 5: Tư Duy Phòng Ngừa (Prophylaxis) Của Karpov',
    eloTag: '1900 → 2200 Elo',
    duration: '~3 phút',
    summary: 'Sự khác biệt lớn nhất giữa kỳ thủ 1600 và 2100: luôn đọc vị và bóp nghẹt ý đồ phản công của đối phương TRƯỚC KHI họ kịp hành động.',
    startFen: 'r2q1rk1/1p2bppp/p2p1n2/2p1p3/2P1P3/2NP1N2/PP2BPPP/R1BQ1RK1 w - - 0 1',
    side: 'w',
    scenes: [
      {
        title: '1. Câu hỏi vàng của Kiện tướng',
        narration: 'Chào mừng đến với Tập 5: Tư duy Phòng ngừa — Prophylaxis. Trong thế cờ kín này, thay vì vội hỏi "Mình muốn đi đâu?", hãy hỏi câu hỏi của nhà vô địch thế giới Anatoly Karpov: "Nếu bây giờ là lượt Đen đi, Đen muốn làm gì nhất?"',
        arrows: [{ from: 'b7', to: 'b5', color: 'red' }],
        highlights: ['a6', 'b7', 'b5']
      },
      {
        title: '2. Đe doạ thực sự của quân Đen: ...b5!',
        narration: 'Đen đã chuẩn bị sẵn Tốt a6 để đẩy b7 lên b5! Nếu Đen đẩy được b5, họ sẽ phá vỡ cấu trúc c4 của Trắng, mở cột b cho Xe a8 và tạo phản công cực mạnh bên cánh Hậu.',
        arrows: [{ from: 'b7', to: 'b5', color: 'red' }, { from: 'a8', to: 'b8', color: 'red' }],
        highlights: ['b5', 'c4']
      },
      {
        title: '3. Thử thách tương tác: Bóp nghẹt đối thủ!',
        narration: 'Hãy đi một nước Phòng Ngừa cực kỳ điềm tĩnh để khoá chặt ý đồ đẩy ...b5 của quân Đen vĩnh viễn!',
        quiz: {
          goalMoves: ['a2a4'],
          prompt: '🎯 Đi nước Phòng Ngừa (Prophylaxis) chặn đứng nước ...b5 của Đen!',
          successMsg: 'Đẳng cấp 2100! 1. a4! bóp nghẹt hoàn toàn nguồn oxy bên cánh Hậu của Đen.'
        },
        arrows: [{ from: 'a2', to: 'a4', color: 'blue' }],
        highlights: ['a2', 'a4', 'b5']
      },
      {
        title: '4. Nước đi yên ả nhưng tàn khốc: 1. a4!',
        move: 'a2a4',
        narration: 'Quá đẹp! Với một nước Tốt đơn giản a4, Trắng kiểm soát hoàn toàn ô b5. Từ giờ quân Đen không còn bất kỳ kế hoạch phản công nào bên cánh Hậu nữa, toàn bộ quân Đen bị dồn vào thế bị động.',
        arrows: [{ from: 'a4', to: 'b5', color: 'green' }, { from: 'c3', to: 'd5', color: 'gold' }],
        highlights: ['a4', 'b5']
      },
      {
        title: '5. Đen mất phản công — Trắng nắm toàn quyền chủ động',
        move: 'b7b6',
        narration: 'Đen đành đẩy b6 thụ động. Bây giờ Trắng hoàn toàn rảnh tay: có thể điều Mã vào d5, hoặc chuẩn bị kế hoạch tấn công cánh Vua mà không bao giờ phải lo bị phản công. Hãy luôn nhớ hỏi "Đối thủ định làm gì?" trước mỗi nước đi quan trọng!',
        arrows: [{ from: 'f3', to: 'e1', color: 'blue' }, { from: 'c3', to: 'd5', color: 'green' }],
        highlights: ['b6', 'd5']
      }
    ]
  },

  {
    id: 'vid-ep6',
    number: 6,
    title: 'Tập 6: Tư Duy 2500 — Nước Yên Tĩnh & Hy Sinh Mở Đường',
    eloTag: '2100 → 2500 Elo',
    duration: '~4 phút',
    summary: 'Hai vũ khí tính toán tối thượng của Đại Kiện Tướng: tìm Nước Yên Tĩnh chí mạng khi mọi nước chiếu đều trượt, và Hy sinh chính quân đang cản đường chiến thắng!',
    startFen: '5rk1/5ppp/8/8/5Q2/8/5P1P/6RK w - - 0 1',
    side: 'w',
    scenes: [
      {
        title: '1. Vũ khí #1: Nước Yên Tĩnh (Quiet Move)',
        narration: 'Chào mừng đến với tập cuối: Tư duy 2500 Elo! Hãy nhìn thế cờ đầu tiên. Xe trắng g1 đang ghim chặt Tốt đen g7 vào Vua đen g8. Nếu bạn chỉ tìm nước chiếu như Hậu g5 hay Hậu f7, Đen đều đỡ được hết.',
        arrows: [{ from: 'g1', to: 'g8', color: 'green' }],
        highlights: ['g1', 'g7', 'g8']
      },
      {
        title: '2. Thử thách #1: Tìm Nước Yên Tĩnh chiếu hết!',
        narration: 'Đừng chiếu vội! Hãy tìm một Nước Yên Tĩnh bằng Hậu trắng — không chiếu, không ăn quân — nhưng tạo ra đe doạ Qxg7 chiếu hết mà Đen hoàn toàn bất lực!',
        quiz: {
          goalMoves: ['f4h6'],
          prompt: '🎯 Tìm Nước Yên Tĩnh bằng Hậu đe doạ chiếu hết không thể đỡ!',
          successMsg: 'Tuyệt đỉnh! 1. Qh6!! — Tốt g7 bị ghim cứng nên không thể ăn Hậu!'
        },
        highlights: ['f4', 'h6']
      },
      {
        title: '3. 1. Qh6!! — Sự tàn khốc của sự tĩnh lặng',
        move: 'f4h6',
        narration: 'Đỉnh cao! Hậu trắng đứng ngay trước mặt Tốt g7 nhưng Đen KHÔNG ĐƯỢC ăn vì Tốt g7 bị Xe g1 ghim vào Vua! Dù Đen đẩy g6 thì Hậu g7 vẫn chiếu hết. Đó là lý do ở 2200+, bạn luôn phải tìm cả Nước Yên Tĩnh!',
        arrows: [{ from: 'h6', to: 'g7', color: 'green' }, { from: 'g1', to: 'g8', color: 'gold' }],
        highlights: ['h6', 'g7']
      },
      {
        title: '4. Vũ khí #2: Hy Sinh Mở Đường (Clearance)',
        fen: '5rk1/5ppp/5R2/8/8/2Q5/1B3PPP/6K1 w - - 0 1',
        narration: 'Bây giờ chuyển sang thế cờ thứ hai — Vũ khí Hy Sinh Mở Đường! Hãy nhìn Hậu c3 và Tượng b2 đang xếp thẳng hàng trên đường chéo a1–h8 ngắm vào ô chiếu hết g7. Điều duy nhất cản đường lại chính là... Xe trắng của bạn đang đứng ở f6!',
        arrows: [{ from: 'b2', to: 'g7', color: 'gold' }, { from: 'c3', to: 'g7', color: 'green' }],
        highlights: ['f6', 'c3', 'g7']
      },
      {
        title: '5. Thử thách #2: Dọn đường cho Hậu c3!',
        narration: 'Hãy hy sinh Xe trắng f6 sang g6 để dọn sạch đường chéo a1–h8 cho Hậu c3 và Tượng b2, tạo đe doạ chiếu hết g7 không thể chống đỡ!',
        quiz: {
          goalMoves: ['f6g6'],
          prompt: '🎯 Hy sinh Xe trắng f6 mở đường cho Hậu c3 và Tượng b2!',
          successMsg: 'TUYỆT PHẨM 2500 ELO! 1. Rg6!! dọn sạch đường chéo a1–h8!'
        },
        highlights: ['f6', 'g6']
      },
      {
        title: '6. Đòn hy sinh 1. Rg6!!',
        move: 'f6g6',
        narration: '1. Rg6!! Đường chéo a1–h8 đã thông thoáng hoàn toàn cho Hậu c3 và Tượng b2! Nếu Đen lấy Tốt f7 ăn Xe g6...',
        arrows: [{ from: 'c3', to: 'g7', color: 'green' }, { from: 'g6', to: 'g7', color: 'gold' }],
        highlights: ['g6']
      },
      {
        title: '7. Đen ăn Xe g6 — và kết cục!',
        move: 'f7g6',
        narration: 'Đen ăn fxg6, tưởng như ăn được quân Xe miễn phí...',
        arrows: [{ from: 'c3', to: 'g7', color: 'green' }],
        highlights: ['g6']
      },
      {
        title: '8. 2. Qxg7# — Chiếu Hết!',
        move: 'c3g7',
        narration: 'Hậu c3 lao thẳng lên g7 chiếu hết ngay lập tức! Chúc mừng bạn đã hoàn thành trọn bộ Seri 6 tập bài giảng sâu 1500 đến 2500 Elo. Hãy kết hợp xem lại các tập này với kho chiến thuật Lichess mỗi ngày để phá bỏ hoàn toàn lối đánh cảm tính nhé!',
        arrows: [{ from: 'b2', to: 'g7', color: 'gold' }],
        highlights: ['g7', 'g8']
      }
    ]
  }
];
