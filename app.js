(() => {
  const STORAGE_KEY = "retro_crt_portfolio_v1";

  const PHOSPHORS = [
    { name: "PURPLE", hex: "#b87cff", rgb: [0.72, 0.49, 1.0] },
    { name: "PINK", hex: "#ff5ea8", rgb: [1.0, 0.37, 0.66] },
    { name: "ORANGE", hex: "#ff8c33", rgb: [1.0, 0.55, 0.2] },
    { name: "BLUE", hex: "#4da6ff", rgb: [0.3, 0.65, 1.0] },
    { name: "WHITE", hex: "#e8eeff", rgb: [0.91, 0.93, 1.0] },
    { name: "GREEN", hex: "#28ff66", rgb: [0.16, 1.0, 0.4] },
    { name: "AMBER", hex: "#ffb829", rgb: [1.0, 0.72, 0.16] },
    { name: "CYAN", hex: "#2ef2ff", rgb: [0.18, 0.95, 1.0] },
  ];

  const DEFAULT_PROFILE = {
    name: "CREATIVE BUILDER",
    role: "DEVELOPER · DIGITAL ARTIST · MODDER",
    currentTitle: "GET STUFF DONE QUICKLY",
    currentDesc:
      "ZERO-DEPENDENCY POMODORO TIMER WITH CLICK-TO-TYPE COUNTDOWN, FOCUS QUEUE, WEB AUDIO CHIME, AND CANVAS 2D CELEBRATION FIREWORKS.",
    contact: "GITHUB.COM/YOURNAME  //  YOU@EXAMPLE.COM",
  };

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch {
      // ignore
    }
    return { ...DEFAULT_PROFILE };
  }

  let profile = loadProfile();

  function saveProfile() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }

  function getTracks() {
    return [
      {
        id: "current",
        hash: "#current-project",
        menuLabel: "1 CURRENT PROJECT",
        headerTitle: "CURRENT PROJECT",
        subtitle: `${profile.currentTitle} // 80% COMPLETE`,
        sceneTag: "[ 01 / SAKI-BOMB -> FOCUS TIMER ]",
        mesh: "sakibomb",
        footerLine1: "INLINE TIME EDITING, PERSISTENT FOCUS QUEUE, WEB AUDIO CHIME,",
        footerLine2: "AND 60FPS CANVAS 2D FIREWORK BURSTS AT 00:00.",
        details: [
          `PROJECT: ${profile.currentTitle}`,
          "STATUS:  IN PROGRESS (80% COMPLETE)  //  2026",
          "STACK:   VANILLA JS, HTML5 CANVAS 2D, WEB AUDIO API, CSS",
          "",
          ...wrapText(profile.currentDesc, 58),
          "",
          "KEY FEATURES:",
          "  * CLICK COUNTDOWN OR PRESS EDIT TO TYPE CUSTOM TIME (MM:SS / 5S)",
          "  * MULTI-WAVE BACKGROUND FIREWORKS ENGINE AT SESSION END",
          "  * LOCALSTORAGE TASK QUEUE, CYCLE TRACKER & SHORTCUTS",
        ],
      },
      {
        id: "coding",
        hash: "#coding-mods",
        menuLabel: "2 CODING & MODS",
        headerTitle: "CODING & MODS",
        subtitle: "SYSTEMS, SCRIPTS & AUTOMATION",
        sceneTag: "[ 02 / CODE -> MCP -> MOD TOOLS ]",
        mesh: "server",
        footerLine1: "MOD FILE DIFFERS, CUSTOM MCP SERVERS, PLANNER/EXECUTOR PIPELINES,",
        footerLine2: "AND INTERACTIVE WEB APPS BUILT FOR REAL WORKFLOWS.",
        details: [
          "TRACK:   CODING, MODDING & TOOLING ARCHIVE",
          "STACK:   JAVASCRIPT, NODE.JS, PYTHON, C#, MCP SDK, WEBGL",
          "",
          "FEATURED PAST BUILDS:",
          "  01. MOD FILE INSPECTOR & DIFF CLI (2025)",
          "      UNPACKS CONFIG ARCHIVES, DIFFS VANILLA VS MODDED STATS.",
          "  02. CUSTOM PROJECT MCP SERVER (2026)",
          "      STDIO PROTOCOL BRIDGE EXPOSING LOCAL TOOLS TO AI AGENTS.",
          "  03. WEEKEND SHADER & PARTICLE LAB (2025)",
          "      INTERACTIVE PHYSICS TOYS, FLUIDS & CRT POST-PROCESSING.",
        ],
      },
      {
        id: "art",
        hash: "#art-worlds",
        menuLabel: "3 ART & WORLDS",
        headerTitle: "ART & WORLDS",
        subtitle: "CONCEPT ART & ATMOSPHERIC WORLDS",
        sceneTag: "[ 03 / BLACK BLADE -> CAELID SKY ]",
        mesh: "fantasy",
        footerLine1: "MALIKETH BLACK BLADE KEY ART, CRIMSON CAELID SKIES, AND GOLDEN",
        footerLine2: "ERDTREE LIGHTING STUDIES. CLICK 'GALLERY' FOR FULL-COLOR VIEW.",
        details: [
          "TRACK:   VISUAL ART & CONCEPT GALLERY",
          "MEDIUM:  16:9 KEY ART, LIGHTING STUDIES, GAME ENVIRONMENTS",
          "",
          "FEATURED PIECES:",
          "  01. BLACK BLADE OVER CAELID (2026)",
          "      BLACK-AND-GOLD BEAST ARMOR BENEATH A CRIMSON STORM SKY.",
          "  02. TWILIGHT WATCH BY THE WORLD TREE (2026)",
          "      COOL SLATE RUINS CONTRASTED BY VOLUMETRIC GOLDEN RAYS.",
          "",
          "TIP: PRESS [E] TO OPEN THE CRT ART GALLERY & FULL-COLOR VIEWER.",
        ],
      },
      {
        id: "gallery",
        hash: "#art-gallery",
        menuLabel: "4 ART GALLERY",
        headerTitle: "ART GALLERY",
        subtitle: "FULL-COLOR VISUAL ARCHIVE",
        sceneTag: "[ 04 / CRT PHOSPHOR -> FULL COLOR ]",
        mesh: "torus",
        modal: "art",
        footerLine1: "BROWSE HIGH-RESOLUTION CONCEPT ART IN MONOCHROME PHOSPHOR",
        footerLine2: "OR CLICK OPEN TO LAUNCH THE FULL-COLOR LIGHTBOX VIEWER.",
        details: [
          "TRACK:   FULL-COLOR ART GALLERY",
          "ITEMS:   CAELID STORM KEY ART & GOLDEN ERDTREE STUDY",
        ],
      },
      {
        id: "about",
        hash: "#about-contact",
        menuLabel: "5 ABOUT & CONTACT",
        headerTitle: "ABOUT & CONTACT",
        subtitle: "BIO, LINKS & COLLABORATION",
        sceneTag: "[ 05 / OPERATOR PROFILE -> DIRECT LINKS ]",
        mesh: "asterisk",
        modal: "about",
        footerLine1: `OPERATOR: ${profile.name} // ${profile.role}`,
        footerLine2: `CONTACT: ${profile.contact} — CLICK OPEN FOR FULL BIO & LINKS.`,
        details: [
          `OPERATOR: ${profile.name}`,
          `CONTACT:  ${profile.contact}`,
        ],
      },
    ];
  }

  const ARTWORKS = [
    {
      id: "caelid",
      title: "BLACK BLADE OVER CAELID",
      year: "2026",
      caption: "MALIKETH-INSPIRED BLACK & GOLD ARMOR BENEATH A CRIMSON CAELID STORM SKY.",
      src: "assets/art-maliketh-caelid.jpg",
      asciiRows: null,
    },
    {
      id: "erdtree",
      title: "TWILIGHT WATCH BY THE WORLD TREE",
      year: "2026",
      caption: "TARNISHED KNIGHT OVERLOOKING MISTY RUINS AND A LUMINOUS GOLDEN WORLD TREE.",
      src: "assets/art-erdtree-keyart.jpg",
      asciiRows: null,
    },
  ];

  const ALL_PROJECTS = [
    { year: "2026", cat: "CURRENT", title: "GET STUFF DONE QUICKLY", note: "INTERACTIVE POMODORO + CANVAS FIREWORKS" },
    { year: "2026", cat: "ART", title: "BLACK BLADE OVER CAELID", note: "16:9 DARK FANTASY CONCEPT ART" },
    { year: "2026", cat: "ART", title: "TWILIGHT WATCH // WORLD TREE", note: "VOLUMETRIC LIGHTING ENVIRONMENT STUDY" },
    { year: "2026", cat: "CODING", title: "CUSTOM PROJECT MCP SERVER", note: "STDIO TOOL BRIDGE FOR AI AGENTS" },
    { year: "2025", cat: "CODING", title: "MOD FILE INSPECTOR & DIFF CLI", note: "GAME CONFIG UNPACKER & SCHEMA VALIDATOR" },
    { year: "2025", cat: "PERSONAL", title: "WEEKEND SHADER & PARTICLE LAB", note: "WEBGL CRT, FALLING SAND & PHYSICS TOYS" },
    { year: "2025", cat: "PERSONAL", title: "DESK SETUP & AUTOMATION LOG", note: "CUSTOM SCRIPTS & PRODUCTIVITY PLAYBOOKS" },
  ];

  // Sample rotating comms messages (edit these anytime!)
  const COMM_MESSAGES = [
    [
      "HEY! WELCOME TO SAKI-BOMB.CRT — THANKS FOR TUNING IN.",
      "USE THE ANALOG TERMINAL DECK BELOW TO EXPLORE MY WORK.",
    ],
    [
      "CURRENTLY BUILDING 'GET STUFF DONE QUICKLY' — A FOCUS TIMER",
      "WITH INLINE TIME EDITING & BACKGROUND FIREWORKS AT 00:00.",
    ],
    [
      "BIG FAN OF DARK FANTASY WORLDS & GAME MODDING. CLICK",
      "'GALLERY' ON THE DECK TO VIEW MY CAELID & ERDTREE ART.",
    ],
    [
      "DRAG THE 3D SAKI-BOMB DIRECTLY WITH YOUR MOUSE, OR TWIST",
      "THE COLOR, CURVE & GLOW ROTARY KNOBS ON THE DECK BELOW.",
    ],
    [
      "ALWAYS EXPERIMENTING WITH CODE, SHADERS, AND AI WORKFLOWS.",
      "CLICK 'ABOUT & CONTACT' ANYTIME TO CONNECT OR COLLABORATE!",
    ],
    [
      "TRY FLIPPING SCANLINES, AUTO-SPIN, OR RASTER MODE ON THE",
      "DECK — OR HIT 'SIGNAL' FOR A HIDDEN RETRO TRANSMISSION.",
    ],
  ];

  // Preload artwork images and generate phosphor ASCII previews for the CRT Art Gallery
  function preloadArtAscii() {
    const sampleW = 54;
    const sampleH = 16;
    const ramp = " .:-=+*#%@";
    const tmpCanvas = document.createElement("canvas");
    tmpCanvas.width = sampleW;
    tmpCanvas.height = sampleH;
    const tCtx = tmpCanvas.getContext("2d", { willReadFrequently: true });

    ARTWORKS.forEach((art) => {
      const img = new Image();
      img.onload = () => {
        tCtx.drawImage(img, 0, 0, sampleW, sampleH);
        const data = tCtx.getImageData(0, 0, sampleW, sampleH).data;
        const rows = [];
        for (let y = 0; y < sampleH; y++) {
          let line = "";
          for (let x = 0; x < sampleW; x++) {
            const idx = (y * sampleW + x) * 4;
            const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
            const ci = Math.min(ramp.length - 1, Math.floor(lum * ramp.length));
            line += ramp[ci];
          }
          rows.push(line);
        }
        art.asciiRows = rows;
      };
      img.src = art.src;
    });
  }
  preloadArtAscii();

  // Display / CRT Config
  const DEFAULT_CRT = {
    phosphorIndex: 2, // ORANGE
    gain: 100,
    curvature: 0, // 0%..100% (mapped to 0..160 shader curve)
    glow: 40,
    rasterMode: "ascii", // "ascii" | "blocks"
    yRotation: true,
    scanlines: true,
    audio: false,
  };

  function shaderCurvature() {
    return crtConfig.curvature * 1.6;
  }

  let crtConfig = { ...DEFAULT_CRT };

  function currentPhosphor() {
    return PHOSPHORS[crtConfig.phosphorIndex] || PHOSPHORS[2];
  }

  function syncCssPhosphor() {
    document.documentElement.style.setProperty("--phosphor", currentPhosphor().hex);
  }
  syncCssPhosphor();

  // Subtle Web Audio retro synthesizer (only active when AMBIENT AUDIO: ON)
  let audioCtx = null;
  let humOsc = null;
  let humGain = null;

  function setAmbientAudio(enabled) {
    crtConfig.audio = enabled;
    try {
      if (enabled) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === "suspended") audioCtx.resume();
        if (!humOsc) {
          humOsc = audioCtx.createOscillator();
          humGain = audioCtx.createGain();
          humOsc.type = "sine";
          humOsc.frequency.value = 60;
          humGain.gain.value = 0.015;
          humOsc.connect(humGain);
          humGain.connect(audioCtx.destination);
          humOsc.start();
        }
      } else if (humOsc) {
        humOsc.stop();
        humOsc.disconnect();
        humOsc = null;
        humGain = null;
      }
    } catch {
      // ignore audio errors
    }
  }

  function playBlip(freq = 540, dur = 0.032) {
    if (!crtConfig.audio || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.025, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur + 0.01);
    } catch {
      // ignore
    }
  }

  // Canvas & CRT Grid Setup (switches automatically between 84x46 desktop & 44x64 mobile portrait)
  const CELL_W = 14.8;
  const CELL_H = 19.6;
  let isMobileLayout = false;
  let mobileDeckTab = "channels"; // "channels" | "deck"
  let desktopDeckOpen = false;
  let desktopDeckStep = 0; // 0..6 discrete retro CRT tube power-on/off steps
  let desktopDeckLastTick = 0;
  let deckClosedMsgIdx = 0;
  const DECK_CLOSED_QUIPS = [
    "// SERVICE PANEL SEALED — PHOSPHOR RUNNING AT NOMINAL TEMP //",
    "// CONTROLS STOWED — 60HZ CATHODE BEAM HUMMING QUIETLY //",
    "// ANALOG DECK STANDBY — POP LATCH TO TUNE DISPLAY TUBE //",
    "// TERMINAL DECK HIDDEN — SIGNAL LOCKED & TRANSMISSION CLEAR //",
  ];
  let COLS = 84;
  let ROWS = 46;
  let PAD_X = 62;
  let PAD_Y = 38;
  let BUF_W = Math.round(COLS * CELL_W + PAD_X * 2);
  let BUF_H = Math.round(ROWS * CELL_H + PAD_Y * 2);

  const bufferCanvas = document.createElement("canvas");
  bufferCanvas.width = BUF_W;
  bufferCanvas.height = BUF_H;
  const bCtx = bufferCanvas.getContext("2d");

  function syncLayoutBuffer(availW, availH) {
    const nextMobile = availW < 760 || (availH > availW * 1.12 && availW < 1024);
    if (nextMobile === isMobileLayout) return;
    isMobileLayout = nextMobile;
    if (isMobileLayout) {
      COLS = 44;
      ROWS = 64;
      PAD_X = 34;
      PAD_Y = 34;
    } else {
      COLS = 84;
      ROWS = 46;
      PAD_X = 62;
      PAD_Y = 38;
    }
    BUF_W = Math.round(COLS * CELL_W + PAD_X * 2);
    BUF_H = Math.round(ROWS * CELL_H + PAD_Y * 2);
    bufferCanvas.width = BUF_W;
    bufferCanvas.height = BUF_H;
  }

  const screenCanvas = document.getElementById("screen");
  const crt = new window.CRTRenderer(screenCanvas, bufferCanvas);

  // App Interactive State
  let mode = "boot"; // "boot" | "transition" | "main" | "shutdown" | "off" | "poweron"
  let bootStart = performance.now();
  const BOOT_DURATION = 10000;
  let transitionStart = 0;
  const TRANSITION_DURATION = 3000;
  let powerAnimStart = 0;
  const SHUTDOWN_DURATION = 720;
  const POWERON_DURATION = 760;
  let shutdownMsgIdx = 0;
  const SHUTDOWN_MESSAGES = [
    "SIGNAL SEVERED. THE TUBE REMEMBERS.",
    "CATHODE DARK. SEE YOU ON THE NEXT FREQUENCY.",
    "POWER DOWN COMPLETE. STANDING BY IN THE STATIC.",
    "TERMINAL OFFLINE. ONLY PHOSPHOR AFTERGLOW REMAINS.",
    "TRANSMISSION ENDED. READY WHEN YOU ARE.",
  ];

  let activeMenu = 0; // 0..4 (menu items 1..5)
  let activeTrack = 0; // 0..2 (current/coding/art displayed on left stage)
  let scrambleStart = 0;

  // Live Comms Header State (Typewriter + Spectrum Analyzer)
  let commIndex = 0;
  let commStartTime = performance.now();
  let commLastTypedCount = 0;
  const COMM_CHAR_MS = 30;
  const COMM_HOLD_MS = 4200;
  const SPECTRUM_BARS = 11;
  const SPECTRUM_STEP_MS = 55; // ~18 Hz stepped retro VFD/LED refresh matching natural speech cadence
  let spectrumLastStep = 0;
  const spectrumLevels = new Int8Array(SPECTRUM_BARS);
  const spectrumPeaks = new Int8Array(SPECTRUM_BARS);
  const spectrumPeakHold = new Int8Array(SPECTRUM_BARS);

  // 3D viewport camera
  let rotX = 0.12;
  let rotY = 0.98;
  let zoom = 1.15;
  let isDragging3D = false;
  let lastDragX = 0;
  let lastDragY = 0;

  // CLI / Status state
  let cliFocused = false;
  let cliText = "";
  let statusLine = "ANALOG TERMINAL DECK ONLINE. DRAG KNOBS, FLIP SWITCHES, OR CLICK TRACKS.";

  // Active rotary knob dragging state
  let activeKnobDrag = null; // { id, startX, startY, startVal, min, max, step, moved, onSet, onClickStep }
  let pressedButtonId = null;
  let pressedUntil = 0;

  // Active modal state
  // null | "inspect" | "projects" | "art" | "about" | "display" | "color" | "help" | "secret"
  let activeModal = null;
  let modalOpenTime = 0;
  let modalCursor = 0;
  let artIndex = 0;
  let colorPreviewBackup = crtConfig.phosphorIndex;
  let secretPaused = false;
  let secretFrame = 0;

  // Hit testing
  let hitRegions = [];
  let hoveredId = null;

  // Utility helpers
  function wrapText(text, maxLen) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let curr = "";
    words.forEach((w) => {
      if ((curr + " " + w).trim().length > maxLen) {
        if (curr) lines.push(curr);
        curr = w;
      } else {
        curr = (curr + " " + w).trim();
      }
    });
    if (curr) lines.push(curr);
    return lines;
  }

  function truncateClean(text, maxLen) {
    const str = String(text || "").trim();
    if (str.length <= maxLen) return str;
    const cut = str.slice(0, Math.max(1, maxLen - 3));
    const lastSpace = cut.lastIndexOf(" ");
    const clean = lastSpace > maxLen * 0.45 ? cut.slice(0, lastSpace) : cut;
    return `${clean.replace(/[.,;:\-/]+$/, "")}...`;
  }

  function scrambleText(target, now) {
    const elapsed = now - scrambleStart;
    if (elapsed >= 280) return target;
    const progress = Math.max(0, elapsed / 280);
    const glyphs = "01%:#/=+*";
    let out = "";
    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      if (ch === " " || i / target.length < progress) {
        out += ch;
      } else {
        out += glyphs[(i * 7 + Math.floor(elapsed / 24)) % glyphs.length];
      }
    }
    return out;
  }

  function cellX(col) {
    return PAD_X + col * CELL_W;
  }

  function cellY(row) {
    return PAD_Y + row * CELL_H;
  }

  function drawText(text, col, row, { alpha = 0.94, bold = false, size = 18.2 } = {}) {
    bCtx.font = `${bold ? "700" : "500"} ${size}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = `rgba(255,255,255,${alpha})`;
    bCtx.textBaseline = "top";
    bCtx.fillText(text, cellX(col), cellY(row));
  }

  function drawCenteredText(text, row, { alpha = 0.94, bold = false, size = 18.2 } = {}) {
    bCtx.save();
    bCtx.font = `${bold ? "700" : "500"} ${size}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = `rgba(255,255,255,${alpha})`;
    bCtx.textAlign = "center";
    bCtx.textBaseline = "top";
    bCtx.fillText(text, BUF_W * 0.5, cellY(row));
    bCtx.restore();
  }

  function drawRightText(text, row, { alpha = 0.94, bold = false, size = 18.2, marginPx = PAD_X + CELL_W } = {}) {
    bCtx.save();
    bCtx.font = `${bold ? "700" : "500"} ${size}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = `rgba(255,255,255,${alpha})`;
    bCtx.textAlign = "right";
    bCtx.textBaseline = "top";
    bCtx.fillText(text, BUF_W - marginPx, cellY(row));
    bCtx.restore();
  }

  function drawCenteredInvertedRow(row, text, { alpha = 0.98, size = 18, padPx = 18 } = {}) {
    bCtx.save();
    bCtx.font = `700 ${size}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    const textW = bCtx.measureText(text).width;
    const boxW = Math.min(BUF_W - PAD_X * 1.4, textW + padPx * 2);
    const x = Math.round((BUF_W - boxW) * 0.5);
    const y = cellY(row) - 2;
    const h = CELL_H + 3;
    bCtx.fillStyle = `rgba(255,255,255,${alpha})`;
    bCtx.fillRect(x, y, boxW, h);
    bCtx.fillStyle = "#000000";
    bCtx.textAlign = "center";
    bCtx.textBaseline = "middle";
    bCtx.fillText(text, BUF_W * 0.5, y + h * 0.5 + 0.5);
    bCtx.restore();
  }

  function drawInvertedBox(col, row, wCols, hRows, lines, { padCols = 1, alpha = 0.98, size = 17.6 } = {}) {
    const x = cellX(col);
    const y = cellY(row) - 2;
    const w = wCols * CELL_W;
    const h = hRows * CELL_H + 3;
    bCtx.fillStyle = `rgba(255,255,255,${alpha})`;
    bCtx.fillRect(x, y, w, h);

    bCtx.font = `700 ${size}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = "#000000";
    bCtx.textBaseline = "top";
    lines.forEach((line, idx) => {
      bCtx.fillText(line, cellX(col + padCols), cellY(row + idx) + 1);
    });
  }

  function drawInvertedRow(col, row, wCols, text, { alpha = 0.98 } = {}) {
    drawInvertedBox(col, row, wCols, 1, [text], { padCols: 0.5, alpha, size: 18 });
  }

  function registerHit(id, col, row, wCols, hRows, onClick, onHover = null, extra = null) {
    hitRegions.push({
      id,
      x: cellX(col) - 4,
      y: cellY(row) - 3,
      w: wCols * CELL_W + 8,
      h: hRows * CELL_H + 5,
      onClick,
      onHover,
      ...(extra || {}),
    });
  }

  function registerPixelHit(id, x, y, w, h, onClick, onHover = null, extra = null) {
    hitRegions.push({
      id,
      x,
      y,
      w,
      h,
      onClick,
      onHover,
      ...(extra || {}),
    });
  }

  function flashButton(id) {
    pressedButtonId = id;
    pressedUntil = performance.now() + 140;
  }

  function setStatus(msg) {
    statusLine = msg.toUpperCase();
  }

  function selectMenu(idx, triggerOpen = false) {
    const tracks = getTracks();
    const count = tracks.length;
    activeMenu = ((idx % count) + count) % count;
    playBlip(480 + activeMenu * 45);
    const track = tracks[activeMenu];
    if (activeTrack !== activeMenu) {
      activeTrack = activeMenu;
      scrambleStart = performance.now();
      if (history.replaceState) {
        history.replaceState(null, "", track.hash);
      }
      setStatus(`TRACK 0${activeTrack + 1}: ${track.headerTitle} LOADED. CLICK AGAIN TO OPEN.`);
    }
    if (triggerOpen) {
      openModal(track.modal || "inspect");
    }
  }

  function openModal(name) {
    activeModal = name;
    modalOpenTime = performance.now();
    modalCursor = 0;
    cliFocused = false;
    playBlip(680, 0.045);

    if (name === "color") {
      colorPreviewBackup = crtConfig.phosphorIndex;
      modalCursor = crtConfig.phosphorIndex;
    } else if (name === "secret") {
      secretPaused = false;
      secretFrame = 0;
      setStatus("SECRET SIGNAL ACQUIRED. RETRO WAVE TRANSMISSION LIVE. [P] PAUSES, [0] REPLAYS.");
    } else if (name === "help") {
      setStatus("TERMINAL FIELD GUIDE OPENED. PRESS [ESC] TO RETURN.");
    } else if (name === "display") {
      setStatus("DISPLAY CONFIGURATION OPENED. ADJUST CRT SHADER PARAMETERS LIVE.");
    } else if (name === "art") {
      setStatus("ART GALLERY OPENED. PRESS [V] FOR FULL-COLOR VIEW, ARROWS TO SWITCH.");
    }
  }

  function closeModal(restoreColor = true) {
    if (activeModal === "color" && restoreColor) {
      crtConfig.phosphorIndex = colorPreviewBackup;
      syncCssPhosphor();
    }
    activeModal = null;
    playBlip(340, 0.03);
  }

  function startBootTransition(now = performance.now()) {
    if (mode !== "boot") return;
    mode = "transition";
    transitionStart = now;
    playBlip(820, 0.06);
  }

  function replayBoot() {
    closeModal(false);
    mode = "boot";
    bootStart = performance.now();
    playBlip(600, 0.05);
  }

  function triggerShutdown() {
    closeModal(false);
    cliFocused = false;
    activeKnobDrag = null;
    isDragging3D = false;
    mode = "shutdown";
    powerAnimStart = performance.now();
    shutdownMsgIdx = (shutdownMsgIdx + 1) % SHUTDOWN_MESSAGES.length;
    playBlip(260, 0.14);
  }

  function triggerPowerOn() {
    if (mode !== "off") return;
    mode = "poweron";
    powerAnimStart = performance.now();
    playBlip(740, 0.09);
  }

  // Lightbox & Customize Overlays
  const colorLightbox = document.getElementById("colorLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  const customizeOverlay = document.getElementById("customizeOverlay");
  const closeCustomizeBtn = document.getElementById("closeCustomizeBtn");
  const customizeForm = document.getElementById("customizeForm");
  const resetCustBtn = document.getElementById("resetCustBtn");

  function openColorLightbox(art) {
    lightboxImg.src = art.src;
    lightboxImg.alt = art.title;
    lightboxTitle.textContent = `${art.title} // ${art.year} // FULL COLOR`;
    lightboxCaption.textContent = art.caption;
    colorLightbox.classList.remove("hidden");
  }

  function closeColorLightbox() {
    colorLightbox.classList.add("hidden");
    screenCanvas.focus();
  }

  function openCustomizeOverlay() {
    document.getElementById("custName").value = profile.name;
    document.getElementById("custRole").value = profile.role;
    document.getElementById("custCurrentTitle").value = profile.currentTitle;
    document.getElementById("custCurrentDesc").value = profile.currentDesc;
    document.getElementById("custContact").value = profile.contact;
    customizeOverlay.classList.remove("hidden");
    document.getElementById("custName").focus();
  }

  function closeCustomizeOverlay() {
    customizeOverlay.classList.add("hidden");
    screenCanvas.focus();
  }

  closeLightboxBtn.addEventListener("click", closeColorLightbox);
  colorLightbox.addEventListener("click", (e) => {
    if (e.target === colorLightbox) closeColorLightbox();
  });

  closeCustomizeBtn.addEventListener("click", closeCustomizeOverlay);
  customizeOverlay.addEventListener("click", (e) => {
    if (e.target === customizeOverlay) closeCustomizeOverlay();
  });

  customizeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    profile.name = document.getElementById("custName").value.trim().toUpperCase() || DEFAULT_PROFILE.name;
    profile.role = document.getElementById("custRole").value.trim().toUpperCase() || DEFAULT_PROFILE.role;
    profile.currentTitle =
      document.getElementById("custCurrentTitle").value.trim().toUpperCase() || DEFAULT_PROFILE.currentTitle;
    profile.currentDesc =
      document.getElementById("custCurrentDesc").value.trim().toUpperCase() || DEFAULT_PROFILE.currentDesc;
    profile.contact = document.getElementById("custContact").value.trim().toUpperCase() || DEFAULT_PROFILE.contact;
    saveProfile();
    scrambleStart = performance.now();
    closeCustomizeOverlay();
    setStatus("PORTFOLIO DATA UPDATED AND SAVED TO LOCAL STORAGE.");
  });

  resetCustBtn.addEventListener("click", () => {
    profile = { ...DEFAULT_PROFILE };
    saveProfile();
    scrambleStart = performance.now();
    closeCustomizeOverlay();
    setStatus("PORTFOLIO DATA RESTORED TO DEFAULTS.");
  });

  // CLI Command Execution
  function runCliCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    cliText = "";
    cliFocused = false;
    if (!cmd) return;

    const colorMatch = PHOSPHORS.findIndex((p) => p.name.toLowerCase() === cmd || cmd.includes(p.name.toLowerCase()));
    if (colorMatch !== -1 && (cmd.length <= 10 || cmd.includes("phosphor") || cmd.includes("color") || cmd.includes("switch"))) {
      crtConfig.phosphorIndex = colorMatch;
      syncCssPhosphor();
      setStatus(`${PHOSPHORS[colorMatch].name} PHOSPHOR SELECTED.`);
      playBlip(720);
      return;
    }

    if (cmd === "help" || cmd === "?") {
      openModal("help");
    } else if (cmd.includes("art") || cmd.includes("gallery") || cmd.includes("elden") || cmd.includes("caelid")) {
      openModal("art");
    } else if (cmd.includes("current") || cmd.includes("pomodoro") || cmd.includes("timer")) {
      selectMenu(0, false);
      openModal("inspect");
    } else if (cmd.includes("project") || cmd.includes("all") || cmd.includes("archive") || cmd.includes("past")) {
      openModal("projects");
    } else if (cmd.includes("about") || cmd.includes("contact") || cmd.includes("who")) {
      openModal("about");
    } else if (cmd.includes("config") || cmd.includes("display") || cmd.includes("crt") || cmd.includes("scan")) {
      openModal("display");
    } else if (cmd.includes("color") || cmd.includes("theme") || cmd.includes("phosphor")) {
      openModal("color");
    } else if (cmd.includes("boot") || cmd.includes("intro") || cmd.includes("replay")) {
      replayBoot();
    } else if (cmd.includes("secret") || cmd.includes("signal") || cmd.includes("egg")) {
      openModal("secret");
    } else if (cmd.includes("edit") || cmd.includes("custom")) {
      openCustomizeOverlay();
    } else if (cmd === "clear") {
      setStatus("TERMINAL CLEARED. TYPE 'HELP' FOR COMMANDS.");
    } else {
      setStatus(`COMMAND '${raw.toUpperCase()}' RECEIVED. TRY: HELP, ART, PROJECTS, GREEN, CONFIG.`);
    }
  }

  // Display Config modal rows definition
  function getDisplayRows() {
    return [
      {
        label: "REPLAY THE INTRO [B]",
        value: "RUN ↵",
        action: () => replayBoot(),
      },
      {
        label: "PHOSPHOR GAIN",
        slider: true,
        value: `${crtConfig.gain}%`,
        min: 50,
        max: 140,
        step: 10,
        get: () => crtConfig.gain,
        set: (v) => (crtConfig.gain = v),
      },
      {
        label: "LENS CURVATURE",
        slider: true,
        value: `${crtConfig.curvature}%`,
        min: 0,
        max: 100,
        step: 10,
        get: () => crtConfig.curvature,
        set: (v) => (crtConfig.curvature = v),
      },
      {
        label: "PHOSPHOR COLOR",
        value: `${currentPhosphor().name} [C]`,
        action: () => openModal("color"),
      },
      {
        label: "GLYPH GLOW",
        slider: true,
        value: `${crtConfig.glow}%`,
        min: 0,
        max: 150,
        step: 10,
        get: () => crtConfig.glow,
        set: (v) => (crtConfig.glow = v),
      },
      {
        label: "RASTER MODE [T]",
        value: crtConfig.rasterMode === "ascii" ? "ASCII CHARACTERS" : "SHADE BLOCKS",
        action: () => {
          crtConfig.rasterMode = crtConfig.rasterMode === "ascii" ? "blocks" : "ascii";
          setStatus(`RASTER: ${crtConfig.rasterMode === "ascii" ? "ASCII CHARACTERS" : "SHADE BLOCKS"}.`);
        },
      },
      {
        label: "Y ROTATION",
        value: crtConfig.yRotation ? "ON" : "OFF",
        action: () => {
          crtConfig.yRotation = !crtConfig.yRotation;
          setStatus(`Y ROTATION: ${crtConfig.yRotation ? "ON" : "OFF"}.`);
        },
      },
      {
        label: "SCANLINES",
        value: crtConfig.scanlines ? "ON" : "OFF",
        action: () => {
          crtConfig.scanlines = !crtConfig.scanlines;
          setStatus(`SCANLINES: ${crtConfig.scanlines ? "ON" : "OFF"}.`);
        },
      },
      {
        label: "AMBIENT AUDIO [M]",
        value: crtConfig.audio ? "ON" : "OFF",
        action: () => {
          setAmbientAudio(!crtConfig.audio);
          setStatus(`AMBIENT AUDIO: ${crtConfig.audio ? "ON" : "OFF"}.`);
        },
      },
      {
        label: "RESTORE DISPLAY DEFAULTS",
        value: "RESET ↵",
        action: () => {
          const prevAudio = crtConfig.audio;
          crtConfig = { ...DEFAULT_CRT };
          if (prevAudio) setAmbientAudio(false);
          syncCssPhosphor();
          setStatus("DISPLAY DEFAULTS RESTORED.");
        },
      },
    ];
  }

  // Drawing Screens
  function drawBootScreen(now) {
    const elapsed = Math.max(0, now - bootStart);
    const progress = Math.max(0, Math.min(1, elapsed / BOOT_DURATION));

    if (isMobileLayout) {
      drawText("PHASE 01 / 44x64", 1, 1.2, { alpha: 0.72, size: 15.5 });
      drawRightText("LIVE FIELD", 1.2, { alpha: 0.72, size: 15.5 });
      drawCenteredText("S A K I - B O M B  /  SIGNAL GENESIS", 3.4, { alpha: 0.96, bold: true, size: 16.5 });

      const meshCols = 42;
      const meshSize = 18.4;
      const bootRows = window.ASCII3D.renderMeshToGrid(
        "sakibomb",
        meshCols,
        26,
        0.14,
        0.7 + elapsed * 0.0014,
        0.0,
        1.14,
        crtConfig.rasterMode,
        now / 1000
      );
      bCtx.save();
      bCtx.font = `500 ${meshSize}px "Share Tech Mono", "IBM Plex Mono", monospace`;
      bCtx.fillStyle = "rgba(255,255,255,0.94)";
      bCtx.textBaseline = "top";
      const meshW = bCtx.measureText("M".repeat(meshCols)).width;
      const meshX = Math.round((BUF_W - meshW) * 0.5);
      bootRows.forEach((line, i) => {
        bCtx.fillText(line, meshX, cellY(11.5 + i));
      });
      bCtx.restore();

      const barCols = 28;
      const filled = Math.max(0, Math.min(barCols, Math.floor(progress * barCols)));
      const pctStr = `${String(Math.floor(progress * 100)).padStart(3, " ")}%`;
      const bar = `[${"=".repeat(filled)}${".".repeat(barCols - filled)}] ${pctStr}`;

      drawCenteredText("INITIATING COMMUNICATION...", 44.5, { alpha: 0.92, bold: true, size: 17 });
      drawCenteredText("GENERATING PROJECT FILES...", 46.6, { alpha: 0.86, bold: true, size: 17 });
      drawCenteredText(bar, 50.2, { alpha: 0.98, bold: true, size: 17.8 });
      drawCenteredText("[ TAP ANYWHERE TO SKIP ]", 54.2, { alpha: 0.7, size: 16.5 });
    } else {
      drawText("PHASE 01 / 84x46", 1, 1, { alpha: 0.72, size: 17 });
      drawCenteredText("S A K I - B O M B  /  SIGNAL GENESIS", 1, { alpha: 0.96, bold: true, size: 18 });
      drawRightText("MONOCHROME / LIVE FIELD", 1, { alpha: 0.72, size: 17 });

      // Rotating 3D ASCII Saki-Bomb character dead-centered in pixel space
      const meshCols = 58;
      const meshSize = 18.2;
      const bootRows = window.ASCII3D.renderMeshToGrid(
        "sakibomb",
        meshCols,
        26,
        0.14,
        0.7 + elapsed * 0.0014,
        0.0,
        1.15,
        crtConfig.rasterMode,
        now / 1000
      );
      bCtx.save();
      bCtx.font = `500 ${meshSize}px "Share Tech Mono", "IBM Plex Mono", monospace`;
      bCtx.fillStyle = "rgba(255,255,255,0.94)";
      bCtx.textBaseline = "top";
      const meshW = bCtx.measureText("M".repeat(meshCols)).width;
      const meshX = Math.round((BUF_W - meshW) * 0.5);
      bootRows.forEach((line, i) => {
        bCtx.fillText(line, meshX, cellY(8 + i));
      });
      bCtx.restore();

      // Bottom progress bar (smoothly loads across 10 seconds with live %)
      const filled = Math.max(0, Math.min(38, Math.floor(progress * 38)));
      const pctStr = `${String(Math.floor(progress * 100)).padStart(3, " ")}%`;
      const bar = `[${"=".repeat(filled)}${".".repeat(38 - filled)}] ${pctStr}`;

      drawCenteredText("INITIATING COMMUNICATION... GENERATING PROJECT FILES...", 36.6, {
        alpha: 0.92,
        bold: true,
        size: 17.4,
      });
      drawCenteredText(bar, 39.0, { alpha: 0.98, bold: true, size: 18 });
      drawCenteredText("[ CLICK ANYWHERE TO SKIP SEQUENCE ]", 41.8, { alpha: 0.68, size: 16.5 });
    }

    registerHit("boot-skip", 0, 0, COLS, ROWS, () => {
      startBootTransition(now);
    });

    if (elapsed >= BOOT_DURATION) {
      startBootTransition(now);
    }
  }

  // Unique Digital CRT Signal-Lock & Scanline Matrix Sweep Transition
  function drawBootTransition(now, dt) {
    const elapsed = Math.max(0, now - transitionStart);
    const t = Math.max(0, Math.min(1, elapsed / TRANSITION_DURATION));
    const hexGlyphs = "0123456789ABCDEF/:#%*+=<>";
    const lockMsg = isMobileLayout
      ? ">> SIGNAL LOCKED // SAKI-BOMB.CRT <<"
      : ">> SIGNAL LOCKED // MOUNTING SAKI-BOMB.CRT <<";
    const lockCol = Math.max(1, Math.floor((COLS - lockMsg.length) / 2));
    const lockRow = isMobileLayout ? 31.0 : 21.5;

    if (t < 0.24) {
      // Phase 1: Horizontal CRT sync tear + digital packet dissolve (~0.72s)
      const p = t / 0.24;
      drawBootScreen(bootStart + Math.min(BOOT_DURATION, now - bootStart));

      // Tear horizontal digital glitch bands across the screen
      const bandCount = 12;
      for (let i = 0; i < bandCount; i++) {
        const seed = Math.sin(i * 19.3 + Math.floor(elapsed / 48) * 7.1);
        if (Math.abs(seed) > 0.32 - p * 0.25) {
          const row = Math.floor(((i + 0.5) / bandCount) * ROWS);
          const y = cellY(row);
          const h = CELL_H * (1 + (i % 2));
          bCtx.fillStyle = `rgba(0,0,0,${0.65 + p * 0.3})`;
          bCtx.fillRect(0, y, BUF_W, h);

          // Scatter glowing digital noise fragments inside the torn band
          let line = "";
          for (let c = 0; c < COLS; c++) {
            const hVal = Math.sin(c * 12.7 + row * 31.1 + elapsed * 0.02);
            line += hVal > 0.62 - p * 0.25 ? hexGlyphs[Math.abs(Math.floor(hVal * 100)) % hexGlyphs.length] : " ";
          }
          drawText(line, 0, row, { alpha: 0.85 * (1 - p * 0.25), size: 17.5 });
        }
      }

      // Bright horizontal CRT sync bar converging toward vertical center
      const beamY = BUF_H * 0.5;
      const beamHalfH = Math.max(3, (1 - p) * BUF_H * 0.26);
      bCtx.fillStyle = `rgba(255,255,255,${0.18 + p * 0.45})`;
      bCtx.fillRect(PAD_X, beamY - beamHalfH * 0.15, BUF_W - PAD_X * 2, Math.max(4, beamHalfH * 0.3));
    } else if (t < 0.62) {
      // Phase 2: CRT aperture flash + readable SIGNAL LOCKED hold (~1.14s)
      const p = (t - 0.24) / 0.38;
      const openH = Math.max(6, Math.sin(p * Math.PI) * BUF_H * 0.16 + p * BUF_H * 0.42);
      const midY = BUF_H * 0.5;

      // Digital data rain grid fading in
      for (let r = 0; r < ROWS; r += 2) {
        const y = cellY(r);
        if (Math.abs(y - midY) > openH) continue;
        let stream = "";
        for (let c = 0; c < COLS; c++) {
          const n = Math.sin(c * 3.9 + r * 7.3 + Math.floor(elapsed / 55));
          stream += n > 0.55 ? hexGlyphs[Math.abs(Math.floor(n * 97)) % hexGlyphs.length] : " ";
        }
        drawText(stream, 0, r, { alpha: 0.38, size: 16.5 });
      }

      // Bright central horizontal lock-in flare
      bCtx.fillStyle = `rgba(255,255,255,${0.95 - p * 0.65})`;
      bCtx.fillRect(PAD_X, midY - 3, BUF_W - PAD_X * 2, 6);

      drawCenteredInvertedRow(lockRow, lockMsg, { alpha: 0.96, size: isMobileLayout ? 17 : 18 });
    } else {
      // Phase 3: Top-to-bottom digital scanner reveal of the real main terminal (~1.14s)
      const p = (t - 0.62) / 0.38;
      const ease = 1 - Math.pow(1 - p, 2.2);
      const revealRow = ease * (ROWS + 2);
      const revealY = cellY(revealRow);

      // Render the live main terminal underneath
      drawMainTerminal(now, dt);

      // Mask everything below the descending scanner line with dissolving matrix code
      if (revealY < BUF_H) {
        bCtx.fillStyle = "#000000";
        bCtx.fillRect(0, revealY, BUF_W, BUF_H - revealY);

        // Keep SIGNAL LOCKED visible in the center until the scanner beam sweeps past it
        if (revealRow < lockRow) {
          drawCenteredInvertedRow(lockRow, lockMsg, { alpha: 0.96, size: isMobileLayout ? 17 : 18 });
        }

        // Glowing trailing decode band right along the scanner line
        const startR = Math.max(0, Math.floor(revealRow));
        const endR = Math.min(ROWS, startR + 4);
        for (let r = startR; r < endR; r++) {
          const fade = 1 - (r - startR) / 4;
          let decodeLine = "";
          for (let c = 0; c < COLS; c++) {
            const v = Math.sin(c * 5.7 + r * 11.3 + Math.floor(elapsed / 42));
            decodeLine += v > 0.1 ? hexGlyphs[Math.abs(Math.floor(v * 89)) % hexGlyphs.length] : " ";
          }
          drawText(decodeLine, 0, r, { alpha: 0.72 * fade, bold: r === startR, size: 17.5 });
        }

        // Crisp bright phosphor scanner beam
        bCtx.fillStyle = "rgba(255,255,255,0.95)";
        bCtx.fillRect(PAD_X * 0.5, revealY - 2, BUF_W - PAD_X, 4);
        bCtx.fillStyle = "rgba(255,255,255,0.28)";
        bCtx.fillRect(PAD_X * 0.5, revealY - 12, BUF_W - PAD_X, 24);
      }
    }

    if (t >= 1) {
      mode = "main";
      scrambleStart = now;
      commStartTime = now;
      commLastTypedCount = 0;
      setStatus("COMMUNICATION ESTABLISHED. WELCOME TO SAKI-BOMB.CRT.");
    }
  }

  // Classic Low-Refresh CRT Power-Off Collapse (vertical squash -> horizontal line -> fading center phosphor dot)
  function drawShutdownScreen(now, dt) {
    const elapsed = Math.max(0, now - powerAnimStart);
    const rawT = Math.max(0, Math.min(1, elapsed / SHUTDOWN_DURATION));
    const t = Math.floor(rawT * 14) / 14; // Quantized retro CRT discharge steps
    const midX = BUF_W * 0.5;
    const midY = BUF_H * 0.5;

    if (t < 0.45) {
      const p = t / 0.45;
      const scaleY = Math.max(0.012, Math.pow(1 - p, 2.0));
      bCtx.save();
      bCtx.translate(midX, midY);
      bCtx.scale(1 + p * 0.04, scaleY);
      bCtx.translate(-midX, -midY);
      drawMainTerminal(now, dt);
      hitRegions = [];
      bCtx.restore();

      // Intensifying white phosphor discharge line across center as screen squashes
      bCtx.save();
      bCtx.fillStyle = `rgba(255,255,255,${0.25 + p * 0.7})`;
      bCtx.fillRect(PAD_X * 0.5, midY - 2, BUF_W - PAD_X, 4);
      bCtx.restore();
    } else if (t < 0.78) {
      const p = (t - 0.45) / 0.33;
      const lineW = Math.max(12, (BUF_W - PAD_X) * Math.pow(1 - p, 1.8));
      const lineH = p > 0.7 ? 5 : 3;
      bCtx.save();
      bCtx.fillStyle = "rgba(255,255,255,0.28)";
      bCtx.fillRect(midX - lineW * 0.5 - 6, midY - 7, lineW + 12, 14);
      bCtx.fillStyle = "rgba(255,255,255,0.98)";
      bCtx.fillRect(midX - lineW * 0.5, midY - lineH * 0.5, lineW, lineH);
      bCtx.restore();
    } else {
      const p = (t - 0.78) / 0.22;
      const dotAlpha = p < 0.35 ? 0.92 : p < 0.7 ? 0.48 : 0.16;
      bCtx.save();
      bCtx.fillStyle = `rgba(255,255,255,${dotAlpha * 0.32})`;
      bCtx.fillRect(midX - 14, midY - 6, 28, 12);
      bCtx.fillStyle = `rgba(255,255,255,${dotAlpha})`;
      bCtx.fillRect(midX - 5, midY - 3, 10, 6);
      bCtx.restore();
    }

    if (rawT >= 1) {
      mode = "off";
    }
  }

  // Powered-Down CRT Screen: Single Centered Surprise Message + One Power-On Button
  function drawPoweredOffScreen(now) {
    const midX = BUF_W * 0.5;
    const midY = BUF_H * 0.5;
    const msg = SHUTDOWN_MESSAGES[shutdownMsgIdx % SHUTDOWN_MESSAGES.length];

    bCtx.save();
    bCtx.textAlign = "center";
    bCtx.textBaseline = "middle";
    bCtx.font = `700 ${isMobileLayout ? 17.5 : 20}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = "rgba(255,255,255,0.92)";

    if (isMobileLayout) {
      const lines = wrapText(msg, 34);
      lines.forEach((line, idx) => {
        bCtx.fillText(line, midX, midY - 46 + idx * 24);
      });
    } else {
      bCtx.fillText(msg, midX, midY - 34);
    }
    bCtx.restore();

    const btnW = 216;
    const btnH = 44;
    const btnX = Math.round(midX - btnW * 0.5);
    const btnY = Math.round(midY + 18);
    drawTactileButton("power-on-btn", btnX, btnY, btnW, btnH, "⏻ POWER ON", {
      inverted: hoveredId === "power-on-btn",
      fontSize: 16.5,
      onClick: () => triggerPowerOn(),
    });
  }

  // Classic Low-Refresh CRT Power-On Warm-Up (center dot -> horizontal beam -> vertical expand -> sync flicker)
  function drawPowerOnScreen(now, dt) {
    const elapsed = Math.max(0, now - powerAnimStart);
    const rawT = Math.max(0, Math.min(1, elapsed / POWERON_DURATION));
    const t = Math.floor(rawT * 14) / 14; // Quantized retro CRT tube warm-up
    const midX = BUF_W * 0.5;
    const midY = BUF_H * 0.5;

    if (t < 0.22) {
      // Igniting center phosphor dot
      const p = t / 0.22;
      const dotW = 10 + p * 18;
      bCtx.save();
      bCtx.fillStyle = "rgba(255,255,255,0.3)";
      bCtx.fillRect(midX - dotW, midY - 6, dotW * 2, 12);
      bCtx.fillStyle = "rgba(255,255,255,0.98)";
      bCtx.fillRect(midX - dotW * 0.5, midY - 2.5, dotW, 5);
      bCtx.restore();
    } else if (t < 0.42) {
      // Snapping outward into full horizontal CRT scanline
      const p = (t - 0.22) / 0.2;
      const lineW = 28 + (BUF_W - PAD_X - 28) * p;
      bCtx.save();
      bCtx.fillStyle = "rgba(255,255,255,0.28)";
      bCtx.fillRect(midX - lineW * 0.5, midY - 8, lineW, 16);
      bCtx.fillStyle = "rgba(255,255,255,0.98)";
      bCtx.fillRect(midX - lineW * 0.5, midY - 2, lineW, 4);
      bCtx.restore();
    } else if (t < 0.78) {
      // Vertical CRT beam expansion revealing the terminal
      const p = (t - 0.42) / 0.36;
      const scaleY = Math.max(0.03, Math.pow(p, 1.4));
      bCtx.save();
      bCtx.globalAlpha = 0.55 + p * 0.45;
      bCtx.translate(midX, midY);
      bCtx.scale(1, scaleY);
      bCtx.translate(-midX, -midY);
      drawMainTerminal(now, dt);
      hitRegions = [];
      bCtx.restore();

      // Phosphor bloom flash along expanding top/bottom raster edges
      const halfH = BUF_H * 0.5 * scaleY;
      bCtx.save();
      bCtx.fillStyle = `rgba(255,255,255,${0.65 * (1 - p)})`;
      bCtx.fillRect(PAD_X * 0.5, midY - halfH - 2, BUF_W - PAD_X, 3);
      bCtx.fillRect(PAD_X * 0.5, midY + halfH - 1, BUF_W - PAD_X, 3);
      bCtx.restore();
    } else {
      // Brief 2-step CRT horizontal sync lock & warm-up flicker before steady lock-in
      const p = (t - 0.78) / 0.22;
      const jitterX = p < 0.45 ? -5 : p < 0.8 ? 2 : 0;
      const alpha = p < 0.45 ? 0.65 : p < 0.8 ? 0.92 : 1.0;
      bCtx.save();
      bCtx.globalAlpha = alpha;
      if (jitterX !== 0) bCtx.translate(jitterX, 0);
      drawMainTerminal(now, dt);
      hitRegions = [];
      bCtx.restore();
    }

    if (rawT >= 1) {
      mode = "main";
      scrambleStart = now;
      setStatus("CRT TUBE WARMED UP. TERMINAL BACK ONLINE.");
    }
  }

  // Top-Left Live Audio Spectrum Analyzer (reacts dynamically to conversational cadence when comms message is typing)
  function drawAudioSpectrum(now, dt, commState) {
    const isSpeaking = typeof commState === "object" ? Boolean(commState.isTyping) : Boolean(commState);
    const activeChar = (typeof commState === "object" && commState.activeChar ? commState.activeChar : "").toUpperCase();

    const col = 1;
    const row = isMobileLayout ? 2.5 : 3;
    const wCols = isMobileLayout ? 13.0 : 14.8;
    const hRows = isMobileLayout ? 5.0 : 4.4;
    const x = cellX(col);
    const y = cellY(row) - 2;
    const w = wCols * CELL_W;
    const h = hRows * CELL_H + 3;

    // Crisp 1px CRT frame around analyzer
    bCtx.strokeStyle = "rgba(255,255,255,0.72)";
    bCtx.lineWidth = 1.4;
    bCtx.strokeRect(x, y, w, h);

    // Mini header inside analyzer box
    drawText(isSpeaking ? "RX // VOICE" : "RX // IDLE ", col + 0.5, row + 0.12, {
      alpha: isSpeaking ? 0.96 : 0.65,
      bold: true,
      size: isMobileLayout ? 13.0 : 13.6,
    });

    // Subtle divider under mini header
    const barTop = y + 23;
    const barBottom = y + h - 8;
    const padInner = isMobileLayout ? 8 : 10;
    const innerW = w - padInner * 2;
    const visibleBars = isMobileLayout ? 8 : SPECTRUM_BARS;
    const slotW = innerW / visibleBars;
    const barW = Math.max(6, slotW - 5);
    const segStep = 7;
    const segH = 4.5;
    const numSegs = Math.max(1, Math.floor((barBottom - 5 - barTop) / segStep) + 1);

    // Step discrete LED levels on a crisp ~18 Hz retro hardware clock tuned to human speech cadence
    if (spectrumLastStep === 0 || now - spectrumLastStep >= SPECTRUM_STEP_MS) {
      spectrumLastStep = now;
      const stepIdx = Math.floor(now / SPECTRUM_STEP_MS);
      const tStep = stepIdx * (SPECTRUM_STEP_MS * 0.001);

      // Classify active typed character into human voice formant regions & natural pauses
      const isPause = !activeChar || /[\s.,—\-/:;!?]/.test(activeChar);
      const isVowel = /[AEIOUY]/.test(activeChar);
      const isSibilant = /[SZFVTKPCXH]/.test(activeChar);
      const charCode = activeChar ? activeChar.charCodeAt(0) : 0;

      // Natural conversational intonation wave (gentle phrase-level rise and fall)
      const phraseTone = 0.78 + 0.22 * Math.sin(tStep * 3.1) + 0.12 * Math.sin(tStep * 7.4);

      for (let i = 0; i < SPECTRUM_BARS; i++) {
        let targetSegs;
        if (isSpeaking) {
          if (isPause) {
            // Brief natural breath/word-gap dip so speech breaks feel authentic
            targetSegs = i >= 3 && i <= 7 && (stepIdx + i) % 3 === 0 ? 2 : 1;
          } else {
            // Shift active formant center based on spoken phoneme class (vowel vs sibilant vs voiced consonant)
            const formantCenter = isVowel ? 4.4 : isSibilant ? 6.8 : 3.8;
            const formantSpread = isVowel ? 3.4 : isSibilant ? 2.7 : 3.1;
            const dist = (i - formantCenter) / formantSpread;
            const formantBell = Math.exp(-0.5 * dist * dist);

            // Organic per-band voice harmonic variation (deterministic per step & character)
            const harm =
              0.55 +
              0.27 * Math.sin(stepIdx * 1.45 + i * 2.1 + charCode * 0.17) +
              0.18 * Math.cos(stepIdx * 2.35 - i * 1.6 + charCode * 0.31);

            const baseGain = isVowel ? 1.08 : isSibilant ? 0.86 : 0.92;
            const level = Math.min(1.0, Math.max(0.12, formantBell * harm * phraseTone * baseGain));
            targetSegs = Math.max(1, Math.min(numSegs, Math.round(level * numSegs)));
          }
        } else {
          // Calm, subtle standby noise floor (steps gently every 5th tick)
          const idlePhase = Math.floor(stepIdx / 5);
          const idlePulse = Math.sin(idlePhase * 1.1 + i * 0.95);
          targetSegs = idlePulse > 0.55 ? 2 : 1;
        }

        const cur = spectrumLevels[i] || 1;
        if (targetSegs > cur) {
          // Snappy LED rise on spoken syllables
          spectrumLevels[i] = targetSegs;
        } else if (targetSegs < cur) {
          // Natural conversational release (drops 1-2 discrete LEDs per tick on word dips)
          const drop = cur - targetSegs >= 3 ? 2 : 1;
          spectrumLevels[i] = Math.max(targetSegs, cur - drop);
        }

        const lit = spectrumLevels[i];
        if (lit >= spectrumPeaks[i]) {
          spectrumPeaks[i] = lit;
          spectrumPeakHold[i] = 3; // Crisp ~165ms hold on exact LED slot before stepping down
        } else if (spectrumPeakHold[i] > 0) {
          spectrumPeakHold[i] -= 1;
        } else {
          spectrumPeaks[i] = Math.max(lit, spectrumPeaks[i] - 1);
        }
      }
    }

    // Render strictly inside fixed discrete LED pixel slots (zero floating sub-pixel bars)
    for (let i = 0; i < visibleBars; i++) {
      const sampleIdx = isMobileLayout ? Math.min(SPECTRUM_BARS - 1, Math.round((i / (visibleBars - 1)) * (SPECTRUM_BARS - 1))) : i;
      const bx = x + padInner + i * slotW + (slotW - barW) * 0.5;
      const litSegs = spectrumLevels[sampleIdx];
      const peakSegIdx = spectrumPeaks[sampleIdx] - 1;

      for (let s = 0; s < numSegs; s++) {
        const sy = barBottom - 5 - s * segStep;
        if (s < litSegs) {
          const heightRatio = s / Math.max(1, numSegs - 1);
          bCtx.fillStyle = `rgba(255,255,255,${0.72 + heightRatio * 0.28})`;
          bCtx.fillRect(bx, sy, barW, segH);
        } else if (s === peakSegIdx && peakSegIdx >= litSegs) {
          // Discrete peak-hold LED snapped cleanly into its exact pixel slot
          bCtx.fillStyle = "rgba(255,255,255,0.96)";
          bCtx.fillRect(bx, sy, barW, segH);
        } else {
          // Faint unlit segment ticks for authentic hardware spectrum analyzer feel
          bCtx.fillStyle = "rgba(255,255,255,0.12)";
          bCtx.fillRect(bx, sy + 1.5, barW, 1.5);
        }
      }
    }
  }

  // Top-Right Rotating Live Communication Message Box (with Typewriter Animation)
  function drawCommMessageBox(now) {
    const msgLines = COMM_MESSAGES[commIndex % COMM_MESSAGES.length];
    const fullText = msgLines.join("\n");
    const elapsed = Math.max(0, now - commStartTime);
    const totalTypeMs = fullText.length * COMM_CHAR_MS;

    // Auto-advance after typing finishes + hold duration
    if (elapsed >= totalTypeMs + COMM_HOLD_MS) {
      commIndex = (commIndex + 1) % COMM_MESSAGES.length;
      commStartTime = now;
      commLastTypedCount = 0;
      return drawCommMessageBox(now);
    }

    const visibleChars = Math.min(fullText.length, Math.floor(elapsed / COMM_CHAR_MS));
    const isTyping = visibleChars < fullText.length;

    // Optional soft codec key tick when Ambient Audio is enabled
    if (isTyping && visibleChars > commLastTypedCount) {
      commLastTypedCount = visibleChars;
      if (visibleChars % 2 === 0 && !activeModal) {
        playBlip(760 + (visibleChars % 5) * 35, 0.012);
      }
    }

    const sliced = fullText.slice(0, visibleChars);
    const typedLines = sliced.split("\n");
    const blinkOn = Math.floor(now / 360) % 2 === 0;
    const cursor = isTyping || blinkOn ? "█" : " ";

    // Append blinking block cursor to the active line
    const lastIdx = typedLines.length - 1;
    typedLines[lastIdx] = (typedLines[lastIdx] || "") + cursor;

    const msgNum = `${String((commIndex % COMM_MESSAGES.length) + 1).padStart(2, "0")}/${String(COMM_MESSAGES.length).padStart(2, "0")}`;

    if (isMobileLayout) {
      const mobileCols = 45;
      const flatFull = fullText.replace(/\n/g, " ");
      const fullWrapped = wrapText(flatFull, mobileCols - 1).slice(0, 3);
      let rem = visibleChars;
      const displayLines = ["", "", ""];
      let cursorLine = 0;
      for (let li = 0; li < fullWrapped.length; li++) {
        const seg = fullWrapped[li];
        if (rem <= 0) break;
        const take = Math.min(seg.length, rem);
        displayLines[li] = seg.slice(0, take);
        cursorLine = li;
        rem -= seg.length + 1;
      }
      displayLines[cursorLine] = (displayLines[cursorLine] || "") + cursor;

      const headerLeft = `COMM [${msgNum}]`;
      const stateTag = isTyping ? "● TRANSMITTING..." : "● LIVE [TAP NEXT]";
      const padSpaces = Math.max(2, mobileCols - headerLeft.length - stateTag.length);
      const headerLine = `${headerLeft}${" ".repeat(padSpaces)}${stateTag}`;

      const boxLines = [headerLine, "-".repeat(mobileCols), displayLines[0], displayLines[1], displayLines[2]];
      drawInvertedBox(14.8, 2.5, 28.2, 5.0, boxLines, { padCols: 0.75, size: 15.0 });

      if (!activeModal) {
        registerHit("comm-next", 14.8, 2.5, 28.2, 5.0, () => {
          commIndex = (commIndex + 1) % COMM_MESSAGES.length;
          commStartTime = performance.now();
          commLastTypedCount = 0;
          playBlip(640, 0.025);
        });
      }
    } else {
      const stateTag = isTyping ? "● TRANSMITTING..." : "● LIVE  [CLICK NEXT]";
      const headerLeft = `INCOMING COMM // ${profile.name} [${msgNum}]`;
      const padSpaces = Math.max(2, 62 - headerLeft.length - stateTag.length);
      const headerLine = `${headerLeft}${" ".repeat(padSpaces)}${stateTag}`;

      const boxLines = [
        headerLine,
        "-".repeat(62),
        typedLines[0] || "",
        typedLines[1] || "",
      ];

      drawInvertedBox(17, 3, 65, 4.4, boxLines, { padCols: 1.2, size: 16.8 });

      if (!activeModal) {
        registerHit("comm-next", 17, 3, 65, 4.4, () => {
          commIndex = (commIndex + 1) % COMM_MESSAGES.length;
          commStartTime = performance.now();
          commLastTypedCount = 0;
          playBlip(640, 0.025);
        });
      }
    }

    return {
      isTyping,
      activeChar: visibleChars > 0 ? fullText[visibleChars - 1] : "",
    };
  }

  // Retro Hardware UI Drawing Primitives (rendered inside the curved CRT glass)
  function drawTactileButton(id, x, y, w, h, label, { active = false, inverted = false, fontSize = 14.8, onClick } = {}) {
    const isHov = hoveredId === id;
    const isPressed = pressedButtonId === id && performance.now() < pressedUntil;
    const offset = isPressed ? 2 : 0;

    // Subtle 3D hardware bevel shadow
    if (!isPressed) {
      bCtx.fillStyle = "rgba(255,255,255,0.22)";
      bCtx.fillRect(x + 2.5, y + 2.5, w, h);
    }

    const bx = x + offset;
    const by = y + offset;
    const fillSolid = inverted || isPressed || (active && isHov);

    if (fillSolid) {
      bCtx.fillStyle = `rgba(255,255,255,${isHov || isPressed ? 0.98 : 0.9})`;
      bCtx.fillRect(bx, by, w, h);
    } else {
      bCtx.fillStyle = isHov ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.88)";
      bCtx.fillRect(bx, by, w, h);
      bCtx.strokeStyle = `rgba(255,255,255,${isHov || active ? 0.96 : 0.65})`;
      bCtx.lineWidth = isHov || active ? 1.8 : 1.3;
      bCtx.strokeRect(bx, by, w, h);
    }

    bCtx.font = `700 ${fontSize}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = fillSolid ? "#000000" : `rgba(255,255,255,${isHov ? 1.0 : 0.9})`;
    bCtx.textAlign = "center";
    bCtx.textBaseline = "middle";
    bCtx.fillText(label, bx + w * 0.5, by + h * 0.5 + 0.5);
    bCtx.textAlign = "left";
    bCtx.textBaseline = "top";

    if (!activeModal && onClick) {
      registerPixelHit(id, x, y, w, h, () => {
        flashButton(id);
        onClick();
      });
    }
  }

  function drawRetroSwitch(id, x, y, w, h, label, isOn, onToggle) {
    const isHov = hoveredId === id;
    bCtx.fillStyle = isHov ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.86)";
    bCtx.fillRect(x, y, w, h);
    bCtx.strokeStyle = `rgba(255,255,255,${isHov ? 0.98 : isOn ? 0.78 : 0.48})`;
    bCtx.lineWidth = isHov ? 1.7 : 1.2;
    bCtx.strokeRect(x, y, w, h);

    // Mechanical LED indicator pill on left
    const ledX = x + 9;
    const ledY = y + (h - 11) * 0.5;
    if (isOn) {
      bCtx.fillStyle = "rgba(255,255,255,0.98)";
      bCtx.fillRect(ledX, ledY, 13, 11);
    } else {
      bCtx.strokeStyle = "rgba(255,255,255,0.55)";
      bCtx.lineWidth = 1.2;
      bCtx.strokeRect(ledX, ledY, 13, 11);
    }

    bCtx.font = `700 14.5px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = `rgba(255,255,255,${isOn || isHov ? 0.96 : 0.65})`;
    bCtx.textBaseline = "middle";
    bCtx.fillText(label, x + 30, y + h * 0.5 + 0.5);

    // Right status tag
    const tag = isOn ? "ON" : "OFF";
    bCtx.textAlign = "right";
    bCtx.fillStyle = `rgba(255,255,255,${isOn ? 0.95 : 0.45})`;
    bCtx.fillText(tag, x + w - 9, y + h * 0.5 + 0.5);
    bCtx.textAlign = "left";
    bCtx.textBaseline = "top";

    if (!activeModal && onToggle) {
      registerPixelHit(id, x, y, w, h, () => {
        flashButton(id);
        onToggle();
      });
    }
  }

  function drawRotaryKnob({ id, cx, cy, label, valueText, value, min, max, step, onSet, onClickStep }) {
    const isHov = hoveredId === id;
    const isDragging = activeKnobDrag && activeKnobDrag.id === id;
    const norm = Math.max(0, Math.min(1, (value - min) / (max - min)));
    const startAngle = Math.PI * 0.75; // 135 deg (bottom-left)
    const sweepAngle = Math.PI * 1.5; // 270 deg sweep
    const angle = startAngle + norm * sweepAngle;

    const knobR = 30;

    // Label above knob
    bCtx.font = `700 14px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = `rgba(255,255,255,${isHov || isDragging ? 1.0 : 0.78})`;
    bCtx.textAlign = "center";
    bCtx.textBaseline = "top";
    bCtx.fillText(label, cx, cy - knobR - 27);

    // Minimalist simple circle body
    bCtx.beginPath();
    bCtx.arc(cx, cy, knobR, 0, Math.PI * 2);
    bCtx.fillStyle = isDragging ? "rgba(255,255,255,0.16)" : isHov ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.92)";
    bCtx.fill();
    bCtx.strokeStyle = isDragging || isHov ? "rgba(255,255,255,1.0)" : "rgba(255,255,255,0.82)";
    bCtx.lineWidth = isDragging ? 2.4 : 1.8;
    bCtx.stroke();

    // Clean single indicator line from center toward rim
    bCtx.beginPath();
    bCtx.moveTo(cx + Math.cos(angle) * 6, cy + Math.sin(angle) * 6);
    bCtx.lineTo(cx + Math.cos(angle) * (knobR - 3), cy + Math.sin(angle) * (knobR - 3));
    bCtx.strokeStyle = "rgba(255,255,255,1.0)";
    bCtx.lineWidth = 2.6;
    bCtx.lineCap = "round";
    bCtx.stroke();
    bCtx.lineCap = "butt";

    // Minimal digital readout below knob
    const pillW = 84;
    const pillH = 20;
    const pillX = cx - pillW * 0.5;
    const pillY = cy + knobR + 10;
    bCtx.fillStyle = isDragging ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,0.08)";
    bCtx.fillRect(pillX, pillY, pillW, pillH);
    bCtx.strokeStyle = `rgba(255,255,255,${isDragging || isHov ? 0.85 : 0.42})`;
    bCtx.lineWidth = 1.0;
    bCtx.strokeRect(pillX, pillY, pillW, pillH);

    bCtx.font = `700 13.8px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = isDragging ? "#000000" : "rgba(255,255,255,0.94)";
    bCtx.textBaseline = "middle";
    bCtx.fillText(valueText, cx, pillY + pillH * 0.5 + 0.5);
    bCtx.textAlign = "left";
    bCtx.textBaseline = "top";

    if (!activeModal) {
      registerPixelHit(
        id,
        cx - knobR - 16,
        cy - knobR - 28,
        (knobR + 16) * 2,
        (knobR + 28) + knobR + 34,
        null,
        null,
        {
          isKnob: true,
          knobSpec: { id, value, min, max, step, onSet, onClickStep },
        }
      );
    }
  }

  // Bottom Full-Width Analog Terminal Deck (Rotary Knobs + Toggle Switches + Deck Nav Buttons)
  function drawAnalogDeck(now = performance.now(), dt = 0.016) {
    const deckX = cellX(1);
    const deckY = cellY(34.7);
    const deckW = 81 * CELL_W;
    const DECK_STEPS = 6;
    const DECK_STEP_MS = 52; // Chunky ~19 Hz discrete CRT tube power-on / collapse steps
    const deckH = 9.0 * CELL_H;

    // Advance discrete CRT power-on / collapse steps
    const targetStep = desktopDeckOpen ? DECK_STEPS : 0;
    if (desktopDeckStep !== targetStep && now - desktopDeckLastTick >= DECK_STEP_MS) {
      desktopDeckLastTick = now;
      desktopDeckStep += desktopDeckStep < targetStep ? 1 : -1;
    }

    const toggleW = 144;
    const toggleH = 24;
    const toggleX = deckX + deckW - toggleW - 18;
    const toggleY = deckY - 12;

    const toggleDeck = () => {
      desktopDeckOpen = !desktopDeckOpen;
      desktopDeckLastTick = performance.now() - DECK_STEP_MS;
      if (!desktopDeckOpen) {
        deckClosedMsgIdx = (deckClosedMsgIdx + 1) % DECK_CLOSED_QUIPS.length;
        setStatus("ANALOG TERMINAL DECK HIDDEN. CLICK [▲ OPEN DECK] TO EXPAND.");
        playBlip(420, 0.045);
      } else {
        setStatus("ANALOG TERMINAL DECK OPENED. DRAG KNOBS OR FLIP SWITCHES.");
        playBlip(680, 0.045);
      }
    };

    // 1. Minimal Borderless Standby Text (shown cleanly when tube is powered off at step 0)
    if (desktopDeckStep === 0) {
      bCtx.save();
      const centerX = deckX + deckW * 0.5;
      const quip = DECK_CLOSED_QUIPS[deckClosedMsgIdx % DECK_CLOSED_QUIPS.length];
      bCtx.textAlign = "center";
      bCtx.textBaseline = "middle";
      bCtx.font = `700 17.5px "Share Tech Mono", "IBM Plex Mono", monospace`;
      bCtx.fillStyle = "rgba(255,255,255,0.9)";
      bCtx.fillText(quip, centerX, deckY + deckH * 0.42);

      const telemetry = `PHOSPHOR: ${currentPhosphor().name}   |   GAIN: ${crtConfig.gain}%   |   GLOW: ${crtConfig.glow}%   |   SCANLINES: ${crtConfig.scanlines ? "ON" : "OFF"}   |   CLICK TO OPEN`;
      bCtx.font = `500 14.2px "Share Tech Mono", "IBM Plex Mono", monospace`;
      bCtx.fillStyle = "rgba(255,255,255,0.48)";
      bCtx.fillText(telemetry, centerX, deckY + deckH * 0.64);
      bCtx.restore();

      if (!activeModal) {
        registerPixelHit("deck-hatch-open", deckX, deckY + 18, deckW, deckH - 18, toggleDeck);
      }
    }

    // 2. Retro CRT Tube Collapse / Power-On Beam (steps 1..3: center dot -> horizontal phosphor line -> warm flash)
    const midX = deckX + deckW * 0.5;
    const midY = deckY + deckH * 0.5;
    if (desktopDeckStep >= 1 && desktopDeckStep <= 3) {
      bCtx.save();
      if (desktopDeckStep === 1) {
        // Tiny glowing center CRT discharge dot
        bCtx.fillStyle = "rgba(255,255,255,0.35)";
        bCtx.fillRect(midX - 24, midY - 4, 48, 8);
        bCtx.fillStyle = "rgba(255,255,255,0.96)";
        bCtx.fillRect(midX - 8, midY - 2, 16, 4);
      } else if (desktopDeckStep === 2) {
        // Crisp horizontal CRT phosphor beam snapping across width
        const lineW = deckW * 0.62;
        bCtx.fillStyle = "rgba(255,255,255,0.22)";
        bCtx.fillRect(midX - lineW * 0.5, midY - 6, lineW, 12);
        bCtx.fillStyle = "rgba(255,255,255,0.98)";
        bCtx.fillRect(midX - lineW * 0.5, midY - 1.5, lineW, 3);
      } else {
        // Full-width horizontal CRT beam + brief vertical phosphor flare before deck snaps in
        bCtx.fillStyle = "rgba(255,255,255,0.14)";
        bCtx.fillRect(deckX, midY - 24, deckW, 48);
        bCtx.fillStyle = "rgba(255,255,255,0.95)";
        bCtx.fillRect(deckX, midY - 2, deckW, 4);
        bCtx.strokeStyle = "rgba(255,255,255,0.38)";
        bCtx.lineWidth = 1.2;
        bCtx.strokeRect(deckX, deckY + deckH * 0.28, deckW, deckH * 0.44);
      }
      bCtx.restore();
    }

    // 3. Full Open Analog Terminal Deck (steps 4..5: brief CRT phosphor warm-up flicker + sync snap; step 6: steady)
    const hitMarkBeforeDeck = hitRegions.length;
    if (desktopDeckStep >= 4) {
      const deckAlpha = desktopDeckStep === 4 ? 0.36 : desktopDeckStep === 5 ? 0.78 : 1.0;
      const syncJitterX = desktopDeckStep === 4 ? -5 : desktopDeckStep === 5 ? 2 : 0;

      bCtx.save();
      bCtx.globalAlpha = deckAlpha;
      if (syncJitterX !== 0) bCtx.translate(syncJitterX, 0);

      // Outer hardware bezel
      bCtx.fillStyle = "rgba(0,0,0,0.94)";
      bCtx.fillRect(deckX, deckY, deckW, deckH);
      bCtx.strokeStyle = "rgba(255,255,255,0.78)";
      bCtx.lineWidth = 1.6;
      bCtx.strokeRect(deckX, deckY, deckW, deckH);

      // Subtle inner hairline bezel
      bCtx.strokeStyle = "rgba(255,255,255,0.22)";
      bCtx.lineWidth = 1;
      bCtx.strokeRect(deckX + 4, deckY + 4, deckW - 8, deckH - 8);

      // Embossed deck title on top border
      const deckTitle = " ANALOG TERMINAL DECK // DRAG OR CLICK DIALS ";
      const titleW = deckTitle.length * 8.6;
      bCtx.fillStyle = "#000000";
      bCtx.fillRect(deckX + 18, deckY - 8, titleW, 16);
      bCtx.font = `700 13.8px "Share Tech Mono", "IBM Plex Mono", monospace`;
      bCtx.fillStyle = "rgba(255,255,255,0.92)";
      bCtx.textBaseline = "top";
      bCtx.fillText(deckTitle, deckX + 20, deckY - 7);

    // Vertical section dividers inside the deck
    const div1X = cellX(46.0);
    const div2X = cellX(63.4);
    bCtx.strokeStyle = "rgba(255,255,255,0.32)";
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.moveTo(div1X, deckY + 12);
    bCtx.lineTo(div1X, deckY + deckH - 12);
    bCtx.moveTo(div2X, deckY + 12);
    bCtx.lineTo(div2X, deckY + deckH - 12);
    bCtx.stroke();

    // BAY 1: 4 Minimalist Rotary Knobs (Phosphor Gain, Glyph Glow, Lens Curve, Phosphor Clr)
    const knobY = deckY + deckH * 0.51;
    drawRotaryKnob({
      id: "knob-gain",
      cx: cellX(6.8),
      cy: knobY,
      label: "PHOSPHOR GAIN",
      valueText: `${crtConfig.gain}%`,
      value: crtConfig.gain,
      min: 50,
      max: 140,
      step: 5,
      onSet: (v) => {
        crtConfig.gain = Math.round(v);
        setStatus(`PHOSPHOR GAIN DIAL: ${crtConfig.gain}%`);
      },
      onClickStep: () => {
        const next = crtConfig.gain + 15 > 140 ? 50 : crtConfig.gain + 15;
        crtConfig.gain = next;
        setStatus(`PHOSPHOR GAIN DIAL: ${crtConfig.gain}%`);
      },
    });

    drawRotaryKnob({
      id: "knob-glow",
      cx: cellX(17.9),
      cy: knobY,
      label: "GLYPH GLOW",
      valueText: `${crtConfig.glow}%`,
      value: crtConfig.glow,
      min: 0,
      max: 150,
      step: 5,
      onSet: (v) => {
        crtConfig.glow = Math.round(v);
        setStatus(`GLYPH GLOW DIAL: ${crtConfig.glow}%`);
      },
      onClickStep: () => {
        const next = crtConfig.glow + 25 > 150 ? 0 : crtConfig.glow + 25;
        crtConfig.glow = next;
        setStatus(`GLYPH GLOW DIAL: ${crtConfig.glow}%`);
      },
    });

    drawRotaryKnob({
      id: "knob-curve",
      cx: cellX(29.0),
      cy: knobY,
      label: "LENS CURVE",
      valueText: `${crtConfig.curvature}%`,
      value: crtConfig.curvature,
      min: 0,
      max: 100,
      step: 5,
      onSet: (v) => {
        crtConfig.curvature = Math.round(v);
        setStatus(`LENS CURVATURE DIAL: ${crtConfig.curvature}%`);
      },
      onClickStep: () => {
        const next = crtConfig.curvature + 20 > 100 ? 0 : crtConfig.curvature + 20;
        crtConfig.curvature = next;
        setStatus(`LENS CURVATURE DIAL: ${crtConfig.curvature}%`);
      },
    });

    drawRotaryKnob({
      id: "knob-color",
      cx: cellX(40.1),
      cy: knobY,
      label: "PHOSPHOR CLR",
      valueText: currentPhosphor().name,
      value: crtConfig.phosphorIndex,
      min: 0,
      max: PHOSPHORS.length - 1,
      step: 1,
      onSet: (v) => {
        const idx = Math.max(0, Math.min(PHOSPHORS.length - 1, Math.round(v)));
        if (idx !== crtConfig.phosphorIndex) {
          crtConfig.phosphorIndex = idx;
          syncCssPhosphor();
          setStatus(`PHOSPHOR COLOR DIAL: ${currentPhosphor().name}`);
          playBlip(540 + idx * 35, 0.02);
        }
      },
      onClickStep: () => {
        crtConfig.phosphorIndex = (crtConfig.phosphorIndex + 1) % PHOSPHORS.length;
        syncCssPhosphor();
        setStatus(`PHOSPHOR COLOR DIAL: ${currentPhosphor().name}`);
        playBlip(620, 0.025);
      },
    });

    // BAY 2: 4 Mechanical Toggle Switches
    const swX = div1X + 14;
    const swW = div2X - div1X - 28;
    const swH = 29;
    const swStartY = deckY + 26;
    const swGap = 8;

    drawText("SWITCHES", 47.0, 35.15, { alpha: 0.62, bold: true, size: 13.4 });

    drawRetroSwitch("sw-scan", swX, swStartY, swW, swH, "SCANLINES", crtConfig.scanlines, () => {
      crtConfig.scanlines = !crtConfig.scanlines;
      setStatus(`SCANLINES SWITCH: ${crtConfig.scanlines ? "ON" : "OFF"}`);
      playBlip(560);
    });

    drawRetroSwitch("sw-spin", swX, swStartY + (swH + swGap), swW, swH, "AUTO-SPIN", crtConfig.yRotation, () => {
      crtConfig.yRotation = !crtConfig.yRotation;
      setStatus(`AUTO-SPIN SWITCH: ${crtConfig.yRotation ? "ON" : "OFF"}`);
      playBlip(560);
    });

    drawRetroSwitch(
      "sw-raster",
      swX,
      swStartY + (swH + swGap) * 2,
      swW,
      swH,
      crtConfig.rasterMode === "ascii" ? "RASTER:ASC" : "RASTER:BLK",
      crtConfig.rasterMode === "blocks",
      () => {
        crtConfig.rasterMode = crtConfig.rasterMode === "ascii" ? "blocks" : "ascii";
        setStatus(`RASTER SWITCH: ${crtConfig.rasterMode === "ascii" ? "ASCII CHARACTERS" : "SHADE BLOCKS"}`);
        playBlip(600);
      }
    );

    drawRetroSwitch("sw-audio", swX, swStartY + (swH + swGap) * 3, swW, swH, "AUDIO SFX", crtConfig.audio, () => {
      setAmbientAudio(!crtConfig.audio);
      setStatus(`AUDIO SFX SWITCH: ${crtConfig.audio ? "ON" : "OFF"}`);
      playBlip(680);
    });

    // BAY 3: Tactile Navigation & Deck Push-Buttons (2 x 3 pad)
    const padX = div2X + 14;
    const padTotalW = deckX + deckW - padX - 14;
    const btnGapX = 10;
    const btnGapY = 10;
    const btnW = (padTotalW - btnGapX) * 0.5;
    const btnH = 40;
    const padStartY = deckY + 28;

    drawText("DECK CONTROLS", 64.4, 35.15, { alpha: 0.62, bold: true, size: 13.4 });

    drawTactileButton("deck-prev", padX, padStartY, btnW, btnH, "◀ PREV", {
      onClick: () => selectMenu((activeTrack + 4) % 5, false),
    });
    drawTactileButton("deck-next", padX + btnW + btnGapX, padStartY, btnW, btnH, "NEXT ▶", {
      onClick: () => selectMenu((activeTrack + 1) % 5, false),
    });

    drawTactileButton("deck-gallery", padX, padStartY + btnH + btnGapY, btnW, btnH, "GALLERY", {
      inverted: true,
      onClick: () => openModal("art"),
    });
    drawTactileButton("deck-signal", padX + btnW + btnGapX, padStartY + btnH + btnGapY, btnW, btnH, "SIGNAL", {
      onClick: () => openModal("secret"),
    });

    drawTactileButton("deck-reboot", padX, padStartY + (btnH + btnGapY) * 2, btnW, btnH, "REBOOT", {
      onClick: () => triggerShutdown(),
    });
    drawTactileButton("deck-default", padX + btnW + btnGapX, padStartY + (btnH + btnGapY) * 2, btnW, btnH, "DEFAULTS", {
      onClick: () => {
        const prevAudio = crtConfig.audio;
        crtConfig = { ...DEFAULT_CRT };
        if (prevAudio) setAmbientAudio(false);
        syncCssPhosphor();
        rotX = 0.12;
        rotY = 0.98;
        zoom = 1.15;
        setStatus("ALL ANALOG DIALS & SWITCHES RESET TO FACTORY DEFAULTS.");
        playBlip(520);
      },
    });

      bCtx.restore();

      // Disable deck control hits while the CRT tube is mid-warmup
      if (desktopDeckStep < DECK_STEPS) {
        hitRegions.length = hitMarkBeforeDeck;
      }
    }

    // 3. Always-accessible Top-Right Deck Toggle Latch
    bCtx.fillStyle = "#000000";
    bCtx.fillRect(toggleX - 6, toggleY - 2, toggleW + 12, toggleH + 4);
    drawTactileButton(
      "deck-toggle",
      toggleX,
      toggleY,
      toggleW,
      toggleH,
      desktopDeckOpen ? "▼ HIDE DECK" : "▲ OPEN DECK",
      {
        inverted: !desktopDeckOpen,
        fontSize: 13.4,
        onClick: toggleDeck,
      }
    );
  }

  // Compact Mobile Portrait Analog CRT Deck (2x2 Knobs + 2x2 Switches + Track/Defaults Bar)
  function drawMobileAnalogDeck() {
    const deckX = cellX(1);
    const deckY = cellY(35.0);
    const deckW = 42 * CELL_W;
    const deckH = 25.4 * CELL_H;

    // Outer double hardware bezel
    bCtx.fillStyle = "rgba(0,0,0,0.88)";
    bCtx.fillRect(deckX, deckY, deckW, deckH);
    bCtx.strokeStyle = "rgba(255,255,255,0.78)";
    bCtx.lineWidth = 1.6;
    bCtx.strokeRect(deckX, deckY, deckW, deckH);

    bCtx.strokeStyle = "rgba(255,255,255,0.22)";
    bCtx.lineWidth = 1;
    bCtx.strokeRect(deckX + 4, deckY + 4, deckW - 8, deckH - 8);

    const deckTitle = " ANALOG CRT DECK // DRAG OR TAP ";
    const titleW = deckTitle.length * 8.4;
    bCtx.fillStyle = "#000000";
    bCtx.fillRect(deckX + 16, deckY - 8, titleW, 16);
    bCtx.font = `700 13.6px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = "rgba(255,255,255,0.92)";
    bCtx.textBaseline = "top";
    bCtx.fillText(deckTitle, deckX + 18, deckY - 7);

    // 2x2 Rotary Knobs with generous thumb spacing
    const colLeftX = deckX + deckW * 0.27;
    const colRightX = deckX + deckW * 0.73;
    const knobRow1Y = deckY + 84;
    const knobRow2Y = deckY + 216;

    drawRotaryKnob({
      id: "knob-gain",
      cx: colLeftX,
      cy: knobRow1Y,
      label: "PHOSPHOR GAIN",
      valueText: `${crtConfig.gain}%`,
      value: crtConfig.gain,
      min: 50,
      max: 140,
      step: 5,
      onSet: (v) => {
        crtConfig.gain = Math.round(v);
        setStatus(`PHOSPHOR GAIN: ${crtConfig.gain}%`);
      },
      onClickStep: () => {
        crtConfig.gain = crtConfig.gain + 15 > 140 ? 50 : crtConfig.gain + 15;
        setStatus(`PHOSPHOR GAIN: ${crtConfig.gain}%`);
      },
    });

    drawRotaryKnob({
      id: "knob-glow",
      cx: colRightX,
      cy: knobRow1Y,
      label: "GLYPH GLOW",
      valueText: `${crtConfig.glow}%`,
      value: crtConfig.glow,
      min: 0,
      max: 150,
      step: 5,
      onSet: (v) => {
        crtConfig.glow = Math.round(v);
        setStatus(`GLYPH GLOW: ${crtConfig.glow}%`);
      },
      onClickStep: () => {
        crtConfig.glow = crtConfig.glow + 25 > 150 ? 0 : crtConfig.glow + 25;
        setStatus(`GLYPH GLOW: ${crtConfig.glow}%`);
      },
    });

    drawRotaryKnob({
      id: "knob-curve",
      cx: colLeftX,
      cy: knobRow2Y,
      label: "LENS CURVE",
      valueText: `${crtConfig.curvature}%`,
      value: crtConfig.curvature,
      min: 0,
      max: 100,
      step: 5,
      onSet: (v) => {
        crtConfig.curvature = Math.round(v);
        setStatus(`LENS CURVATURE: ${crtConfig.curvature}%`);
      },
      onClickStep: () => {
        crtConfig.curvature = crtConfig.curvature + 20 > 100 ? 0 : crtConfig.curvature + 20;
        setStatus(`LENS CURVATURE: ${crtConfig.curvature}%`);
      },
    });

    drawRotaryKnob({
      id: "knob-color",
      cx: colRightX,
      cy: knobRow2Y,
      label: "PHOSPHOR CLR",
      valueText: currentPhosphor().name,
      value: crtConfig.phosphorIndex,
      min: 0,
      max: PHOSPHORS.length - 1,
      step: 1,
      onSet: (v) => {
        const idx = Math.max(0, Math.min(PHOSPHORS.length - 1, Math.round(v)));
        if (idx !== crtConfig.phosphorIndex) {
          crtConfig.phosphorIndex = idx;
          syncCssPhosphor();
          setStatus(`PHOSPHOR: ${currentPhosphor().name}`);
          playBlip(540 + idx * 35, 0.02);
        }
      },
      onClickStep: () => {
        crtConfig.phosphorIndex = (crtConfig.phosphorIndex + 1) % PHOSPHORS.length;
        syncCssPhosphor();
        setStatus(`PHOSPHOR: ${currentPhosphor().name}`);
        playBlip(620, 0.025);
      },
    });

    // Horizontal divider above switches
    const div1Y = deckY + 286;
    bCtx.strokeStyle = "rgba(255,255,255,0.28)";
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.moveTo(deckX + 14, div1Y);
    bCtx.lineTo(deckX + deckW - 14, div1Y);
    bCtx.stroke();

    // 2x2 Mechanical Toggle Switches
    const pad = 16;
    const swGapX = 12;
    const swGapY = 10;
    const swW = (deckW - pad * 2 - swGapX) * 0.5;
    const swH = 38;
    const swStartY = div1Y + 18;

    drawRetroSwitch("sw-scan", deckX + pad, swStartY, swW, swH, "SCANLINES", crtConfig.scanlines, () => {
      crtConfig.scanlines = !crtConfig.scanlines;
      setStatus(`SCANLINES: ${crtConfig.scanlines ? "ON" : "OFF"}`);
      playBlip(560);
    });
    drawRetroSwitch("sw-spin", deckX + pad + swW + swGapX, swStartY, swW, swH, "AUTO-SPIN", crtConfig.yRotation, () => {
      crtConfig.yRotation = !crtConfig.yRotation;
      setStatus(`AUTO-SPIN: ${crtConfig.yRotation ? "ON" : "OFF"}`);
      playBlip(560);
    });
    drawRetroSwitch(
      "sw-raster",
      deckX + pad,
      swStartY + swH + swGapY,
      swW,
      swH,
      crtConfig.rasterMode === "ascii" ? "RASTER:ASC" : "RASTER:BLK",
      crtConfig.rasterMode === "blocks",
      () => {
        crtConfig.rasterMode = crtConfig.rasterMode === "ascii" ? "blocks" : "ascii";
        setStatus(`RASTER: ${crtConfig.rasterMode.toUpperCase()}`);
        playBlip(600);
      }
    );
    drawRetroSwitch("sw-audio", deckX + pad + swW + swGapX, swStartY + swH + swGapY, swW, swH, "AUDIO SFX", crtConfig.audio, () => {
      setAmbientAudio(!crtConfig.audio);
      setStatus(`AUDIO SFX: ${crtConfig.audio ? "ON" : "OFF"}`);
      playBlip(680);
    });

    // Horizontal divider above footer buttons
    const div2Y = swStartY + swH * 2 + swGapY + 16;
    bCtx.strokeStyle = "rgba(255,255,255,0.28)";
    bCtx.beginPath();
    bCtx.moveTo(deckX + 14, div2Y);
    bCtx.lineTo(deckX + deckW - 14, div2Y);
    bCtx.stroke();

    // 3-Button Deck Footer Pad
    const btnY = div2Y + 16;
    const btnGap = 10;
    const btnW = (deckW - pad * 2 - btnGap * 2) / 3;
    const btnH = 42;
    drawTactileButton("deck-reboot", deckX + pad, btnY, btnW, btnH, "REBOOT", {
      fontSize: 14.5,
      onClick: () => triggerShutdown(),
    });
    drawTactileButton("deck-signal", deckX + pad + btnW + btnGap, btnY, btnW, btnH, "SIGNAL", {
      fontSize: 14.5,
      onClick: () => openModal("secret"),
    });
    drawTactileButton("deck-default", deckX + pad + (btnW + btnGap) * 2, btnY, btnW, btnH, "DEFAULTS", {
      fontSize: 14.5,
      onClick: () => {
        const prevAudio = crtConfig.audio;
        crtConfig = { ...DEFAULT_CRT };
        if (prevAudio) setAmbientAudio(false);
        syncCssPhosphor();
        rotX = 0.12;
        rotY = 0.98;
        zoom = 1.15;
        setStatus("ALL ANALOG DIALS & SWITCHES RESET.");
        playBlip(520);
      },
    });
  }

  // Portrait Pocket-CRT Mobile Terminal Layout (44 x 64 grid)
  function drawMobileMainTerminal(now, dt) {
    const tracks = getTracks();
    const track = tracks[activeTrack];

    if (crtConfig.yRotation && !isDragging3D && !activeModal) {
      rotY += dt * 0.62;
    }

    // 1. Top Status Bar
    const shortName = String(profile.name || "SAKI-BOMB").slice(0, 26);
    drawText(`↗${shortName}`, 1, 0.5, { alpha: 0.92, bold: true, size: 16.5 });
    drawRightText("SAKI-BOMB.CRT ↗", 0.5, { alpha: 0.88, bold: true, size: 16.5 });

    // 2. Stepped LED Audio Spectrum + Live Typing Comms Box
    const commState = drawCommMessageBox(now);
    drawAudioSpectrum(now, dt, commState);

    // 3. Center Interactive 3D ASCII Stage (rows 8.6..30.6)
    const stageHeader = scrambleText(`TRACK: ${track.headerTitle}`, now).slice(0, 56);
    const dotsCount = Math.max(2, 62 - stageHeader.length);
    drawText(`${stageHeader}${".".repeat(dotsCount)}`, 1, 8.6, { alpha: 0.96, bold: true, size: 17.2 });
    drawText(truncateClean(scrambleText(track.subtitle, now), 70), 1, 9.9, { alpha: 0.72, size: 15.2 });
    drawText(truncateClean(track.sceneTag, 70), 1, 11.1, { alpha: 0.88, size: 15.2 });

    const mobMeshCols = 44;
    const mobMeshSize = 18.0;
    const meshRows = window.ASCII3D.renderMeshToGrid(
      track.mesh,
      mobMeshCols,
      16,
      rotX,
      rotY,
      0.04,
      zoom,
      crtConfig.rasterMode,
      now / 1000
    );
    bCtx.save();
    bCtx.font = `500 ${mobMeshSize}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = "rgba(255,255,255,0.94)";
    bCtx.textBaseline = "top";
    const mobMeshW = bCtx.measureText("M".repeat(mobMeshCols)).width;
    const mobMeshX = Math.round((BUF_W - mobMeshW) * 0.5);
    meshRows.forEach((line, i) => {
      bCtx.fillText(line, mobMeshX, cellY(12.3 + i));
    });
    bCtx.restore();

    if (!activeModal) {
      registerHit("stage-3d", 1, 12.0, 42, 16.5, () => {});
    }

    const ctrlX = cellX(1);
    const ctrlTotalW = 42 * CELL_W;

    drawText(truncateClean(scrambleText(track.footerLine1, now), 70), 1, 28.8, { alpha: 0.84, size: 15.0 });
    drawText(truncateClean(scrambleText(track.footerLine2, now), 70), 1, 30.1, { alpha: 0.68, size: 15.0 });

    // 4. Pocket Hardware Bay Mode Switcher ([ 01 // CHANNELS ] | [ 02 // ANALOG DECK ])
    const tabY = cellY(31.9);
    const tabGap = 10;
    const tabW = (ctrlTotalW - tabGap) * 0.5;
    const tabH = 40;
    drawTactileButton("mob-tab-channels", ctrlX, tabY, tabW, tabH, "01 // CHANNELS", {
      inverted: mobileDeckTab === "channels",
      active: mobileDeckTab === "channels",
      fontSize: 15.2,
      onClick: () => {
        mobileDeckTab = "channels";
        setStatus("CHANNELS & ACTIONS BAY ACTIVE.");
        playBlip(540);
      },
    });
    drawTactileButton("mob-tab-deck", ctrlX + tabW + tabGap, tabY, tabW, tabH, "02 // ANALOG DECK", {
      inverted: mobileDeckTab === "deck",
      active: mobileDeckTab === "deck",
      fontSize: 15.2,
      onClick: () => {
        mobileDeckTab = "deck";
        setStatus("ANALOG CRT HARDWARE DECK ACTIVE.");
        playBlip(600);
      },
    });

    // 5. Active Lower Bay
    if (mobileDeckTab === "deck") {
      drawMobileAnalogDeck();
    } else {
      // Channels Bay: 5 Clean Retro Linktree Boxes (rows 35.0..60.4)
      drawText("CHANNEL SELECTOR // TAP TO ROUTE", 1, 35.0, { alpha: 0.78, bold: true, size: 15.2 });
      drawText(".".repeat(70), 1, 36.0, { alpha: 0.42, size: 15.2 });

      const linkBoxes = getChannelLinkBoxes(tracks);
      const boxStartY = cellY(37.2);
      const boxH = 78;
      const boxGap = 14;
      linkBoxes.forEach((item, idx) => {
        drawChannelLinkBox({
          id: `menu-${idx}`,
          x: ctrlX,
          y: boxStartY + idx * (boxH + boxGap),
          w: ctrlTotalW,
          h: boxH,
          num: item.num,
          title: item.title,
          subtitle: item.subtitle,
          tag: item.tag,
          selected: item.selected,
          onClick: item.action,
        });
      });
    }

    // 6. Micro Status Line
    drawText(truncateClean(`↳ ${statusLine}`, 70), 1, 61.7, { alpha: 0.72, size: 15.0 });
  }

  // Tactile Retro Linktree Channel Box (used for the 5 clean link boxes on Desktop & Mobile)
  function drawChannelLinkBox({ id, x, y, w, h, num, title, subtitle, tag = "↗", selected = false, onClick }) {
    const isHov = hoveredId === id;
    const isPressed = pressedButtonId === id && performance.now() < pressedUntil;
    const offset = isPressed ? 2 : 0;

    // Subtle retro hardware bevel shadow
    if (!isPressed) {
      bCtx.strokeStyle = "rgba(255,255,255,0.24)";
      bCtx.lineWidth = 1.2;
      bCtx.strokeRect(x + 3, y + 3, w, h);
    }

    const bx = x + offset;
    const by = y + offset;
    const fillSolid = selected || isPressed;

    bCtx.save();
    if (fillSolid) {
      bCtx.fillStyle = `rgba(255,255,255,${isHov || isPressed ? 0.98 : 0.92})`;
      bCtx.fillRect(bx, by, w, h);
    } else {
      bCtx.fillStyle = isHov ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.9)";
      bCtx.fillRect(bx, by, w, h);
      bCtx.strokeStyle = `rgba(255,255,255,${isHov ? 0.98 : 0.68})`;
      bCtx.lineWidth = isHov ? 1.8 : 1.4;
      bCtx.strokeRect(bx, by, w, h);
    }

    // Subtle vertical divider separating the [01] index cell from the link title
    const idxW = 46;
    bCtx.strokeStyle = fillSolid ? "rgba(0,0,0,0.28)" : `rgba(255,255,255,${isHov ? 0.45 : 0.25})`;
    bCtx.lineWidth = 1.1;
    bCtx.beginPath();
    bCtx.moveTo(bx + idxW, by + 8);
    bCtx.lineTo(bx + idxW, by + h - 8);
    bCtx.stroke();

    // Index number [01..05]
    bCtx.font = `700 17px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = fillSolid ? "#000000" : `rgba(255,255,255,${isHov ? 1.0 : 0.78})`;
    bCtx.textAlign = "center";
    bCtx.textBaseline = "middle";
    bCtx.fillText(num, bx + idxW * 0.5, by + h * 0.5 + 0.5);

    // Primary Link Title
    const textX = bx + idxW + 14;
    bCtx.textAlign = "left";
    bCtx.textBaseline = "top";
    bCtx.font = `700 ${isMobileLayout ? 18 : 17.2}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = fillSolid ? "#000000" : `rgba(255,255,255,${isHov ? 1.0 : 0.94})`;
    bCtx.fillText(title, textX, by + Math.round(h * 0.2));

    // Secondary Link Subtitle
    bCtx.font = `500 ${isMobileLayout ? 14 : 13.4}px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = fillSolid ? "rgba(0,0,0,0.74)" : `rgba(255,255,255,${isHov ? 0.84 : 0.62})`;
    bCtx.fillText(subtitle, textX, by + Math.round(h * 0.58));

    // Right-aligned routing tag (OPEN ↗ / ↗)
    bCtx.textAlign = "right";
    bCtx.textBaseline = "middle";
    bCtx.font = `700 14.2px "Share Tech Mono", "IBM Plex Mono", monospace`;
    bCtx.fillStyle = fillSolid ? "#000000" : `rgba(255,255,255,${isHov ? 1.0 : 0.78})`;
    bCtx.fillText(tag, bx + w - 14, by + h * 0.5 + 0.5);
    bCtx.restore();

    if (!activeModal && onClick) {
      registerPixelHit(id, x, y, w, h, () => {
        flashButton(id);
        onClick();
      });
    }
  }

  function getChannelLinkBoxes(tracks) {
    const subtitles = [
      "FOCUS TIMER & FIREWORKS",
      "SYSTEMS, SCRIPTS & TOOLS",
      "CONCEPT ART & ENVIRONMENTS",
      "FULL-COLOR VISUAL ARCHIVE",
      "BIO, LINKS & COLLAB",
    ];
    return tracks.map((track, idx) => ({
      num: String(idx + 1).padStart(2, "0"),
      title: track.headerTitle,
      subtitle: subtitles[idx] || track.subtitle,
      selected: activeTrack === idx,
      tag: activeTrack === idx ? "OPEN ↗" : "VIEW ▶",
      action: () => selectMenu(idx, activeTrack === idx),
    }));
  }

  function drawMainTerminal(now, dt) {
    if (isMobileLayout) {
      drawMobileMainTerminal(now, dt);
      return;
    }

    const tracks = getTracks();
    const track = tracks[activeTrack];

    if (crtConfig.yRotation && !isDragging3D && !activeModal) {
      rotY += dt * 0.62;
    }

    // 1. Top Status Bar
    drawText(`↗${profile.name} / IN COMMUNICATION`, 1, 0.5, { alpha: 0.9, bold: true, size: 17.2 });
    drawText("SAKI-BOMB.CRT ↗", 68, 0.5, { alpha: 0.88, bold: true, size: 17.2 });

    // 2. Top-Right Live Typing Comms Box + Top-Left Audio Spectrum Analyzer
    const commState = drawCommMessageBox(now);
    drawAudioSpectrum(now, dt, commState);

    // 3. Left Main Stage (~54 cols wide, rows 9.2..33.6)
    const stageHeader = scrambleText(`TRACK: ${track.headerTitle}`, now);
    const dotsCount = Math.max(2, 50 - stageHeader.length);
    drawText(`${stageHeader}${".".repeat(dotsCount)}`, 1, 9.4, { alpha: 0.96, bold: true, size: 18.2 });
    drawText(scrambleText(track.subtitle, now), 1, 10.8, { alpha: 0.72, size: 16.4 });
    drawText(track.sceneTag, 1, 12.1, { alpha: 0.88, size: 16.4 });

    // Interactive 3D ASCII Model Viewport
    const meshRows = window.ASCII3D.renderMeshToGrid(
      track.mesh,
      51,
      17,
      rotX,
      rotY,
      0.04,
      zoom,
      crtConfig.rasterMode,
      now / 1000
    );
    meshRows.forEach((line, i) => {
      drawText(line, 1, 13.7 + i, { alpha: 0.94, size: 18 });
    });

    // Register 3D drag area when no modal is open
    if (!activeModal) {
      registerHit("stage-3d", 1, 13.2, 52, 17.8, () => {});
    }

    // Track Footer Caption
    drawText(scrambleText(track.footerLine1, now), 1, 31.3, { alpha: 0.86, size: 16.4 });
    drawText(scrambleText(track.footerLine2, now), 1, 32.6, { alpha: 0.72, size: 16.4 });

    // 4. Right Sidebar (cols 56..82, rows 9.4..33.6 — Clean 5-Box Linktree Channel Selector)
    const sideCol = 56;
    const sideW = 26;
    const sx = cellX(sideCol);
    const sw = sideW * CELL_W;

    drawText("CODE / ART / PERSONAL", sideCol, 9.4, { alpha: 0.7, size: 16.2 });
    drawText("CHANNEL SELECTOR", sideCol, 10.7, { alpha: 0.92, bold: true, size: 16.8 });
    drawText(".".repeat(38), sideCol, 11.75, { alpha: 0.45, size: 15.5 });

    const linkBoxes = getChannelLinkBoxes(tracks);
    const boxStartY = cellY(12.9);
    const boxH = 70;
    const boxGap = 13;
    linkBoxes.forEach((item, idx) => {
      drawChannelLinkBox({
        id: `menu-${idx}`,
        x: sx,
        y: boxStartY + idx * (boxH + boxGap),
        w: sw,
        h: boxH,
        num: item.num,
        title: item.title,
        subtitle: item.subtitle,
        tag: item.tag,
        selected: item.selected,
        onClick: item.action,
      });
    });

    // 5. Bottom Analog Terminal Deck (Rotary Knobs + Switches + Nav Buttons)
    drawAnalogDeck(now, dt);

    // 6. Micro Status Line
    drawText(`↳ ${statusLine}`, 1, 44.3, { alpha: 0.72, size: 15.6 });
  }

  // Modal Frame Helper (crisp 1px phosphor border + corner ticks + top-right X + bottom return bar)
  function drawModalChrome(title, now, col = 12, row = 6.5, wCols = 60, hRows = 31) {
    if (isMobileLayout) {
      col = 1.2;
      row = 3.0;
      wCols = 41.6;
      hRows = 57.5;
    }

    const anim = Math.max(0, Math.min(1, (now - modalOpenTime) / 140));
    const curH = Math.max(4, hRows * anim);
    const x = cellX(col);
    const y = cellY(row);
    const w = wCols * CELL_W;
    const h = curH * CELL_H;

    // Clear interior cleanly to solid CRT black (prevents underlying inverted boxes from ghosting through bloom)
    bCtx.fillStyle = "#000000";
    bCtx.fillRect(x, y, w, h);

    // 1px crisp phosphor border + subtle corner ticks
    bCtx.strokeStyle = "rgba(255, 255, 255, 0.92)";
    bCtx.lineWidth = 1.5;
    bCtx.strokeRect(x, y, w, h);

    // Header divider line
    const divY = cellY(row + 2.2);
    if (anim > 0.3) {
      bCtx.beginPath();
      bCtx.moveTo(x, divY);
      bCtx.lineTo(x + w, divY);
      bCtx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      bCtx.stroke();

      const maxTitleChars = isMobileLayout ? 33 : 54;
      const safeTitle = String(title).slice(0, maxTitleChars);
      drawText(safeTitle, col + 1.4, row + 0.65, { alpha: 0.98, bold: true, size: isMobileLayout ? 16.5 : 18.2 });
      const xHov = hoveredId === "modal-close-x";
      drawText("X", col + wCols - 2.8, row + 0.65, { alpha: xHov ? 1.0 : 0.85, bold: true, size: 18.2 });
      registerHit("modal-close-x", col + wCols - 4.6, row + 0.1, 4.4, 2.0, () => closeModal(true));
    }

    if (anim >= 0.95) {
      const btnRow = row + hRows - (isMobileLayout ? 2.8 : 2.3);
      const hov = hoveredId === "modal-return";
      if (isMobileLayout) {
        drawInvertedBox(col + 1.5, btnRow, wCols - 3, 1.8, ["  ◀ RETURN TO TERMINAL"], { padCols: 0.8, alpha: hov ? 1.0 : 0.92, size: 17 });
        registerHit("modal-return", col + 1.5, btnRow, wCols - 3, 2.0, () => closeModal(true));
      } else {
        drawInvertedRow(col + 2, btnRow, wCols - 4, "   ◀ RETURN TO TERMINAL", { alpha: hov ? 1.0 : 0.92 });
        registerHit("modal-return", col + 2, btnRow, wCols - 4, 1.3, () => closeModal(true));
      }
    }

    return { ready: anim >= 0.95, col, row, wCols, hRows };
  }

  function drawActiveModal(now) {
    if (!activeModal) return;

    if (activeModal === "help") {
      const m = drawModalChrome("TERMINAL FIELD GUIDE", now, 12, 6.5, 60, 31);
      if (!m.ready) return;
      const rows = [
        ["ARROWS / TAB", "SELECT A CONTROL"],
        ["ENTER / SPACE", "OPEN / APPLY"],
        ["1 - 5", "3 TRACKS / ABOUT / DISPLAY"],
        ["U / E / A", "INSPECT / ART GALLERY / ALL PROJECTS"],
        ["C / T / M", "COLOR / RASTER / AUDIO"],
        ["G", "CUSTOMIZE PORTFOLIO DATA"],
        ["SHIFT + ARROWS", "ROTATE THE 3D IMAGE (OR DRAG)"],
        ["+ - / R", "ZOOM / RESET THE VIEW"],
        ["B / /", "REPLAY INTRO / COMMAND LINE"],
        ["ESC / ? / K", "CLOSE / HELP / SECRET SIGNAL"],
      ];
      if (isMobileLayout) {
        let r = m.row + 3.2;
        rows.forEach(([k, v]) => {
          drawText(k, m.col + 1.6, r, { alpha: 0.96, bold: true, size: 15.8 });
          drawText(`  ${v}`.slice(0, 38), m.col + 1.6, r + 1.25, { alpha: 0.78, size: 14.8 });
          r += 3.1;
        });
        drawText("TAP CHANNELS OR ANALOG DECK ON MAIN SCREEN.", m.col + 1.6, m.row + 50.5, { alpha: 0.72, size: 14.2 });
      } else {
        rows.forEach(([k, v], i) => {
          const r = m.row + 3.4 + i * 2.1;
          drawText(k, m.col + 2.2, r, { alpha: 0.96, bold: true, size: 17.5 });
          drawText(v, m.col + 22, r, { alpha: 0.85, size: 17.2 });
        });
        drawText("Portfolio CRT terminal. Type 'help' or any color in CLI.", m.col + 2.2, m.row + 25.3, {
          alpha: 0.72,
          size: 16.5,
        });
      }
      return;
    }

    if (activeModal === "inspect") {
      const track = getTracks()[activeTrack];
      const m = drawModalChrome(`INSPECT // ${track.headerTitle}`, now, 11, 6.5, 62, 31);
      if (!m.ready) return;
      if (isMobileLayout) {
        let r = m.row + 3.2;
        track.details.forEach((line, i) => {
          if (!line.trim()) {
            r += 1.0;
            return;
          }
          const wrapped = wrapText(line, 58);
          wrapped.forEach((wLine, wi) => {
            if (r < m.row + m.hRows - 4.2) {
              drawText(wLine, m.col + 1.6, r, {
                alpha: i < 3 ? 0.96 : 0.84,
                bold: i < 1 && wi === 0,
                size: 15.8,
              });
              r += 1.45;
            }
          });
          r += 0.35;
        });
      } else {
        track.details.forEach((line, i) => {
          drawText(line, m.col + 2.2, m.row + 3.3 + i * 1.65, {
            alpha: i < 3 ? 0.96 : 0.84,
            bold: i < 1,
            size: 16.8,
          });
        });
      }
      return;
    }

    if (activeModal === "projects") {
      const m = drawModalChrome("ALL PROJECTS // ARCHIVE", now, 9, 6.5, 66, 31);
      if (!m.ready) return;
      if (isMobileLayout) {
        drawText("TAP ANY PROJECT TO INSPECT", m.col + 1.6, m.row + 3.0, { alpha: 0.65, size: 14.8 });
        drawText("-".repeat(60), m.col + 1.6, m.row + 4.1, { alpha: 0.35, size: 15 });
        let r = m.row + 5.4;
        ALL_PROJECTS.forEach((p, i) => {
          const sel = modalCursor === i || hoveredId === `arch-${i}`;
          const header = `${p.year} ${p.cat} // ${p.title}`.slice(0, 56);
          if (sel) {
            drawInvertedBox(m.col + 1.5, r, m.wCols - 3, 1.4, [`>${header}`], { padCols: 0.6, size: 15.6 });
          } else {
            drawText(` ${header}`, m.col + 1.5, r + 0.1, { alpha: 0.92, bold: true, size: 15.6 });
          }
          const noteLines = wrapText(p.note, 58).slice(0, 2);
          noteLines.forEach((nl, ni) => {
            drawText(`  ${nl}`, m.col + 1.5, r + 1.65 + ni * 1.25, { alpha: 0.68, size: 14.4 });
          });
          registerHit(
            `arch-${i}`,
            m.col + 1.5,
            r,
            m.wCols - 3,
            4.2,
            () => {
              if (p.cat === "ART") {
                artIndex = p.title.includes("CAELID") ? 0 : 1;
                openModal("art");
              } else if (p.cat === "CURRENT") {
                selectMenu(0, false);
                openModal("inspect");
              } else {
                selectMenu(1, false);
                openModal("inspect");
              }
            },
            () => (modalCursor = i)
          );
          r += 5.1;
        });
      } else {
        drawText("YEAR  CATEGORY  TITLE                        SUMMARY", m.col + 2, m.row + 3.1, {
          alpha: 0.62,
          size: 16,
        });
        drawText("-".repeat(62), m.col + 2, m.row + 4.2, { alpha: 0.35, size: 16 });
        ALL_PROJECTS.forEach((p, i) => {
          const r = m.row + 5.6 + i * 2.8;
          const sel = modalCursor === i || hoveredId === `arch-${i}`;
          const header = `${p.year}  ${p.cat.padEnd(9)} ${p.title}`;
          if (sel) {
            drawInvertedRow(m.col + 2, r, m.wCols - 4, `>${header}`);
          } else {
            drawText(` ${header}`, m.col + 2, r, { alpha: 0.9, size: 16.8 });
          }
          drawText(`      ${p.note}`, m.col + 2, r + 1.15, { alpha: 0.65, size: 15.6 });
          registerHit(
            `arch-${i}`,
            m.col + 2,
            r,
            m.wCols - 4,
            2.2,
            () => {
              if (p.cat === "ART") {
                artIndex = p.title.includes("CAELID") ? 0 : 1;
                openModal("art");
              } else if (p.cat === "CURRENT") {
                selectMenu(0, false);
                openModal("inspect");
              } else {
                selectMenu(1, false);
                openModal("inspect");
              }
            },
            () => (modalCursor = i)
          );
        });
      }
      return;
    }

    if (activeModal === "art") {
      const art = ARTWORKS[artIndex % ARTWORKS.length];
      const m = drawModalChrome(`ART GALLERY [${artIndex + 1}/${ARTWORKS.length}] // ${art.title}`, now, 9, 5.5, 66, 34);
      if (!m.ready) return;

      if (isMobileLayout) {
        if (art.asciiRows) {
          art.asciiRows.forEach((line, i) => {
            drawText(line, m.col + 2.2, m.row + 4.0 + i * 1.15, { alpha: 0.94, size: 13.6 });
          });
        } else {
          drawText("DECODING PHOSPHOR ARTWORK...", m.col + 6, m.row + 12, { alpha: 0.85, size: 16 });
        }

        const capLines = wrapText(art.caption, 58);
        capLines.forEach((cl, ci) => {
          drawText(cl, m.col + 1.6, m.row + 25.0 + ci * 1.5, { alpha: 0.84, size: 15.5 });
        });

        const colorHov = hoveredId === "art-fullcolor";
        drawInvertedBox(m.col + 1.6, m.row + 42.0, m.wCols - 3.2, 1.8, ["   VIEW FULL COLOR ↗"], {
          padCols: 0.8,
          alpha: colorHov ? 1.0 : 0.92,
          size: 17,
        });
        registerHit("art-fullcolor", m.col + 1.6, m.row + 42.0, m.wCols - 3.2, 2.0, () => openColorLightbox(art));

        const navRow = m.row + 46.2;
        const halfCols = (m.wCols - 4.6) * 0.5;
        drawInvertedBox(m.col + 1.6, navRow, halfCols, 1.7, ["  ◀ PREV ART"], {
          padCols: 0.6,
          alpha: hoveredId === "art-prev" ? 1.0 : 0.84,
          size: 16,
        });
        registerHit("art-prev", m.col + 1.6, navRow, halfCols, 1.9, () => {
          artIndex = (artIndex + ARTWORKS.length - 1) % ARTWORKS.length;
          playBlip(520);
        });

        drawInvertedBox(m.col + 3.0 + halfCols, navRow, halfCols, 1.7, ["  NEXT ART ▶"], {
          padCols: 0.6,
          alpha: hoveredId === "art-next" ? 1.0 : 0.84,
          size: 16,
        });
        registerHit("art-next", m.col + 3.0 + halfCols, navRow, halfCols, 1.9, () => {
          artIndex = (artIndex + 1) % ARTWORKS.length;
          playBlip(560);
        });
      } else {
        if (art.asciiRows) {
          art.asciiRows.forEach((line, i) => {
            drawText(line, m.col + 6, m.row + 3.2 + i * 1.15, { alpha: 0.94, size: 16.8 });
          });
        } else {
          drawText("DECODING PHOSPHOR ARTWORK SIGNAL...", m.col + 15, m.row + 10, { alpha: 0.85, size: 17 });
        }

        drawText(art.caption, m.col + 2.2, m.row + 22.8, { alpha: 0.82, size: 16 });

        // Action buttons inside art modal
        const btnRow = m.row + 25.4;
        const prevHov = hoveredId === "art-prev";
        const colorHov = hoveredId === "art-fullcolor";
        const nextHov = hoveredId === "art-next";

        drawText(prevHov ? "> [ ◀ PREV ]" : "  [ ◀ PREV ]", m.col + 2, btnRow, { alpha: prevHov ? 1 : 0.84, bold: prevHov });
        registerHit("art-prev", m.col + 2, btnRow, 15, 1.3, () => {
          artIndex = (artIndex + ARTWORKS.length - 1) % ARTWORKS.length;
          playBlip(520);
        });

        drawInvertedRow(m.col + 19, btnRow, 26, "   VIEW FULL COLOR ↗", { alpha: colorHov ? 1.0 : 0.9 });
        registerHit("art-fullcolor", m.col + 19, btnRow, 26, 1.3, () => openColorLightbox(art));

        drawText(nextHov ? "> [ NEXT ▶ ]" : "  [ NEXT ▶ ]", m.col + 49, btnRow, { alpha: nextHov ? 1 : 0.84, bold: nextHov });
        registerHit("art-next", m.col + 49, btnRow, 15, 1.3, () => {
          artIndex = (artIndex + 1) % ARTWORKS.length;
          playBlip(560);
        });
      }
      return;
    }

    if (activeModal === "about") {
      const m = drawModalChrome("ABOUT & CONTACT", now, 12, 6.5, 60, 31);
      if (!m.ready) return;
      const lines = [
        `OPERATOR:  ${profile.name}`,
        `ROLE:      ${profile.role}`,
        `CONTACT:   ${profile.contact}`,
        "",
        "MISSION LOG:",
        "  BUILDING CLEAN INTERACTIVE SOFTWARE, FILE-MODDING UTILITIES,",
        "  CUSTOM MCP AUTOMATION TOOLS, AND DARK-FANTASY CONCEPT ART.",
        "",
        "CORE SKILLS:",
        "  [CODE]  JAVASCRIPT, NODE.JS, PYTHON, WEBGL, C#, MCP SERVERS",
        "  [ART]   CONCEPT ART, ENVIRONMENT LIGHTING, UI / SHADER CRAFT",
        "",
        "TIP: TAP 'CUSTOMIZE' ON THE DECK TO EDIT YOUR NAME & BUILD.",
      ];
      if (isMobileLayout) {
        let r = m.row + 3.4;
        lines.forEach((l, i) => {
          if (!l.trim()) {
            r += 1.0;
            return;
          }
          wrapText(l, 58).forEach((wl, wi) => {
            if (r < m.row + m.hRows - 4.2) {
              drawText(wl, m.col + 1.6, r, { alpha: i < 3 ? 0.96 : 0.84, bold: i < 1 && wi === 0, size: 15.8 });
              r += 1.5;
            }
          });
          r += 0.35;
        });
      } else {
        lines.forEach((l, i) => {
          drawText(l, m.col + 2.2, m.row + 3.4 + i * 1.72, { alpha: i < 3 ? 0.96 : 0.82, bold: i < 1, size: 16.8 });
        });
      }
      return;
    }

    if (activeModal === "display") {
      const m = drawModalChrome("DISPLAY CONFIGURATION", now, 12, 6.0, 60, 32.5);
      if (!m.ready) return;
      const rows = getDisplayRows();
      rows.forEach((item, i) => {
        const r = m.row + 3.4 + i * (isMobileLayout ? 3.5 : 2.25);
        const selected = modalCursor === i;
        let valStr = item.value;
        if (item.slider) {
          const barCount = isMobileLayout ? 6 : 10;
          const pct = Math.max(0, Math.min(1, (item.get() - item.min) / (item.max - item.min)));
          const bars = Math.max(0, Math.min(barCount, Math.round(pct * barCount)));
          valStr = `[${"=".repeat(bars)}${".".repeat(barCount - bars)}] ${item.value}`;
        }
        const leftTxt = item.label.slice(0, isMobileLayout ? 18 : 28).padEnd(isMobileLayout ? 18 : 28);
        const line = `${selected ? ">" : " "}${leftTxt} ${valStr}`;

        if (selected) {
          drawInvertedRow(m.col + (isMobileLayout ? 1.4 : 2), r, m.wCols - (isMobileLayout ? 2.8 : 4), line);
        } else {
          drawText(line, m.col + (isMobileLayout ? 1.4 : 2), r, { alpha: 0.85, size: isMobileLayout ? 15.2 : 17 });
        }

        registerHit(
          `disp-${i}`,
          m.col + 1.4,
          r,
          m.wCols - 2.8,
          isMobileLayout ? 2.4 : 1.6,
          () => {
            modalCursor = i;
            if (item.action) {
              item.action();
              playBlip(620);
            } else if (item.slider) {
              let next = item.get() + item.step;
              if (next > item.max) next = item.min;
              item.set(next);
              setStatus(`${item.label}: ${next}`);
              playBlip(520);
            }
          },
          () => (modalCursor = i)
        );
      });
      drawText(
        isMobileLayout ? "TAP ANY SETTING TO STEP OR TOGGLE." : "USE ←/→ TO ADJUST SLIDERS, ENTER OR CLICK TO TOGGLE.",
        m.col + (isMobileLayout ? 1.6 : 2.2),
        isMobileLayout ? m.row + 48.0 : m.row + 26.8,
        { alpha: 0.62, size: isMobileLayout ? 14.8 : 15.8 }
      );
      return;
    }

    if (activeModal === "color") {
      const m = drawModalChrome("CHOOSE YOUR PHOSPHOR", now, 18, 7.5, 48, 28);
      if (!m.ready) return;
      drawText(
        isMobileLayout ? "TAP A PHOSPHOR TO APPLY." : "HOVER OR ARROW FOR LIVE PREVIEW. ENTER TO APPLY.",
        m.col + (isMobileLayout ? 1.6 : 2),
        m.row + 3.1,
        { alpha: 0.68, size: isMobileLayout ? 15.0 : 15.6 }
      );
      PHOSPHORS.forEach((p, i) => {
        const r = m.row + 5.2 + i * (isMobileLayout ? 3.2 : 2.15);
        const selected = modalCursor === i;
        const isCurrent = crtConfig.phosphorIndex === i;
        const rowTxt = `${selected ? ">" : " "} ${i + 1}. ${p.name.padEnd(14)} ${isCurrent ? "[ACTIVE]" : ""}`;
        if (selected) {
          drawInvertedRow(m.col + 1.6, r, m.wCols - 3.2, rowTxt);
        } else {
          drawText(rowTxt, m.col + 1.6, r, { alpha: 0.85, size: 17.2 });
        }
        registerHit(
          `col-${i}`,
          m.col + 1.6,
          r,
          m.wCols - 3.2,
          isMobileLayout ? 2.4 : 1.6,
          () => {
            crtConfig.phosphorIndex = i;
            colorPreviewBackup = i;
            syncCssPhosphor();
            setStatus(`${p.name} PHOSPHOR SELECTED.`);
            closeModal(false);
          },
          () => {
            if (modalCursor !== i) {
              modalCursor = i;
              crtConfig.phosphorIndex = i;
              syncCssPhosphor();
            }
          }
        );
      });
      return;
    }

    if (activeModal === "secret") {
      const m = drawModalChrome("SECRET SIGNAL // 1987", now, 11, 6.0, 62, 32.5);
      if (!m.ready) return;
      if (!secretPaused) secretFrame += 0.35;

      drawText(
        isMobileLayout ? "INCOMING ASCII TRANSMISSION" : "INCOMING ASCII WAVEFORM TRANSMISSION // 20 FPS",
        m.col + 1.8,
        m.row + 3.0,
        { alpha: 0.78, size: isMobileLayout ? 15.2 : 16.2 }
      );

      // Animated retro ASCII wave + bursting starfield
      const w = isMobileLayout ? 36 : 56;
      const h = isMobileLayout ? 22 : 15;
      const ramp = " .:-=+*#%@";
      for (let y = 0; y < h; y++) {
        let rowStr = "";
        for (let x = 0; x < w; x++) {
          const dx = (x - w / 2) / (isMobileLayout ? 10 : 14);
          const dy = (y - h / 2) / (isMobileLayout ? 8 : 6);
          const dist = Math.sqrt(dx * dx + dy * dy);
          const wave = Math.sin(dist * 5.2 - secretFrame * 0.45) * 0.5 + Math.cos(x * 0.25 + secretFrame * 0.25) * 0.5;
          const norm = Math.max(0, Math.min(1, (wave + 1) * 0.5));
          rowStr += ramp[Math.floor(norm * (ramp.length - 1))];
        }
        drawText(rowStr, m.col + (isMobileLayout ? 2.4 : 3), m.row + 5.2 + y * 1.25, {
          alpha: 0.94,
          size: isMobileLayout ? 15.6 : 16.8,
        });
      }

      const pct = Math.max(0, Math.min(1, (secretFrame % 100) / 100));
      const barLen = isMobileLayout ? 22 : 36;
      const bars = Math.max(0, Math.min(barLen, Math.floor(pct * barLen)));
      const progRow = isMobileLayout ? m.row + 36.0 : m.row + 23.6;
      drawText(`[${"=".repeat(bars)}${".".repeat(barLen - bars)}] ${secretPaused ? "PAUSED" : "PLAYING"}`, m.col + 1.8, progRow, {
        alpha: 0.9,
        size: isMobileLayout ? 15.6 : 16.6,
      });

      const ctrlRow = isMobileLayout ? m.row + 40.5 : m.row + 26.2;
      drawInvertedRow(m.col + 1.8, ctrlRow, 16, secretPaused ? "  ▶ RESUME" : "  ❚❚ PAUSE");
      registerHit("sec-pause", m.col + 1.8, ctrlRow, 16, isMobileLayout ? 2.0 : 1.3, () => {
        secretPaused = !secretPaused;
        playBlip(500);
      });

      drawText("  [ ↺ REPLAY ]", m.col + (isMobileLayout ? 20 : 21), ctrlRow, { alpha: 0.88, size: 17 });
      registerHit("sec-replay", m.col + (isMobileLayout ? 20 : 21), ctrlRow, 16, isMobileLayout ? 2.0 : 1.3, () => {
        secretFrame = 0;
        secretPaused = false;
        playBlip(640);
      });
      return;
    }
  }

  // Main Animation Loop
  let lastTime = performance.now();

  function frame(now) {
    const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
    lastTime = now;

    // Resize WebGL viewport to fit container cleanly (switches between desktop 16:11 & mobile portrait CRT)
    const holder = document.getElementById("screen-holder");
    syncLayoutBuffer(holder.clientWidth, holder.clientHeight);
    const margin = isMobileLayout ? 8 : 20;
    const availW = Math.max(240, holder.clientWidth - margin);
    const availH = Math.max(240, holder.clientHeight - margin);
    const targetAspect = BUF_W / BUF_H;
    let cssW = availW;
    let cssH = cssW / targetAspect;
    if (cssH > availH) {
      cssH = availH;
      cssW = cssH * targetAspect;
    }
    screenCanvas.style.width = `${Math.floor(cssW)}px`;
    screenCanvas.style.height = `${Math.floor(cssH)}px`;
    crt.resize(cssW, cssH);

    // Clear 2D buffer
    bCtx.fillStyle = "#000000";
    bCtx.fillRect(0, 0, BUF_W, BUF_H);
    hitRegions = [];

    if (mode === "boot") {
      drawBootScreen(now);
    } else if (mode === "transition") {
      drawBootTransition(now, dt);
    } else if (mode === "shutdown") {
      drawShutdownScreen(now, dt);
    } else if (mode === "off") {
      drawPoweredOffScreen(now);
    } else if (mode === "poweron") {
      drawPowerOnScreen(now, dt);
    } else {
      drawMainTerminal(now, dt);
      if (activeModal) {
        drawActiveModal(now);
      }
    }

    crt.render(
      {
        phosphorRgb: currentPhosphor().rgb,
        curvature: shaderCurvature(),
        scanlines: crtConfig.scanlines,
        glow: crtConfig.glow,
        gain: crtConfig.gain,
      },
      now / 1000
    );

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  // Pointer Events (with lens-warped hit testing & 3D model dragging)
  function findHit(bufX, bufY) {
    for (let i = hitRegions.length - 1; i >= 0; i--) {
      const r = hitRegions[i];
      if (bufX >= r.x && bufX <= r.x + r.w && bufY >= r.y && bufY <= r.y + r.h) {
        return r;
      }
    }
    return null;
  }

  screenCanvas.addEventListener("pointermove", (e) => {
    const pt = crt.mapPointerToBuffer(e.clientX, e.clientY, shaderCurvature());

    // Rotary knob drag adjustment (drag up/right to increase, down/left to decrease)
    if (activeKnobDrag) {
      const dx = e.clientX - activeKnobDrag.startX;
      const dy = activeKnobDrag.startY - e.clientY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        activeKnobDrag.moved = true;
      }
      const deltaNorm = (dy + dx * 0.75) / 140;
      const range = activeKnobDrag.max - activeKnobDrag.min;
      const rawVal = activeKnobDrag.startVal + deltaNorm * range;
      const stepped = Math.round(rawVal / activeKnobDrag.step) * activeKnobDrag.step;
      const clamped = Math.max(activeKnobDrag.min, Math.min(activeKnobDrag.max, stepped));
      activeKnobDrag.onSet(clamped);
      screenCanvas.style.cursor = "grabbing";
      return;
    }

    if (isDragging3D) {
      const dx = e.clientX - lastDragX;
      const dy = e.clientY - lastDragY;
      rotY += dx * 0.012;
      rotX += dy * 0.012;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      screenCanvas.style.cursor = "grabbing";
      return;
    }

    if (!pt.inside) {
      hoveredId = null;
      screenCanvas.style.cursor = "default";
      return;
    }

    const hit = findHit(pt.x, pt.y);
    hoveredId = hit ? hit.id : null;
    if (hit && hit.onHover) hit.onHover();

    if (hit && hit.isKnob) {
      screenCanvas.style.cursor = "ns-resize";
    } else if (hit && hit.id === "stage-3d") {
      screenCanvas.style.cursor = "grab";
    } else if (hit) {
      screenCanvas.style.cursor = "pointer";
    } else {
      screenCanvas.style.cursor = "default";
    }
  });

  screenCanvas.addEventListener("pointerdown", (e) => {
    screenCanvas.focus();
    if (mode === "boot") {
      startBootTransition(performance.now());
      return;
    }
    if (mode === "transition" || mode === "shutdown" || mode === "poweron") {
      return;
    }

    const pt = crt.mapPointerToBuffer(e.clientX, e.clientY, shaderCurvature());
    if (!pt.inside) return;

    const hit = findHit(pt.x, pt.y);
    if (hit && hit.isKnob && hit.knobSpec) {
      const k = hit.knobSpec;
      activeKnobDrag = {
        id: k.id,
        startX: e.clientX,
        startY: e.clientY,
        startVal: k.value,
        min: k.min,
        max: k.max,
        step: k.step,
        moved: false,
        onSet: k.onSet,
        onClickStep: k.onClickStep,
      };
      if (screenCanvas.setPointerCapture) {
        try {
          screenCanvas.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      screenCanvas.style.cursor = "grabbing";
      return;
    }

    if (hit && hit.id === "stage-3d" && !activeModal) {
      isDragging3D = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      if (screenCanvas.setPointerCapture) {
        try {
          screenCanvas.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      screenCanvas.style.cursor = "grabbing";
      return;
    }

    if (hit && hit.onClick) {
      hit.onClick();
    } else if (cliFocused) {
      cliFocused = false;
    }
  });

  // Scroll wheel support on rotary knobs for effortless fine-tuning
  screenCanvas.addEventListener(
    "wheel",
    (e) => {
      if (mode !== "main" || activeModal) return;
      const pt = crt.mapPointerToBuffer(e.clientX, e.clientY, shaderCurvature());
      if (!pt.inside) return;
      const hit = findHit(pt.x, pt.y);
      if (hit && hit.isKnob && hit.knobSpec) {
        e.preventDefault();
        const k = hit.knobSpec;
        const dir = e.deltaY < 0 ? 1 : -1;
        const next = Math.max(k.min, Math.min(k.max, k.value + dir * k.step));
        k.onSet(next);
      }
    },
    { passive: false }
  );

  window.addEventListener("pointerdown", () => {
    if (mode === "boot") {
      startBootTransition(performance.now());
    }
  });

  window.addEventListener("pointerup", () => {
    if (activeKnobDrag) {
      if (!activeKnobDrag.moved && activeKnobDrag.onClickStep) {
        activeKnobDrag.onClickStep();
      }
      activeKnobDrag = null;
      screenCanvas.style.cursor = "default";
    }
    isDragging3D = false;
  });

  // Keyboard Handling
  document.addEventListener("keydown", (e) => {
    // Handle overlays first
    if (!colorLightbox.classList.contains("hidden")) {
      if (e.key === "Escape") closeColorLightbox();
      return;
    }
    if (!customizeOverlay.classList.contains("hidden")) {
      if (e.key === "Escape") closeCustomizeOverlay();
      return;
    }

    if (mode === "boot") {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        e.preventDefault();
        startBootTransition(performance.now());
      }
      return;
    }

    if (mode === "off") {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerPowerOn();
      }
      return;
    }

    if (mode === "transition" || mode === "shutdown" || mode === "poweron") {
      return;
    }

    // CLI typing mode
    if (cliFocused) {
      if (e.key === "Escape") {
        cliFocused = false;
        setStatus("CLI UNFOCUSED.");
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        runCliCommand(cliText);
        return;
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        cliText = cliText.slice(0, -1);
        return;
      }
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (cliText.length < 64) cliText += e.key;
        playBlip(760, 0.015);
      }
      return;
    }

    // Modal keyboard navigation
    if (activeModal) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal(true);
        return;
      }

      if (activeModal === "color") {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          modalCursor = (modalCursor + 1) % PHOSPHORS.length;
          crtConfig.phosphorIndex = modalCursor;
          syncCssPhosphor();
          playBlip(540);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          modalCursor = (modalCursor + PHOSPHORS.length - 1) % PHOSPHORS.length;
          crtConfig.phosphorIndex = modalCursor;
          syncCssPhosphor();
          playBlip(540);
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          colorPreviewBackup = modalCursor;
          setStatus(`${PHOSPHORS[modalCursor].name} PHOSPHOR SELECTED.`);
          closeModal(false);
        }
        return;
      }

      if (activeModal === "display") {
        const rows = getDisplayRows();
        if (e.key === "ArrowDown") {
          e.preventDefault();
          modalCursor = (modalCursor + 1) % rows.length;
          playBlip(500);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          modalCursor = (modalCursor + rows.length - 1) % rows.length;
          playBlip(500);
        } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          const item = rows[modalCursor];
          if (item && item.slider) {
            e.preventDefault();
            const dir = e.key === "ArrowRight" ? 1 : -1;
            const next = Math.max(item.min, Math.min(item.max, item.get() + dir * item.step));
            item.set(next);
            setStatus(`${item.label}: ${next}`);
            playBlip(580);
          }
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const item = rows[modalCursor];
          if (item && item.action) {
            item.action();
            playBlip(640);
          }
        }
        return;
      }

      if (activeModal === "art") {
        if (e.key === "ArrowRight") {
          artIndex = (artIndex + 1) % ARTWORKS.length;
          playBlip(560);
        } else if (e.key === "ArrowLeft") {
          artIndex = (artIndex + ARTWORKS.length - 1) % ARTWORKS.length;
          playBlip(520);
        } else if (e.key.toLowerCase() === "v" || e.key === "Enter") {
          openColorLightbox(ARTWORKS[artIndex % ARTWORKS.length]);
        }
        return;
      }

      if (activeModal === "projects") {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          modalCursor = (modalCursor + 1) % ALL_PROJECTS.length;
          playBlip(500);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          modalCursor = (modalCursor + ALL_PROJECTS.length - 1) % ALL_PROJECTS.length;
          playBlip(500);
        } else if (e.key === "Enter") {
          const p = ALL_PROJECTS[modalCursor];
          if (p.cat === "ART") {
            artIndex = p.title.includes("CAELID") ? 0 : 1;
            openModal("art");
          } else {
            selectMenu(p.cat === "CURRENT" ? 0 : 1, false);
            openModal("inspect");
          }
        }
        return;
      }

      if (activeModal === "secret") {
        if (e.key.toLowerCase() === "p" || e.key === " ") {
          e.preventDefault();
          secretPaused = !secretPaused;
        } else if (e.key === "0") {
          secretFrame = 0;
          secretPaused = false;
        }
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        closeModal(true);
      }
      return;
    }

    // Shift + Arrows rotates 3D model
    if (e.shiftKey) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        rotY -= 0.18;
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        rotY += 0.18;
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        rotX -= 0.18;
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        rotX += 0.18;
        return;
      }
    }

    // Main terminal navigation & shortcuts
    if (e.key === "ArrowDown" || e.key === "Tab") {
      e.preventDefault();
      selectMenu(activeMenu + 1, false);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectMenu(activeMenu - 1, false);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectMenu((activeTrack + 4) % 5, false);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      selectMenu((activeTrack + 1) % 5, false);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectMenu(activeMenu, true);
    } else if (e.key >= "1" && e.key <= "5") {
      const idx = parseInt(e.key, 10) - 1;
      selectMenu(idx, activeTrack === idx);
    } else if (e.key === "/") {
      e.preventDefault();
      cliFocused = true;
      setStatus("CLI ACTIVE. TYPE 'HELP', 'ART', 'GREEN', 'CONFIG' AND PRESS ENTER.");
    } else if (e.key === "?") {
      e.preventDefault();
      openModal("help");
    } else if (e.key === "+" || e.key === "=") {
      zoom = Math.min(1.65, zoom + 0.1);
      setStatus(`ZOOM: ${Math.round(zoom * 100)}%.`);
    } else if (e.key === "-") {
      zoom = Math.max(0.65, zoom - 0.1);
      setStatus(`ZOOM: ${Math.round(zoom * 100)}%.`);
    } else if (e.key.toLowerCase() === "r") {
      rotX = 0.12;
      rotY = 0.98;
      zoom = 1.15;
      setStatus("3D VIEWPORT RESET.");
    } else if (e.key.toLowerCase() === "u") {
      openModal("inspect");
    } else if (e.key.toLowerCase() === "e") {
      openModal("art");
    } else if (e.key.toLowerCase() === "a") {
      openModal("projects");
    } else if (e.key.toLowerCase() === "g") {
      openCustomizeOverlay();
    } else if (e.key.toLowerCase() === "c") {
      openModal("color");
    } else if (e.key.toLowerCase() === "t") {
      crtConfig.rasterMode = crtConfig.rasterMode === "ascii" ? "blocks" : "ascii";
      setStatus(`RASTER: ${crtConfig.rasterMode === "ascii" ? "ASCII CHARACTERS" : "SHADE BLOCKS"}.`);
    } else if (e.key.toLowerCase() === "m") {
      setAmbientAudio(!crtConfig.audio);
      setStatus(`AMBIENT AUDIO: ${crtConfig.audio ? "ON" : "OFF"}.`);
    } else if (e.key.toLowerCase() === "b") {
      replayBoot();
    } else if (e.key.toLowerCase() === "k") {
      openModal("secret");
    }
  });
})();
