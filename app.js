// Foto Slideshow Utama ("Potret Indah Untuk Audy Crista Pramesti")
const DEFAULT_PHOTOS = [
  {
    src: "assets/photos/9.jpeg",
    tag: "Potret • 01",
    title: "Senyum Manis Audy",
    desc: "Selamat ulang tahun, Audy Crista Pramesti. Semoga senyum manismu selalu terjaga di setiap harinya."
  },
  {
    src: "assets/photos/foto-5.jpg",
    tag: "Potret • 02",
    title: "Hangat & Penuh Pesona",
    desc: "Setiap momen bersamamu selalu terasa tenang, hangat, dan penuh cerita indah."
  },
  {
    src: "assets/photos/foto-6.jpg",
    tag: "Potret • 03",
    title: "Senja di Taman Bunga",
    desc: "Semoga langkahmu selalu dikelilingi keindahan dan hal-hal baik seperti bunga yang bermekaran."
  },
  {
    src: "assets/photos/foto-8.jpg",
    tag: "Potret • 04",
    title: "Momen Kebanggaan",
    desc: "Teruslah melangkah tinggi meraih semua mimpi indahmu, Audy. Bangga selalu sama kamu!"
  }
];

// Foto Polaroid Tersendiri (terpisah dari slideshow di atas)
const POLAROID_PHOTOS = [
  {
    src: "assets/photos/foto-2.jpg",
    tag: "Polaroid • 01",
    title: "Tatapan Hangat",
    desc: "Manisnya senyuman yang selalu bikin hari terasa lebih cerah."
  },
  {
    src: "assets/photos/foto-3.jpg",
    tag: "Polaroid • 02",
    title: "Anggun & Lembut",
    desc: "Selalu memesona dengan caramu sendiri yang sederhana namun istimewa."
  },
  {
    src: "assets/photos/foto-4.jpg",
    tag: "Polaroid • 03",
    title: "Wink & Matcha Time",
    desc: "Momen gemas yang selalu berhasil bikin ikut tersenyum."
  },
  {
    src: "assets/photos/foto-7.jpg",
    tag: "Polaroid • 04",
    title: "Di Bawah Langit Biru",
    desc: "Ekspresi seru di tengah perjalanan yang selalu bikin kangen."
  }
];

// Application State
const state = {
  currentView: "home",
  photos: [...DEFAULT_PHOTOS],
  slideIndex: 0,
  autoPlay: true,
  slideIntervalMs: 4500,
  transitionEffect: "fade",
  slideTimer: null,
  progressRaf: null,
  slideStartTime: 0,
  candlesBlown: false
};

// DOM References
const views = {
  home: document.getElementById("view-home"),
  galeri: document.getElementById("view-galeri"),
  ucapan: document.getElementById("view-ucapan")
};

const navButtons = document.querySelectorAll("[data-nav]");
const loveBtn = document.getElementById("love-btn");

const bgSlideA = document.getElementById("bg-slide-a");
const bgSlideB = document.getElementById("bg-slide-b");
const bgCaptionText = document.getElementById("bg-caption-text");
const polaroidGrid = document.getElementById("polaroid-grid");

const lightboxModal = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");

const blowCandleBtn = document.getElementById("blow-candle-btn");
const openCandlePopupBtn = document.getElementById("open-candle-popup-btn");
const candleModal = document.getElementById("candle-modal");
const candleBackdrop = document.getElementById("candle-backdrop");
const candleClose = document.getElementById("candle-close");
const cakeAura = document.getElementById("cake-aura");
const wishStatus = document.getElementById("wish-status");
const flames = [
  document.getElementById("flame-1"),
  document.getElementById("flame-2"),
  document.getElementById("flame-3")
];
const smokes = [
  document.getElementById("smoke-1"),
  document.getElementById("smoke-2"),
  document.getElementById("smoke-3")
];

const toastEl = document.getElementById("toast");

