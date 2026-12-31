// Companion Practice Drills per Lesson (3+ exercises per lesson)
// Every custom drill is verified against ChessEngine; remaining lessons automatically pull matching Lichess puzzles by theme!

const LESSON_EXTRA_DRILLS = {
  'lesson-outpost': [
    {
      task: 'Bài tập 2: Đen đã đẩy Tốt g6 và e5 để lại ô yếu f5 không còn Tốt nào đuổi được. Hãy đưa Mã trắng vào tiền đồn f5!',
      fen: 'r2q1rk1/pppb1p1p/3p2p1/4p3/4P2N/2NP4/PPP2PPP/R2Q1RK1 w - - 0 1',
      goalMoves: ['h4f5'],
      successMsg: 'Chuẩn xác! Nf5! chiếm lĩnh tiền đồn cực mạnh sát thành Vua đen — nếu Đen ăn ...gxf5 thì thành Vua tan nát!'
    },
    {
      task: 'Bài tập 3: Tốt b6 và d6 của Đen bỏ trống ô tiền đồn c5. Hãy nhảy Mã trắng chiếm ngay ô c5, đồng thời tấn công Tượng b7!',
      fen: 'r2q1rk1/pb2bppp/1p1p1n2/4p3/4P3/1N1P1N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
      // Wait: Nb3 to c5 is (-2, +1) = legal Knight move! Let's check: b3 (5,1) -> c5 (3,2) = dr=-2, dc=+1 YES!
      goalMoves: ['b3c5'],
      successMsg: 'Quá hay! Nc5! vừa cắm tiền đồn vĩnh viễn vừa tấn công Tượng b7.'
    }
  ],
  'lesson-opposition': [
    {
      task: 'Bài tập 2: Đừng đẩy Tốt e5 vội! Hãy đưa Vua trắng tiến lên chiếm Thế Đối Vua trực tiếp với Vua đen e7.',
      fen: '8/4k3/8/3K4/4P3/8/8/8 w - - 0 1',
      goalMoves: ['d5e5'],
      successMsg: 'Chuẩn xác! Ke5! giành Thế Đối Vua trực tiếp, buộc Vua đen phải dạt sang d7 hoặc f7.'
    },
    {
      task: 'Bài tập 3: Thế đối Vua ở cánh Hậu — đưa Vua trắng tiến lên c5 đối mặt Vua đen c7 để mở đường cho Tốt c4!',
      fen: '8/2k5/8/3K4/2P5/8/8/8 w - - 0 1',
      goalMoves: ['d5c5'],
      successMsg: 'Hoàn hảo! Kc5! nắm Thế Đối Vua trực tiếp, đảm bảo Tốt c4 phong Hậu thắng chắc.'
    }
  ],
  'lesson-lucena': [
    {
      task: 'Bài tập 2 (Bước 2 Lucena): Sau khi Xe lên hàng 4 và Vua bước ra, giờ hãy đưa Vua trắng tiến ra d7 để dọn đường cho Tốt e7!',
      fen: '4K3/4P1k1/8/8/5R2/8/2r5/8 w - - 0 1',
      goalMoves: ['e8d7'],
      successMsg: 'Chính xác! Kd7! mở đường cho Tốt e7 — nếu Xe đen chiếu dọc, Vua trắng đi xuống d6–e5 rồi Xe trắng sang e4 "xây cầu"!'
    },
    {
      task: 'Bài tập 3 (Bước 3 Lucena — Xây Cầu!): Xe đen đang chiếu Vua trắng ở e5. Hãy kéo Xe trắng sang e4 để XÂY CẦU chắn chiếu và phong Hậu nước sau!',
      fen: '8/4P1k1/8/4K3/5R2/8/8/4r3 w - - 0 1',
      goalMoves: ['f4e4'],
      successMsg: 'TUYỆT ĐỈNH! Re4! hoàn tất cây cầu Lucena — Đen hết nước chiếu và Tốt e7 phong Hậu 100%!'
    }
  ],
  'lesson-philidor': [
    {
      task: 'Bài tập 2 (Bước 2 Philidor): Đen vừa đẩy Tốt xuống hàng 3 (e3) để nhường chỗ cho Vua. Hãy lập tức rút Xe trắng về hàng 8 (Ra8!) để chuẩn bị chiếu từ sau lưng!',
      fen: '1r6/8/8/8/3k4/R3p3/8/4K3 w - - 0 1',
      goalMoves: ['a3a8'],
      successMsg: 'Chuẩn Philidor! Ra8! đưa Xe ra sau lưng Vua đen — từ giờ Đen hết chỗ núp và Trắng chiếu dọc hoà vĩnh viễn!'
    },
    {
      task: 'Bài tập 3 (Bước 3 Philidor): Vua đen vừa tiến xuống d3 đe doạ chiếu hết. Hãy chiếu dọc từ phía sau bằng Xe a8 sang d8!',
      fen: 'R7/8/8/8/8/3kp3/8/4K3 w - - 0 1',
      goalMoves: ['a8d8'],
      successMsg: 'Hoàn hảo! Rd8+! buộc Vua đen phải chạy và không bao giờ thoát khỏi mưa chiếu dọc — thủ hoà thành công!'
    }
  ],
  'lesson-prophylaxis': [
    {
      task: 'Bài tập 2: Đen đang chuẩn bị đưa Tượng ra g4 ghim Mã f3 của Trắng. Hãy đi nước phòng ngừa kinh điển h3 để chặn đứng ...Bg4!',
      fen: 'r1bq1rk1/ppp1bppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1',
      goalMoves: ['h2h3'],
      successMsg: 'Chuẩn thực chiến 2100 Elo! h3! chặn gọn đòn giằng ...Bg4, đồng thời tạo ô thoát (luft) cho Vua trắng.'
    },
    {
      task: 'Bài tập 3: Đen đang định đưa Tượng b4 ghim Mã c3 hoặc nhảy Mã b4. Hãy đi nước phòng ngừa a3 để kiểm soát hoàn toàn ô b4!',
      fen: 'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 1',
      goalMoves: ['a2a3'],
      successMsg: 'Quá chuẩn! a3! vừa chặn ô b4 vừa tạo chỗ lui về a2 an toàn cho Tượng c4.'
    }
  ],
  'lesson-remove-defender': [
    {
      task: 'Bài tập 2: Mã c6 của Đen đang bảo vệ Tốt e5 và ô d4. Hãy ăn Mã c6 bằng Tượng b5 để phá vỡ hệ thống phòng thủ trung tâm!',
      fen: 'r1bqk2r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1',
      goalMoves: ['b5c6'],
      successMsg: 'Chính xác! Bxc6 làm suy yếu cấu trúc Tốt cánh Hậu của Đen và gỡ bỏ quân bảo vệ Tốt e5.'
    }
  ],
  'lesson-zwischenzug': [
    {
      task: 'Bài tập 2: Đen vừa ăn vào d4 — đừng ăn lại ngay! Hãy chèn nước chiếu trung gian bằng Tượng vào b5 để vừa chiếu Vua e8 vừa giữ thế chủ động!',
      fen: 'r1bqk2r/ppp2ppp/2n5/4p3/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 1',
      goalMoves: ['f1b5'],
      successMsg: 'Rất nhạy bén! Bb5+ ghim chặt Mã c6 và cướp nhịp trước khi thu hồi Tốt d4.'
    }
  ]
};

