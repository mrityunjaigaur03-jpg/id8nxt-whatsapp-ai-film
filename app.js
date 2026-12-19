const TOTAL_DURATION = 30.0;

const FRAMES = [
  {
    id: 1,
    start: 0,
    end: 3,
    shot: "WIDE · 00:00 – 00:03",
    title: "The 2:14 AM Problem",
    superText: "2:14 AM · FLIGHT CANCELLED · HOLD TIME: 47 MINS",
    vo: "Problems don’t wait for business hours.",
    notes: "Moody cool-blue airport gate; tired traveler staring at a glowing 'On Hold' phone screen.",
    renderArt: () => `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#071324"/>
            <stop offset="100%" stop-color="#10253f"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g1)"/>
        <g opacity="0.22" stroke="#60a5fa" stroke-width="1.5">
          <line x1="90" y1="0" x2="90" y2="450"/><line x1="250" y1="0" x2="250" y2="450"/>
          <line x1="550" y1="0" x2="550" y2="450"/><line x1="710" y1="0" x2="710" y2="450"/>
        </g>
        <circle cx="400" cy="195" r="110" fill="#1d4ed8" opacity="0.16"/>
        <rect x="348" y="115" width="104" height="190" rx="16" fill="#0b1220" stroke="#3b82f6" stroke-width="2"/>
        <circle cx="400" cy="185" r="24" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="100 45"/>
        <rect x="366" y="228" width="68" height="10" rx="5" fill="#ef4444" opacity="0.85"/>
        <rect x="376" y="246" width="48" height="8" rx="4" fill="#64748b" opacity="0.6"/>
      </svg>`
  },
  {
    id: 2,
    start: 3,
    end: 6,
    shot: "MACRO · 00:03 – 00:06",
    title: "The Scroll-Stopping Shift",
    superText: "NO QUEUES. JUST MESSAGE.",
    vo: "So why should your support?",
    notes: "Macro close-up of thumb tapping a glowing WhatsApp emerald notification; warm green rim light.",
    renderArt: () => `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="g2" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#25d366" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#050b09" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g2)"/>
        <circle cx="400" cy="215" r="92" fill="none" stroke="#25d366" stroke-width="2" opacity="0.45"/>
        <circle cx="400" cy="215" r="138" fill="none" stroke="#25d366" stroke-width="1.5" opacity="0.2"/>
        <rect x="240" y="165" width="320" height="86" rx="18" fill="#0d1b15" stroke="#25d366" stroke-width="2.5"/>
        <circle cx="286" cy="208" r="22" fill="#25d366"/>
        <rect x="326" y="192" width="180" height="12" rx="6" fill="#e2f7ea"/>
        <rect x="326" y="214" width="128" height="9" rx="4.5" fill="#7ef2a9" opacity="0.7"/>
      </svg>`
  },
  {
    id: 3,
    start: 6,
    end: 10,
    shot: "OTS · 00:06 – 00:10",
    title: "Instant Context & Rebooking",
    superText: "REPLIED IN 1.2s · 3 FLIGHT OPTIONS READY",
    vo: "Meet your 24/7 WhatsApp assistant—fluent in context, not scripts.",
    notes: "Over-the-shoulder shot: messy message sent, assistant replies in 1.2s with 3 rebooking cards.",
    renderArt: () => `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="450" fill="#081310"/>
        <rect x="250" y="55" width="300" height="330" rx="22" fill="#0f1b17" stroke="#25d366" stroke-width="2"/>
        <rect x="310" y="88" width="215" height="38" rx="12" fill="#1e293b"/>
        <rect x="275" y="142" width="235" height="58" rx="12" fill="#123626" stroke="#25d366" stroke-width="1.2"/>
        <rect x="275" y="214" width="235" height="40" rx="10" fill="#172620"/>
        <rect x="275" y="264" width="235" height="40" rx="10" fill="#172620"/>
        <circle cx="485" cy="234" r="9" fill="#25d366"/>
        <circle cx="485" cy="284" r="9" fill="#25d366"/>
      </svg>`
  },
  {
    id: 4,
    start: 10,
    end: 14,
    shot: "SPLIT · 00:10 – 00:14",
    title: "One-Tap Resolution",
    superText: "ORDERS · REFUNDS · BOOKINGS IN ONE THREAD",
    vo: "From order tracking to instant rebooking, resolved in one thread.",
    notes: "Split-screen: D2C founder in sunlit studio on left; instant WhatsApp confirmation badge on right.",
    renderArt: () => `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="450" fill="#1a140b"/>
        <rect x="400" width="400" height="450" fill="#091914"/>
        <line x1="400" y1="0" x2="400" y2="450" stroke="#25d366" stroke-width="2"/>
        <circle cx="200" cy="210" r="95" fill="#f59e0b" opacity="0.18"/>
        <rect x="135" y="165" width="130" height="105" rx="10" fill="#2b2113" stroke="#f59e0b" stroke-width="2"/>
        <circle cx="600" cy="210" r="68" fill="#25d366" opacity="0.22" stroke="#25d366" stroke-width="3"/>
        <path d="M572 210 L592 230 L632 188" fill="none" stroke="#7ef2a9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
  },
  {
    id: 5,
    start: 14,
    end: 18,
    shot: "MEDIUM · 00:14 – 00:18",
    title: "Seamless Human Handoff",
    superText: "AI SUMMARIZED · ZERO REPEAT EXPLAINING",
    vo: "Complex cases? Handed to your team with full context—zero repeat explaining.",
    notes: "Support specialist at clean desk receives an AI-summarized VIP ticket card on monitor.",
    renderArt: () => `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="450" fill="#0c1218"/>
        <rect x="170" y="90" width="460" height="250" rx="14" fill="#111b24" stroke="#38bdf8" stroke-width="2"/>
        <rect x="200" y="125" width="180" height="16" rx="6" fill="#38bdf8" opacity="0.8"/>
        <rect x="200" y="156" width="380" height="10" rx="5" fill="#94a3b8" opacity="0.45"/>
        <rect x="200" y="178" width="340" height="10" rx="5" fill="#94a3b8" opacity="0.35"/>
        <rect x="200" y="218" width="140" height="36" rx="8" fill="#25d366"/>
      </svg>`
  },
  {
    id: 6,
    start: 18,
    end: 22,
    shot: "MONTAGE · 00:18 – 00:22",
    title: "Global Scale Across Time Zones",
    superText: "TOKYO NIGHT · LONDON MORNING · MUMBAI EVENING",
    vo: "One assistant. Every time zone. Every language.",
    notes: "Fast 3-panel cinematic montage across Tokyo, London, and Mumbai—all resolving in WhatsApp.",
    renderArt: () => `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" width="264" height="450" fill="#140c24"/>
        <rect x="268" width="264" height="450" fill="#0d1b24"/>
        <rect x="536" width="264" height="450" fill="#1f140c"/>
        <circle cx="132" cy="190" r="46" fill="#ec4899" opacity="0.4"/>
        <circle cx="400" cy="190" r="46" fill="#38bdf8" opacity="0.4"/>
        <circle cx="668" cy="190" r="46" fill="#f59e0b" opacity="0.4"/>
        <circle cx="132" cy="190" r="14" fill="#25d366"/>
        <circle cx="400" cy="190" r="14" fill="#25d366"/>
        <circle cx="668" cy="190" r="14" fill="#25d366"/>
      </svg>`
  },
  {
    id: 7,
    start: 22,
    end: 26,
    shot: "GRAPHICS · 00:22 – 00:26",
    title: "Enterprise Proof & Impact",
    superText: "0s HOLD TIME · 24/7 RESOLUTION · 94% CSAT",
    vo: "Enterprise speed that still feels human.",
    notes: "Dark obsidian & emerald glassmorphism telemetry wave with bold performance metrics.",
    renderArt: () => `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="450" fill="#060c0f"/>
        <path d="M0 310 Q 200 180 400 260 T 800 170 L 800 450 L 0 450 Z" fill="#25d366" opacity="0.16"/>
        <path d="M0 310 Q 200 180 400 260 T 800 170" fill="none" stroke="#25d366" stroke-width="4"/>
        <rect x="130" y="125" width="160" height="90" rx="12" fill="#0f1b17" stroke="#25d366" stroke-width="1.5"/>
        <rect x="320" y="125" width="160" height="90" rx="12" fill="#0f1b17" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="510" y="125" width="160" height="90" rx="12" fill="#0f1b17" stroke="#25d366" stroke-width="1.5"/>
      </svg>`
  },
  {
    id: 8,
    start: 26,
    end: 30,
    shot: "END CARD · 00:26 – 00:30",
    title: "Always On. Always Human.",
    superText: "ALWAYS ON. ALWAYS HUMAN.",
    vo: "Support, right where your customers already are.",
    notes: "Minimalist obsidian end-card with pulsing emerald chat-sparkle mark and brand lockup.",
    renderArt: () => `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="g8" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stop-color="#25d366" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#05080a" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g8)"/>
        <circle cx="400" cy="190" r="64" fill="#0b1a14" stroke="#25d366" stroke-width="3"/>
        <path d="M400 150 L412 178 L440 190 L412 202 L400 230 L388 202 L360 190 L388 178 Z" fill="#25d366"/>
      </svg>`
  }
];

let currentTime = 0;
let isPlaying = false;
let lastTick = null;
let activeFrameId = null;
let voEnabled = false;

const stageFrame = document.getElementById("stage-frame");
const sceneArt = document.getElementById("scene-art");
const hudFrameTag = document.getElementById("hud-frame-tag");
const hudShotType = document.getElementById("hud-shot-type");
const stageSuper = document.getElementById("stage-super");
const stageVo = document.getElementById("stage-vo");
const timecodeEl = document.getElementById("timecode");
const timelineTrack = document.getElementById("timeline-track");
const timelineProgress = document.getElementById("timeline-progress");
const timelineMarkers = document.getElementById("timeline-markers");
const storyboardGrid = document.getElementById("storyboard-grid");
const btnPlay = document.getElementById("btn-play");
const btnRestart = document.getElementById("btn-restart");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const mode169 = document.getElementById("mode-16-9");
const mode916 = document.getElementById("mode-9-16");
const voToggle = document.getElementById("vo-toggle");

function speakVO(text) {
  if (!voEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 1.04;
  window.speechSynthesis.speak(utter);
}

function getFrameAt(t) {
  return FRAMES.find((f) => t >= f.start && t < f.end) || FRAMES[FRAMES.length - 1];
}

function formatTime(sec) {
  const s = Math.min(TOTAL_DURATION, Math.max(0, sec));
  const whole = Math.floor(s);
  const tenths = Math.floor((s - whole) * 10);
  return `00:${String(whole).padStart(2, "0")}.${tenths}`;
}

function renderState() {
  const frame = getFrameAt(currentTime);
  timecodeEl.textContent = `${formatTime(currentTime)} / 00:30.0`;
  timelineProgress.style.width = `${(currentTime / TOTAL_DURATION) * 100}%`;
  timelineTrack.setAttribute("aria-valuenow", currentTime.toFixed(1));

  if (frame.id !== activeFrameId) {
    activeFrameId = frame.id;
    sceneArt.innerHTML = frame.renderArt();
    hudFrameTag.textContent = `FRAME 0${frame.id} / 08`;
    hudShotType.textContent = frame.shot;
    stageSuper.textContent = frame.superText;
    stageVo.textContent = `VO: "${frame.vo}"`;

    document.querySelectorAll(".sb-card").forEach((card) => {
      card.classList.toggle("active", Number(card.dataset.id) === frame.id);
    });

    if (isPlaying) {
      speakVO(frame.vo);
    }
  }
}

function loop(ts) {
  if (!isPlaying) return;
  if (lastTick !== null) {
    const dt = (ts - lastTick) / 1000;
    currentTime += dt;
    if (currentTime >= TOTAL_DURATION) {
      currentTime = TOTAL_DURATION;
      isPlaying = false;
      btnPlay.textContent = "Play 30s Film";
      renderState();
      return;
    }
  }
  lastTick = ts;
  renderState();
  requestAnimationFrame(loop);
}

function togglePlay() {
  if (currentTime >= TOTAL_DURATION) {
    currentTime = 0;
    activeFrameId = null;
  }
  isPlaying = !isPlaying;
  btnPlay.textContent = isPlaying ? "Pause" : "Play 30s Film";
  if (isPlaying) {
    lastTick = null;
    const frame = getFrameAt(currentTime);
    speakVO(frame.vo);
    requestAnimationFrame(loop);
  } else if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function jumpTo(t) {
  currentTime = Math.min(TOTAL_DURATION - 0.05, Math.max(0, t));
  activeFrameId = null;
  renderState();
}

// Build timeline markers and storyboard cards
FRAMES.forEach((f) => {
  if (f.start > 0) {
    const tick = document.createElement("div");
    tick.className = "timeline-tick";
    tick.style.left = `${(f.start / TOTAL_DURATION) * 100}%`;
    timelineMarkers.appendChild(tick);
  }

  const card = document.createElement("article");
  card.className = "sb-card";
  card.dataset.id = String(f.id);
  card.innerHTML = `
    <div class="sb-thumb">${f.renderArt()}</div>
    <div class="sb-body">
      <div class="sb-meta"><span>FRAME 0${f.id}</span><span>${f.start}s – ${f.end}s</span></div>
      <div class="sb-title">${f.title}</div>
      <div class="sb-notes">${f.notes}</div>
      <div class="sb-vo"><strong>VO:</strong> "${f.vo}"</div>
    </div>
  `;
  card.addEventListener("click", () => jumpTo(f.start));
  storyboardGrid.appendChild(card);
});

btnPlay.addEventListener("click", togglePlay);
btnRestart.addEventListener("click", () => {
  jumpTo(0);
  if (!isPlaying) togglePlay();
});
btnPrev.addEventListener("click", () => {
  const idx = FRAMES.findIndex((f) => f.id === activeFrameId);
  const prev = FRAMES[Math.max(0, idx - 1)];
  jumpTo(prev.start);
});
btnNext.addEventListener("click", () => {
  const idx = FRAMES.findIndex((f) => f.id === activeFrameId);
  const next = FRAMES[Math.min(FRAMES.length - 1, idx + 1)];
  jumpTo(next.start);
});

timelineTrack.addEventListener("click", (e) => {
  const rect = timelineTrack.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  jumpTo(ratio * TOTAL_DURATION);
});

mode169.addEventListener("click", () => {
  stageFrame.classList.remove("aspect-9-16");
  stageFrame.classList.add("aspect-16-9");
  mode169.classList.add("active");
  mode916.classList.remove("active");
});

mode916.addEventListener("click", () => {
  stageFrame.classList.remove("aspect-16-9");
  stageFrame.classList.add("aspect-9-16");
  mode916.classList.add("active");
  mode169.classList.remove("active");
});

voToggle.addEventListener("click", () => {
  voEnabled = !voEnabled;
  voToggle.textContent = voEnabled ? "VO Audio: On" : "VO Audio: Off";
  voToggle.classList.toggle("active", voEnabled);
  if (!voEnabled && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
});

renderState();
