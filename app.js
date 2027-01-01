// Học Viện Cờ Vua — Main Interactive Application

(() => {
  // ===== Crisp Staunton SVG Chess Pieces =====
  const PIECE_SVGS = {
    wK: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#fff" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#fff"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g></svg>`,
    wQ: `<svg viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>`,
    wR: `<svg viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
    wB: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
    wN: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#fff"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#111"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#111"/></g></svg>`,
    wP: `<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    bK: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#1e242b" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#1e242b"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9" stroke="#e2e8f0"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#e2e8f0"/></g></svg>`,
    bQ: `<svg viewBox="0 0 45 45"><g fill="#1e242b" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11 38.5a35 35 1 0 0 23 0" fill="none" stroke-linecap="butt"/><path d="M11 29a35 35 1 0 1 23 0M12.5 31.5h20M11.5 34.5a35 35 1 0 0 22 0M10.5 37.5a35 35 1 0 0 24 0" fill="none" stroke="#e2e8f0"/></g></svg>`,
    bR: `<svg viewBox="0 0 45 45"><g fill="#1e242b" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z" stroke-linecap="butt"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="#e2e8f0" stroke-width="1" stroke-linejoin="miter"/></g></svg>`,
    bB: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#1e242b" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#e2e8f0" stroke-linejoin="miter"/></g></svg>`,
    bN: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#1e242b"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#1e242b"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#e2e8f0" stroke="#e2e8f0"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#e2e8f0" stroke="#e2e8f0"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="#e2e8f0" stroke="none"/></g></svg>`,
    bP: `<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#1e242b" stroke="#111" stroke-width="1.5" stroke-linecap="round"/></svg>`
  };

  function pieceKey(p) {
    if (!p) return null;
    return (p === p.toUpperCase() ? 'w' : 'b') + p.toUpperCase();
  }

  // ===== Realistic Wooden Chessboard Acoustic Engine ("cọc cọc cọc") =====
  const Sound = (() => {
    let ctx = null;
    let noiseBuffer = null;
    let enabled = true;

    function getCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function getNoiseBuffer(c) {
      if (!noiseBuffer) {
        const length = Math.floor(c.sampleRate * 0.06);
        noiseBuffer = c.createBuffer(1, length, c.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          // Fast exponential decay white noise for sharp hardwood tap
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.008));
        }
      }
      return noiseBuffer;
    }

    // Core wooden knock ("cọc"): resonant wood-click noise + hollow walnut body thud
    function woodKnock({ delay = 0, volume = 0.55, pitch = 1.0, crisp = 1.0 } = {}) {
      if (!enabled) return;
      const c = getCtx();
      if (!c) return;
      const t = c.currentTime + delay;

      // Layer 1: Crisp hardwood click (bandpass filtered noise burst)
      const noise = c.createBufferSource();
      noise.buffer = getNoiseBuffer(c);
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime((1050 + Math.random() * 180) * pitch, t);
      bp.Q.setValueAtTime(2.8, t);

      const nGain = c.createGain();
      nGain.gain.setValueAtTime(volume * 0.85 * crisp, t);
      nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.032);

      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(c.destination);
      noise.start(t);
      noise.stop(t + 0.04);

      // Layer 2: Hollow wooden board body resonance ("cọc")
      const body = c.createOscillator();
      body.type = 'triangle';
      const startFreq = (285 + Math.random() * 25) * pitch;
      body.frequency.setValueAtTime(startFreq, t);
      body.frequency.exponentialRampToValueAtTime(98 * pitch, t + 0.045);

      const bGain = c.createGain();
      bGain.gain.setValueAtTime(volume * 0.65, t);
      bGain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);

      body.connect(bGain);
      bGain.connect(c.destination);
      body.start(t);
      body.stop(t + 0.06);
    }

    // Warm marimba/woodblock note for success feedback
    function woodNote(freq, delay = 0, gainVal = 0.14) {
      if (!enabled) return;
      const c = getCtx();
      if (!c) return;
      const t = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(gainVal, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.17);
    }

    return {
      get enabled() { return enabled; },
      toggle() { enabled = !enabled; return enabled; },

      // Single crisp wooden landing knock ("cộc!") right when piece settles
      land(durationMs, { capture = false, check = false } = {}) {
        if (!enabled) return;
        const delay = Math.max(0, (durationMs / 1000) * 0.85);
        if (capture) {
          woodKnock({ delay, volume: 0.72, pitch: 0.9, crisp: 1.25 });
        } else if (check) {
          woodKnock({ delay, volume: 0.7, pitch: 1.12, crisp: 1.2 });
        } else {
          woodKnock({ delay, volume: 0.62, pitch: 0.98, crisp: 1.08 });
        }
      },

      move() {
        woodKnock({ volume: 0.62, pitch: 0.98, crisp: 1.08 });
      },

      capture() {
        woodKnock({ volume: 0.72, pitch: 0.9, crisp: 1.25 });
      },

      check() {
        woodKnock({ volume: 0.7, pitch: 1.12, crisp: 1.2 });
      },

      success() {
        // Pure crisp wooden placement knock (no chime)
        woodKnock({ delay: 0, volume: 0.62, pitch: 1.0, crisp: 1.1 });
      },

      error() {
        // Single dull low wooden thud ("bụp")
        woodKnock({ delay: 0, volume: 0.55, pitch: 0.58, crisp: 0.4 });
      }
    };
  })();

  // ===== 4-Digit PIN Accounts & Persistent Progress =====
  const STORAGE_KEY = 'hoc_vien_co_vua_progress_v1';
  const ACCOUNTS_KEY = 'hoc_vien_co_vua_accounts_v1';
  const CURRENT_PIN_KEY = 'hoc_vien_co_vua_current_pin_v1';

  let accounts = {};
  let currentPin = null;
  let progress = { lessons: {}, puzzles: {}, videos: {} };

  function loadAccountsStore() {
    try {
      accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}') || {};
      const savedPin = localStorage.getItem(CURRENT_PIN_KEY);
      if (savedPin && accounts[savedPin]) {
        currentPin = savedPin;
        const p = accounts[savedPin].progress || {};
        progress = {
          lessons: { ...(p.lessons || {}) },
          puzzles: { ...(p.puzzles || {}) },
          videos: { ...(p.videos || {}) }
        };
        return;
      }
    } catch (_) {}

    // Fallback to guest progress
    currentPin = null;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      progress = {
        lessons: { ...(saved.lessons || {}) },
        puzzles: { ...(saved.puzzles || {}) },
        videos: { ...(saved.videos || {}) }
      };
    } catch (_) {
      progress = { lessons: {}, puzzles: {}, videos: {} };
    }
  }

  function saveAccountsStore() {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      if (currentPin) localStorage.setItem(CURRENT_PIN_KEY, currentPin);
      else localStorage.removeItem(CURRENT_PIN_KEY);
    } catch (_) {}
  }

  function saveProgress() {
    if (currentPin && accounts[currentPin]) {
      accounts[currentPin].progress = {
        lessons: { ...progress.lessons },
        puzzles: { ...progress.puzzles },
        videos: { ...progress.videos }
      };
      saveAccountsStore();
    } else {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) {}
    }
    updateGlobalProgress();
  }

  loadAccountsStore();

  // Tag existing lessons with chapter & merge 16 extra Master lectures
  CHESS_DATA.lessons.forEach(l => {
    if (!l.chapter) {
      if (l.badge && l.badge.includes('1500')) l.chapter = '1500-1800';
      else if (l.badge && l.badge.includes('1800')) l.chapter = '1800-2000';
      else if (l.badge && l.badge.includes('2000')) l.chapter = '2000-2500';
      else l.chapter = 'basic';
    }
  });
  if (typeof EXTRA_MASTER_LESSONS !== 'undefined' && Array.isArray(EXTRA_MASTER_LESSONS)) {
    CHESS_DATA.lessons.push(...EXTRA_MASTER_LESSONS);
  }

  // Merge Lichess Open Puzzle Bank into CHESS_DATA.puzzles
  if (typeof LICHESS_PUZZLE_BANK !== 'undefined' && Array.isArray(LICHESS_PUZZLE_BANK)) {
    CHESS_DATA.puzzles.forEach(p => {
      if (!p.bracket) p.bracket = 'basic';
      if (!p.side) p.side = 'w';
    });
    CHESS_DATA.puzzles.push(...LICHESS_PUZZLE_BANK);
  }

  function updateGlobalProgress() {
    const lessonCount = Object.keys(progress.lessons).filter(k => !k.includes(':')).length;
    const count = lessonCount + Object.keys(progress.puzzles).length;
    const total = CHESS_DATA.lessons.length + CHESS_DATA.puzzles.length;
    document.getElementById('progressCount').textContent = String(count);
    const totalEl = document.getElementById('progressTotal');
    if (totalEl) totalEl.textContent = String(total);
    const puzBadge = document.getElementById('puzzleTotalBadge');
    if (puzBadge) puzBadge.textContent = String(CHESS_DATA.puzzles.length);
    const lesBadge = document.getElementById('lessonTotalBadge');
    if (lesBadge) lesBadge.textContent = String(CHESS_DATA.lessons.length);
  }

  // ===== Application State =====
  const state = {
    mode: 'lessons', // 'lessons' | 'puzzles' | 'openings' | 'play'
    game: new ChessEngine.Game(),
    flipped: false,
    selectedSq: -1,
    legalTargets: [],
    lastMove: null, // { from, to }
    hintSquares: null, // { from, to }
    pendingPromo: null, // { from, to }
    boardThemes: ['theme-wood', 'theme-emerald', 'theme-slate'],
    themeIdx: 0,

    // Chess.com-style right-click arrows & square highlights
    userArrows: [], // [{ from, to, color }]
    userHighlights: [], // [{ sq, color }]
    drawingArrow: null, // { from, to, color }
    lastAnimSig: null,
    lastAnimDurationMs: 0,
    skipNextAnim: false,

    // Mode specifics
    lessonIdx: 8,
    lessonFilter: '1500-1800',
    lessonDrillIdx: 0,
    lessonDrillStep: 0,
    lessonDone: false,

    puzzleIdx: 10,
    puzzleBracket: '1500-1799',
    puzzleThemeFilter: 'all',
    puzzleStep: 0,
    puzzleDone: false,

    openingIdx: 0,
    openingStep: 0,
    openingPractice: false,

    // Video Series state
    videoEpIdx: 0,
    videoSceneIdx: 0,
    videoPlaying: false,
    videoWaitingQuiz: false,
    videoArrows: [],
    videoHighlights: [],
    videoTimer: null,
    videoVoice: true,
    videoSpeed: 1,

    // Play vs AI (Stockfish 400 - 3000 Elo)
    aiElo: 1500,
    playerSide: 'w',
    coachEnabled: true,
    aiThinking: false,
    prevEval: 0
  };

  // ===== DOM Elements =====
  const $ = (id) => document.getElementById(id);
  const boardEl = $('chessboard');
  const boardContainer = $('boardContainer');

  // ===== Board Rendering =====
  function renderBoard() {
    boardEl.innerHTML = '';
    const checkKingSq = state.game.inCheck(state.game.turn) ? state.game.findKing(state.game.turn) : -1;
    const files = 'abcdefgh';
    const ranks = '87654321';

    for (let displayIdx = 0; displayIdx < 64; displayIdx++) {
      const idx = state.flipped ? 63 - displayIdx : displayIdx;
      const r = Math.floor(idx / 8);
      const c = idx % 8;
      const dispR = Math.floor(displayIdx / 8);
      const dispC = displayIdx % 8;

      const sq = document.createElement('div');
      sq.className = 'square ' + ((r + c) % 2 === 0 ? 'light' : 'dark');
      sq.dataset.idx = idx;

      if (state.lastMove && (idx === state.lastMove.from || idx === state.lastMove.to)) {
        sq.classList.add('last-move');
      }
      if (idx === state.selectedSq) {
        sq.classList.add('selected');
      }
      if (idx === checkKingSq) {
        sq.classList.add('in-check');
      }
      if (state.hintSquares && idx === state.hintSquares.from) sq.classList.add('hint-from');
      if (state.hintSquares && idx === state.hintSquares.to) sq.classList.add('hint-to');
      if (state.mode === 'video' && state.videoHighlights.includes(ChessEngine.idxToSq(idx))) {
        sq.classList.add('video-highlight');
      }

      const isTarget = state.legalTargets.find(m => m.to === idx);
      if (isTarget) {
        sq.classList.add(state.game.board[idx] || isTarget.enPassant ? 'legal-capture' : 'legal-move');
      }

      // Coordinates on outer edges
      if (dispC === 0) {
        const rk = document.createElement('span');
        rk.className = 'coord-rank';
        rk.textContent = ranks[r];
        sq.appendChild(rk);
      }
      if (dispR === 7) {
        const fl = document.createElement('span');
        fl.className = 'coord-file';
        fl.textContent = files[c];
        sq.appendChild(fl);
      }

      // Piece SVG
      const p = state.game.board[idx];
      if (p) {
        const pieceEl = document.createElement('div');
        pieceEl.className = 'piece';
        pieceEl.innerHTML = PIECE_SVGS[pieceKey(p)];
        pieceEl.draggable = true;
        pieceEl.addEventListener('dragstart', (e) => onDragStart(e, idx));
        sq.appendChild(pieceEl);
      }

      sq.addEventListener('click', () => onSquareClick(idx));
      sq.addEventListener('dragover', (e) => e.preventDefault());
      sq.addEventListener('drop', (e) => onDrop(e, idx));

      boardEl.appendChild(sq);
    }

    updatePlayerBars();
    renderArrowOverlay();
    triggerMoveAnimationIfNeeded();
  }

  function animatePieceSlide(fromIdx, toIdx, soundOpts = null) {
    const fromSq = boardEl.querySelector(`.square[data-idx="${fromIdx}"]`);
    const toSq = boardEl.querySelector(`.square[data-idx="${toIdx}"]`);
    if (!fromSq || !toSq) return;
    const pieceEl = toSq.querySelector('.piece');
    if (!pieceEl) return;

    const rFrom = fromSq.getBoundingClientRect();
    const rTo = toSq.getBoundingClientRect();
    const dx = rFrom.left - rTo.left;
    const dy = rFrom.top - rTo.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

    const fRow = Math.floor(fromIdx / 8), fCol = fromIdx % 8;
    const tRow = Math.floor(toIdx / 8), tCol = toIdx % 8;
    const sqDist = Math.max(Math.abs(fRow - tRow), Math.abs(fCol - tCol));
    const pieceChar = state.game.board[toIdx] || '';
    const isKnight = pieceChar.toLowerCase() === 'n';

    const duration = isKnight ? 360 : Math.min(700, Math.max(320, sqDist * 145));
    state.lastAnimDurationMs = duration;
    const animClass = isKnight ? 'hopping' : 'walking';

    if (soundOpts) {
      Sound.land(duration, soundOpts);
    }

    pieceEl.classList.add('sliding', animClass);
    pieceEl.style.transition = 'none';
    pieceEl.style.transform = `translate(${dx}px, ${dy}px)`;
    // Force reflow so browser registers start position before walking
    pieceEl.getBoundingClientRect();

    pieceEl.style.transition = isKnight
      ? `transform ${duration}ms cubic-bezier(0.25, 0.8, 0.25, 1)`
      : `transform ${duration}ms cubic-bezier(0.35, 0.15, 0.35, 0.95)`;
    pieceEl.style.transform = 'translate(0px, 0px)';

    const cleanup = () => {
      pieceEl.classList.remove('sliding', 'walking', 'hopping');
      pieceEl.style.transition = '';
      pieceEl.style.transform = '';
    };
    pieceEl.addEventListener('transitionend', cleanup, { once: true });
    setTimeout(cleanup, duration + 60);
  }

  function spawnCaptureBurst(toIdx) {
    const toSq = boardEl.querySelector(`.square[data-idx="${toIdx}"]`);
    if (!toSq) return;
    const burst = document.createElement('div');
    burst.className = 'capture-burst';
    toSq.appendChild(burst);
    setTimeout(() => burst.remove(), 380);
  }

  function triggerMoveAnimationIfNeeded() {
    if (!state.lastMove) {
      state.lastAnimSig = null;
      state.skipNextAnim = false;
      return;
    }
    const sig = `${state.lastMove.from}-${state.lastMove.to}-${state.game.history.length}-${state.game.toFEN()}`;
    if (sig === state.lastAnimSig) return;
    state.lastAnimSig = sig;

    if (state.skipNextAnim) {
      state.skipNextAnim = false;
      state.lastAnimDurationMs = 0;
      return;
    }

    const lastHist = state.game.history[state.game.history.length - 1];
    const isSameMove = lastHist && lastHist.move.from === state.lastMove.from && lastHist.move.to === state.lastMove.to;
    const soundOpts = {
      capture: !!(isSameMove && lastHist.capturedPiece),
      check: state.game.inCheck(state.game.turn)
    };

    animatePieceSlide(state.lastMove.from, state.lastMove.to, soundOpts);

    if (isSameMove) {
      // Castling: glide the Rook silently at the same time (no double knock)
      if (lastHist.move.castling === 'K') animatePieceSlide(63, 61, null);
      else if (lastHist.move.castling === 'Q') animatePieceSlide(56, 59, null);
      else if (lastHist.move.castling === 'k') animatePieceSlide(7, 5, null);
      else if (lastHist.move.castling === 'q') animatePieceSlide(0, 3, null);

      if (lastHist.capturedPiece) {
        spawnCaptureBurst(state.lastMove.to);
      }
    }
  }

  function getAnnotationColor(e, isHighlight = false) {
    if (e.shiftKey) return '#66bb44'; // Green
    if (e.ctrlKey || e.metaKey) return '#eb6150'; // Red
    if (e.altKey) return '#52b0dc'; // Blue
    return isHighlight ? '#eb6150' : '#ffaa00'; // Default Chess.com: Orange arrow, Red highlight
  }

  function sqToDisplayRC(idx) {
    const dispIdx = state.flipped ? 63 - idx : idx;
    return { r: Math.floor(dispIdx / 8), c: dispIdx % 8 };
  }

  function getSquareIdxFromEvent(e) {
    const rect = boardEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) return -1;
    const dispC = Math.min(7, Math.max(0, Math.floor((x / rect.width) * 8)));
    const dispR = Math.min(7, Math.max(0, Math.floor((y / rect.height) * 8)));
    const dispIdx = dispR * 8 + dispC;
    return state.flipped ? 63 - dispIdx : dispIdx;
  }

  function buildChessComArrowSVG(fromIdx, toIdx, color, opacity = 0.82) {
    const a = sqToDisplayRC(fromIdx);
    const b = sqToDisplayRC(toIdx);
    const x1 = a.c * 100 + 50;
    const y1 = a.r * 100 + 50;
    const x2 = b.c * 100 + 50;
    const y2 = b.r * 100 + 50;
    const dc = b.c - a.c;
    const dr = b.r - a.r;

    const headLen = 38;
    const headWidth = 52;
    const shaftWidth = 22;

    // L-shaped Knight arrow (identical to Chess.com!)
    if ((Math.abs(dc) === 1 && Math.abs(dr) === 2) || (Math.abs(dc) === 2 && Math.abs(dr) === 1)) {
      let midX, midY, startX, startY, endX, endY, dirX, dirY;
      if (Math.abs(dr) === 2) {
        const sy = Math.sign(dr);
        const sx = Math.sign(dc);
        startX = x1;
        startY = y1 + sy * 22;
        midX = x1;
        midY = y2;
        endX = x2 - sx * (headLen - 6);
        endY = y2;
        dirX = sx;
        dirY = 0;
      } else {
        const sx = Math.sign(dc);
        const sy = Math.sign(dr);
        startX = x1 + sx * 22;
        startY = y1;
        midX = x2;
        midY = y1;
        endX = x2;
        endY = y2 - sy * (headLen - 6);
        dirX = 0;
        dirY = sy;
      }

      const tipX = x2 - dirX * 6;
      const tipY = y2 - dirY * 6;
      const baseX = tipX - dirX * headLen;
      const baseY = tipY - dirY * headLen;
      const perpX = -dirY;
      const perpY = dirX;
      const p1x = baseX + perpX * (headWidth / 2);
      const p1y = baseY + perpY * (headWidth / 2);
      const p2x = baseX - perpX * (headWidth / 2);
      const p2y = baseY - perpY * (headWidth / 2);

      return `<g opacity="${opacity}">
        <polyline points="${startX},${startY} ${midX},${midY} ${endX},${endY}" fill="none" stroke="${color}" stroke-width="${shaftWidth}" stroke-linejoin="miter" stroke-linecap="butt" />
        <polygon points="${tipX},${tipY} ${p1x},${p1y} ${p2x},${p2y}" fill="${color}" />
      </g>`;
    }

    // Straight arrow (flat unified polygon — zero double-opacity seam)
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) return '';
    const ux = dx / dist;
    const uy = dy / dist;
    const px = -uy;
    const py = ux;

    const startX = x1 + ux * 24;
    const startY = y1 + uy * 24;
    const tipX = x2 - ux * 6;
    const tipY = y2 - uy * 6;
    const baseX = tipX - ux * headLen;
    const baseY = tipY - uy * headLen;
    const hw = headWidth / 2;
    const sw = shaftWidth / 2;

    const pts = [
      `${startX + px * sw},${startY + py * sw}`,
      `${baseX + px * sw},${baseY + py * sw}`,
      `${baseX + px * hw},${baseY + py * hw}`,
      `${tipX},${tipY}`,
      `${baseX - px * hw},${baseY - py * hw}`,
      `${baseX - px * sw},${baseY - py * sw}`,
      `${startX - px * sw},${startY - py * sw}`
    ].join(' ');

    return `<polygon points="${pts}" fill="${color}" opacity="${opacity}" />`;
  }

  function clearUserAnnotations() {
    if (state.userArrows.length > 0 || state.userHighlights.length > 0 || state.drawingArrow) {
      state.userArrows = [];
      state.userHighlights = [];
      state.drawingArrow = null;
      renderArrowOverlay();
    }
  }

  // Chess.com-style right-click drag listeners
  boardEl.addEventListener('contextmenu', (e) => e.preventDefault());

  boardEl.addEventListener('mousedown', (e) => {
    if (e.button === 2) {
      e.preventDefault();
      const sq = getSquareIdxFromEvent(e);
      if (sq >= 0) {
        state.drawingArrow = { from: sq, to: sq, color: getAnnotationColor(e, false) };
      }
    } else if (e.button === 0) {
      clearUserAnnotations();
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (!state.drawingArrow) return;
    const sq = getSquareIdxFromEvent(e);
    if (sq !== state.drawingArrow.to) {
      state.drawingArrow.to = sq;
      state.drawingArrow.color = getAnnotationColor(e, false);
      renderArrowOverlay();
    }
  });

  window.addEventListener('mouseup', (e) => {
    if (e.button !== 2 || !state.drawingArrow) return;
    const { from, to } = state.drawingArrow;
    state.drawingArrow = null;

    if (to < 0) {
      renderArrowOverlay();
      return;
    }

    if (from === to) {
      const color = getAnnotationColor(e, true);
      const idx = state.userHighlights.findIndex(h => h.sq === from);
      if (idx >= 0) {
        if (state.userHighlights[idx].color === color) state.userHighlights.splice(idx, 1);
        else state.userHighlights[idx].color = color;
      } else {
        state.userHighlights.push({ sq: from, color });
      }
    } else {
      const color = getAnnotationColor(e, false);
      const idx = state.userArrows.findIndex(a => a.from === from && a.to === to);
      if (idx >= 0) {
        if (state.userArrows[idx].color === color) state.userArrows.splice(idx, 1);
        else state.userArrows[idx].color = color;
      } else {
        state.userArrows.push({ from, to, color });
      }
    }
    renderArrowOverlay();
  });

  function renderArrowOverlay() {
    const svg = $('arrowOverlay');
    if (!svg) return;

    const VIDEO_COLORS = {
      green: '#10b981',
      red: '#ef4444',
      gold: '#ffaa00',
      blue: '#38bdf8'
    };

    let html = '';

    // 1. User right-click square highlights
    for (const h of state.userHighlights) {
      const { r, c } = sqToDisplayRC(h.sq);
      html += `<rect x="${c * 100}" y="${r * 100}" width="100" height="100" fill="${h.color}" opacity="0.62" />`;
    }

    // 2. Video mode arrows (now also using crisp Chess.com geometry + Knight L-arrows!)
    if (state.mode === 'video' && state.videoArrows && state.videoArrows.length > 0) {
      for (const a of state.videoArrows) {
        const fIdx = ChessEngine.sqToIdx(a.from);
        const tIdx = ChessEngine.sqToIdx(a.to);
        if (fIdx < 0 || tIdx < 0) continue;
        html += buildChessComArrowSVG(fIdx, tIdx, VIDEO_COLORS[a.color] || VIDEO_COLORS.green, 0.85);
      }
    }

    // 3. User right-drag arrows
    for (const ar of state.userArrows) {
      html += buildChessComArrowSVG(ar.from, ar.to, ar.color, 0.82);
    }

    // 4. Live right-drag preview arrow
    if (state.drawingArrow && state.drawingArrow.to >= 0 && state.drawingArrow.from !== state.drawingArrow.to) {
      html += buildChessComArrowSVG(state.drawingArrow.from, state.drawingArrow.to, state.drawingArrow.color, 0.6);
    }

    svg.innerHTML = html;
  }

  function updatePlayerBars() {
    const topColor = state.flipped ? 'w' : 'b';
    const bottomColor = state.flipped ? 'b' : 'w';

    let topLabel = topColor === 'w' ? 'Quân Trắng' : 'Quân Đen';
    let bottomLabel = bottomColor === 'w' ? 'Quân Trắng' : 'Quân Đen';

    if (state.mode === 'play') {
      const botLabel = `Stockfish ${state.aiElo} Elo`;
      topLabel = topColor === state.playerSide ? 'Bạn' : botLabel;
      bottomLabel = bottomColor === state.playerSide ? 'Bạn' : botLabel;
    } else if (state.mode === 'lessons' || state.mode === 'puzzles') {
      if (bottomColor === 'w') bottomLabel = 'Quân Trắng (Bạn)';
    }

    $('topName').textContent = topLabel;
    $('bottomName').textContent = bottomLabel;
    $('topAvatar').textContent = topColor === 'w' ? '♔' : '♚';
    $('bottomAvatar').textContent = bottomColor === 'w' ? '♔' : '♚';
    $('topAvatar').className = 'avatar' + (topColor === 'w' ? ' white' : '');
    $('bottomAvatar').className = 'avatar' + (bottomColor === 'w' ? ' white' : '');

    const topTurnEl = $('topTurn');
    const bottomTurnEl = $('bottomTurn');
    const status = state.game.getStatus();

    if (status.over) {
      topTurnEl.textContent = '';
      topTurnEl.classList.remove('active-turn');
      bottomTurnEl.textContent = status.reason === 'checkmate' ? 'Chiếu hết!' : 'Hoà cờ';
      bottomTurnEl.classList.add('active-turn');
    } else {
      const isTopTurn = state.game.turn === topColor;
      topTurnEl.textContent = isTopTurn ? (state.aiThinking ? 'AI đang nghĩ...' : 'Đến lượt') : '';
      topTurnEl.classList.toggle('active-turn', isTopTurn);
      bottomTurnEl.textContent = !isTopTurn ? 'Đến lượt bạn' : '';
      bottomTurnEl.classList.toggle('active-turn', !isTopTurn);
    }

    // Captured pieces calculation (in Play mode)
    const startCounts = { P: 8, N: 2, B: 2, R: 2, Q: 1, p: 8, n: 2, b: 2, r: 2, q: 1 };
    const curCounts = {};
    for (const p of state.game.board) {
      if (p) curCounts[p] = (curCounts[p] || 0) + 1;
    }
    const sym = { Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
    const getCapturedBy = (color) => {
      if (state.mode !== 'play') return '';
      const oppPieces = color === 'w' ? ['q', 'r', 'b', 'n', 'p'] : ['Q', 'R', 'B', 'N', 'P'];
      let str = '';
      for (const op of oppPieces) {
        const diff = (startCounts[op] || 0) - (curCounts[op] || 0);
        if (diff > 0) str += sym[op].repeat(diff);
      }
      return str;
    };
    $('topCaptured').textContent = getCapturedBy(topColor);
    $('bottomCaptured').textContent = getCapturedBy(bottomColor);
  }

  // ===== Interaction Handlers =====
  function canUserInteract() {
    if (state.aiThinking || state.pendingPromo) return false;
    if (state.mode === 'openings' && !state.openingPractice) return false;
    if (state.mode === 'video' && !state.videoWaitingQuiz) return false;
    if (state.mode === 'play' && state.game.turn !== state.playerSide) return false;
    if (state.mode === 'puzzles' && state.puzzleDone) return false;
    return true;
  }

  function onDragStart(e, idx) {
    if (!canUserInteract()) { e.preventDefault(); return; }
    const p = state.game.board[idx];
    if (!p || ChessEngine.pieceColor(p) !== state.game.turn) { e.preventDefault(); return; }
    state.selectedSq = idx;
    state.legalTargets = state.game.getLegalMovesFrom(idx);
    e.dataTransfer.setData('text/plain', String(idx));
    // Defer visual highlight slightly so drag image stays crisp
    setTimeout(() => renderBoard(), 0);
  }

  function onDrop(e, targetIdx) {
    e.preventDefault();
    const fromIdx = parseInt(e.dataTransfer.getData('text/plain'), 10);
    if (isNaN(fromIdx)) return;
    state.skipNextAnim = true;
    attemptMove(fromIdx, targetIdx);
  }

  function onSquareClick(idx) {
    if (!canUserInteract()) return;

    if (state.selectedSq >= 0) {
      const targetMove = state.legalTargets.find(m => m.to === idx);
      if (targetMove) {
        attemptMove(state.selectedSq, idx);
        return;
      }
    }

    const p = state.game.board[idx];
    if (p && ChessEngine.pieceColor(p) === state.game.turn) {
      if (state.selectedSq === idx) {
        state.selectedSq = -1;
        state.legalTargets = [];
      } else {
        state.selectedSq = idx;
        state.legalTargets = state.game.getLegalMovesFrom(idx);
      }
    } else {
      state.selectedSq = -1;
      state.legalTargets = [];
    }
    renderBoard();
  }

  function attemptMove(fromIdx, toIdx) {
    const legal = state.game.getLegalMovesFrom(fromIdx).filter(m => m.to === toIdx);
    if (legal.length === 0) {
      state.selectedSq = -1;
      state.legalTargets = [];
      renderBoard();
      return;
    }

    // Check if promotion
    if (legal.some(m => m.promotion)) {
      openPromotionModal(fromIdx, toIdx, state.game.turn);
      return;
    }

    executeUserMove(fromIdx, toIdx, 'q');
  }

  function openPromotionModal(fromIdx, toIdx, color) {
    state.pendingPromo = { from: fromIdx, to: toIdx };
    const choicesEl = $('promoChoices');
    choicesEl.innerHTML = '';
    for (const pr of ['q', 'r', 'b', 'n']) {
      const btn = document.createElement('button');
      btn.className = 'promo-btn';
      const key = color + pr.toUpperCase();
      btn.innerHTML = PIECE_SVGS[key];
      btn.addEventListener('click', () => {
        $('promoModal').classList.add('hidden');
        const { from, to } = state.pendingPromo;
        state.pendingPromo = null;
        executeUserMove(from, to, pr);
      });
      choicesEl.appendChild(btn);
    }
    $('promoModal').classList.remove('hidden');
  }

  function executeUserMove(fromIdx, toIdx, promoChar) {
    clearUserAnnotations();
    const uci = ChessEngine.idxToSq(fromIdx) + ChessEngine.idxToSq(toIdx) + (state.game.board[fromIdx].toLowerCase() === 'p' && (Math.floor(toIdx / 8) === 0 || Math.floor(toIdx / 8) === 7) ? promoChar : '');

    // Mode-specific validation
    if (state.mode === 'lessons') {
      handleLessonMove(fromIdx, toIdx, promoChar, uci);
    } else if (state.mode === 'video') {
      handleVideoQuizMove(fromIdx, toIdx, promoChar, uci);
    } else if (state.mode === 'puzzles') {
      handlePuzzleMove(fromIdx, toIdx, promoChar, uci);
    } else if (state.mode === 'openings') {
      handleOpeningPracticeMove(fromIdx, toIdx, promoChar, uci);
    } else if (state.mode === 'play') {
      handlePlayMove(fromIdx, toIdx, promoChar);
    }
  }

  function playMoveSound(moveState) {
    // Only fire immediate knock on drag-and-drop; animated moves play 1 single knock on landing.
    if (!state.skipNextAnim) return;
    if (state.game.inCheck(state.game.turn)) Sound.check();
    else if (moveState && moveState.capturedPiece) Sound.capture();
    else Sound.move();
  }

  function getOpponentReplyDelay() {
    return Math.max(400, (state.lastAnimDurationMs || 0) + 380);
  }

  // ===== MODE 1: LESSONS =====
  function getFilteredLessonIndices() {
    return CHESS_DATA.lessons
      .map((l, i) => ({ l, i }))
      .filter(({ l }) => {
        if (state.lessonFilter === 'all') return true;
        return l.chapter === state.lessonFilter;
      })
      .map(x => x.i);
  }

  function renderLessonList() {
    const list = $('lessonList');
    list.innerHTML = '';
    const indices = getFilteredLessonIndices();
    indices.forEach((i) => {
      const l = CHESS_DATA.lessons[i];
      const btn = document.createElement('button');
      btn.className = 'list-item' + (i === state.lessonIdx ? ' active' : '');
      const done = progress.lessons[l.id];
      btn.innerHTML = `<span>${l.title}</span>${done ? '<span class="check">✓</span>' : ''}`;
      btn.addEventListener('click', () => loadLesson(i));
      list.appendChild(btn);
    });
  }

  function getDrillsForLesson(lesson) {
    const drills = [
      {
        label: 'Bài tập 1',
        fen: lesson.fen,
        task: lesson.task,
        goalMoves: lesson.goalMoves,
        successMsg: lesson.successMsg,
        isLichess: false
      }
    ];

    if (typeof LESSON_EXTRA_DRILLS !== 'undefined' && LESSON_EXTRA_DRILLS[lesson.id]) {
      LESSON_EXTRA_DRILLS[lesson.id].forEach((d) => {
        drills.push({
          label: `Bài tập ${drills.length + 1}`,
          fen: d.fen,
          task: d.task,
          goalMoves: d.goalMoves,
          successMsg: d.successMsg,
          isLichess: false
        });
      });
    }

    const TARGET_DRILLS = 4;
    if (drills.length < TARGET_DRILLS && typeof LICHESS_PUZZLE_BANK !== 'undefined' && Array.isArray(LICHESS_PUZZLE_BANK)) {
      const wantedThemes = (typeof LESSON_THEME_MAP !== 'undefined' && LESSON_THEME_MAP[lesson.id]) || ['middlegame'];
      const seed = lesson.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      const matches = LICHESS_PUZZLE_BANK.filter(p =>
        (p.themesRaw || []).some(t => wantedThemes.includes(t))
      );
      const pool = matches.length >= 2 ? matches : LICHESS_PUZZLE_BANK;
      const used = new Set();
      let cursor = seed % pool.length;
      let guard = 0;
      while (drills.length < TARGET_DRILLS && guard < pool.length) {
        const p = pool[cursor % pool.length];
        if (!used.has(p.id)) {
          used.add(p.id);
          const sideText = p.side === 'w' ? 'quân Trắng' : 'quân Đen';
          const numMoves = Math.ceil(p.solution.length / 2);
          drills.push({
            label: `Bài tập ${drills.length + 1}`,
            fen: p.fen,
            task: `Thực chiến Lichess (${p.rating} Elo — ${p.theme}): Lượt ${sideText} đi (${numMoves} nước tính). Tìm nước đi mạnh nhất!`,
            solution: p.solution,
            setupMove: p.setupMove,
            side: p.side,
            successMsg: `Chính xác! ${p.explanation}`,
            isLichess: true
          });
        }
        cursor += 3;
        guard++;
      }
    }
    return drills;
  }

  function renderLessonDrillPills(lesson, drills) {
    const wrap = $('lessonDrillPills');
    const counter = $('lessonDrillCounter');
    if (!wrap) return;
    wrap.innerHTML = '';
    let solvedCount = 0;
    drills.forEach((d, idx) => {
      const key = `${lesson.id}:d${idx}`;
      const isSolved = !!(progress.lessons[key] || (idx === 0 && progress.lessons[lesson.id]));
      if (isSolved) solvedCount++;
      const btn = document.createElement('button');
      btn.className = 'drill-pill' + (idx === state.lessonDrillIdx ? ' active' : '') + (isSolved ? ' solved' : '');
      btn.textContent = `Bài ${idx + 1}` + (isSolved ? ' ✓' : '');
      btn.addEventListener('click', () => loadLessonDrill(idx));
      wrap.appendChild(btn);
    });
    if (counter) counter.textContent = `Bài ${state.lessonDrillIdx + 1}/${drills.length} · Đã giải ${solvedCount}/${drills.length}`;
  }

  function loadLessonDrill(drillIdx) {
    const lesson = CHESS_DATA.lessons[state.lessonIdx];
    const drills = getDrillsForLesson(lesson);
    state.lessonDrillIdx = Math.max(0, Math.min(drillIdx, drills.length - 1));
    state.lessonDrillStep = 0;
    state.lessonDone = false;
    state.selectedSq = -1;
    state.legalTargets = [];
    state.hintSquares = null;

    const drill = drills[state.lessonDrillIdx];
    state.game.loadFEN(drill.fen);
    state.flipped = state.game.turn === 'b';

    if (drill.setupMove && drill.setupMove.length >= 4) {
      state.lastMove = {
        from: ChessEngine.sqToIdx(drill.setupMove.slice(0, 2)),
        to: ChessEngine.sqToIdx(drill.setupMove.slice(2, 4))
      };
    } else {
      state.lastMove = null;
    }

    $('lessonTask').textContent = drill.task;
    $('lessonFeedback').classList.add('hidden');

    renderLessonDrillPills(lesson, drills);
    renderBoard();
  }

  function loadLesson(idx) {
    stopLessonSpeech();
    state.lessonIdx = idx;
    state.lessonDrillIdx = 0;

    const lesson = CHESS_DATA.lessons[idx];

    $('lessonBadge').textContent = lesson.badge;
    $('lessonValue').textContent = lesson.value;
    $('lessonTitle').textContent = lesson.title;
    $('lessonSummary').textContent = lesson.summary;

    const mistakeBox = $('lessonMistakeBox');
    if (lesson.mistake1500) {
      $('lessonMistake').textContent = lesson.mistake1500;
      mistakeBox.classList.remove('hidden');
    } else {
      mistakeBox.classList.add('hidden');
    }

    $('lessonTheory').innerHTML = lesson.theory.map(t => `<li>${t}</li>`).join('');

    const checkBox = $('lessonChecklistBox');
    if (lesson.checklist) {
      $('lessonChecklist').textContent = lesson.checklist;
      checkBox.classList.remove('hidden');
    } else {
      checkBox.classList.add('hidden');
    }

    renderLessonList();
    loadLessonDrill(0);
  }

  function handleLessonMove(fromIdx, toIdx, promoChar, uci) {
    const lesson = CHESS_DATA.lessons[state.lessonIdx];
    const drills = getDrillsForLesson(lesson);
    const drill = drills[state.lessonDrillIdx];
    const fb = $('lessonFeedback');
    fb.classList.remove('hidden', 'success', 'error', 'info');

    if (drill.isLichess && drill.solution) {
      const expected = drill.solution[state.lessonDrillStep];
      if (uci === expected || uci.slice(0, 4) === expected) {
        const ms = state.game.makeMove(fromIdx, toIdx, promoChar);
        state.selectedSq = -1;
        state.legalTargets = [];
        state.lastMove = { from: fromIdx, to: toIdx };
        state.hintSquares = null;
        state.lessonDrillStep++;

        if (state.lessonDrillStep >= drill.solution.length) {
          Sound.success();
          state.lessonDone = true;
          progress.lessons[`${lesson.id}:d${state.lessonDrillIdx}`] = true;
          progress.lessons[lesson.id] = true;
          saveProgress();
          renderLessonList();
          renderLessonDrillPills(lesson, drills);
          fb.classList.add('success');
          fb.textContent = drill.successMsg + (state.lessonDrillIdx < drills.length - 1 ? ' Bấm "Bài ' + (state.lessonDrillIdx + 2) + '" để làm tiếp!' : '');
          renderBoard();
        } else {
          playMoveSound(ms);
          fb.classList.add('info');
          fb.textContent = 'Chính xác! Đối phương đang đáp trả, hãy tìm nước tiếp theo...';
          renderBoard();
          setTimeout(() => {
            const oppUci = drill.solution[state.lessonDrillStep];
            const oppMs = state.game.makeMoveUCI(oppUci);
            if (oppMs) {
              state.lastMove = { from: oppMs.move.from, to: oppMs.move.to };
              state.lessonDrillStep++;
              playMoveSound(oppMs);
              renderBoard();
            }
          }, getOpponentReplyDelay());
        }
      } else {
        Sound.error();
        state.selectedSq = -1;
        state.legalTargets = [];
        fb.classList.add('error');
        fb.textContent = 'Chưa phải nước mạnh nhất. Hãy thử lại hoặc bấm "Gợi ý" trên thanh công cụ!';
        renderBoard();
      }
      return;
    }

    const moveState = state.game.makeMove(fromIdx, toIdx, promoChar);
    if (!moveState) return;

    state.selectedSq = -1;
    state.legalTargets = [];
    state.lastMove = { from: fromIdx, to: toIdx };
    state.hintSquares = null;

    const isGoal = drill.goalMoves.some(g => uci === g || uci.startsWith(g));
    if (isGoal) {
      Sound.success();
      state.lessonDone = true;
      progress.lessons[`${lesson.id}:d${state.lessonDrillIdx}`] = true;
      progress.lessons[lesson.id] = true;
      saveProgress();
      renderLessonList();
      renderLessonDrillPills(lesson, drills);
      fb.classList.add('success');
      fb.textContent = drill.successMsg + (state.lessonDrillIdx < drills.length - 1 ? ' Bấm "Bài ' + (state.lessonDrillIdx + 2) + '" để luyện thêm!' : '');
    } else {
      playMoveSound(moveState);
      fb.classList.add('info');
      fb.textContent = 'Nước đi hợp lệ nhưng chưa đúng mục tiêu bài tập. Bấm "Thử lại" hoặc "Gợi ý" nhé.';
    }
    renderBoard();
  }

  // ===== MODE 1.5: INTERACTIVE VIDEO SERIES =====
  function stopVideoSpeech() {
    if (state.videoTimer) { clearTimeout(state.videoTimer); state.videoTimer = null; }
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (_) {}
  }

  function speakVietnamese(text, onDone) {
    stopVideoSpeech();
    const speed = state.videoSpeed || 1;
    const estMs = Math.max(2800, Math.round((text.length * 68) / speed));

    if (!state.videoVoice || !('speechSynthesis' in window)) {
      state.videoTimer = setTimeout(onDone, estMs);
      return;
    }

    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'vi-VN';
      utter.rate = speed;
      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find(v => (v.lang || '').toLowerCase().startsWith('vi'));
      if (viVoice) utter.voice = viVoice;

      let finished = false;
      const startedAt = Date.now();
      const finish = () => {
        if (finished) return;
        finished = true;
        if (state.videoTimer) { clearTimeout(state.videoTimer); state.videoTimer = null; }
        const elapsed = Date.now() - startedAt;
        if (elapsed < 1500) {
          state.videoTimer = setTimeout(onDone, Math.max(2000, estMs - elapsed));
        } else {
          onDone();
        }
      };
      utter.onend = finish;
      utter.onerror = finish;
      // Safety fallback in case browser TTS hangs
      state.videoTimer = setTimeout(finish, estMs + 4500);
      window.speechSynthesis.speak(utter);
    } catch (_) {
      state.videoTimer = setTimeout(onDone, estMs);
    }
  }

  function renderVideoEpisodeList() {
    const list = $('videoEpisodeList');
    if (!list || typeof VIDEO_SERIES === 'undefined') return;
    list.innerHTML = '';
    VIDEO_SERIES.forEach((ep, i) => {
      const btn = document.createElement('button');
      btn.className = 'list-item' + (i === state.videoEpIdx ? ' active' : '');
      const done = progress.videos[ep.id];
      btn.innerHTML = `<span>${ep.title}</span>${done ? '<span class="check">✓</span>' : `<span style="font-size:0.72rem;color:var(--text-secondary)">${ep.duration}</span>`}`;
      btn.addEventListener('click', () => loadVideoEpisode(i, false));
      list.appendChild(btn);
    });
  }

  function loadVideoEpisode(epIdx, autoPlay = false) {
    if (typeof VIDEO_SERIES === 'undefined' || !VIDEO_SERIES[epIdx]) return;
    stopVideoSpeech();
    state.videoEpIdx = epIdx;
    state.videoSceneIdx = 0;
    state.videoPlaying = autoPlay;
    state.videoWaitingQuiz = false;

    const ep = VIDEO_SERIES[epIdx];
    $('videoEloTag').textContent = ep.eloTag;
    $('videoDuration').textContent = ep.duration;
    $('videoTitle').textContent = ep.title;
    $('videoSummary').textContent = ep.summary;
    $('videoFeedback').classList.add('hidden');

    renderVideoEpisodeList();
    goToVideoScene(0, autoPlay);
  }

  function goToVideoScene(sceneIdx, shouldPlay) {
    const ep = VIDEO_SERIES[state.videoEpIdx];
    if (!ep) return;
    stopVideoSpeech();

    const clamped = Math.max(0, Math.min(sceneIdx, ep.scenes.length - 1));
    state.videoSceneIdx = clamped;
    state.selectedSq = -1;
    state.legalTargets = [];
    state.hintSquares = null;

    // Replay board state up to clamped scene
    state.game = new ChessEngine.Game(ep.startFen);
    state.flipped = ep.side === 'b';
    state.lastMove = null;
    let lastMs = null;

    for (let i = 0; i <= clamped; i++) {
      const sc = ep.scenes[i];
      if (sc.fen) {
        state.game.loadFEN(sc.fen);
        state.lastMove = null;
      }
      if (sc.move) {
        const ms = state.game.makeMoveUCI(sc.move);
        if (ms && i === clamped) {
          state.lastMove = { from: ms.move.from, to: ms.move.to };
          lastMs = ms;
        }
      }
    }

    const cur = ep.scenes[clamped];
    state.videoArrows = cur.arrows || [];
    state.videoHighlights = cur.highlights || [];
    state.videoWaitingQuiz = Boolean(cur.quiz);

    if (lastMs) playMoveSound(lastMs);

    // Update UI
    $('videoSceneTitle').textContent = cur.title;
    $('videoSceneCounter').textContent = `${clamped + 1} / ${ep.scenes.length}`;
    $('videoSubtitleText').textContent = cur.narration;
    $('videoFeedback').classList.add('hidden');

    const quizBox = $('videoQuizBox');
    if (cur.quiz) {
      $('videoQuizPrompt').textContent = cur.quiz.prompt;
      quizBox.classList.remove('hidden');
      state.videoPlaying = false;
    } else {
      quizBox.classList.add('hidden');
    }

    // Timeline segments
    const tl = $('videoTimeline');
    tl.innerHTML = '';
    ep.scenes.forEach((sc, i) => {
      const seg = document.createElement('div');
      seg.className = 'timeline-seg' +
        (i < clamped ? ' passed' : '') +
        (i === clamped ? ' current' : '') +
        (sc.quiz ? ' quiz-seg' : '');
      seg.title = sc.title;
      seg.addEventListener('click', () => goToVideoScene(i, state.videoPlaying));
      tl.appendChild(seg);
    });

    if (clamped === ep.scenes.length - 1) {
      progress.videos[ep.id] = true;
      saveProgress();
      renderVideoEpisodeList();
    }

    updateVideoPlayUI();
    renderBoard();

    if (cur.quiz) {
      // Read the quiz prompt aloud if voice is enabled, then wait for user move
      if (shouldPlay && state.videoVoice) {
        speakVietnamese(cur.narration, () => {});
      }
      return;
    }

    if (shouldPlay) {
      state.videoPlaying = true;
      updateVideoPlayUI();
      speakVietnamese(cur.narration, () => {
        if (!state.videoPlaying || state.mode !== 'video') return;
        if (state.videoSceneIdx < ep.scenes.length - 1) {
          goToVideoScene(state.videoSceneIdx + 1, true);
        } else {
          state.videoPlaying = false;
          updateVideoPlayUI();
        }
      });
    }
  }

  function updateVideoPlayUI() {
    const btn = $('vidPlayPause');
    const subBox = $('videoSubtitleBox');
    const dot = $('videoStatusDot');
    if (state.videoWaitingQuiz) {
      btn.textContent = '⏸ Đang chờ bạn đi quân...';
      subBox.classList.remove('playing');
      dot.textContent = '🎯 Video đang tạm dừng — Hãy đi quân trên bàn cờ để tiếp tục!';
    } else if (state.videoPlaying) {
      btn.textContent = '⏸ Tạm dừng';
      subBox.classList.add('playing');
      dot.textContent = '🔊 Đang phát bài giảng tiếng Việt...';
    } else {
      btn.textContent = '▶ Phát bài giảng';
      subBox.classList.remove('playing');
      dot.textContent = '⏸ Đang tạm dừng — Bấm ▶ Phát để tiếp tục';
    }
  }

  function handleVideoQuizMove(fromIdx, toIdx, promoChar, uci) {
    const ep = VIDEO_SERIES[state.videoEpIdx];
    const cur = ep && ep.scenes[state.videoSceneIdx];
    if (!cur || !cur.quiz) return;

    const ok = cur.quiz.goalMoves.some(g => uci === g || uci.startsWith(g));
    const fb = $('videoFeedback');
    fb.classList.remove('hidden', 'success', 'error', 'info');

    if (ok) {
      Sound.success();
      state.videoWaitingQuiz = false;
      fb.classList.add('success');
      fb.textContent = '🎉 ' + cur.quiz.successMsg + ' Đang tự động phát tiếp bài giảng...';
      $('videoQuizBox').classList.add('hidden');
      setTimeout(() => {
        if (state.mode === 'video' && state.videoSceneIdx < ep.scenes.length - 1) {
          goToVideoScene(state.videoSceneIdx + 1, true);
        }
      }, 1100);
    } else {
      Sound.error();
      state.selectedSq = -1;
      state.legalTargets = [];
      fb.classList.add('error');
      fb.textContent = '❌ Chưa phải nước chính xác trong bài giảng! Thử lại hoặc bấm "💡 Gợi ý".';
      renderBoard();
    }
  }

  // ===== MODE 2: PUZZLES =====
  function matchesThemeFilter(puz, filter) {
    if (filter === 'all') return true;
    const raw = (puz.themesRaw || []).join(' ').toLowerCase() + ' ' + (puz.theme || '').toLowerCase();
    if (filter === 'mate') return raw.includes('mate') || raw.includes('chiếu hết');
    if (filter === 'endgame') return raw.includes('endgame') || raw.includes('tàn cuộc');
    if (filter === 'fork') return raw.includes('fork') || raw.includes('bắt đôi');
    if (filter === 'pin') return raw.includes('pin') || raw.includes('skewer') || raw.includes('ghim') || raw.includes('xiên');
    if (filter === 'sacrifice') return raw.includes('sacrifice') || raw.includes('hy sinh');
    if (filter === 'intermezzo') return raw.includes('intermezzo') || raw.includes('discovered') || raw.includes('trung gian') || raw.includes('chiếu mở');
    if (filter === 'quietMove') return raw.includes('quietmove') || raw.includes('defensive') || raw.includes('zugzwang');
    return true;
  }

  function getFilteredPuzzleIndices() {
    return CHESS_DATA.puzzles
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => p.bracket === state.puzzleBracket && matchesThemeFilter(p, state.puzzleThemeFilter))
      .map(x => x.i);
  }

  function renderPuzzleGrid() {
    const grid = $('puzzleGrid');
    grid.innerHTML = '';
    const indices = getFilteredPuzzleIndices();
    if (indices.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;font-size:0.8rem;color:var(--text-secondary);padding:8px 0;">Không có bài nào khớp chủ đề này ở mức Elo hiện tại. Hãy chọn "Mọi chủ đề" hoặc bấm "🌐 +20 bài mới".</div>';
      return;
    }
    indices.forEach((i, displayNum) => {
      const p = CHESS_DATA.puzzles[i];
      const btn = document.createElement('button');
      const solved = progress.puzzles[p.id];
      btn.className = 'puzzle-pill' + (i === state.puzzleIdx ? ' active' : '') + (solved ? ' solved' : '');
      btn.textContent = `#${displayNum + 1}` + (solved ? ' ★' : '');
      btn.title = p.title;
      btn.addEventListener('click', () => loadPuzzle(i));
      grid.appendChild(btn);
    });
  }

  function loadPuzzle(idx) {
    if (!CHESS_DATA.puzzles[idx]) idx = 0;
    state.puzzleIdx = idx;
    state.puzzleStep = 0;
    state.puzzleDone = false;
    state.selectedSq = -1;
    state.legalTargets = [];
    state.hintSquares = null;

    const puz = CHESS_DATA.puzzles[idx];
    state.game.loadFEN(puz.fen);
    const sideToMove = state.game.turn; // 'w' or 'b'
    state.flipped = sideToMove === 'b';

    if (puz.setupMove && puz.setupMove.length >= 4) {
      state.lastMove = {
        from: ChessEngine.sqToIdx(puz.setupMove.slice(0, 2)),
        to: ChessEngine.sqToIdx(puz.setupMove.slice(2, 4))
      };
    } else {
      state.lastMove = null;
    }

    $('puzzleDiff').textContent = puz.rating ? `⭐ ${puz.rating} Elo` : puz.difficulty;
    $('puzzleTheme').textContent = puz.theme;
    const filtered = getFilteredPuzzleIndices();
    const numInFilter = filtered.indexOf(idx);
    const displayNum = numInFilter >= 0 ? numInFilter + 1 : idx + 1;
    $('puzzleTitle').textContent = `Câu #${displayNum}: ${puz.title}`;
    const sideText = sideToMove === 'w' ? 'quân Trắng ♔' : 'quân Đen ♚';
    const totalMoves = Math.ceil(puz.solution.length / 2);
    $('puzzlePrompt').textContent = `Lượt ${sideText} đi (${totalMoves} nước tính). Hãy tìm nước đi chính xác nhất!`;
    $('puzzleFeedback').classList.add('hidden');
    $('puzzleHintBox').classList.add('hidden');

    renderPuzzleGrid();
    renderBoard();
  }

  async function fetchMoreLichessPuzzles() {
    const btn = $('btnFetchMorePuzzles');
    const origText = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ Đang tải...';

    const THEME_VI = {
      mateIn1: 'Chiếu hết 1 nước', mateIn2: 'Chiếu hết 2 nước', mateIn3: 'Chiếu hết 3 nước', mateIn4: 'Chiếu hết 4 nước',
      fork: 'Bắt đôi (Fork)', pin: 'Ghim (Pin)', skewer: 'Xiên (Skewer)', sacrifice: 'Hy sinh',
      discoveredAttack: 'Chiếu/Tấn công mở', deflection: 'Đánh lạc hướng', attraction: 'Dụ quân',
      clearance: 'Mở đường', interference: 'Cắt liên lạc', intermezzo: 'Đòn trung gian',
      quietMove: 'Nước yên tĩnh', zugzwang: 'Ép đi (Zugzwang)', xRayAttack: 'Xuyên thấu',
      endgame: 'Tàn cuộc', rookEndgame: 'Tàn cuộc Xe', pawnEndgame: 'Tàn cuộc Tốt',
      middlegame: 'Trung cuộc', opening: 'Khai cuộc', advantage: 'Chiếm ưu thế', crushing: 'Đòn quyết định',
      hangingPiece: 'Ăn quân treo', trappedPiece: 'Bắt chết quân', promotion: 'Phong cấp', defensiveMove: 'Phòng thủ'
    };

    try {
      const randOffset = 2000 + Math.floor(Math.random() * 50000);
      const url = `https://datasets-server.huggingface.co/rows?dataset=Lichess%2Fchess-puzzles&config=default&split=train&offset=${randOffset}&length=100`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const existingIds = new Set(CHESS_DATA.puzzles.map(p => p.id));
      let added = 0;

      for (const r of (data.rows || [])) {
        if (added >= 20) break;
        const row = r.row;
        const rating = Number(row.Rating);
        if (rating < 1500 || rating > 2550) continue;
        const id = 'lc-' + row.PuzzleId;
        if (existingIds.has(id)) continue;

        const rawMoves = String(row.Moves || '').trim().split(/\s+/);
        if (rawMoves.length < 2) continue;
        const g = new ChessEngine.Game(row.FEN);
        if (!g.makeMoveUCI(rawMoves[0])) continue;
        const startFen = g.toFEN();
        const side = g.turn;
        const solution = rawMoves.slice(1);
        let ok = true;
        for (const mv of solution) { if (!g.makeMoveUCI(mv)) { ok = false; break; } }
        if (!ok) continue;

        const themesArr = String(row.Themes || '').split(/\s+/).filter(Boolean);
        const viThemes = themesArr.map(t => THEME_VI[t]).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
        const bracket = rating < 1800 ? '1500-1799' : rating < 2000 ? '1800-1999' : rating < 2200 ? '2000-2199' : '2200-2550';

        CHESS_DATA.puzzles.push({
          id,
          lichessId: row.PuzzleId,
          title: (viThemes[0] || 'Chiến thuật') + ` (${rating} Elo)`,
          rating,
          bracket,
          difficulty: bracket,
          theme: viThemes.join(' • ') || 'Chiến thuật',
          themesRaw: themesArr,
          side,
          setupMove: rawMoves[0],
          fen: startFen,
          solution,
          hint: 'Chủ đề: ' + (viThemes.join(', ') || 'Chiến thuật') + '. Quét các nước Chiếu, Ăn quân và Đe doạ (CCT)!',
          explanation: `Bài tập tải trực tiếp từ Lichess (#${row.PuzzleId}, ${rating} Elo).`
        });
        existingIds.add(id);
        added++;
      }

      updateGlobalProgress();
      renderPuzzleGrid();
      const fb = $('puzzleFeedback');
      fb.classList.remove('hidden', 'success', 'error', 'info');
      fb.classList.add('success');
      fb.textContent = `🌐 Đã tải thêm ${added} bài tập mới từ kho Lichess Online! (Tổng cộng ${CHESS_DATA.puzzles.length} bài)`;
    } catch (err) {
      const fb = $('puzzleFeedback');
      fb.classList.remove('hidden', 'success', 'error', 'info');
      fb.classList.add('error');
      fb.textContent = '⚠️ Không thể kết nối kho Lichess Online lúc này. Bạn vẫn có sẵn 150 bài offline!';
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  }

  function handlePuzzleMove(fromIdx, toIdx, promoChar, uci) {
    const puz = CHESS_DATA.puzzles[state.puzzleIdx];
    const expected = puz.solution[state.puzzleStep];
    const fb = $('puzzleFeedback');
    fb.classList.remove('hidden', 'success', 'error', 'info');

    if (uci === expected || uci.slice(0, 4) === expected) {
      const ms = state.game.makeMove(fromIdx, toIdx, promoChar);
      state.selectedSq = -1;
      state.legalTargets = [];
      state.lastMove = { from: fromIdx, to: toIdx };
      state.hintSquares = null;
      state.puzzleStep++;

      if (state.puzzleStep >= puz.solution.length) {
        Sound.success();
        state.puzzleDone = true;
        progress.puzzles[puz.id] = true;
        saveProgress();
        renderPuzzleGrid();
        fb.classList.add('success');
        fb.textContent = '🏆 Chính xác tuyệt đối! ' + puz.explanation;
        renderBoard();
      } else {
        playMoveSound(ms);
        fb.classList.add('info');
        fb.textContent = '👍 Chính xác! Đối phương đang đáp trả... hãy tìm nước kết liễu!';
        renderBoard();
        // Auto-play opponent's forced reply
        setTimeout(() => {
          const oppUci = puz.solution[state.puzzleStep];
          const oppMs = state.game.makeMoveUCI(oppUci);
          if (oppMs) {
            state.lastMove = { from: oppMs.move.from, to: oppMs.move.to };
            state.puzzleStep++;
            playMoveSound(oppMs);
            renderBoard();
          }
        }, getOpponentReplyDelay());
      }
    } else {
      Sound.error();
      state.selectedSq = -1;
      state.legalTargets = [];
      fb.classList.add('error');
      fb.textContent = '❌ Chưa phải nước mạnh nhất! Hãy thử lại hoặc bấm "💡 Xem gợi ý".';
      renderBoard();
    }
  }

  // ===== MODE 3: OPENINGS =====
  function renderOpeningList() {
    const list = $('openingList');
    list.innerHTML = '';
    CHESS_DATA.openings.forEach((op, i) => {
      const btn = document.createElement('button');
      btn.className = 'list-item' + (i === state.openingIdx ? ' active' : '');
      btn.innerHTML = `<span>${op.name}</span><span style="font-size:0.74rem;color:var(--text-secondary)">${op.side === 'w' ? '♔' : '♚'}</span>`;
      btn.addEventListener('click', () => loadOpening(i));
      list.appendChild(btn);
    });
  }

  function loadOpening(idx) {
    state.openingIdx = idx;
    state.openingStep = 0;
    state.openingPractice = false;
    state.selectedSq = -1;
    state.legalTargets = [];
    state.lastMove = null;
    state.hintSquares = null;

    const op = CHESS_DATA.openings[idx];
    state.flipped = op.side === 'b';
    state.game = new ChessEngine.Game();

    $('openingLevel').textContent = op.level;
    $('openingSide').textContent = op.side === 'w' ? 'Cầm Trắng' : 'Cầm Đen';
    $('openingName').textContent = op.name;
    $('openingDesc').textContent = op.description;
    $('openingFeedback').classList.add('hidden');
    $('btnOpeningPractice').textContent = '🎯 Tự luyện khai cuộc này';
    $('openingPlayback').classList.remove('hidden');

    renderOpeningList();
    syncOpeningBoardToStep(0);
  }

  function syncOpeningBoardToStep(step) {
    const op = CHESS_DATA.openings[state.openingIdx];
    state.openingStep = Math.max(0, Math.min(step, op.steps.length));
    state.game = new ChessEngine.Game();
    state.lastMove = null;

    for (let i = 0; i < state.openingStep; i++) {
      const ms = state.game.makeMoveUCI(op.steps[i].uci);
      if (ms && i === state.openingStep - 1) {
        state.lastMove = { from: ms.move.from, to: ms.move.to };
      }
    }

    if (state.openingStep === 0) {
      $('openingComment').innerHTML = 'Vị trí xuất phát. Bấm <strong>Tiếp ▶</strong> để xem từng nước đi và ý đồ chiến lược.';
    } else {
      const cur = op.steps[state.openingStep - 1];
      $('openingComment').innerHTML = `<strong>${cur.san}</strong> — ${cur.comment}`;
    }

    const movesEl = $('openingMoves');
    movesEl.innerHTML = '';
    op.steps.forEach((s, i) => {
      const chip = document.createElement('button');
      chip.className = 'op-move-chip' + (i === state.openingStep - 1 ? ' active' : '');
      chip.textContent = s.san;
      chip.addEventListener('click', () => {
        if (!state.openingPractice) {
          Sound.move();
          syncOpeningBoardToStep(i + 1);
        }
      });
      movesEl.appendChild(chip);
    });

    renderBoard();
  }

  function toggleOpeningPractice() {
    const op = CHESS_DATA.openings[state.openingIdx];
    state.openingPractice = !state.openingPractice;
    state.selectedSq = -1;
    state.legalTargets = [];
    state.hintSquares = null;

    const fb = $('openingFeedback');
    fb.classList.add('hidden');

    if (state.openingPractice) {
      $('btnOpeningPractice').textContent = '📖 Quay lại chế độ xem';
      $('openingPlayback').classList.add('hidden');
      state.openingStep = 0;
      state.game = new ChessEngine.Game();
      state.lastMove = null;
      $('openingComment').innerHTML = `<strong>Chế độ Tự Luyện:</strong> Hãy đi các nước của quân ${op.side === 'w' ? 'Trắng' : 'Đen'} theo đúng khai cuộc!`;
      renderBoard();
      // If user plays Black, computer plays move 1
      if (op.side === 'b') {
        setTimeout(() => playOpeningComputerMove(), 450);
      }
    } else {
      loadOpening(state.openingIdx);
    }
  }

  function playOpeningComputerMove() {
    const op = CHESS_DATA.openings[state.openingIdx];
    if (!state.openingPractice || state.openingStep >= op.steps.length) return;
    const step = op.steps[state.openingStep];
    const ms = state.game.makeMoveUCI(step.uci);
    if (ms) {
      state.lastMove = { from: ms.move.from, to: ms.move.to };
      state.openingStep++;
      playMoveSound(ms);
      $('openingComment').innerHTML = `Máy đi <strong>${step.san}</strong>. Đến lượt bạn!`;
      renderBoard();
    }
  }

  function handleOpeningPracticeMove(fromIdx, toIdx, promoChar, uci) {
    const op = CHESS_DATA.openings[state.openingIdx];
    if (state.openingStep >= op.steps.length) return;
    const expected = op.steps[state.openingStep];
    const fb = $('openingFeedback');
    fb.classList.remove('hidden', 'success', 'error', 'info');

    if (uci.slice(0, 4) === expected.uci) {
      const ms = state.game.makeMove(fromIdx, toIdx, promoChar);
      state.selectedSq = -1;
      state.legalTargets = [];
      state.lastMove = { from: fromIdx, to: toIdx };
      state.hintSquares = null;
      state.openingStep++;
      playMoveSound(ms);
      $('openingComment').innerHTML = `✅ <strong>${expected.san}</strong> — ${expected.comment}`;
      renderBoard();

      if (state.openingStep >= op.steps.length) {
        Sound.success();
        fb.classList.add('success');
        fb.textContent = '🎉 Xuất sắc! Bạn đã thuộc lòng khai cuộc ' + op.name + '!';
      } else {
        setTimeout(() => {
          playOpeningComputerMove();
          if (state.openingStep >= op.steps.length) {
            Sound.success();
            fb.classList.remove('hidden');
            fb.classList.add('success');
            fb.textContent = '🎉 Xuất sắc! Bạn đã hoàn thành bài luyện khai cuộc ' + op.name + '!';
          }
        }, getOpponentReplyDelay());
      }
    } else {
      Sound.error();
      state.selectedSq = -1;
      state.legalTargets = [];
      fb.classList.add('error');
      fb.textContent = `❌ Nước đúng theo sách là ${expected.san}. Thử lại hoặc bấm "💡 Gợi ý" nhé!`;
      renderBoard();
    }
  }

  // ===== MODE 4: PLAY VS STOCKFISH (400 - 3000 ELO) + COACH =====
  function getEloTierName(elo) {
    if (elo < 800) return 'Tập sự';
    if (elo < 1200) return 'Phong trào';
    if (elo < 1600) return 'Câu lạc bộ';
    if (elo < 2000) return 'Chuyên gia';
    if (elo < 2400) return 'Kiện tướng';
    if (elo < 2800) return 'IM / GM';
    return 'Siêu GM';
  }

  function mapEloToStockfish(elo) {
    const clamped = Math.max(400, Math.min(3000, elo));
    // Skill Level 0..20 across 400..3000 Elo
    const skill = Math.max(0, Math.min(20, Math.round(((clamped - 400) / 2600) * 20)));
    let depth = 12;
    let movetime = 700;
    let blunderProb = 0;

    if (clamped <= 600) { depth = 1; movetime = 100; blunderProb = 0.42; }
    else if (clamped <= 800) { depth = 2; movetime = 140; blunderProb = 0.22; }
    else if (clamped <= 1100) { depth = 3; movetime = 200; blunderProb = 0.08; }
    else if (clamped <= 1400) { depth = 5; movetime = 320; }
    else if (clamped <= 1700) { depth = 8; movetime = 480; }
    else if (clamped <= 2000) { depth = 10; movetime = 650; }
    else if (clamped <= 2350) { depth = 12; movetime = 900; }
    else if (clamped <= 2700) { depth = 15; movetime = 1250; }
    else { depth = 18; movetime = 1650; }

    return { skill, depth, movetime, blunderProb };
  }

  const StockfishEngine = (() => {
    let worker = null;
    let ready = false;
    let failed = false;
    let currentJob = null;
    let jobCounter = 0;

    function setStatus(txt) {
      const el = $('sfStatusBadge');
      if (el) el.textContent = txt;
    }

    function ensureWorker() {
      if (failed) return false;
      if (worker) return true;
      try {
        worker = new Worker('stockfish.js');
        worker.onmessage = (e) => {
          const line = String(e.data || '');
          if (line === 'uciok') {
            ready = true;
            setStatus(`Stockfish · ${state.aiElo} Elo`);
            if (currentJob && currentJob.waitingUci) {
              dispatchJob(currentJob);
            }
            return;
          }
          if (!currentJob) return;

          // Parse live centipawn / mate score & principal variation (PV)
          if (line.startsWith('info ') && line.includes(' score ')) {
            const cpMatch = line.match(/score cp (-?\d+)/);
            const mateMatch = line.match(/score mate (-?\d+)/);
            const pvMatch = line.match(/ pv (.+)$/);
            const sign = currentJob.turn === 'w' ? 1 : -1;
            if (cpMatch) {
              currentJob.evalCp = parseInt(cpMatch[1], 10) * sign;
              currentJob.evalMate = null;
            } else if (mateMatch) {
              currentJob.evalMate = parseInt(mateMatch[1], 10) * sign;
              currentJob.evalCp = currentJob.evalMate > 0 ? 10000 : -10000;
            }
            if (pvMatch) {
              currentJob.pv = pvMatch[1].trim().split(/\s+/).slice(0, 4);
            }
          }

          if (line.startsWith('bestmove ')) {
            const uci = line.split(/\s+/)[1];
            const job = currentJob;
            currentJob = null;
            clearTimeout(job.timer);
            setStatus(`Stockfish · ${state.aiElo} Elo`);
            job.resolve({
              uci: uci && uci !== '(none)' ? uci : null,
              evalCp: job.evalCp,
              evalMate: job.evalMate,
              pv: job.pv || []
            });
          }
        };
        worker.onerror = () => {
          failed = true;
          worker = null;
          setStatus('AI nội bộ');
          if (currentJob) {
            const job = currentJob;
            currentJob = null;
            clearTimeout(job.timer);
            job.resolve(null);
          }
        };
        setStatus('Đang tải Stockfish...');
        worker.postMessage('uci');
        return true;
      } catch (_) {
        failed = true;
        setStatus('AI nội bộ');
        return false;
      }
    }

    function dispatchJob(job) {
      job.waitingUci = false;
      worker.postMessage('stop');
      worker.postMessage(`setoption name Skill Level value ${job.skill}`);
      worker.postMessage(`position fen ${job.fen}`);
      worker.postMessage(`go depth ${job.depth} movetime ${job.movetime}`);
    }

    function stop() {
      if (currentJob) {
        clearTimeout(currentJob.timer);
        const old = currentJob;
        currentJob = null;
        old.resolve(null);
      }
      if (worker && ready) {
        try { worker.postMessage('stop'); } catch (_) {}
      }
    }

    function search(fen, turn, { skill, depth, movetime }) {
      return new Promise((resolve) => {
        if (!ensureWorker()) {
          resolve(null);
          return;
        }
        stop();
        const id = ++jobCounter;
        const job = {
          id,
          fen,
          turn,
          skill,
          depth,
          movetime,
          evalCp: null,
          evalMate: null,
          waitingUci: !ready,
          resolve,
          timer: setTimeout(() => {
            if (currentJob && currentJob.id === id) {
              if (worker) { try { worker.postMessage('stop'); } catch (_) {} }
              currentJob = null;
              resolve(null);
            }
          }, movetime + 3500)
        };
        currentJob = job;
        setStatus(`Stockfish đang tính (${state.aiElo} Elo)...`);
        if (ready) dispatchJob(job);
      });
    }

    return { search, stop, ensureWorker };
  })();

  function syncEloUI(rawVal) {
    const elo = Math.max(400, Math.min(3000, Math.round((parseInt(rawVal, 10) || 1500) / 50) * 50));
    state.aiElo = elo;
    const slider = $('aiEloSlider');
    const inp = $('aiEloInput');
    const tier = $('aiEloTier');
    if (slider) slider.value = String(elo);
    if (inp) inp.value = String(elo);
    if (tier) tier.textContent = getEloTierName(elo);
    document.querySelectorAll('#eloPresets .elo-preset-btn').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.elo, 10) === elo);
    });
    const statusBadge = $('sfStatusBadge');
    if (statusBadge && !state.aiThinking) statusBadge.textContent = `Stockfish · ${elo} Elo`;
    if (state.mode === 'play') updatePlayerBars();
  }

  function startNewAIGame() {
    StockfishEngine.stop();
    StockfishEngine.ensureWorker();
    syncEloUI($('aiEloSlider')?.value || state.aiElo);
    state.playerSide = $('playerSide').value;
    state.coachEnabled = $('coachToggle').checked;
    state.flipped = state.playerSide === 'b';
    state.game = new ChessEngine.Game();
    state.selectedSq = -1;
    state.legalTargets = [];
    state.lastMove = null;
    state.hintSquares = null;
    state.aiThinking = false;
    state.prevEval = 0;

    $('evalBarWrap').classList.remove('hidden');
    $('coachCard').classList.toggle('hidden', !state.coachEnabled);
    $('opponentMindBox')?.classList.add('hidden');
    $('coachMessage').textContent = state.playerSide === 'w'
      ? `Đang đấu với Stockfish ${state.aiElo} Elo (${getEloTierName(state.aiElo)}). Sau mỗi nước Stockfish đi, mình sẽ giải mã ý đồ và suy nghĩ của đối thủ ngay tại đây!`
      : `Bạn cầm quân Đen đấu với Stockfish ${state.aiElo} Elo. Đợi Stockfish đi nước đầu tiên để phân tích ý đồ nhé!`;

    updateEvalUI(0, null);
    renderMoveHistory();
    renderBoard();

    if (state.playerSide === 'b') {
      triggerAIMove();
    }
  }

  function handlePlayMove(fromIdx, toIdx, promoChar) {
    const evalBefore = state.game.evaluate();
    const ms = state.game.makeMove(fromIdx, toIdx, promoChar);
    if (!ms) return;

    state.selectedSq = -1;
    state.legalTargets = [];
    state.lastMove = { from: fromIdx, to: toIdx };
    state.hintSquares = null;

    playMoveSound(ms);
    renderMoveHistory();
    renderBoard();

    const status = state.game.getStatus();
    if (status.over) {
      announceGameOver(status);
      return;
    }

    if (state.coachEnabled) {
      const evalAfter = state.game.evaluate();
      const playerSign = state.playerSide === 'w' ? 1 : -1;
      const delta = (evalAfter - evalBefore) * playerSign;
      updateEvalUI(evalAfter, null);

      if (ms.move.castling) {
        $('coachMessage').textContent = 'Nhập thành rất chuẩn! Vua đã an toàn và Xe sẵn sàng tham chiến.';
      } else if (delta <= -220) {
        $('coachMessage').textContent = 'Cẩn thận! Nước vừa rồi có thể làm mất quân hoặc giảm ưu thế. Bạn có thể bấm "Đi lại" để thử nước khác.';
      } else if (ms.capturedPiece) {
        $('coachMessage').textContent = `Bạn vừa ăn quân bằng nước ${ms.san}. Hãy kiểm tra xem quân mình có được bảo vệ chắc chưa.`;
      } else if (state.game.inCheck(state.game.turn)) {
        $('coachMessage').textContent = `Chiếu Vua bằng ${ms.san}! Ép đối phương vào thế bị động.`;
      } else {
        $('coachMessage').textContent = `Nước ${ms.san} ổn định. Đợi Stockfish ${state.aiElo} Elo đáp trả...`;
      }
    }

    triggerAIMove();
  }

  function triggerAIMove() {
    state.aiThinking = true;
    updatePlayerBars();

    const cfg = mapEloToStockfish(state.aiElo);
    const fenNow = state.game.toFEN();
    const turnNow = state.game.turn;
    const startedAt = performance.now();
    // Wait until player's walking sound finishes + ~0.4s clean pause so knocks never overlap
    const minDelayMs = getOpponentReplyDelay();

    const scheduleApply = (fn) => {
      const remaining = Math.max(0, minDelayMs - (performance.now() - startedAt));
      setTimeout(() => {
        if (state.mode !== 'play' || state.game.toFEN() !== fenNow) {
          state.aiThinking = false;
          return;
        }
        state.aiThinking = false;
        fn();
      }, remaining);
    };

    // For very low Elo (400-800), occasional human-like inaccuracy
    if (cfg.blunderProb > 0 && Math.random() < cfg.blunderProb) {
      scheduleApply(() => {
        const fallback = state.game.getBestMove(1, 240);
        if (!fallback || !fallback.move) { renderBoard(); return; }
        const m = fallback.move;
        const promo = m.promotion ? m.promotion.toLowerCase() : 'q';
        applyAIMoveResult(ChessEngine.idxToSq(m.from) + ChessEngine.idxToSq(m.to) + promo, state.game.evaluate(), null);
      });
      return;
    }

    StockfishEngine.search(fenNow, turnNow, cfg).then((res) => {
      if (state.mode !== 'play' || state.game.toFEN() !== fenNow) {
        state.aiThinking = false;
        return;
      }

      if (res && res.uci) {
        scheduleApply(() => applyAIMoveResult(res.uci, res.evalCp, res.evalMate, res.pv || []));
        return;
      }

      // Graceful fallback to local ChessEngine if worker unavailable
      scheduleApply(() => {
        const fallback = state.game.getBestMove(state.aiElo >= 1800 ? 3 : 2, state.aiElo < 1200 ? 80 : 0);
        if (fallback && fallback.move) {
          const m = fallback.move;
          const promo = m.promotion ? m.promotion.toLowerCase() : 'q';
          applyAIMoveResult(ChessEngine.idxToSq(m.from) + ChessEngine.idxToSq(m.to) + promo, state.game.evaluate(), null);
        } else {
          renderBoard();
        }
      });
    });
  }

  const PIECE_NAMES_VI = { p: 'Tốt', n: 'Mã', b: 'Tượng', r: 'Xe', q: 'Hậu', k: 'Vua' };

  function analyzeOpponentMind(ms, pv = [], evalMate = null) {
    const mindBox = $('opponentMindBox');
    if (!mindBox || !state.coachEnabled) return;

    const aiColor = state.playerSide === 'w' ? 'b' : 'w';
    const playerColor = state.playerSide;
    const m = ms.move;
    const pType = m.piece.toLowerCase();
    const pName = PIECE_NAMES_VI[pType] || 'quân';
    const fromSq = ChessEngine.idxToSq(m.from);
    const toSq = ChessEngine.idxToSq(m.to);
    const toRow = Math.floor(m.to / 8);
    const toCol = m.to % 8;
    const isCenter = (toRow === 3 || toRow === 4) && (toCol === 3 || toCol === 4);
    const isExtCenter = toRow >= 2 && toRow <= 5 && toCol >= 2 && toCol <= 5;

    // 1. Scan what player pieces the moved AI piece NOW directly attacks
    const cloneForScan = state.game.clone();
    cloneForScan.turn = aiColor;
    const aiFollowUps = cloneForScan.generatePseudoMoves(aiColor).filter(x => x.from === m.to && x.captured);
    const attackedTargets = [];
    const seenSq = new Set();
    for (const att of aiFollowUps) {
      if (seenSq.has(att.to)) continue;
      seenSq.add(att.to);
      const tChar = state.game.board[att.to];
      if (!tChar || ChessEngine.pieceColor(tChar) !== playerColor) continue;
      const tType = tChar.toLowerCase();
      const defended = state.game.isSquareAttacked(att.to, playerColor);
      const val = ChessEngine.PIECE_VALUES[tType] || 100;
      const myVal = ChessEngine.PIECE_VALUES[pType] || 100;
      attackedTargets.push({
        sq: ChessEngine.idxToSq(att.to),
        name: `${PIECE_NAMES_VI[tType]} ${ChessEngine.idxToSq(att.to)}`,
        defended,
        higherValue: val > myVal,
        val
      });
    }
    attackedTargets.sort((a, b) => (a.defended === b.defended ? b.val - a.val : a.defended ? 1 : -1));

    // Also check if ANY player piece is now hanging (attacked by AI & undefended)
    const hangingPieces = [];
    for (let sq = 0; sq < 64; sq++) {
      const ch = state.game.board[sq];
      if (!ch || ChessEngine.pieceColor(ch) !== playerColor || ch.toLowerCase() === 'k') continue;
      if (state.game.isSquareAttacked(sq, aiColor) && !state.game.isSquareAttacked(sq, playerColor)) {
        hangingPieces.push({
          name: `${PIECE_NAMES_VI[ch.toLowerCase()]} ${ChessEngine.idxToSq(sq)}`,
          val: ChessEngine.PIECE_VALUES[ch.toLowerCase()] || 100
        });
      }
    }
    hangingPieces.sort((a, b) => b.val - a.val);

    // Build Part 1: Intent (Ý đồ nước đi)
    const intents = [];
    if (m.castling) {
      intents.push(`Nhập thành (${ms.san}) để đưa Vua vào vị trí an toàn và kết nối Xe ra tham chiến.`);
    } else if (state.game.inCheck(playerColor)) {
      intents.push(`Chiếu Vua bạn bằng ${ms.san} nhằm cướp nhịp (tempo), buộc bạn phải xử lý chiếu ngay.`);
    } else if (ms.capturedPiece) {
      const capName = PIECE_NAMES_VI[ms.capturedPiece.toLowerCase()] || 'quân';
      intents.push(`Ăn ${capName} ở ${toSq} (${ms.san}) để giành ưu thế vật chất hoặc phá bỏ quân bảo vệ của bạn.`);
    }

    if (attackedTargets.length >= 2) {
      const names = attackedTargets.slice(0, 2).map(t => t.name).join(' và ');
      intents.push(`Tạo đòn tấn công đôi bằng ${pName} ${toSq}, cùng lúc nhắm vào ${names}!`);
    } else if (attackedTargets.length === 1) {
      const t = attackedTargets[0];
      intents.push(`Đưa ${pName} tới ${toSq} để trực tiếp uy hiếp ${t.name}${!t.defended ? ' (đang chưa có quân bảo vệ!)' : t.higherValue ? ' (quân giá trị cao hơn!)' : ''}.`);
    }

    if (intents.length === 0) {
      const fromRow = Math.floor(m.from / 8);
      const backRank = aiColor === 'b' ? 0 : 7;
      if ((pType === 'n' || pType === 'b') && fromRow === backRank) {
        intents.push(`Phát triển ${pName} từ ${fromSq} ra ${toSq} để kiểm soát ${isExtCenter ? 'khu vực trung tâm' : 'đường chéo/cánh'} và chuẩn bị nhập thành.`);
      } else if (pType === 'p' && isCenter) {
        intents.push(`Đẩy Tốt ${toSq} tranh giành trực tiếp 4 ô trung tâm và mở đường cho Tượng/Hậu.`);
      } else if (pType === 'p') {
        const wing = toCol <= 2 ? 'cánh Hậu' : toCol >= 5 ? 'cánh Vua' : 'trung tâm';
        intents.push(`Đẩy Tốt ${toSq} mở rộng không gian bên ${wing} hoặc chuẩn bị cấu trúc Tốt dài hạn.`);
      } else if (pType === 'r') {
        const targetRank = aiColor === 'b' ? 6 : 1;
        if (toRow === targetRank) intents.push(`Xâm nhập hàng Tốt gốc (${toSq}) bằng Xe để uy hiếp hàng Tốt và cắt Vua bạn.`);
        else intents.push(`Điều Xe ra cột ${toSq[0]} nhằm tranh giành cột mở và hỗ trợ đẩy Tốt.`);
      } else if (pType === 'q') {
        intents.push(`Kích hoạt Hậu tại ${toSq} để gia tăng áp lực lên các ô yếu và tìm đòn phối hợp.`);
      } else {
        intents.push(`Cải thiện vị trí ${pName} từ ${fromSq} sang ${toSq} để chuẩn bị kế hoạch tiếp theo.`);
      }
    }

    // Build Part 2: Opponent Thinking / PV (Đối thủ đang tính gì)
    let thinking = '';
    if (typeof evalMate === 'number' && ((aiColor === 'w' && evalMate > 0) || (aiColor === 'b' && evalMate < 0))) {
      thinking = `Stockfish nhìn thấy đòn chiếu hết bắt buộc trong ${Math.abs(evalMate)} nước! Họ đang dồn toàn lực vào thành Vua của bạn.`;
    } else if (pv && pv.length >= 2) {
      // Convert PV[1] (expected player reply) and PV[2] (AI's planned follow-up) to SAN
      const sim = state.game.clone();
      const playerExpected = sim.makeMoveUCI(pv[1]);
      const aiNext = playerExpected && pv[2] ? sim.makeMoveUCI(pv[2]) : null;
      if (playerExpected && aiNext) {
        thinking = `Stockfish dự đoán bạn sẽ đáp trả ${playerExpected.san}, sau đó họ tính đi tiếp ${aiNext.san} để duy trì áp lực.`;
      } else if (playerExpected) {
        thinking = `Stockfish đang chờ xem bạn có đi nước phòng thủ/đáp trả ${playerExpected.san} hay không.`;
      }
    }
    if (!thinking) {
      if (hangingPieces.length > 0) {
        thinking = `Nếu bạn bỏ qua, nước sau đối thủ sẵn sàng ăn miễn phí ${hangingPieces[0].name} của bạn!`;
      } else {
        thinking = `Đối thủ đang củng cố thế trận chắc chắn, chờ bạn lộ sơ hở chiến thuật hoặc điểm yếu cấu trúc Tốt.`;
      }
    }

    // Build Part 3: Prophylactic Advice (Tư duy đối phó cho bạn)
    let advice = '';
    if (state.game.inCheck(playerColor)) {
      advice = 'Vua bạn đang bị chiếu! Kiểm tra đủ 3 cách đỡ: Ăn quân chiếu → Chắn chiếu → Chạy Vua (ưu tiên cách giữ được nhịp phát triển).';
    } else if (hangingPieces.length > 0) {
      advice = `Cảnh báo quân treo: ${hangingPieces[0].name} đang bị uy hiếp mà chưa có quân giữ. Hãy chạy, bảo vệ hoặc tìm nước phản công mạnh hơn!`;
    } else if (attackedTargets.some(t => t.higherValue)) {
      const hv = attackedTargets.find(t => t.higherValue);
      advice = `${hv.name} đang bị quân nhẹ hơn tấn công — đừng để mất chất hoặc mất quân lớn!`;
    } else if (state.game.history.length <= 10) {
      advice = 'Hỏi lại theo quy trình 1500+: Nước vừa rồi có tạo đe doạ thật không? Nếu không, hãy phát triển tiếp quân nhẹ, chiếm trung tâm và sớm nhập thành.';
    } else {
      advice = 'Không có đe doạ trực tiếp — hãy hỏi: "Quân xấu nhất của mình đang ở đâu?" hoặc kiểm tra các nước Chiếu – Ăn quân – Đe doạ (CCT) trước khi đi.';
    }

    $('coachMessage').textContent = `Stockfish (${state.aiElo} Elo) vừa đi ${ms.san}:`;
    $('mindIntent').textContent = intents.join(' ');
    $('mindThinking').textContent = thinking;
    $('mindAdvice').textContent = advice;
    mindBox.classList.remove('hidden');
  }

  function applyAIMoveResult(uci, evalCp, evalMate, pv = []) {
    const ms = state.game.makeMoveUCI(uci);
    if (!ms) {
      renderBoard();
      return;
    }
    state.lastMove = { from: ms.move.from, to: ms.move.to };
    playMoveSound(ms);
    updateEvalUI(typeof evalCp === 'number' ? evalCp : state.game.evaluate(), evalMate);
    renderMoveHistory();
    renderBoard();

    const status = state.game.getStatus();
    if (status.over) {
      announceGameOver(status);
    } else if (state.coachEnabled) {
      analyzeOpponentMind(ms, pv, evalMate);
    }
  }

  function announceGameOver(status) {
    let msg = '';
    if (status.reason === 'checkmate') {
      const won = status.winner === state.playerSide;
      if (won) Sound.success(); else Sound.error();
      msg = won
        ? `Chúc mừng! Bạn đã đánh bại Stockfish ${state.aiElo} Elo!`
        : `Stockfish ${state.aiElo} Elo đã chiếu hết bạn. Bấm "Bắt đầu ván mới" hoặc hạ nhẹ Elo để phục thù nhé.`;
    } else {
      msg = 'Ván cờ kết thúc với tỉ số hoà!';
    }
    $('coachCard').classList.remove('hidden');
    $('coachMessage').textContent = msg;
  }

  function updateEvalUI(cp, mateIn = null) {
    if (typeof mateIn === 'number' && mateIn !== 0) {
      const isWhiteMate = mateIn > 0;
      $('evalBarFill').style.height = isWhiteMate ? '98%' : '2%';
      const tag = (isWhiteMate ? 'M' : '-M') + Math.abs(mateIn);
      $('evalScore').textContent = tag;
      $('coachEval').textContent = isWhiteMate ? `Trắng chiếu hết (${tag})` : `Đen chiếu hết (${tag})`;
      return;
    }
    const pawns = (cp / 100).toFixed(1);
    const sign = cp > 0 ? '+' : '';
    const clamped = Math.max(-800, Math.min(800, cp));
    const pct = 50 + (clamped / 800) * 45;
    $('evalBarFill').style.height = pct + '%';
    $('evalScore').textContent = sign + pawns;

    let label = `Cân bằng (${sign}${pawns})`;
    if (cp >= 150) label = `Trắng ưu thế (${sign}${pawns})`;
    else if (cp <= -150) label = `Đen ưu thế (${pawns})`;
    $('coachEval').textContent = label;
  }

  function renderMoveHistory() {
    const el = $('moveHistory');
    if (state.game.history.length === 0) {
      el.innerHTML = '<span class="empty-history">Chưa có nước đi nào.</span>';
      return;
    }
    el.innerHTML = '';
    for (let i = 0; i < state.game.history.length; i += 2) {
      const pair = document.createElement('span');
      pair.className = 'move-pair';
      const wSan = state.game.history[i]?.san || '';
      const bSan = state.game.history[i + 1]?.san || '';
      pair.innerHTML = `<span class="m-num">${Math.floor(i / 2) + 1}.</span>${wSan} ${bSan}`;
      el.appendChild(pair);
    }
    el.scrollTop = el.scrollHeight;
  }

  // ===== Global Hint / Undo / Reset / Flip =====
  function showHint() {
    if (state.mode === 'lessons') {
      const lesson = CHESS_DATA.lessons[state.lessonIdx];
      const drills = getDrillsForLesson(lesson);
      const drill = drills[state.lessonDrillIdx];
      const uci = drill.isLichess ? drill.solution[state.lessonDrillStep] : drill.goalMoves[0];
      if (uci) {
        state.hintSquares = { from: ChessEngine.sqToIdx(uci.slice(0, 2)), to: ChessEngine.sqToIdx(uci.slice(2, 4)) };
        renderBoard();
      }
    } else if (state.mode === 'video') {
      const ep = VIDEO_SERIES[state.videoEpIdx];
      const cur = ep && ep.scenes[state.videoSceneIdx];
      if (cur && cur.quiz && cur.quiz.goalMoves[0]) {
        const uci = cur.quiz.goalMoves[0];
        state.hintSquares = { from: ChessEngine.sqToIdx(uci.slice(0, 2)), to: ChessEngine.sqToIdx(uci.slice(2, 4)) };
        renderBoard();
      }
    } else if (state.mode === 'puzzles') {
      const puz = CHESS_DATA.puzzles[state.puzzleIdx];
      $('puzzleHintBox').textContent = '💡 Gợi ý: ' + puz.hint;
      $('puzzleHintBox').classList.remove('hidden');
      const uci = puz.solution[state.puzzleStep];
      if (uci) {
        state.hintSquares = { from: ChessEngine.sqToIdx(uci.slice(0, 2)), to: -1 };
        renderBoard();
      }
    } else if (state.mode === 'openings') {
      if (state.openingPractice) {
        const op = CHESS_DATA.openings[state.openingIdx];
        const step = op.steps[state.openingStep];
        if (step) {
          state.hintSquares = { from: ChessEngine.sqToIdx(step.uci.slice(0, 2)), to: ChessEngine.sqToIdx(step.uci.slice(2, 4)) };
          renderBoard();
        }
      }
    } else if (state.mode === 'play') {
      if (state.aiThinking || state.game.turn !== state.playerSide) return;
      const fenNow = state.game.toFEN();
      $('coachCard').classList.remove('hidden');
      $('coachMessage').textContent = 'Huấn luyện viên Stockfish đang phân tích nước đi tốt nhất...';
      StockfishEngine.search(fenNow, state.game.turn, { skill: 20, depth: 12, movetime: 600 }).then((res) => {
        if (state.mode !== 'play' || state.game.toFEN() !== fenNow) return;
        let fromIdx = -1, toIdx = -1, san = '';
        if (res && res.uci) {
          fromIdx = ChessEngine.sqToIdx(res.uci.slice(0, 2));
          toIdx = ChessEngine.sqToIdx(res.uci.slice(2, 4));
          const m = state.game.generateLegalMoves(state.game.turn).find(x => x.from === fromIdx && x.to === toIdx);
          if (m) san = state.game.moveToSAN(m);
        } else {
          const best = state.game.getBestMove(2, 0);
          if (best && best.move) {
            fromIdx = best.move.from;
            toIdx = best.move.to;
            san = state.game.moveToSAN(best.move);
          }
        }
        if (fromIdx >= 0 && toIdx >= 0) {
          state.hintSquares = { from: fromIdx, to: toIdx };
          $('coachMessage').textContent = `Gợi ý từ Stockfish: ${san || (ChessEngine.idxToSq(fromIdx) + '→' + ChessEngine.idxToSq(toIdx))} (${ChessEngine.idxToSq(fromIdx)} → ${ChessEngine.idxToSq(toIdx)}) là nước mạnh nhất!`;
          renderBoard();
        }
      });
    }
  }

  function handleUndo() {
    if (state.aiThinking) return;
    state.hintSquares = null;
    state.selectedSq = -1;
    state.legalTargets = [];

    if (state.mode === 'play') {
      // Undo AI move + player move if possible
      if (state.game.history.length >= 2 && state.game.turn === state.playerSide) {
        state.game.undo();
        state.game.undo();
      } else if (state.game.history.length >= 1) {
        state.game.undo();
      }
      const last = state.game.history[state.game.history.length - 1];
      state.lastMove = last ? { from: last.move.from, to: last.move.to } : null;
      updateEvalUI(state.game.evaluate());
      renderMoveHistory();
      renderBoard();
    } else if (state.mode === 'lessons') {
      loadLesson(state.lessonIdx);
    } else if (state.mode === 'puzzles') {
      loadPuzzle(state.puzzleIdx);
    } else if (state.mode === 'openings' && !state.openingPractice) {
      syncOpeningBoardToStep(state.openingStep - 1);
    }
  }

  function handleReset() {
    if (state.mode === 'lessons') loadLesson(state.lessonIdx);
    else if (state.mode === 'video') loadVideoEpisode(state.videoEpIdx, false);
    else if (state.mode === 'puzzles') loadPuzzle(state.puzzleIdx);
    else if (state.mode === 'openings') loadOpening(state.openingIdx);
    else if (state.mode === 'play') startNewAIGame();
  }

  // ===== Mode Switching =====
  function switchMode(mode) {
    StockfishEngine.stop();
    state.aiThinking = false;
    if (state.mode === 'video' && mode !== 'video') {
      stopVideoSpeech();
      state.videoPlaying = false;
      state.videoArrows = [];
      state.videoHighlights = [];
    }
    state.mode = mode;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.panel-view').forEach(v => v.classList.add('hidden'));
    $('panel-' + mode).classList.remove('hidden');

    $('evalBarWrap').classList.toggle('hidden', mode !== 'play');

    if (mode === 'lessons') loadLesson(state.lessonIdx);
    else if (mode === 'video') loadVideoEpisode(state.videoEpIdx, false);
    else if (mode === 'puzzles') loadPuzzle(state.puzzleIdx);
    else if (mode === 'openings') loadOpening(state.openingIdx);
    else if (mode === 'play') startNewAIGame();
  }

  // ===== Event Bindings =====
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
  });

  $('btnFlip').addEventListener('click', () => { state.flipped = !state.flipped; renderBoard(); });
  $('btnUndo').addEventListener('click', handleUndo);
  $('btnHint').addEventListener('click', showHint);
  $('btnReset').addEventListener('click', handleReset);

  const UI_THEME_KEY = 'hoc_vien_co_vua_ui_theme_v1';
  const MOON_ICO = '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SUN_ICO = '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';

  function applyUITheme(theme) {
    document.documentElement.dataset.theme = theme;
    const btn = $('btnDarkMode');
    if (btn) {
      btn.innerHTML = theme === 'dark' ? SUN_ICO : MOON_ICO;
      btn.title = theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối';
    }
    try { localStorage.setItem(UI_THEME_KEY, theme); } catch (_) {}
    if (currentPin && accounts[currentPin]) {
      accounts[currentPin].uiTheme = theme;
      saveAccountsStore();
    }
  }

  try {
    const savedTheme = localStorage.getItem(UI_THEME_KEY) || 'light';
    applyUITheme(savedTheme);
  } catch (_) {}

  const darkBtn = $('btnDarkMode');
  if (darkBtn) {
    darkBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyUITheme(next);
    });
  }

  $('btnSound').addEventListener('click', () => {
    const on = Sound.toggle();
    $('btnSound').style.opacity = on ? '1' : '0.45';
    $('btnSound').title = on ? 'Tắt âm thanh' : 'Bật âm thanh';
  });

  $('btnTheme').addEventListener('click', () => {
    boardContainer.classList.remove(state.boardThemes[state.themeIdx]);
    state.themeIdx = (state.themeIdx + 1) % state.boardThemes.length;
    boardContainer.classList.add(state.boardThemes[state.themeIdx]);
    if (currentPin && accounts[currentPin]) {
      accounts[currentPin].boardThemeIdx = state.themeIdx;
      saveAccountsStore();
    }
  });

  // Video Series controls
  $('vidPlayPause').addEventListener('click', () => {
    if (state.videoWaitingQuiz) return;
    if (state.videoPlaying) {
      state.videoPlaying = false;
      stopVideoSpeech();
      updateVideoPlayUI();
    } else {
      const ep = VIDEO_SERIES[state.videoEpIdx];
      const nextStart = state.videoSceneIdx >= ep.scenes.length - 1 ? 0 : state.videoSceneIdx;
      goToVideoScene(nextStart, true);
    }
  });
  $('vidPrev').addEventListener('click', () => goToVideoScene(state.videoSceneIdx - 1, false));
  $('vidNext').addEventListener('click', () => goToVideoScene(state.videoSceneIdx + 1, false));
  $('btnVideoQuizSkip').addEventListener('click', () => {
    state.videoWaitingQuiz = false;
    goToVideoScene(state.videoSceneIdx + 1, true);
  });
  $('vidVoiceToggle').addEventListener('change', (e) => {
    state.videoVoice = e.target.checked;
    if (!state.videoVoice) stopVideoSpeech();
  });
  $('vidSpeed').addEventListener('change', (e) => {
    state.videoSpeed = parseFloat(e.target.value) || 1;
  });

  // Lessons buttons
  document.querySelectorAll('#lessonFilter .filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      state.lessonFilter = pill.dataset.filter;
      document.querySelectorAll('#lessonFilter .filter-pill').forEach(p => p.classList.toggle('active', p === pill));
      const indices = getFilteredLessonIndices();
      if (indices.length > 0 && !indices.includes(state.lessonIdx)) {
        loadLesson(indices[0]);
      } else {
        renderLessonList();
      }
    });
  });

  // ===== Lesson Read-Aloud (Microsoft Neural MP3 Audio + Fallback TTS) =====
  let lessonSpeaking = false;
  let lessonAudio = null;

  function updateLessonSpeakBtn() {
    const btn = $('btnLessonSpeak');
    const lbl = $('lessonSpeakLabel');
    if (!btn || !lbl) return;
    btn.classList.toggle('speaking', lessonSpeaking);
    lbl.textContent = lessonSpeaking ? 'Dừng đọc' : 'Nghe bài giảng';
  }

  function stopLessonSpeech() {
    if (lessonAudio) {
      try {
        lessonAudio.pause();
        lessonAudio.currentTime = 0;
      } catch (_) {}
      lessonAudio = null;
    }
    if (lessonSpeaking && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    lessonSpeaking = false;
    updateLessonSpeakBtn();
  }

  function speakLessonFallbackTTS(lesson) {
    if (!('speechSynthesis' in window)) {
      lessonSpeaking = false;
      updateLessonSpeakBtn();
      return;
    }
    const parts = [
      lesson.title.replace(/^\d+\.\s*/, 'Bài ' + (state.lessonIdx + 1) + ': '),
      lesson.summary
    ];
    if (lesson.mistake1500) parts.push('Lỗi đánh cảm tính hay gặp ở 1500: ' + lesson.mistake1500);
    if (lesson.theory && lesson.theory.length) parts.push('Phân tích cốt lõi: ' + lesson.theory.join('. '));
    if (lesson.checklist) parts.push('Quy trình áp dụng thực chiến: ' + lesson.checklist);
    if (lesson.task) parts.push(lesson.task);

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(parts.join('. '));
    utter.lang = 'vi-VN';
    utter.rate = 0.98;
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('vi'));
    if (viVoice) utter.voice = viVoice;
    utter.onend = () => { lessonSpeaking = false; updateLessonSpeakBtn(); };
    utter.onerror = () => { lessonSpeaking = false; updateLessonSpeakBtn(); };
    window.speechSynthesis.speak(utter);
  }

  function speakCurrentLesson() {
    if (lessonSpeaking) {
      stopLessonSpeech();
      return;
    }

    const lesson = CHESS_DATA.lessons[state.lessonIdx];
    if (!lesson) return;

    lessonSpeaking = true;
    updateLessonSpeakBtn();

    const audio = new Audio(`audio/${lesson.id}.mp3`);
    lessonAudio = audio;

    audio.addEventListener('ended', () => {
      if (lessonAudio === audio) {
        lessonAudio = null;
        lessonSpeaking = false;
        updateLessonSpeakBtn();
      }
    });

    audio.addEventListener('error', () => {
      if (lessonAudio === audio) {
        lessonAudio = null;
        speakLessonFallbackTTS(lesson);
      }
    });

    audio.play().catch(() => {
      if (lessonAudio === audio) {
        lessonAudio = null;
        speakLessonFallbackTTS(lesson);
      }
    });
  }

  $('btnLessonSpeak')?.addEventListener('click', speakCurrentLesson);

  $('btnLessonReset').addEventListener('click', () => loadLessonDrill(state.lessonDrillIdx));
  $('btnLessonNext').addEventListener('click', () => {
    const indices = getFilteredLessonIndices();
    const pos = indices.indexOf(state.lessonIdx);
    const nextIdx = indices[(pos + 1) % indices.length];
    loadLesson(nextIdx);
  });

  // Puzzles buttons & filters
  document.querySelectorAll('#puzzleBracketFilter .filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      state.puzzleBracket = pill.dataset.bracket;
      document.querySelectorAll('#puzzleBracketFilter .filter-pill').forEach(p => p.classList.toggle('active', p === pill));
      const indices = getFilteredPuzzleIndices();
      if (indices.length > 0) loadPuzzle(indices[0]);
      else renderPuzzleGrid();
    });
  });

  $('puzzleThemeFilter').addEventListener('change', (e) => {
    state.puzzleThemeFilter = e.target.value;
    const indices = getFilteredPuzzleIndices();
    if (indices.length > 0) loadPuzzle(indices[0]);
    else renderPuzzleGrid();
  });

  $('btnPuzzleRandom').addEventListener('click', () => {
    const indices = getFilteredPuzzleIndices();
    if (indices.length === 0) return;
    const pick = indices[Math.floor(Math.random() * indices.length)];
    loadPuzzle(pick);
  });

  $('btnFetchMorePuzzles').addEventListener('click', fetchMoreLichessPuzzles);

  $('btnPuzzleHint').addEventListener('click', showHint);
  $('btnPuzzleSolution').addEventListener('click', () => {
    const puz = CHESS_DATA.puzzles[state.puzzleIdx];
    const uci = puz.solution[state.puzzleStep];
    if (!uci) return;
    state.hintSquares = { from: ChessEngine.sqToIdx(uci.slice(0, 2)), to: ChessEngine.sqToIdx(uci.slice(2, 4)) };
    $('puzzleHintBox').textContent = `👁️ Đáp án: Đi từ ${uci.slice(0, 2)} sang ${uci.slice(2, 4)}. (${puz.explanation})`;
    $('puzzleHintBox').classList.remove('hidden');
    renderBoard();
  });
  $('btnPuzzleNext').addEventListener('click', () => {
    const indices = getFilteredPuzzleIndices();
    if (indices.length === 0) return;
    const pos = indices.indexOf(state.puzzleIdx);
    const nextIdx = indices[(pos + 1) % indices.length];
    loadPuzzle(nextIdx);
  });

  // Openings buttons
  $('btnOpeningPractice').addEventListener('click', toggleOpeningPractice);
  $('opFirst').addEventListener('click', () => { Sound.move(); syncOpeningBoardToStep(0); });
  $('opPrev').addEventListener('click', () => { Sound.move(); syncOpeningBoardToStep(state.openingStep - 1); });
  $('opNext').addEventListener('click', () => { Sound.move(); syncOpeningBoardToStep(state.openingStep + 1); });
  $('opLast').addEventListener('click', () => {
    Sound.move();
    syncOpeningBoardToStep(CHESS_DATA.openings[state.openingIdx].steps.length);
  });

  // Play vs Stockfish controls
  $('aiEloSlider')?.addEventListener('input', (e) => syncEloUI(e.target.value));
  $('aiEloInput')?.addEventListener('change', (e) => syncEloUI(e.target.value));
  document.querySelectorAll('#eloPresets .elo-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => syncEloUI(btn.dataset.elo));
  });
  $('btnNewGame').addEventListener('click', startNewAIGame);
  $('coachToggle').addEventListener('change', (e) => {
    state.coachEnabled = e.target.checked;
    $('coachCard').classList.toggle('hidden', !state.coachEnabled);
  });

  // ===== 4-Digit PIN Account UI & Interactions =====
  let pinVisible = false;

  function wirePinGroup(containerId, onComplete) {
    const container = $(containerId);
    if (!container) return;
    const inputs = Array.from(container.querySelectorAll('.pin-digit'));

    inputs.forEach((inp, idx) => {
      inp.addEventListener('input', (e) => {
        const digit = inp.value.replace(/\D/g, '').slice(-1);
        inp.value = digit;
        if (digit && idx < inputs.length - 1) {
          inputs[idx + 1].focus();
        }
        const code = inputs.map(i => i.value).join('');
        if (code.length === 4 && onComplete) {
          onComplete(code);
        }
      });

      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !inp.value && idx > 0) {
          inputs[idx - 1].focus();
          inputs[idx - 1].value = '';
        } else if (e.key === 'Enter') {
          const code = inputs.map(i => i.value).join('');
          if (onComplete) onComplete(code);
        }
      });

      inp.addEventListener('paste', (e) => {
        const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 4);
        if (!pasted) return;
        e.preventDefault();
        inputs.forEach((box, i) => { box.value = pasted[i] || ''; });
        const lastIdx = Math.min(pasted.length, 3);
        inputs[lastIdx].focus();
        if (pasted.length === 4 && onComplete) onComplete(pasted);
      });
    });
  }

  function getPinCode(containerId) {
    const container = $(containerId);
    if (!container) return '';
    return Array.from(container.querySelectorAll('.pin-digit')).map(i => i.value.replace(/\D/g, '')).join('');
  }

  function setPinCode(containerId, code = '') {
    const container = $(containerId);
    if (!container) return;
    const inputs = Array.from(container.querySelectorAll('.pin-digit'));
    inputs.forEach((inp, i) => { inp.value = code[i] || ''; });
  }

  function focusFirstPin(containerId) {
    const first = $(containerId)?.querySelector('.pin-digit');
    if (first) setTimeout(() => first.focus(), 30);
  }

  function setAuthTab(tabName) {
    document.querySelectorAll('.auth-tab').forEach(b => {
      const active = b.dataset.authTab === tabName;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    $('authLoginPane').classList.toggle('hidden', tabName !== 'login');
    $('authRegisterPane').classList.toggle('hidden', tabName !== 'register');
    $('loginError').classList.add('hidden');
    $('regError').classList.add('hidden');
    if (tabName === 'login') focusFirstPin('loginPinInputs');
    else setTimeout(() => $('regName')?.focus(), 30);
  }

  function updateAccountUI() {
    const pill = $('btnAccount');
    const label = $('accountLabel');
    if (!pill || !label) return;
    if (currentPin && accounts[currentPin]) {
      const acc = accounts[currentPin];
      label.textContent = acc.name;
      pill.classList.add('logged-in');
      pill.title = `Tài khoản ${acc.name} (${acc.elo} Elo) — Bấm để xem hoặc đổi mã 4 số`;
    } else {
      label.textContent = 'Đăng nhập';
      pill.classList.remove('logged-in');
      pill.title = 'Đăng nhập hoặc tạo mã 4 số';
    }
  }

  function applyAccountState(pin) {
    currentPin = pin;
    const acc = accounts[pin];
    const p = acc.progress || {};
    progress = {
      lessons: { ...(p.lessons || {}) },
      puzzles: { ...(p.puzzles || {}) },
      videos: { ...(p.videos || {}) }
    };
    saveAccountsStore();

    if (acc.uiTheme) applyUITheme(acc.uiTheme);
    if (typeof acc.boardThemeIdx === 'number' && state.boardThemes[acc.boardThemeIdx]) {
      boardContainer.classList.remove(state.boardThemes[state.themeIdx]);
      state.themeIdx = acc.boardThemeIdx;
      boardContainer.classList.add(state.boardThemes[state.themeIdx]);
    }

    updateAccountUI();
    updateGlobalProgress();
    if (state.mode === 'lessons') renderLessonList();
    else if (state.mode === 'puzzles') renderPuzzleGrid();
    else if (state.mode === 'video') renderVideoEpisodeList();
  }

  function openAuthModal(forceGuestTab = null) {
    const modal = $('authModal');
    if (!modal) return;
    pinVisible = false;
    $('loginError').classList.add('hidden');
    $('regError').classList.add('hidden');
    setPinCode('loginPinInputs', '');
    setPinCode('regPinInputs', '');

    if (currentPin && accounts[currentPin] && !forceGuestTab) {
      const acc = accounts[currentPin];
      const doneCount = Object.keys(progress.lessons).length + Object.keys(progress.puzzles).length;
      $('authModalTitle').textContent = 'Hồ sơ của bạn';
      $('authGuestView').classList.add('hidden');
      $('authProfileView').classList.remove('hidden');
      $('profileInitial').textContent = (acc.name || 'K').trim().charAt(0).toUpperCase();
      $('profileName').textContent = acc.name;
      $('profileMeta').textContent = `${acc.elo} Elo · Đã hoàn thành ${doneCount} bài`;
      $('profilePinText').textContent = '••••';
      $('btnTogglePinVis').textContent = 'Hiện';
    } else {
      $('authModalTitle').textContent = 'Tài khoản bằng mã 4 số';
      $('authProfileView').classList.add('hidden');
      $('authGuestView').classList.remove('hidden');
      const defaultTab = forceGuestTab || (Object.keys(accounts).length > 0 ? 'login' : 'register');
      setAuthTab(defaultTab);
    }

    modal.classList.remove('hidden');
  }

  function closeAuthModal() {
    $('authModal')?.classList.add('hidden');
  }

  function submitPinLogin(codeOverride) {
    const code = codeOverride || getPinCode('loginPinInputs');
    const errEl = $('loginError');
    if (!/^\d{4}$/.test(code)) {
      errEl.textContent = 'Vui lòng nhập đủ 4 chữ số.';
      errEl.classList.remove('hidden');
      return;
    }
    if (!accounts[code]) {
      Sound.error();
      errEl.textContent = `Chưa có tài khoản với mã ${code}. Hãy kiểm tra lại hoặc chuyển sang tab "Tạo mã 4 số mới".`;
      errEl.classList.remove('hidden');
      setPinCode('loginPinInputs', '');
      focusFirstPin('loginPinInputs');
      return;
    }
    Sound.success();
    applyAccountState(code);
    closeAuthModal();
  }

  function submitPinRegister() {
    const code = getPinCode('regPinInputs');
    const errEl = $('regError');
    if (!/^\d{4}$/.test(code)) {
      errEl.textContent = 'Mã số bắt buộc phải gồm đúng 4 chữ số (0–9).';
      errEl.classList.remove('hidden');
      return;
    }
    if (accounts[code]) {
      Sound.error();
      errEl.textContent = `Mã ${code} đã được dùng cho tài khoản "${accounts[code].name}". Hãy chọn mã khác hoặc đăng nhập.`;
      errEl.classList.remove('hidden');
      return;
    }

    const rawName = ($('regName')?.value || '').trim();
    const name = rawName || `Kỳ thủ #${code}`;
    const elo = parseInt($('regElo')?.value || '1500', 10) || 1500;

    // Migrate guest progress only if currently not logged in
    const initialProgress = !currentPin
      ? { lessons: { ...progress.lessons }, puzzles: { ...progress.puzzles }, videos: { ...progress.videos } }
      : { lessons: {}, puzzles: {}, videos: {} };

    accounts[code] = {
      pin: code,
      name,
      elo,
      createdAt: Date.now(),
      uiTheme: document.documentElement.dataset.theme || 'light',
      boardThemeIdx: state.themeIdx,
      progress: initialProgress
    };

    Sound.success();
    applyAccountState(code);
    closeAuthModal();
  }

  wirePinGroup('loginPinInputs', (code) => {
    if (code.length === 4) submitPinLogin(code);
  });
  wirePinGroup('regPinInputs', null);

  $('btnAccount')?.addEventListener('click', () => openAuthModal());
  $('btnAuthClose')?.addEventListener('click', closeAuthModal);
  $('btnContinueGuest')?.addEventListener('click', closeAuthModal);
  $('authModal')?.addEventListener('click', (e) => {
    if (e.target === $('authModal')) closeAuthModal();
  });

  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => setAuthTab(tab.dataset.authTab));
  });

  $('btnPinLogin')?.addEventListener('click', () => submitPinLogin());
  $('btnPinRegister')?.addEventListener('click', submitPinRegister);

  $('btnGenPin')?.addEventListener('click', () => {
    let rand = '';
    for (let tries = 0; tries < 50; tries++) {
      const candidate = String(Math.floor(1000 + Math.random() * 9000));
      if (!accounts[candidate]) { rand = candidate; break; }
    }
    if (rand) {
      setPinCode('regPinInputs', rand);
      $('regError').classList.add('hidden');
    }
  });

  $('btnTogglePinVis')?.addEventListener('click', () => {
    if (!currentPin) return;
    pinVisible = !pinVisible;
    $('profilePinText').textContent = pinVisible ? currentPin : '••••';
    $('btnTogglePinVis').textContent = pinVisible ? 'Ẩn' : 'Hiện';
  });

  $('btnSwitchAccount')?.addEventListener('click', () => openAuthModal('login'));

  $('btnLogout')?.addEventListener('click', () => {
    currentPin = null;
    saveAccountsStore();
    loadAccountsStore();
    updateAccountUI();
    updateGlobalProgress();
    if (state.mode === 'lessons') renderLessonList();
    else if (state.mode === 'puzzles') renderPuzzleGrid();
    openAuthModal('login');
  });

  // ===== Initialize =====
  updateAccountUI();
  updateGlobalProgress();
  switchMode('lessons');
})();
