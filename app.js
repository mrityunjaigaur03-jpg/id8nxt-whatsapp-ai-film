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
            <stop offset="0%" stop-color="#050d1a"/>
            <stop offset="60%" stop-color="#0b1d36"/>
            <stop offset="100%" stop-color="#07111f"/>
          </linearGradient>
          <radialGradient id="g1glow" cx="50%" cy="45%" r="40%">
            <stop offset="0%" stop-color="#ef4444" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#050d1a" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g1)"/>
        <rect width="800" height="450" fill="url(#g1glow)"/>
        <g opacity="0.14" stroke="#93c5fd" stroke-width="1">
          <line x1="80" y1="0" x2="80" y2="450"/><line x1="220" y1="0" x2="220" y2="450"/>
          <line x1="580" y1="0" x2="580" y2="450"/><line x1="720" y1="0" x2="720" y2="450"/>
          <line x1="120" y1="20" x2="95" y2="140"/><line x1="650" y1="40" x2="625" y2="180"/>
        </g>
        <!-- Departures board -->
        <rect x="60" y="55" width="190" height="72" rx="8" fill="#091526" stroke="#1e3a5f"/>
        <text x="76" y="80" fill="#60a5fa" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">GATE B14 · 02:14 AM</text>
        <text x="76" y="102" fill="#f87171" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">FLIGHT LH402: CANCELLED</text>
        <!-- Smartphone -->
        <rect x="330" y="75" width="140" height="255" rx="22" fill="#070d18" stroke="#334155" stroke-width="2.5"/>
        <rect x="342" y="92" width="116" height="220" rx="14" fill="#0d1626"/>
        <circle cx="400" cy="160" r="28" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="120 55"/>
        <text x="400" y="164" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">47:12</text>
        <text x="400" y="212" text-anchor="middle" fill="#f8fafc" font-family="Inter, sans-serif" font-size="11" font-weight="600">ON HOLD</text>
        <text x="400" y="230" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="9">Please wait for an agent...</text>
        <rect x="366" y="256" width="68" height="24" rx="12" fill="#dc2626"/>
        <text x="400" y="272" text-anchor="middle" fill="#fff" font-family="Inter, sans-serif" font-size="9" font-weight="700">END CALL</text>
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
          <radialGradient id="g2" cx="50%" cy="48%" r="52%">
            <stop offset="0%" stop-color="#25d366" stop-opacity="0.38"/>
            <stop offset="55%" stop-color="#0b2419" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#040806" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g2)"/>
        <circle cx="400" cy="205" r="105" fill="none" stroke="#25d366" stroke-width="1.5" opacity="0.5"/>
        <circle cx="400" cy="205" r="155" fill="none" stroke="#25d366" stroke-width="1" opacity="0.25"/>
        <circle cx="400" cy="205" r="205" fill="none" stroke="#25d366" stroke-width="1" opacity="0.12"/>
        <!-- Notification Card -->
        <rect x="205" y="150" width="390" height="104" rx="20" fill="#0c1b14" stroke="#25d366" stroke-width="2.2"/>
        <circle cx="256" cy="202" r="24" fill="#25d366"/>
        <path d="M248 202 l5 5 l11 -12" fill="none" stroke="#04130a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="296" y="186" fill="#7ef2a9" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">WHATSAPP · 24/7 ASSISTANT</text>
        <text x="296" y="208" fill="#ffffff" font-family="Inter, sans-serif" font-size="14" font-weight="700">Need help with Flight LH402?</text>
        <text x="296" y="228" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">Tap to rebook in 10 seconds →</text>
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
        <rect width="800" height="450" fill="#06100d"/>
        <rect x="225" y="40" width="350" height="360" rx="24" fill="#0b1713" stroke="#25d366" stroke-width="2"/>
        <!-- Header -->
        <rect x="225" y="40" width="350" height="48" rx="24" fill="#10251d"/>
        <circle cx="258" cy="64" r="13" fill="#25d366"/>
        <text x="280" y="62" fill="#fff" font-family="Inter, sans-serif" font-size="12" font-weight="700">Aura Enterprise Support</text>
        <text x="280" y="75" fill="#7ef2a9" font-family="JetBrains Mono, monospace" font-size="9">● Online · AI + Human</text>
        <!-- User Bubble -->
        <rect x="305" y="104" width="245" height="40" rx="12" fill="#1e293b"/>
        <text x="320" y="128" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="11">Flight cancelled at 2AM, need rebooking ASAP</text>
        <!-- AI Reply -->
        <rect x="248" y="156" width="265" height="52" rx="12" fill="#123525" stroke="#25d366" stroke-width="1"/>
        <text x="262" y="177" fill="#fff" font-family="Inter, sans-serif" font-size="11" font-weight="600">Got it! Here are 3 instant morning options</text>
        <text x="262" y="195" fill="#7ef2a9" font-family="JetBrains Mono, monospace" font-size="9.5">Replied in 1.2s · Zero fees</text>
        <!-- Option Cards -->
        <rect x="248" y="220" width="265" height="42" rx="10" fill="#14231d" stroke="#25d366" stroke-width="1.2"/>
        <text x="264" y="245" fill="#fff" font-family="Inter, sans-serif" font-size="11" font-weight="600">06:15 AM · Direct · Seat 12A</text>
        <circle cx="490" cy="241" r="10" fill="#25d366"/>
        <path d="M486 241 l3 3 l5 -6" fill="none" stroke="#04130a" stroke-width="2" stroke-linecap="round"/>
        <rect x="248" y="272" width="265" height="42" rx="10" fill="#131f1a"/>
        <text x="264" y="297" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">07:40 AM · Direct · Seat 8C</text>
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
        <rect width="400" height="450" fill="#18120a"/>
        <rect x="400" width="400" height="450" fill="#071611"/>
        <line x1="400" y1="0" x2="400" y2="450" stroke="#25d366" stroke-width="2.5"/>
        <!-- Left Studio Scene -->
        <circle cx="200" cy="195" r="115" fill="#f59e0b" opacity="0.14"/>
        <rect x="115" y="135" width="170" height="120" rx="14" fill="#261c0f" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="200" y="185" text-anchor="middle" fill="#fde68a" font-family="Space Grotesk, sans-serif" font-size="15" font-weight="700">D2C BRAND STUDIO</text>
        <text x="200" y="208" text-anchor="middle" fill="#d97706" font-family="JetBrains Mono, monospace" font-size="11">ORDER #4092 · TRACKING</text>
        <!-- Right Confirmation -->
        <rect x="465" y="115" width="270" height="180" rx="18" fill="#0d2119" stroke="#25d366" stroke-width="2"/>
        <circle cx="600" cy="175" r="34" fill="#25d366" opacity="0.2" stroke="#25d366" stroke-width="2.5"/>
        <path d="M585 175 l10 10 l22 -22" fill="none" stroke="#7ef2a9" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="600" y="236" text-anchor="middle" fill="#ffffff" font-family="Space Grotesk, sans-serif" font-size="15" font-weight="700">REFUND &amp; REBOOKING</text>
        <text x="600" y="258" text-anchor="middle" fill="#7ef2a9" font-family="JetBrains Mono, monospace" font-size="11">CONFIRMED IN 1 TAP ✓</text>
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
        <rect width="800" height="450" fill="#080f16"/>
        <rect x="135" y="65" width="530" height="285" rx="16" fill="#0e1822" stroke="#38bdf8" stroke-width="2"/>
        <rect x="135" y="65" width="530" height="42" rx="16" fill="#132230"/>
        <text x="160" y="91" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">VIP HANDOFF · TICKET #9941</text>
        <text x="640" y="91" text-anchor="end" fill="#7ef2a9" font-family="JetBrains Mono, monospace" font-size="11">CONTEXT: 100%</text>
        <!-- Summary lines -->
        <text x="165" y="138" fill="#ffffff" font-family="Space Grotesk, sans-serif" font-size="15" font-weight="700">AI Summary Ready for Specialist</text>
        <rect x="165" y="156" width="470" height="58" rx="10" fill="#13202c" stroke="#1e3a5f"/>
        <text x="182" y="180" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11.5">• Customer verified via WhatsApp · Flight LH402 cancelled</text>
        <text x="182" y="199" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11.5">• Needs multi-leg corporate approval + hotel voucher</text>
        <rect x="165" y="232" width="180" height="38" rx="8" fill="#25d366"/>
        <text x="255" y="256" text-anchor="middle" fill="#04130a" font-family="Inter, sans-serif" font-size="12" font-weight="700">APPROVE IN 1 CLICK</text>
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
        <rect x="0" width="264" height="450" fill="#120921"/>
        <rect x="268" width="264" height="450" fill="#091822"/>
        <rect x="536" width="264" height="450" fill="#1c1109"/>
        <!-- Tokyo -->
        <circle cx="132" cy="155" r="55" fill="#ec4899" opacity="0.28"/>
        <rect x="55" y="210" width="154" height="58" rx="12" fill="#1d1130" stroke="#ec4899"/>
        <text x="132" y="235" text-anchor="middle" fill="#f9a8d4" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">TOKYO · 02:14 AM</text>
        <text x="132" y="253" text-anchor="middle" fill="#fff" font-family="Inter, sans-serif" font-size="10">日本語 · Resolved ✓</text>
        <!-- London -->
        <circle cx="400" cy="155" r="55" fill="#38bdf8" opacity="0.28"/>
        <rect x="323" y="210" width="154" height="58" rx="12" fill="#0f2330" stroke="#38bdf8"/>
        <text x="400" y="235" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">LONDON · 08:30 AM</text>
        <text x="400" y="253" text-anchor="middle" fill="#fff" font-family="Inter, sans-serif" font-size="10">English · Resolved ✓</text>
        <!-- Mumbai -->
        <circle cx="668" cy="155" r="55" fill="#f59e0b" opacity="0.28"/>
        <rect x="591" y="210" width="154" height="58" rx="12" fill="#291a0d" stroke="#f59e0b"/>
        <text x="668" y="235" text-anchor="middle" fill="#fcd34d" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">MUMBAI · 06:45 PM</text>
        <text x="668" y="253" text-anchor="middle" fill="#fff" font-family="Inter, sans-serif" font-size="10">Hinglish · Resolved ✓</text>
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
        <defs>
          <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#25d366" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#25d366" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="#060c0f"/>
        <path d="M0 310 Q 200 210 400 265 T 800 175 L 800 450 L 0 450 Z" fill="url(#waveFill)"/>
        <path d="M0 310 Q 200 210 400 265 T 800 175" fill="none" stroke="#25d366" stroke-width="3.5"/>
        <!-- Metric Card 1 -->
        <rect x="115" y="108" width="175" height="106" rx="14" fill="#0d1915" stroke="#25d366" stroke-width="1.8"/>
        <text x="202" y="156" text-anchor="middle" fill="#25d366" font-family="Space Grotesk, sans-serif" font-size="34" font-weight="700">0s</text>
        <text x="202" y="184" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="11">AVERAGE HOLD TIME</text>
        <!-- Metric Card 2 -->
        <rect x="312" y="108" width="175" height="106" rx="14" fill="#0d1721" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="400" y="156" text-anchor="middle" fill="#38bdf8" font-family="Space Grotesk, sans-serif" font-size="34" font-weight="700">24/7</text>
        <text x="400" y="184" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="11">INSTANT RESOLUTION</text>
        <!-- Metric Card 3 -->
        <rect x="510" y="108" width="175" height="106" rx="14" fill="#0d1915" stroke="#25d366" stroke-width="1.8"/>
        <text x="597" y="156" text-anchor="middle" fill="#7ef2a9" font-family="Space Grotesk, sans-serif" font-size="34" font-weight="700">94%</text>
        <text x="597" y="184" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="11">CUSTOMER CSAT</text>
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
          <radialGradient id="g8" cx="50%" cy="44%" r="50%">
            <stop offset="0%" stop-color="#25d366" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#05080a" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g8)"/>
        <circle cx="400" cy="175" r="58" fill="#0b1a14" stroke="#25d366" stroke-width="3"/>
        <path d="M400 138 L411 164 L437 175 L411 186 L400 212 L389 186 L363 175 L389 164 Z" fill="#25d366"/>
        <text x="400" y="264" text-anchor="middle" fill="#ffffff" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700">AURA · WHATSAPP AI</text>
        <text x="400" y="288" text-anchor="middle" fill="#7ef2a9" font-family="JetBrains Mono, monospace" font-size="11">FORTUNE 500 ENTERPRISE LAUNCH</text>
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
    sceneArt.style.animation = "none";
    void sceneArt.offsetWidth;
    sceneArt.style.animation = "";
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