// ==========================================
// 1. NAVIGATION
// ==========================================
function navigateTo(viewName) {
  if (!views[viewName]) return;
  state.currentView = viewName;

  document.body.classList.remove("view-is-home", "view-is-galeri", "view-is-ucapan");
  document.body.classList.add(`view-is-${viewName}`);

  Object.entries(views).forEach(([key, el]) => {
    el.classList.toggle("is-active", key === viewName);
  });

  document.querySelectorAll(".nav-link").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.step === viewName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navigateTo(btn.dataset.nav);
  });
});

// ==========================================
// 2. LOVE BUTTON ACTION (INDEX)
// ==========================================
loveBtn.addEventListener("click", (e) => {
  const rect = loveBtn.getBoundingClientRect();
  const originX = e.clientX || rect.left + rect.width / 2;
  const originY = e.clientY || rect.top + rect.height / 2;

  spawnHeartBurst(originX, originY, 18);
  musicEngine.start();
  showToast("Selamat Ulang Tahun, Audy Crista Pramesti ♥");

  setTimeout(() => {
    navigateTo("galeri");
  }, 850);
});

function spawnHeartBurst(x, y, count = 14) {
  const symbols = ["♥", "💖", "✨", "🌸", "🤍"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "burst-heart";
    el.textContent = symbols[i % symbols.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 60 + Math.random() * 110;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    el.style.setProperty("--ty", `${Math.sin(angle) * distance - 30}px`);
    el.style.setProperty("--rot", `${(Math.random() - 0.5) * 50}deg`);

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
}

// ==========================================
// 3. AUTO-CHANGING BACKGROUND PHOTOS & POLAROID GRID
// ==========================================
function pad2(n) {
  return String(n).padStart(2, "0");
}

let activeBgLayer = "a";

function renderPolaroids() {
  polaroidGrid.innerHTML = "";
  POLAROID_PHOTOS.forEach((photo) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid-card";
    card.innerHTML = `
      <div class="polaroid-photo-wrap">
        <img src="${photo.src}" alt="${photo.title}" />
      </div>
      <p class="polaroid-title">${photo.title}</p>
      <p class="polaroid-sub">${photo.tag}</p>
    `;
    card.addEventListener("click", () => openLightbox(photo));
    polaroidGrid.appendChild(card);
  });
}

function showBackgroundPhoto(index) {
  const total = state.photos.length;
  state.slideIndex = ((index % total) + total) % total;
  const current = state.photos[state.slideIndex];
  if (!current) return;

  const incoming = activeBgLayer === "a" ? bgSlideB : bgSlideA;
  const outgoing = activeBgLayer === "a" ? bgSlideA : bgSlideB;

  const swapLayers = () => {
    incoming.onload = null;
    requestAnimationFrame(() => {
      incoming.classList.add("is-visible");
      outgoing.classList.remove("is-visible");
    });
  };

  incoming.src = current.src;
  if (incoming.complete) {
    swapLayers();
  } else {
    incoming.onload = swapLayers;
  }

  activeBgLayer = activeBgLayer === "a" ? "b" : "a";

  if (bgCaptionText) {
    bgCaptionText.textContent = `Latar: ${current.title} (${pad2(state.slideIndex + 1)} / ${pad2(total)})`;
  }
}

function startBackgroundSlideshow() {
  if (state.slideTimer) clearInterval(state.slideTimer);
  const first = state.photos[0];
  if (first && bgCaptionText) {
    bgCaptionText.textContent = `Latar: ${first.title} (01 / ${pad2(state.photos.length)})`;
  }
  state.slideTimer = setInterval(() => {
    showBackgroundPhoto(state.slideIndex + 1);
  }, state.slideIntervalMs);
}

// Lightbox
function openLightbox(photo = POLAROID_PHOTOS[0]) {
  if (!photo) return;
  lightboxImg.src = photo.src;
  lightboxCaption.textContent = `${photo.title} — ${photo.desc}`;
  lightboxModal.classList.remove("hidden");
}

function closeLightbox() {
  lightboxModal.classList.add("hidden");
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);

// ==========================================
// 4. CENTERED BIRTHDAY CANDLES POP-UP
// ==========================================
function openCandleModal() {
  candleModal.classList.remove("hidden");
}

function closeCandleModal() {
  candleModal.classList.add("hidden");
}

openCandlePopupBtn.addEventListener("click", openCandleModal);
candleClose.addEventListener("click", closeCandleModal);
candleBackdrop.addEventListener("click", closeCandleModal);

blowCandleBtn.addEventListener("click", () => {
  if (!state.candlesBlown) {
    state.candlesBlown = true;
    flames.forEach((f) => f.classList.add("is-out"));
    smokes.forEach((s) => {
      s.classList.remove("is-rising");
      void s.offsetWidth;
      s.classList.add("is-rising");
    });
    cakeAura.classList.add("is-out");
    wishStatus.textContent = "Hore! Lilin telah ditiup. Semoga semua harapan indahmu terkabul, Audy! 🎉";
    blowCandleBtn.textContent = "🕯️ Nyalakan Lilin Lagi";

    const rect = blowCandleBtn.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top, 22);
    showToast("Selamat Ulang Tahun, Audy Crista Pramesti! 🎂");
  } else {
    state.candlesBlown = false;
    flames.forEach((f) => f.classList.remove("is-out"));
    smokes.forEach((s) => s.classList.remove("is-rising"));
    cakeAura.classList.remove("is-out");
    wishStatus.textContent = "Pejamkan mata sejenak, panjatkan harapan terbaikmu, lalu tiup lilinnya!";
    blowCandleBtn.textContent = "✨ Tiup Lilin & Buat Harapan";
  }
});

