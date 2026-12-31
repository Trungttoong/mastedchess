// Complete Chess Rules Engine & Minimax AI with Alpha-Beta Pruning
// Coordinates: 0..63 (row 0 = rank 8, row 7 = rank 1; col 0 = file a, col 7 = file h)

const ChessEngine = (() => {
  const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

  // Piece-square tables (from White's perspective, index 0 = a8 .. 63 = h1)
  const PST = {
    p: [
      0, 0, 0, 0, 0, 0, 0, 0,
      50, 50, 50, 50, 50, 50, 50, 50,
      10, 10, 20, 30, 30, 20, 10, 10,
      5, 5, 10, 25, 25, 10, 5, 5,
      0, 0, 0, 20, 20, 0, 0, 0,
      5, -5, -10, 0, 0, -10, -5, 5,
      5, 10, 10, -20, -20, 10, 10, 5,
      0, 0, 0, 0, 0, 0, 0, 0
    ],
    n: [
      -50, -40, -30, -30, -30, -30, -40, -50,
      -40, -20, 0, 0, 0, 0, -20, -40,
      -30, 0, 10, 15, 15, 10, 0, -30,
      -30, 5, 15, 20, 20, 15, 5, -30,
      -30, 0, 15, 20, 20, 15, 0, -30,
      -30, 5, 10, 15, 15, 10, 5, -30,
      -40, -20, 0, 5, 5, 0, -20, -40,
      -50, -40, -30, -30, -30, -30, -40, -50
    ],
    b: [
      -20, -10, -10, -10, -10, -10, -10, -20,
      -10, 0, 0, 0, 0, 0, 0, -10,
      -10, 0, 5, 10, 10, 5, 0, -10,
      -10, 5, 5, 10, 10, 5, 5, -10,
      -10, 0, 10, 10, 10, 10, 0, -10,
      -10, 10, 10, 10, 10, 10, 10, -10,
      -10, 5, 0, 0, 0, 0, 5, -10,
      -20, -10, -10, -10, -10, -10, -10, -20
    ],
    r: [
      0, 0, 0, 0, 0, 0, 0, 0,
      5, 10, 10, 10, 10, 10, 10, 5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5,
      0, 0, 0, 5, 5, 0, 0, 0
    ],
    q: [
      -20, -10, -10, -5, -5, -10, -10, -20,
      -10, 0, 0, 0, 0, 0, 0, -10,
      -10, 0, 5, 5, 5, 5, 0, -10,
      -5, 0, 5, 5, 5, 5, 0, -5,
      0, 0, 5, 5, 5, 5, 0, -5,
      -10, 5, 5, 5, 5, 5, 0, -10,
      -10, 0, 5, 0, 0, 0, 0, -10,
      -20, -10, -10, -5, -5, -10, -10, -20
    ],
    k: [
      -30, -40, -40, -50, -50, -40, -40, -30,
      -30, -40, -40, -50, -50, -40, -40, -30,
      -30, -40, -40, -50, -50, -40, -40, -30,
      -30, -40, -40, -50, -50, -40, -40, -30,
      -20, -30, -30, -40, -40, -30, -30, -20,
      -10, -20, -20, -20, -20, -20, -20, -10,
      20, 20, 0, 0, 0, 0, 20, 20,
      20, 30, 10, 0, 0, 10, 30, 20
    ]
  };

  const FILES = 'abcdefgh';
  const RANKS = '87654321';

  function sqToIdx(sq) {
    if (!sq || sq.length !== 2) return -1;
    const c = FILES.indexOf(sq[0]);
    const r = RANKS.indexOf(sq[1]);
    if (c < 0 || r < 0) return -1;
    return r * 8 + c;
  }

  function idxToSq(idx) {
    const r = Math.floor(idx / 8);
    const c = idx % 8;
    return FILES[c] + RANKS[r];
  }

  function isWhite(p) { return p && p === p.toUpperCase(); }
  function isBlack(p) { return p && p === p.toLowerCase(); }
  function pieceColor(p) { return !p ? null : (isWhite(p) ? 'w' : 'b'); }
  function oppColor(c) { return c === 'w' ? 'b' : 'w'; }

  class Game {
    constructor(fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1') {
      this.loadFEN(fen);
    }

    loadFEN(fen) {
      const parts = fen.trim().split(/\s+/);
      this.board = new Array(64).fill(null);
      const rows = parts[0].split('/');
      for (let r = 0; r < 8; r++) {
        let c = 0;
        for (const ch of rows[r]) {
          if (ch >= '1' && ch <= '8') {
            c += parseInt(ch, 10);
          } else {
            this.board[r * 8 + c] = ch;
            c++;
          }
        }
      }
      this.turn = parts[1] || 'w';
      const castlingStr = parts[2] || '-';
      this.castling = {
        K: castlingStr.includes('K'),
        Q: castlingStr.includes('Q'),
        k: castlingStr.includes('k'),
        q: castlingStr.includes('q')
      };
      this.epSquare = parts[3] && parts[3] !== '-' ? sqToIdx(parts[3]) : -1;
      this.halfmove = parseInt(parts[4] || '0', 10);
      this.fullmove = parseInt(parts[5] || '1', 10);
      this.history = [];
    }

    toFEN() {
      let fen = '';
      for (let r = 0; r < 8; r++) {
        let empty = 0;
        for (let c = 0; c < 8; c++) {
          const p = this.board[r * 8 + c];
          if (!p) {
            empty++;
          } else {
            if (empty > 0) { fen += empty; empty = 0; }
            fen += p;
          }
        }
        if (empty > 0) fen += empty;
        if (r < 7) fen += '/';
      }
      let cast = '';
      if (this.castling.K) cast += 'K';
      if (this.castling.Q) cast += 'Q';
      if (this.castling.k) cast += 'k';
      if (this.castling.q) cast += 'q';
      if (!cast) cast = '-';
      const ep = this.epSquare >= 0 ? idxToSq(this.epSquare) : '-';
      return `${fen} ${this.turn} ${cast} ${ep} ${this.halfmove} ${this.fullmove}`;
    }

    clone() {
      const g = new Game(this.toFEN());
      return g;
    }

    findKing(color) {
      const k = color === 'w' ? 'K' : 'k';
      return this.board.indexOf(k);
    }

    isSquareAttacked(sq, byColor) {
      const r = Math.floor(sq / 8);
      const c = sq % 8;

      // Pawn attacks
      const pawnDir = byColor === 'w' ? 1 : -1; // Pawn of byColor sits at r + pawnDir
      const pawnChar = byColor === 'w' ? 'P' : 'p';
      const pr = r + pawnDir;
      if (pr >= 0 && pr < 8) {
        if (c > 0 && this.board[pr * 8 + (c - 1)] === pawnChar) return true;
        if (c < 7 && this.board[pr * 8 + (c + 1)] === pawnChar) return true;
      }

      // Knight attacks
      const knightChar = byColor === 'w' ? 'N' : 'n';
      const kOffsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      for (const [dr, dc] of kOffsets) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          if (this.board[nr * 8 + nc] === knightChar) return true;
        }
      }

      // King attacks
      const kingChar = byColor === 'w' ? 'K' : 'k';
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            if (this.board[nr * 8 + nc] === kingChar) return true;
          }
        }
      }

      // Orthogonal sliders (Rook / Queen)
      const rookChar = byColor === 'w' ? 'R' : 'r';
      const queenChar = byColor === 'w' ? 'Q' : 'q';
      const ortho = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of ortho) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[nr * 8 + nc];
          if (p) {
            if (p === rookChar || p === queenChar) return true;
            break;
          }
          nr += dr; nc += dc;
        }
      }

      // Diagonal sliders (Bishop / Queen)
      const bishopChar = byColor === 'w' ? 'B' : 'b';
      const diag = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of diag) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[nr * 8 + nc];
          if (p) {
            if (p === bishopChar || p === queenChar) return true;
            break;
          }
          nr += dr; nc += dc;
        }
      }

      return false;
    }

    inCheck(color = this.turn) {
      const kSq = this.findKing(color);
      if (kSq < 0) return false;
      return this.isSquareAttacked(kSq, oppColor(color));
    }

    generatePseudoMoves(color = this.turn) {
      const moves = [];
      const opp = oppColor(color);

      for (let i = 0; i < 64; i++) {
        const p = this.board[i];
        if (!p || pieceColor(p) !== color) continue;
        const type = p.toLowerCase();
        const r = Math.floor(i / 8);
        const c = i % 8;

        if (type === 'p') {
          const dir = color === 'w' ? -1 : 1;
          const startRow = color === 'w' ? 6 : 1;
          const promoRow = color === 'w' ? 0 : 7;

          // Single step
          const r1 = r + dir;
          if (r1 >= 0 && r1 < 8 && !this.board[r1 * 8 + c]) {
            const to = r1 * 8 + c;
            if (r1 === promoRow) {
              for (const pr of ['q', 'r', 'b', 'n']) {
                moves.push({ from: i, to, piece: p, promotion: color === 'w' ? pr.toUpperCase() : pr });
              }
            } else {
              moves.push({ from: i, to, piece: p });
              // Double step
              const r2 = r + dir * 2;
              if (r === startRow && !this.board[r2 * 8 + c]) {
                moves.push({ from: i, to: r2 * 8 + c, piece: p, doublePush: true });
              }
            }
          }

          // Captures & En Passant
          for (const dc of [-1, 1]) {
            const nc = c + dc;
            if (nc < 0 || nc >= 8 || r1 < 0 || r1 >= 8) continue;
            const to = r1 * 8 + nc;
            const target = this.board[to];
            if (target && pieceColor(target) === opp) {
              if (r1 === promoRow) {
                for (const pr of ['q', 'r', 'b', 'n']) {
                  moves.push({ from: i, to, piece: p, captured: target, promotion: color === 'w' ? pr.toUpperCase() : pr });
                }
              } else {
                moves.push({ from: i, to, piece: p, captured: target });
              }
            } else if (to === this.epSquare) {
              moves.push({ from: i, to, piece: p, captured: color === 'w' ? 'p' : 'P', enPassant: true });
            }
          }
        } else if (type === 'n') {
          const offsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
          for (const [dr, dc] of offsets) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) continue;
            const to = nr * 8 + nc;
            const target = this.board[to];
            if (!target || pieceColor(target) === opp) {
              moves.push({ from: i, to, piece: p, captured: target || null });
            }
          }
        } else if (type === 'b' || type === 'r' || type === 'q') {
          const dirs = [];
          if (type === 'b' || type === 'q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
          if (type === 'r' || type === 'q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
          for (const [dr, dc] of dirs) {
            let nr = r + dr, nc = c + dc;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
              const to = nr * 8 + nc;
              const target = this.board[to];
              if (!target) {
                moves.push({ from: i, to, piece: p });
              } else {
                if (pieceColor(target) === opp) {
                  moves.push({ from: i, to, piece: p, captured: target });
                }
                break;
              }
              nr += dr; nc += dc;
            }
          }
        } else if (type === 'k') {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = r + dr, nc = c + dc;
              if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) continue;
              const to = nr * 8 + nc;
              const target = this.board[to];
              if (!target || pieceColor(target) === opp) {
                moves.push({ from: i, to, piece: p, captured: target || null });
              }
            }
          }
          // Castling
          if (color === 'w' && i === 60 && !this.isSquareAttacked(60, 'b')) {
            if (this.castling.K && !this.board[61] && !this.board[62] && this.board[63] === 'R' &&
                !this.isSquareAttacked(61, 'b') && !this.isSquareAttacked(62, 'b')) {
              moves.push({ from: 60, to: 62, piece: p, castling: 'K' });
            }
            if (this.castling.Q && !this.board[59] && !this.board[58] && !this.board[57] && this.board[56] === 'R' &&
                !this.isSquareAttacked(59, 'b') && !this.isSquareAttacked(58, 'b')) {
              moves.push({ from: 60, to: 58, piece: p, castling: 'Q' });
            }
          } else if (color === 'b' && i === 4 && !this.isSquareAttacked(4, 'w')) {
            if (this.castling.k && !this.board[5] && !this.board[6] && this.board[7] === 'r' &&
                !this.isSquareAttacked(5, 'w') && !this.isSquareAttacked(6, 'w')) {
              moves.push({ from: 4, to: 6, piece: p, castling: 'k' });
            }
            if (this.castling.q && !this.board[3] && !this.board[2] && !this.board[1] && this.board[0] === 'r' &&
                !this.isSquareAttacked(3, 'w') && !this.isSquareAttacked(2, 'w')) {
              moves.push({ from: 4, to: 2, piece: p, castling: 'q' });
            }
          }
        }
      }
      return moves;
    }

    generateLegalMoves(color = this.turn) {
      const pseudo = this.generatePseudoMoves(color);
      const legal = [];
      for (const m of pseudo) {
        this._applyMoveRaw(m);
        const kingSafe = !this.inCheck(color);
        this._undoMoveRaw();
        if (kingSafe) legal.push(m);
      }
      return legal;
    }

    getLegalMovesFrom(sqIdx) {
      return this.generateLegalMoves(this.turn).filter(m => m.from === sqIdx);
    }

    _applyMoveRaw(move) {
      const state = {
        move,
        castling: { ...this.castling },
        epSquare: this.epSquare,
        halfmove: this.halfmove,
        fullmove: this.fullmove,
        capturedPiece: this.board[move.to],
        epCapturedIdx: -1
      };

      const p = this.board[move.from];
      this.board[move.from] = null;
      this.board[move.to] = move.promotion ? move.promotion : p;

      if (move.enPassant) {
        const capIdx = this.turn === 'w' ? move.to + 8 : move.to - 8;
        state.capturedPiece = this.board[capIdx];
        state.epCapturedIdx = capIdx;
        this.board[capIdx] = null;
      }

      if (move.castling === 'K') { this.board[61] = 'R'; this.board[63] = null; }
      else if (move.castling === 'Q') { this.board[59] = 'R'; this.board[56] = null; }
      else if (move.castling === 'k') { this.board[5] = 'r'; this.board[7] = null; }
      else if (move.castling === 'q') { this.board[3] = 'r'; this.board[0] = null; }

      // Update castling rights
      if (p === 'K') { this.castling.K = false; this.castling.Q = false; }
      if (p === 'k') { this.castling.k = false; this.castling.q = false; }
      if (move.from === 63 || move.to === 63) this.castling.K = false;
      if (move.from === 56 || move.to === 56) this.castling.Q = false;
      if (move.from === 7 || move.to === 7) this.castling.k = false;
      if (move.from === 0 || move.to === 0) this.castling.q = false;

      // En passant target
      if (move.doublePush) {
        this.epSquare = (move.from + move.to) / 2;
      } else {
        this.epSquare = -1;
      }

      if (p.toLowerCase() === 'p' || state.capturedPiece) {
        this.halfmove = 0;
      } else {
        this.halfmove++;
      }

      if (this.turn === 'b') this.fullmove++;
      this.turn = oppColor(this.turn);
      this.history.push(state);
      return state;
    }

    _undoMoveRaw() {
      const state = this.history.pop();
      if (!state) return null;
      const move = state.move;
      this.turn = oppColor(this.turn);
      this.castling = state.castling;
      this.epSquare = state.epSquare;
      this.halfmove = state.halfmove;
      this.fullmove = state.fullmove;

      this.board[move.from] = move.piece;
      if (move.enPassant) {
        this.board[move.to] = null;
        this.board[state.epCapturedIdx] = state.capturedPiece;
      } else {
        this.board[move.to] = state.capturedPiece;
      }

      if (move.castling === 'K') { this.board[63] = 'R'; this.board[61] = null; }
      else if (move.castling === 'Q') { this.board[56] = 'R'; this.board[59] = null; }
      else if (move.castling === 'k') { this.board[7] = 'r'; this.board[5] = null; }
      else if (move.castling === 'q') { this.board[0] = 'r'; this.board[3] = null; }

      return state;
    }

    moveToSAN(move) {
      if (move.castling === 'K' || move.castling === 'k') return 'O-O';
      if (move.castling === 'Q' || move.castling === 'q') return 'O-O-O';
      const type = move.piece.toLowerCase();
      let san = '';
      if (type !== 'p') {
        san += type.toUpperCase();
        // Disambiguation
        const others = this.generateLegalMoves(this.turn).filter(
          m => m.piece === move.piece && m.to === move.to && m.from !== move.from
        );
        if (others.length > 0) {
          const sameFile = others.some(m => (m.from % 8) === (move.from % 8));
          const sameRank = others.some(m => Math.floor(m.from / 8) === Math.floor(move.from / 8));
          if (!sameFile) san += FILES[move.from % 8];
          else if (!sameRank) san += RANKS[Math.floor(move.from / 8)];
          else san += idxToSq(move.from);
        }
      } else if (move.captured) {
        san += FILES[move.from % 8];
      }
      if (move.captured) san += 'x';
      san += idxToSq(move.to);
      if (move.promotion) san += '=' + move.promotion.toUpperCase();
      return san;
    }

    makeMove(fromIdx, toIdx, promotionChar = 'q') {
      const legal = this.generateLegalMoves(this.turn);
      const promoTarget = this.turn === 'w' ? promotionChar.toUpperCase() : promotionChar.toLowerCase();
      const match = legal.find(m =>
        m.from === fromIdx &&
        m.to === toIdx &&
        (!m.promotion || m.promotion === promoTarget)
      );
      if (!match) return null;

      const san = this.moveToSAN(match);
      const state = this._applyMoveRaw(match);

      // Append check / checkmate symbol to SAN
      const inChk = this.inCheck(this.turn);
      const nextMoves = this.generateLegalMoves(this.turn);
      let fullSan = san;
      if (inChk) {
        fullSan += nextMoves.length === 0 ? '#' : '+';
      }
      state.san = fullSan;
      state.uci = idxToSq(match.from) + idxToSq(match.to) + (match.promotion ? match.promotion.toLowerCase() : '');
      return state;
    }

    makeMoveUCI(uci) {
      if (!uci || uci.length < 4) return null;
      const from = sqToIdx(uci.slice(0, 2));
      const to = sqToIdx(uci.slice(2, 4));
      const promo = uci.length > 4 ? uci[4] : 'q';
      return this.makeMove(from, to, promo);
    }

    undo() {
      return this._undoMoveRaw();
    }

    getStatus() {
      const legal = this.generateLegalMoves(this.turn);
      const inChk = this.inCheck(this.turn);
      if (legal.length === 0) {
        if (inChk) {
          return { over: true, result: this.turn === 'w' ? '0-1' : '1-0', reason: 'checkmate', winner: oppColor(this.turn) };
        }
        return { over: true, result: '1/2-1/2', reason: 'stalemate', winner: null };
      }
      if (this.halfmove >= 100) {
        return { over: true, result: '1/2-1/2', reason: '50-move', winner: null };
      }
      // Insufficient material (K vs K, K+B vs K, K+N vs K)
      const pieces = this.board.filter(Boolean);
      if (pieces.length <= 3) {
        const nonKings = pieces.filter(p => p.toLowerCase() !== 'k');
        if (nonKings.length === 0 || (nonKings.length === 1 && ['b', 'n'].includes(nonKings[0].toLowerCase()))) {
          return { over: true, result: '1/2-1/2', reason: 'insufficient', winner: null };
        }
      }
      return { over: false, inCheck: inChk };
    }

    // Static evaluation in centipawns from White's perspective (+ = White better, - = Black better)
    evaluate() {
      let score = 0;
      for (let i = 0; i < 64; i++) {
        const p = this.board[i];
        if (!p) continue;
        const type = p.toLowerCase();
        const val = PIECE_VALUES[type];
        if (isWhite(p)) {
          score += val + PST[type][i];
        } else {
          const mirrored = (7 - Math.floor(i / 8)) * 8 + (i % 8);
          score -= (val + PST[type][mirrored]);
        }
      }
      return score;
    }

    // Minimax with Alpha-Beta pruning & move ordering
    getBestMove(depth = 2, randomness = 0) {
      const legal = this.generateLegalMoves(this.turn);
      if (legal.length === 0) return null;

      // Order moves: captures & promotions first
      const scoreMove = (m) => {
        let s = 0;
        if (m.captured) s += 10 * PIECE_VALUES[m.captured.toLowerCase()] - PIECE_VALUES[m.piece.toLowerCase()];
        if (m.promotion) s += 800;
        if (m.castling) s += 60;
        return s;
      };
      legal.sort((a, b) => scoreMove(b) - scoreMove(a));

      const maximizing = this.turn === 'w';
      const scored = [];

      for (const m of legal) {
        this._applyMoveRaw(m);
        const val = this._alphabeta(depth - 1, -Infinity, Infinity, !maximizing);
        this._undoMoveRaw();
        scored.push({ move: m, score: val });
      }

      scored.sort((a, b) => maximizing ? b.score - a.score : a.score - b.score);

      if (randomness > 0 && scored.length > 1) {
        // Pick from top N moves within a tolerance for beginner difficulty
        const bestScore = scored[0].score;
        const candidates = scored.filter(s => Math.abs(s.score - bestScore) <= randomness);
        const pick = candidates[Math.floor(Math.random() * Math.min(candidates.length, 4))];
        return pick;
      }

      return scored[0];
    }

    _alphabeta(depth, alpha, beta, maximizing) {
      const legal = this.generateLegalMoves(this.turn);
      if (legal.length === 0) {
        if (this.inCheck(this.turn)) {
          return this.turn === 'w' ? (-100000 - depth * 100) : (100000 + depth * 100);
        }
        return 0; // stalemate
      }
      if (depth === 0) {
        return this.evaluate();
      }

      // Simple capture-first ordering
      legal.sort((a, b) => (b.captured ? 1 : 0) - (a.captured ? 1 : 0));

      if (maximizing) {
        let maxEval = -Infinity;
        for (const m of legal) {
          this._applyMoveRaw(m);
          const ev = this._alphabeta(depth - 1, alpha, beta, false);
          this._undoMoveRaw();
          if (ev > maxEval) maxEval = ev;
          if (ev > alpha) alpha = ev;
          if (beta <= alpha) break;
        }
        return maxEval;
      } else {
        let minEval = Infinity;
        for (const m of legal) {
          this._applyMoveRaw(m);
          const ev = this._alphabeta(depth - 1, alpha, beta, true);
          this._undoMoveRaw();
          if (ev < minEval) minEval = ev;
          if (ev < beta) beta = ev;
          if (beta <= alpha) break;
        }
        return minEval;
      }
    }
  }

  return { Game, sqToIdx, idxToSq, pieceColor, isWhite, isBlack, PIECE_VALUES };
})();
