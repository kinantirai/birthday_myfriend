/* =====================================================================
 *  FINAL SCRIPT — HAPPY 20TH BIRTHDAY, ISTIK FAZIAH!
 *  - Audio MP3 langsung putar (Love Epiphany - Reality Club) setelah klik Are you ready?
 *  - Kalender Desember 2026 dengan tanggal 21 ditandai
 *  - 6 Little Notes dengan ikon stiker kawaii die-cut SVG
 *  - Photobox kamera sendiri dengan preview & RETAKE per foto
 *  - Tiup lilin pakai akses suara mic + surat muncul setelah lilin padam
 * ===================================================================== */
(function () {
  "use strict";

  const cfg = window.BIRTHDAY_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Koleksi ikon stiker lucu die-cut (border putih tebal + warna pastel)
  const STICKERS = {
    ribbon: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <g filter="none">
        <path d="M36 38C20 14 4 18 8 36c3 15 20 15 28 4" fill="#ffc4df" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
        <path d="M44 38C60 14 76 18 72 36c-3 15-20 15-28 4" fill="#ffc4df" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
        <path d="M34 44L24 64M46 44L56 64" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
        <path d="M34 44L24 64M46 44L56 64" stroke="#ea7faf" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M36 38C20 14 4 18 8 36c3 15 20 15 28 4" fill="#ffc4df" stroke="#d8689b" stroke-width="2" stroke-linejoin="round"/>
        <path d="M44 38C60 14 76 18 72 36c-3 15-20 15-28 4" fill="#ffc4df" stroke="#d8689b" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="40" cy="39" r="9" fill="#f082b4" stroke="#fff" stroke-width="3"/>
        <circle cx="37" cy="36" r="2.2" fill="#fff" opacity="0.8"/>
      </g>
    </svg>`,
    cloud: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M22 56h36a14 14 0 0 0 2-27.8A17 17 0 0 0 28 24a13 13 0 0 0-6 25z" fill="#d9efff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
      <path d="M22 56h36a14 14 0 0 0 2-27.8A17 17 0 0 0 28 24a13 13 0 0 0-6 25z" fill="#d9efff" stroke="#7ebce8" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="33" cy="42" r="2.6" fill="#4f6d82"/>
      <circle cx="47" cy="42" r="2.6" fill="#4f6d82"/>
      <ellipse cx="27" cy="46" rx="4" ry="2.2" fill="#ffb8d4"/>
      <ellipse cx="53" cy="46" rx="4" ry="2.2" fill="#ffb8d4"/>
      <path d="M36 45q4 4 8 0" fill="none" stroke="#4f6d82" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    bunny: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="30" cy="24" rx="8" ry="17" transform="rotate(-10 30 24)" fill="#fff" stroke="#e4a4c0" stroke-width="2.5"/>
      <ellipse cx="50" cy="24" rx="8" ry="17" transform="rotate(10 50 24)" fill="#fff" stroke="#e4a4c0" stroke-width="2.5"/>
      <ellipse cx="30" cy="24" rx="4" ry="11" transform="rotate(-10 30 24)" fill="#ffd6e8"/>
      <ellipse cx="50" cy="24" rx="4" ry="11" transform="rotate(10 50 24)" fill="#ffd6e8"/>
      <ellipse cx="40" cy="49" rx="22" ry="18" fill="#fff" stroke="#e4a4c0" stroke-width="2.5"/>
      <circle cx="32" cy="47" r="2.8" fill="#593f4a"/>
      <circle cx="48" cy="47" r="2.8" fill="#593f4a"/>
      <ellipse cx="25" cy="52" rx="4.2" ry="2.4" fill="#ffb5d4"/>
      <ellipse cx="55" cy="52" rx="4.2" ry="2.4" fill="#ffb5d4"/>
      <path d="M37 52q3 3 6 0" fill="none" stroke="#593f4a" stroke-width="2" stroke-linecap="round"/>
      <circle cx="40" cy="50" r="2" fill="#f082b4"/>
    </svg>`,
    sparkle: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M40 12l7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill="#ffe699" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
      <path d="M40 12l7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill="#ffe38a" stroke="#eab34b" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="35" cy="39" r="2.2" fill="#6b4e22"/>
      <circle cx="45" cy="39" r="2.2" fill="#6b4e22"/>
      <path d="M37 44q3 3 6 0" fill="none" stroke="#6b4e22" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="62" cy="20" r="4" fill="#ffb8d9"/>
      <circle cx="19" cy="59" r="3.5" fill="#9bd0f5"/>
    </svg>`,
    strawberry: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M40 67C22 61 17 44 21 31c3-8 11-11 19-11s16 3 19 11c4 13-1 30-19 36z" fill="#ff94b8" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
      <path d="M40 67C22 61 17 44 21 31c3-8 11-11 19-11s16 3 19 11c4 13-1 30-19 36z" fill="#ff94b8" stroke="#e26292" stroke-width="2"/>
      <path d="M26 24c4-7 10-8 14-3 4-5 10-4 14 3-6 2-10 4-14 8-4-4-8-6-14-8z" fill="#8cc99a" stroke="#5b9b6a" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="32" cy="40" r="2" fill="#fff5f9"/>
      <circle cx="48" cy="40" r="2" fill="#fff5f9"/>
      <circle cx="40" cy="49" r="2" fill="#fff5f9"/>
      <circle cx="33" cy="54" r="1.8" fill="#fff5f9"/>
      <circle cx="47" cy="54" r="1.8" fill="#fff5f9"/>
    </svg>`,
    lily: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="28" fill="#fff0f6" stroke="#fff" stroke-width="6"/>
      <g transform="translate(40 42)">
        <path d="M0-22C7-14 8-6 0 0-8-6-7-14 0-22z" fill="#ffc4dc" stroke="#d8689b" stroke-width="1.8"/>
        <path d="M21-7C16 2 8 6 0 0 4-9 12-12 21-7z" fill="#ffd4e6" stroke="#d8689b" stroke-width="1.8"/>
        <path d="M-21-7C-16 2-8 6 0 0-4-9-12-12-21-7z" fill="#ffd4e6" stroke="#d8689b" stroke-width="1.8"/>
        <path d="M13 18C4 16 0 8 0 0 9 3 14 10 13 18z" fill="#ffb8d6" stroke="#d8689b" stroke-width="1.8"/>
        <path d="M-13 18C-4 16 0 8 0 0-9 3-14 10-13 18z" fill="#ffb8d6" stroke="#d8689b" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="4.5" fill="#ffe29a" stroke="#d99a38" stroke-width="1.4"/>
      </g>
    </svg>`,
  };

  /* -------------------------------------------------------------------
   * 1. Populate Content from config.js
   * ------------------------------------------------------------------- */
  function hydrate() {
    document.title = cfg.pageTitle;

    // Opening
    $("opening-eyebrow").textContent = cfg.opening.eyebrow;
    $("opening-title").textContent = cfg.opening.title;
    $("opening-subtitle").textContent = cfg.opening.subtitle;
    $("ready-btn-text").textContent = cfg.opening.buttonText;
    $("opening-hint").textContent = cfg.opening.hint;

    // Photos
    $("hero-photo-img").src = cfg.heroPhoto;
    $("id-photo-img").src = cfg.idCardPhoto;

    // ID Card
    $("id-code").textContent = cfg.idCard.code;
    $("id-signature").textContent = cfg.idCard.signature;
    const idFields = $("id-fields");
    idFields.innerHTML = "";
    cfg.idCard.fields.forEach((f) => {
      const wrap = document.createElement("div");
      wrap.className = "id-row";
      wrap.innerHTML = `<dt>${f.label}</dt><dd>: ${f.value}</dd>`;
      idFields.appendChild(wrap);
    });

    // About Her
    $("about-title").textContent = cfg.about.title;
    const aboutRows = $("about-rows");
    aboutRows.innerHTML = "";
    cfg.about.rows.forEach((r) => {
      const row = document.createElement("div");
      row.className = "about-row";
      row.innerHTML = `<dt>${r.label}</dt><span class="about-colon">:</span><dd>${r.value}</dd>`;
      aboutRows.appendChild(row);
    });

    // Our Lore Timeline
    $("journey-title").textContent = cfg.journey.title;
    $("journey-badge").textContent = cfg.journey.badge;
    $("journey-intro").textContent = cfg.journey.intro;
    const journeyList = $("journey-list");
    journeyList.innerHTML = "";
    cfg.journey.items.forEach((item) => {
      const el = document.createElement("article");
      el.className = "journey-item reveal";
      el.innerHTML = `
        <span class="journey-num">${item.num}</span>
        <div>
          <h3 class="journey-title">${item.title}</h3>
          <span class="journey-meta">${item.meta}</span>
          <p class="journey-text">${item.text}</p>
        </div>
      `;
      journeyList.appendChild(el);
    });

    // Notes header
    $("notes-tag").textContent = cfg.notesGrid.tag;
    $("notes-badge").textContent = cfg.notesGrid.badge;

    // Headings
    $("photobox-title").textContent = cfg.photobox.title;
    $("cake-title").textContent = cfg.candles.title;

    // Final letter
    $("message-heading").textContent = cfg.message.heading;
    $("message-closing").textContent = cfg.message.closing;
    $("message-signature").textContent = cfg.senderName || cfg.message.signature;
  }

  /* -------------------------------------------------------------------
   * 2. Kalender Desember 2026 (Tanggal 21 Ditandai!)
   * ------------------------------------------------------------------- */
  function initCalendar() {
    const cal = cfg.calendar;
    $("cal-month-year").textContent = `${cal.monthName} ${cal.year}`;
    $("cal-badge").textContent = cal.badge;
    $("cal-note-title").textContent = cal.noteTitle;
    $("cal-note-text").textContent = cal.noteText;

    const daysWrap = $("cal-days");
    daysWrap.innerHTML = "";

    // Hitung hari pertama Desember 2026 (0=Min..6=Sab)
    const firstDay = new Date(cal.year, 11, 1).getDay();
    const totalDays = new Date(cal.year, 12, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement("span");
      empty.className = "cal-cell empty";
      daysWrap.appendChild(empty);
    }

    for (let d = 1; d <= totalDays; d++) {
      const cell = document.createElement("span");
      cell.className = d === cal.highlightDay ? "cal-cell birthday-day" : "cal-cell";
      cell.textContent = String(d);
      if (d === cal.highlightDay) {
        cell.title = cal.noteTitle;
        cell.setAttribute("aria-label", `${d} ${cal.monthName} ${cal.year} — Ulang tahun Istik Faziah`);
      }
      daysWrap.appendChild(cell);
    }
  }

  /* -------------------------------------------------------------------
   * 3. Confetti lembut
   * ------------------------------------------------------------------- */
  const confettiCanvas = $("confetti-canvas");
  const cCtx = confettiCanvas.getContext("2d");
  let pieces = [];
  let confettiRunning = false;

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfetti();
  window.addEventListener("resize", resizeConfetti);

  function popConfetti(count = 65, originY = 0.45) {
    if (prefersReducedMotion) return;
    const colors = ["#f294be", "#8cc4ec", "#fad4e5", "#d4ecfc", "#ffe6a7", "#ffffff"];
    const w = confettiCanvas.width;
    const h = confettiCanvas.height;

    for (let i = 0; i < count; i++) {
      pieces.push({
        x: w * (0.2 + Math.random() * 0.6),
        y: h * originY + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 9,
        vy: -(4.2 + Math.random() * 7.5),
        w: 6 + Math.random() * 5,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        g: 0.16 + Math.random() * 0.06,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.0058 + Math.random() * 0.004,
      });
    }

    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    pieces = pieces.filter((p) => p.life > 0 && p.y < confettiCanvas.height + 30);

    for (const p of pieces) {
      p.vy += p.g;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= p.decay;

      cCtx.save();
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.rot);
      cCtx.globalAlpha = Math.max(0, Math.min(1, p.life));
      cCtx.fillStyle = p.color;
      cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cCtx.restore();
    }

    if (pieces.length > 0) requestAnimationFrame(stepConfetti);
    else {
      confettiRunning = false;
      cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* -------------------------------------------------------------------
   * 4. Audio Player — Langsung Play "Reality Club - Love Epiphany" MP3
   * ------------------------------------------------------------------- */
  let isPlaying = false;
  const customAudio = $("custom-audio");
  const musicBtn = $("music-toggle");
  const musicLabel = $("music-label");

  function updateMusicUI() {
    musicBtn.classList.toggle("playing", isPlaying);
    musicBtn.setAttribute("aria-pressed", String(isPlaying));
    musicLabel.textContent = isPlaying ? cfg.music.labelCustom : "Play Lagu";
  }

  function initMusic() {
    if (!cfg.music || !cfg.music.enabled) return;
    customAudio.src = cfg.music.customAudioSrc;
    customAudio.volume = 0.6;
    musicBtn.addEventListener("click", () => {
      if (isPlaying) {
        customAudio.pause();
        isPlaying = false;
        updateMusicUI();
      } else {
        customAudio.play().then(() => { isPlaying = true; updateMusicUI(); }).catch((err) => {
          console.warn("Audio gagal diputar:", err);
          isPlaying = false;
          updateMusicUI();
        });
      }
    });
    customAudio.addEventListener("play", () => { isPlaying = true; updateMusicUI(); });
    customAudio.addEventListener("pause", () => { isPlaying = false; updateMusicUI(); });
    customAudio.addEventListener("error", () => {
      musicLabel.textContent = "Lagu tidak ditemukan";
    });
    updateMusicUI();
  }

  function startMusic() {
    if (!cfg.music || !cfg.music.enabled) return;
    musicBtn.classList.remove("hidden");
    customAudio
      .play()
      .then(() => {
        isPlaying = true;
        updateMusicUI();
      })
      .catch(() => {
        isPlaying = false;
        updateMusicUI();
      });
  }

  /* -------------------------------------------------------------------
   * 5. Opening Gate & Scroll Reveal
   * ------------------------------------------------------------------- */
  function setupScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    els.forEach((el) => obs.observe(el));
  }

  function initProgress() {
    const bar = $("read-progress");
    window.addEventListener(
      "scroll",
      () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
      },
      { passive: true }
    );
  }

  function initOpening() {
    const screen = $("opening-screen");
    const landing = $("landing-page");

    $("ready-btn").addEventListener("click", () => {
      startMusic();
      popConfetti(60, 0.48);
      screen.classList.add("leaving");

      setTimeout(() => {
        screen.classList.add("hidden");
        landing.classList.remove("hidden");
        landing.setAttribute("aria-hidden", "false");
        document.body.classList.remove("locked-scroll");
        window.scrollTo({ top: 0, behavior: "auto" });
        setupScrollReveals();
      }, 540);
    });

    $("back-to-top-btn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------------------------------------------------------
   * 6. Photo Zoom Modal
   * ------------------------------------------------------------------- */
  function initPhotoZoom() {
    const modal = $("photo-modal");
    const modalImg = $("modal-img");
    const modalCaption = $("modal-caption");
    const modalNote = $("modal-note");

    function openZoom(idx) {
      const p = cfg.photoNotes[idx];
      if (!p) return;
      modalImg.src = p.src;
      modalImg.alt = p.caption;
      modalCaption.textContent = p.caption;
      modalNote.textContent = p.note || "";
      modal.classList.remove("hidden");
    }

    const bind = (el, idx) => {
      el.addEventListener("click", () => openZoom(idx));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openZoom(idx); }
      });
    };

    bind($("hero-photo-btn"), 0);
    bind($("id-card-btn"), 1);

    const closeModal = () => modal.classList.add("hidden");
    $("modal-close-btn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
    });
  }

  /* -------------------------------------------------------------------
   * 7. 6 Little Notes dengan Ikon Stiker Lucu
   * ------------------------------------------------------------------- */
  function initNotesGrid() {
    const grid = $("notes-grid");
    const counter = $("notes-counter");
    const total = cfg.notesGrid.items.length;
    const opened = new Set();

    function updateCounter() {
      if (opened.size === 0) counter.textContent = `0 / ${total} stiker dibuka`;
      else if (opened.size < total) counter.textContent = `${opened.size} / ${total} stiker dibuka`;
      else counter.textContent = "semua stiker udah kebuka! ✿";
    }

    grid.innerHTML = "";
    cfg.notesGrid.items.forEach((item, idx) => {
      const stickerSvg = STICKERS[item.sticker] || STICKERS.lily;
      // Pakai gambar kucing dari config (item.image); kalau tidak ada, pakai stiker SVG
      const stickerHtml = item.image
        ? `<img src="${item.image}" alt="" class="cat-sticker" loading="lazy" />`
        : stickerSvg;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "note-cell";
      btn.setAttribute("aria-expanded", "false");
      btn.innerHTML = `
        <div class="note-front">
          <div class="sticker-wrap">${stickerHtml}</div>
          <div class="note-front-label">${item.label}</div>
          <div class="note-front-hint">tap to read</div>
        </div>
        <div class="note-back">
          <div class="mini-sticker">${stickerHtml}</div>
          <strong>${item.title}</strong>
          <span>${item.text}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        const isOpen = btn.classList.toggle("opened");
        btn.setAttribute("aria-expanded", String(isOpen));
        if (isOpen && !opened.has(idx)) {
          opened.add(idx);
          if (opened.size === total) popConfetti(48, 0.52);
          updateCounter();
        }
      });
      grid.appendChild(btn);
    });
    updateCounter();
  }

  /* -------------------------------------------------------------------
   * 8. Mini Check-in
   * ------------------------------------------------------------------- */
  function initCheckIn() {
    $("checkin-question").textContent = cfg.checkIn.question;
    const opts = $("checkin-options");
    const reply = $("checkin-reply");
    opts.innerHTML = "";

    cfg.checkIn.options.forEach((o) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "checkin-btn";
      btn.textContent = o.label;
      btn.addEventListener("click", () => {
        opts.querySelectorAll(".checkin-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        reply.textContent = o.reply;
        reply.classList.remove("hidden");
      });
      opts.appendChild(btn);
    });
  }

  /* -------------------------------------------------------------------
   * 9. Photobox Kamera Sendiri (Ambil 1 per 1 + Preview & RETAKE Per Slot!)
   * ------------------------------------------------------------------- */
  function initPhotobox() {
    const video = $("camera-video");
    const placeholder = $("camera-placeholder");
    const countdownEl = $("countdown-overlay");
    const shotBadge = $("shot-badge");
    const flashEl = $("flash-overlay");
    const statusEl = $("camera-status");
    const slotsWrap = $("shots-slots");

    const startBtn = $("start-camera-btn");
    const snapBtn = $("snap-btn");
    const stopBtn = $("stop-camera-btn");
    const downloadBtn = $("download-strip-btn");
    const resetBtn = $("reset-shots-btn");

    const stripCanvas = $("strip-canvas");
    const sCtx = stripCanvas.getContext("2d");
    const resultEmpty = $("result-empty");

    const modeChips = document.querySelectorAll(".pb-chip[data-mode]");
    const swatches = document.querySelectorAll(".pb-swatch[data-theme]");

    const THEMES = {
      pink: { bg: "#fce3ee", check: "rgba(255,255,255,0.55)", border: "#f2bdd5", text: "#c7588c", sub: "#a66c86" },
      blue: { bg: "#e2f2fc", check: "rgba(255,255,255,0.6)", border: "#b9dbf4", text: "#5394c4", sub: "#6f98b8" },
      cream: { bg: "#f9f3eb", check: "rgba(255,255,255,0.45)", border: "#e4d7c7", text: "#6c5548", sub: "#998274" },
    };

    let mode = cfg.photobox.defaultMode || "strip3";
    let themeKey = "pink";
    let stream = null;
    let isCapturing = false;
    let shots = [null, null, null]; // Array per-slot canvas agar bisa retake satuan

    const lilyStamp = new Image();
    lilyStamp.src = "assets/lily-sprig.png";
    lilyStamp.onload = () => renderStrip();

    const getTotalSlots = () => (mode === "single" ? 1 : 3);
    const setStatus = (m) => { statusEl.textContent = m; };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    function updateSnapLabel() {
      const total = getTotalSlots();
      const nextEmpty = shots.slice(0, total).findIndex((s) => !s);
      if (nextEmpty === -1) {
        snapBtn.textContent = "Semua Foto Udah Terisi!";
        snapBtn.disabled = true;
      } else {
        snapBtn.textContent = total === 1 ? "Ambil Foto" : `Ambil Foto ${nextEmpty + 1}`;
        snapBtn.disabled = isCapturing;
      }
    }

    function renderSlots() {
      const total = getTotalSlots();
      slotsWrap.classList.toggle("single-mode", total === 1);
      slotsWrap.innerHTML = "";

      for (let i = 0; i < total; i++) {
        const shotCanvas = shots[i];
        const card = document.createElement("div");
        card.className = shotCanvas ? "shot-slot filled" : "shot-slot";

        const thumb = document.createElement("div");
        thumb.className = "slot-thumb";
        if (shotCanvas) {
          const img = document.createElement("img");
          img.src = shotCanvas.toDataURL("image/jpeg", 0.85);
          img.alt = `Foto ${i + 1}`;
          thumb.appendChild(img);
        } else {
          thumb.textContent = `Foto ${i + 1}`;
        }

        const retakeBtn = document.createElement("button");
        retakeBtn.type = "button";
        retakeBtn.className = "slot-retake-btn";
        retakeBtn.textContent = shotCanvas ? `Retake ${i + 1}` : `Take ${i + 1}`;
        retakeBtn.disabled = !stream || isCapturing;
        retakeBtn.addEventListener("click", () => takeSingleSlot(i));

        card.append(thumb, retakeBtn);
        slotsWrap.appendChild(card);
      }

      updateSnapLabel();
    }

    function renderStrip() {
      const total = getTotalSlots();
      const activeShots = shots.slice(0, total);
      const hasAny = activeShots.some(Boolean);
      const allFilled = activeShots.every(Boolean);

      if (!hasAny) {
        resultEmpty.classList.remove("hidden");
        downloadBtn.classList.add("hidden");
        resetBtn.classList.add("hidden");
        sCtx.clearRect(0, 0, stripCanvas.width, stripCanvas.height);
        return;
      }

      const theme = THEMES[themeKey] || THEMES.pink;
      const W = 420;
      const pad = 24;
      const gap = 16;
      const photoW = W - pad * 2;
      const photoH = Math.round(photoW * 0.72);
      const footerH = 112;
      const H = pad + total * photoH + (total - 1) * gap + footerH;

      stripCanvas.width = W;
      stripCanvas.height = H;

      // Gingham background
      sCtx.fillStyle = theme.bg;
      sCtx.fillRect(0, 0, W, H);
      sCtx.fillStyle = theme.check;
      const step = 28;
      for (let x = 0; x < W; x += step) sCtx.fillRect(x, 0, step / 2, H);
      for (let y = 0; y < H; y += step) sCtx.fillRect(0, y, W, step / 2);

      sCtx.strokeStyle = theme.border;
      sCtx.lineWidth = 3;
      sCtx.strokeRect(8, 8, W - 16, H - 16);

      activeShots.forEach((shot, i) => {
        const y = pad + i * (photoH + gap);
        sCtx.fillStyle = "#ffffff";
        sCtx.fillRect(pad - 4, y - 4, photoW + 8, photoH + 8);
        if (shot) {
          sCtx.drawImage(shot, pad, y, photoW, photoH);
        } else {
          sCtx.fillStyle = "#f4f9fd";
          sCtx.fillRect(pad, y, photoW, photoH);
          sCtx.fillStyle = "#a3b8c9";
          sCtx.font = '700 16px "Quicksand", sans-serif';
          sCtx.textAlign = "center";
          sCtx.fillText(`Foto ${i + 1}`, pad + photoW / 2, y + photoH / 2 + 5);
        }
      });

      if (lilyStamp.complete && lilyStamp.naturalWidth > 0) {
        const imgW = 64;
        const imgH = imgW * (lilyStamp.naturalHeight / lilyStamp.naturalWidth);
        sCtx.drawImage(lilyStamp, W - imgW - 18, H - imgH - 12, imgW, imgH);
      }

      sCtx.fillStyle = theme.text;
      sCtx.font = '400 34px "Alex Brush", cursive';
      sCtx.textAlign = "left";
      sCtx.fillText(cfg.photobox.stripTitle, pad, H - 54);

      sCtx.fillStyle = theme.sub;
      sCtx.font = '700 13px "Quicksand", sans-serif';
      sCtx.fillText(cfg.photobox.stripSubtitle, pad, H - 30);

      resultEmpty.classList.add("hidden");
      downloadBtn.classList.toggle("hidden", !allFilled);
      resetBtn.classList.remove("hidden");
    }

    function stopCamera() {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
      video.srcObject = null;
      placeholder.classList.remove("hidden");
      startBtn.classList.remove("hidden");
      snapBtn.classList.add("hidden");
      stopBtn.classList.add("hidden");
      shotBadge.classList.add("hidden");
      renderSlots();
    }

    async function startCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setStatus("Browser belum mendukung akses kamera. Coba Chrome/Safari terbaru.");
        return;
      }
      try {
        setStatus("Meminta izin kamera...");
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 960 }, height: { ideal: 720 } },
          audio: false,
        });
        video.srcObject = stream;
        await video.play();
        placeholder.classList.add("hidden");
        startBtn.classList.add("hidden");
        snapBtn.classList.remove("hidden");
        stopBtn.classList.remove("hidden");
        setStatus("Kamera aktif! Ambil foto satu per satu, bisa retake kalo kurang pas.");
        renderSlots();
      } catch (err) {
        setStatus("Kamera belum bisa dibuka. Pastikan izin diizinkan & memakai HTTPS/localhost.");
      }
    }

    async function runCountdown(sec) {
      countdownEl.classList.remove("hidden");
      for (let s = sec; s >= 1; s--) {
        countdownEl.textContent = String(s);
        await wait(800);
      }
      countdownEl.classList.add("hidden");
    }

    function captureFrame() {
      flashEl.classList.add("flash");
      setTimeout(() => flashEl.classList.remove("flash"), 140);

      const vw = video.videoWidth || 640;
      const vh = video.videoHeight || 480;
      const targetRatio = 4 / 3;
      let sx = 0, sy = 0, sw = vw, sh = vh;
      if (vw / vh > targetRatio) {
        sw = vh * targetRatio;
        sx = (vw - sw) / 2;
      } else {
        sh = vw / targetRatio;
        sy = (vh - sh) / 2;
      }

      const off = document.createElement("canvas");
      off.width = 640;
      off.height = 480;
      const oCtx = off.getContext("2d");
      oCtx.translate(off.width, 0);
      oCtx.scale(-1, 1);
      oCtx.drawImage(video, sx, sy, sw, sh, 0, 0, off.width, off.height);
      return off;
    }

    async function takeSingleSlot(slotIdx) {
      if (!stream || isCapturing) return;
      isCapturing = true;
      renderSlots();

      const total = getTotalSlots();
      const sec = Math.max(2, Number(cfg.photobox.countdownSeconds) || 3);

      try {
        shotBadge.classList.remove("hidden");
        shotBadge.textContent = total > 1 ? `Foto ${slotIdx + 1}/${total}` : "Siap-siap";
        setStatus(`Pose buat foto ${slotIdx + 1}...`);
        await runCountdown(sec);
        shots[slotIdx] = captureFrame();
        renderStrip();

        const remaining = shots.slice(0, total).filter((s) => !s).length;
        if (remaining > 0) {
          setStatus(`Foto ${slotIdx + 1} tersimpan! Kalo kurang oke klik Retake ${slotIdx + 1}, atau lanjut foto berikutnya.`);
        } else {
          setStatus("Semua foto jadi! Cek strip di kanan — bisa Retake satuan atau klik Simpan PNG.");
        }
      } finally {
        shotBadge.classList.add("hidden");
        isCapturing = false;
        renderSlots();
      }
    }

    modeChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        modeChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        mode = chip.dataset.mode;
        renderSlots();
        renderStrip();
      });
    });

    swatches.forEach((sw) => {
      sw.addEventListener("click", () => {
        swatches.forEach((s) => s.classList.remove("active"));
        sw.classList.add("active");
        themeKey = sw.dataset.theme;
        renderStrip();
      });
    });

    startBtn.addEventListener("click", startCamera);
    stopBtn.addEventListener("click", () => {
      stopCamera();
      setStatus("Kamera dimatikan.");
    });
    snapBtn.addEventListener("click", () => {
      const nextEmpty = shots.slice(0, getTotalSlots()).findIndex((s) => !s);
      if (nextEmpty !== -1) takeSingleSlot(nextEmpty);
    });
    downloadBtn.addEventListener("click", () => {
      const a = document.createElement("a");
      a.download = `photobox-istik-20th-${mode}.png`;
      a.href = stripCanvas.toDataURL("image/png");
      a.click();
    });
    resetBtn.addEventListener("click", () => {
      shots = [null, null, null];
      renderSlots();
      renderStrip();
      setStatus("Slot di-reset. Silakan ambil foto lagi ya!");
    });

    renderSlots();
    renderStrip();
  }

  /* -------------------------------------------------------------------
   * 10. Tiup Lilin Pakai Suara Mic + Surat Muncul Sesudah Padam
   * ------------------------------------------------------------------- */
  function initCandles() {
    const row = $("candles-row");
    const statusEl = $("candle-status");
    const micBtn = $("mic-blow-btn");
    const manualBtn = $("manual-blow-btn");
    const relightBtn = $("relight-btn");
    const skipBtn = $("skip-to-message-btn");
    const meterWrap = $("mic-meter-wrap");
    const meterBar = $("mic-meter-bar");
    const msgCard = $("birthday-message");
    const msgBody = $("message-body");

    const total = Math.max(1, Math.min(7, Number(cfg.candles.count) || 5));
    const candles = [];
    let revealed = false;

    let micStream = null;
    let micCtx = null;
    let analyser = null;
    let rafId = null;
    let isListening = false;
    let blowHoldFrames = 0;
    let cooldownUntil = 0;

    function spawnSmoke(el) {
      const puff = document.createElement("span");
      puff.className = "smoke-puff";
      el.appendChild(puff);
      setTimeout(() => puff.remove(), 900);
    }

    function stopMic() {
      isListening = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
      if (micCtx && micCtx.state !== "closed") { micCtx.close().catch(() => {}); micCtx = null; }
      analyser = null;
      meterWrap.classList.add("hidden");
      meterBar.style.width = "0%";
      micBtn.textContent = cfg.candles.promptMic;
    }

    function revealMessage() {
      if (revealed) return;
      revealed = true;
      msgBody.innerHTML = "";
      cfg.message.paragraphs.forEach((line, idx) => {
        const p = document.createElement("p");
        p.textContent = line;
        p.style.animationDelay = `${idx * 0.25}s`;
        msgBody.appendChild(p);
      });
      msgCard.classList.remove("hidden");
      popConfetti(90, 0.55);
      setTimeout(() => msgCard.scrollIntoView({ behavior: "smooth", block: "nearest" }), 260);
    }

    function updateState() {
      const lit = candles.filter((c) => !c.classList.contains("blown"));
      if (lit.length > 0) {
        if (!isListening) statusEl.textContent = `${lit.length} dari ${total} lilin masih nyala`;
        micBtn.classList.remove("hidden");
        manualBtn.classList.remove("hidden");
        relightBtn.classList.add("hidden");
      } else {
        stopMic();
        statusEl.textContent = "yeay semua lilin udah padam! happy 20th!";
        micBtn.classList.add("hidden");
        manualBtn.classList.add("hidden");
        relightBtn.classList.remove("hidden");
        revealMessage();
      }
    }

    function blowNextCandle() {
      const lit = candles.filter((c) => !c.classList.contains("blown"));
      if (!lit.length) return;
      const target = lit[Math.floor(Math.random() * lit.length)];
      target.classList.add("blown");
      spawnSmoke(target);
      updateState();
    }

    async function toggleMic() {
      if (isListening) {
        stopMic();
        updateState();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        statusEl.textContent = "Browser belum mendukung mic. Klik lilinnya atau tekan Tiup manual ya.";
        return;
      }
      try {
        statusEl.textContent = "Meminta izin mikrofon...";
        micStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        });
        const AC = window.AudioContext || window.webkitAudioContext;
        micCtx = new AC();
        const src = micCtx.createMediaStreamSource(micStream);
        analyser = micCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.65;
        src.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        isListening = true;
        blowHoldFrames = 0;
        cooldownUntil = 0;
        micBtn.textContent = "Matikan Mic";
        meterWrap.classList.remove("hidden");
        statusEl.textContent = cfg.candles.promptListening;

        let baseline = 0;
        let cal = 0;

        const loop = (now) => {
          if (!isListening || !analyser) return;
          analyser.getByteFrequencyData(data);
          let sum = 0;
          const bins = Math.min(36, data.length);
          for (let i = 1; i < bins; i++) sum += data[i];
          const avg = sum / (bins - 1);

          if (cal < 20) {
            baseline += avg;
            cal += 1;
            if (cal === 20) baseline /= 20;
          } else {
            const delta = Math.max(0, avg - baseline);
            meterBar.style.width = `${Math.min(100, Math.round((delta / 55) * 100))}%`;
            if (delta > 24 && avg > 34) {
              blowHoldFrames += 1;
              if (blowHoldFrames >= 5 && now > cooldownUntil) {
                blowNextCandle();
                blowHoldFrames = 0;
                cooldownUntil = now + 260;
              }
            } else {
              blowHoldFrames = Math.max(0, blowHoldFrames - 1);
            }
          }
          rafId = requestAnimationFrame(loop);
        };
        rafId = requestAnimationFrame(loop);
      } catch (err) {
        stopMic();
        statusEl.textContent = "Mic belum bisa diakses. Klik lilinnya atau tekan Tiup manual ya.";
      }
    }

    row.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "candle";
      btn.setAttribute("aria-label", `Tiup lilin ${i + 1}`);
      btn.innerHTML = `<span class="candle-flame"></span><span class="candle-wick"></span><span class="candle-body"></span>`;
      btn.addEventListener("click", () => {
        if (!btn.classList.contains("blown")) {
          btn.classList.add("blown");
          spawnSmoke(btn);
          updateState();
        }
      });
      row.appendChild(btn);
      candles.push(btn);
    }

    micBtn.addEventListener("click", toggleMic);
    manualBtn.addEventListener("click", () => {
      stopMic();
      candles.forEach((c, idx) => {
        if (!c.classList.contains("blown")) {
          setTimeout(() => {
            c.classList.add("blown");
            spawnSmoke(c);
            updateState();
          }, idx * 120);
        }
      });
    });
    relightBtn.addEventListener("click", () => {
      candles.forEach((c) => c.classList.remove("blown"));
      revealed = false;
      msgCard.classList.add("hidden");
      updateState();
    });
    skipBtn.addEventListener("click", () => {
      revealMessage();
      msgCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    updateState();
  }

  hydrate();
  initCalendar();
  initMusic();
  initProgress();
  initOpening();
  initPhotoZoom();
  initNotesGrid();
  initCheckIn();
  initPhotobox();
  initCandles();
})();