// ==========================================
// 5. MUSIC ENGINE (Web Audio Music Box + Custom MP3)
// ==========================================
const musicPlayBtn = document.getElementById("music-play-btn");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");
const equalizer = document.getElementById("equalizer");
const musicTrackTitle = document.getElementById("music-track-title");
const musicTrackSub = document.getElementById("music-track-sub");
const audioFileInput = document.getElementById("audio-file-input");

const musicEngine = (() => {
  let isPlaying = false;
  let userPaused = false;
  let mode = "musicbox"; // "musicbox" | "audio"
  let audioEl = new Audio();
  audioEl.loop = true;

  let ctx = null;
  let melodyTimer = null;
  let noteStep = 0;

  // Gentle "Happy Birthday" music box notes (Hz, duration in beats)
  const TEMPO_MS = 430;
  const SONG = [
    [392.0, 0.75], [392.0, 0.25], [440.0, 1], [392.0, 1], [523.25, 1], [493.88, 2],
    [392.0, 0.75], [392.0, 0.25], [440.0, 1], [392.0, 1], [587.33, 1], [523.25, 2],
    [392.0, 0.75], [392.0, 0.25], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440.0, 1.5],
    [698.46, 0.75], [698.46, 0.25], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2.5]
  ];

  function createContextIfNeeded() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
    }
    return ctx;
  }

  function playBellNote(freq, durationSec) {
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec + 0.45);

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.035, now + 0.015);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0005, now + durationSec + 0.25);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + durationSec + 0.55);
    harmonic.stop(now + durationSec + 0.35);
  }

  function scheduleNextNote() {
    if (!isPlaying || mode !== "musicbox") return;
    if (!ctx || ctx.state !== "running") return;
    const [freq, beats] = SONG[noteStep % SONG.length];
    const ms = beats * TEMPO_MS;
    playBellNote(freq, (ms / 1000) * 1.15);
    noteStep = (noteStep + 1) % SONG.length;
    melodyTimer = setTimeout(scheduleNextNote, ms);
  }

  function updatePlayerUI() {
    iconPlay.classList.toggle("hidden", isPlaying);
    iconPause.classList.toggle("hidden", !isPlaying);
    equalizer.classList.toggle("is-playing", isPlaying);

    if (mode === "musicbox") {
      musicTrackTitle.textContent = "Melodi Ulang Tahun (Music Box)";
      musicTrackSub.textContent = isPlaying
        ? "Sedang diputar • Untuk Audy"
        : "Ketuk layar di mana saja untuk memutar";
    } else {
      musicTrackSub.textContent = isPlaying ? "Sedang diputar • Lagu Pilihanmu" : "Dijeda • Ketuk Play untuk lanjut";
    }
  }

  function beginPlaybackLoop() {
    if (melodyTimer) {
      clearTimeout(melodyTimer);
      melodyTimer = null;
    }
    scheduleNextNote();
  }

  let cleanupUnlock = null;

  function start() {
    userPaused = false;
    if (isPlaying && mode === "musicbox" && ctx && ctx.state === "running") return;

    if (mode === "musicbox") {
      const audioCtx = createContextIfNeeded();
      audioCtx.resume().then(() => {
        if (userPaused) return;
        if (audioCtx.state === "running") {
          isPlaying = true;
          if (cleanupUnlock) {
            cleanupUnlock();
            cleanupUnlock = null;
          }
          updatePlayerUI();
          beginPlaybackLoop();
        }
      }).catch(() => {});
    } else {
      isPlaying = true;
      updatePlayerUI();
      audioEl.play().catch(() => {
        isPlaying = false;
        updatePlayerUI();
      });
    }
  }

  function pause() {
    userPaused = true;
    isPlaying = false;
    if (melodyTimer) {
      clearTimeout(melodyTimer);
      melodyTimer = null;
    }
    if (!audioEl.paused) {
      audioEl.pause();
    }
    updatePlayerUI();
  }

  function toggle() {
    if (isPlaying) pause();
    else start();
  }

  function loadCustomAudio(file) {
    pause();
    userPaused = false;
    const url = URL.createObjectURL(file);
    audioEl.src = url;
    mode = "audio";
    musicTrackTitle.textContent = file.name.replace(/\.[^/.]+$/, "");
    start();
  }

  function useMusicBox() {
    pause();
    userPaused = false;
    mode = "musicbox";
    noteStep = 0;
    start();
  }

  function initAutoStart() {
    // Attempt immediate autoplay on load
    start();

    // If browser blocks autoplay before first gesture, unlock on the very first interaction anywhere
    const unlockEvents = ["pointerdown", "touchstart", "keydown", "click"];
    const handleFirstGesture = (e) => {
      if (e.target && e.target.closest && e.target.closest("#music-play-btn")) return;
      if (!userPaused && !isPlaying) {
        start();
      }
    };
    cleanupUnlock = () => {
      unlockEvents.forEach((evt) => window.removeEventListener(evt, handleFirstGesture, true));
    };
    unlockEvents.forEach((evt) => window.addEventListener(evt, handleFirstGesture, true));
  }

  return { start, pause, toggle, loadCustomAudio, useMusicBox, initAutoStart };
})();

musicPlayBtn.addEventListener("click", () => musicEngine.toggle());

audioFileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  musicEngine.loadCustomAudio(file);
  showToast(`Memutar lagu: ${file.name}`);
  audioFileInput.value = "";
});

// ==========================================
// 6. AMBIENT FLOATING PARTICLES CANVAS
// ==========================================
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const dots = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 28; i++) {
    dots.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2 + Math.random() * 4,
      vy: 0.25 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.3,
      alpha: 0.18 + Math.random() * 0.32
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach((d) => {
      d.y -= d.vy;
      d.x += d.vx;
      if (d.y < -10) {
        d.y = h + 10;
        d.x = Math.random() * w;
      }
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(217, 38, 98, ${d.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  draw();
}

// ==========================================
// 7. TOAST HELPER & INIT
// ==========================================
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 2800);
}

// Keyboard support for lightbox & candle popup
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lightboxModal.classList.contains("hidden")) closeLightbox();
    if (!candleModal.classList.contains("hidden")) closeCandleModal();
  }
});

// Initialize
document.body.classList.add("view-is-home");
renderPolaroids();
startBackgroundSlideshow();
initParticles();
musicEngine.initAutoStart();