// Map each lesson to Lichess puzzle themes so EVERY lesson gets 3 total drills!
const LESSON_THEME_MAP = {
  'lesson-pawn': ['pawnEndgame', 'advancedPawn', 'promotion'],
  'lesson-rook': ['rookEndgame', 'backRankMate'],
  'lesson-bishop': ['bishopEndgame', 'pin', 'skewer'],
  'lesson-knight': ['fork', 'knightEndgame'],
  'lesson-queen': ['queenEndgame', 'mateIn1', 'mateIn2'],
  'lesson-king': ['endgame', 'kingsideAttack'],
  'lesson-enpassant': ['pawnEndgame', 'advancedPawn'],
  'lesson-promotion': ['promotion', 'advancedPawn'],
  'lesson-outpost': ['middlegame', 'advantage'],
  'lesson-opposition': ['pawnEndgame', 'endgame'],
  'lesson-lucena': ['rookEndgame', 'endgame'],
  'lesson-philidor': ['rookEndgame', 'defensiveMove'],
  'lesson-prophylaxis': ['defensiveMove', 'quietMove', 'middlegame'],
  'lesson-minority': ['queensideAttack', 'middlegame'],
  'lesson-zwischenzug': ['intermezzo', 'discoveredAttack'],
  'lesson-exchange-sac': ['sacrifice', 'crushing'],
  'lesson-remove-defender': ['deflection', 'crushing', 'advantage'],
  'lesson-deflection': ['deflection', 'backRankMate'],
  'lesson-7th-rank': ['rookEndgame', 'crushing'],
  'lesson-good-bad-bishop': ['bishopEndgame', 'endgame'],
  'lesson-worst-piece': ['middlegame', 'advantage'],
  'lesson-rule-of-square': ['pawnEndgame', 'promotion'],
  'lesson-iqp-break': ['middlegame', 'kingsideAttack'],
  'lesson-space-advantage': ['middlegame', 'advantage'],
  'lesson-outside-passer': ['pawnEndgame', 'endgame'],
  'lesson-interference': ['interference', 'discoveredAttack', 'deflection'],
  'lesson-attraction': ['attraction', 'sacrifice', 'fork'],
  'lesson-pawn-storm': ['kingsideAttack', 'exposedKing'],
  'lesson-quiet-move': ['quietMove', 'mateIn2'],
  'lesson-zugzwang': ['zugzwang', 'endgame'],
  'lesson-two-weaknesses': ['endgame', 'rookEndgame'],
  'lesson-clearance': ['clearance', 'sacrifice', 'mateIn2']
};
