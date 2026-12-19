const TOTAL_DURATION = 30.0;

const FRAMES = [
  {
    id: 1,
    start: 0,
    end: 3,
    mood: "tension",
    shot: "WIDE · 00:00 – 00:03",
    title: "The 2:14 AM Problem",
    superText: "2:14 AM · FLIGHT CANCELLED · HOLD TIME: 47 MINS",
    vo: "Problems don’t wait for business hours.",
    notes: "Moody cool-blue airport gate; tired traveler staring at a glowing 'On Hold' phone screen.",
    renderHTML: () => `
      <div class="mg-scene">
        <div class="mg-glass" style="padding:16px 18px; max-width:230px;">
          <div class="mg-badge-red">GATE B14 · 02:14 AM</div>
          <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;margin:10px 0 4px;">Flight LH402 Cancelled</div>
          <div style="font-size:0.78rem;color:#94a3b8;">Rainy terminal. Support desk closed until 09:00 AM.</div>
        </div>
        <div class="mg-phone">
          <div class="mg-phone-top"><span>02:14</span><span>5G · 12%</span></div>
          <div class="mg-call-ring">47:12</div>
          <div style="text-align:center;">
            <div style="font-weight:700;font-size:0.9rem;">ON HOLD</div>
            <div style="font-size:0.72rem;color:#94a3b8;margin-top:3px;">Next agent in 47 mins...</div>
          </div>
        </div>
      </div>`
  },
  {
    id: 2,
    start: 3,
    end: 6,
    mood: "shift",
    shot: "MACRO · 00:03 – 00:06",
    title: "The Scroll-Stopping Shift",
    superText: "NO QUEUES. JUST MESSAGE.",
    vo: "So why should your support?",
    notes: "Macro close-up of thumb tapping a glowing WhatsApp emerald notification; warm green rim light.",
    renderHTML: () => `
      <div class="mg-scene">
        <div class="mg-glass mg-notif">
          <div class="mg-wa-icon">WA</div>
          <div>
            <div class="mg-badge-green">WHATSAPP · 24/7 ENTERPRISE</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.08rem;margin-top:6px;">Need help with Flight LH402?</div>
            <div style="font-size:0.78rem;color:#94a3b8;margin-top:2px;">Tap to rebook in 10 seconds · Zero hold time &rarr;</div>
          </div>
        </div>
      </div>`
  },
  {
    id: 3,
    start: 6,
    end: 10,
    mood: "emerald",
    shot: "OTS · 00:06 – 00:10",
    title: "Instant Context & Rebooking",
    superText: "REPLIED IN 1.2s · 3 FLIGHT OPTIONS READY",
    vo: "Meet your 24/7 WhatsApp assistant—fluent in context, not scripts.",
    notes: "Over-the-shoulder shot: messy message sent, assistant replies in 1.2s with 3 rebooking cards.",
    renderHTML: () => `
      <div class="mg-scene">
        <div class="mg-glass mg-chat-window">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:8px;">
            <strong style="font-size:0.84rem;">Aura Enterprise Support</strong>
            <span class="mg-badge-green">Online · 1.2s</span>
          </div>
          <div class="mg-bubble-user">Flight cancelled at 2AM, need earliest direct flight ASAP</div>
          <div class="mg-bubble-ai">On it! Found 3 zero-fee direct rebooking options for your booking #LH402:</div>
          <div class="mg-option-row">
            <div class="mg-option-chip"><strong>06:15 AM</strong><br/>Direct · Seat 12A ✓</div>
            <div class="mg-option-chip"><strong>07:40 AM</strong><br/>Direct · Seat 8C</div>
          </div>
        </div>
      </div>`
  },
  {
    id: 4,
    start: 10,
    end: 14,
    mood: "warm",
    shot: "SPLIT · 00:10 – 00:14",
    title: "One-Tap Resolution",
    superText: "ORDERS · REFUNDS · BOOKINGS IN ONE THREAD",
    vo: "From order tracking to instant rebooking, resolved in one thread.",
    notes: "Split-screen: D2C founder in sunlit studio on left; instant WhatsApp confirmation badge on right.",
    renderHTML: () => `
      <div class="mg-scene">
        <div class="mg-split">
          <div class="mg-glass" style="padding:18px;">
            <div class="mg-badge-green" style="border-color:rgba(245,158,11,0.45);color:#fde68a;background:rgba(245,158,11,0.14);">LIVE ACTION · STUDIO</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;margin-top:10px;">Order &amp; Logistics</div>
            <div style="font-size:0.78rem;color:#cbd5e1;margin-top:4px;">Founder &amp; customer resolve tracking &amp; returns directly in chat.</div>
          </div>
          <div class="mg-glass" style="padding:18px;border-color:rgba(37,211,102,0.45);">
            <div class="mg-badge-green">CONFIRMED IN 1 TAP ✓</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;margin-top:10px;">Refund #4092 Sent</div>
            <div style="font-size:0.78rem;color:#86efac;margin-top:4px;">Boarding pass &amp; receipt delivered in thread.</div>
          </div>
        </div>
      </div>`
  },
  {
    id: 5,
    start: 14,
    end: 18,
    mood: "cyan",
    shot: "MEDIUM · 00:14 – 00:18",
    title: "Seamless Human Handoff",
    superText: "AI SUMMARIZED · ZERO REPEAT EXPLAINING",
    vo: "Complex cases? Handed to your team with full context—zero repeat explaining.",
    notes: "Support specialist at clean desk receives an AI-summarized VIP ticket card on monitor.",
    renderHTML: () => `
      <div class="mg-scene">
        <div class="mg-glass" style="width:min(540px,95%);padding:18px 20px;border-color:rgba(56,189,248,0.4);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="mg-badge-green" style="border-color:rgba(56,189,248,0.45);color:#7dd3fc;background:rgba(56,189,248,0.14);">VIP HANDOFF · TICKET #9941</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:#4ade80;">CONTEXT: 100%</span>
          </div>
          <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;">AI Summary Ready for Human Specialist</div>
          <div style="font-size:0.78rem;color:#cbd5e1;margin-top:6px;">• Verified via WhatsApp · Multi-leg corporate itinerary + hotel voucher pre-approved.</div>
        </div>
      </div>`
  },
  {
    id: 6,
    start: 18,
    end: 22,
    mood: "global",
    shot: "MONTAGE · 00:18 – 00:22",
    title: "Global Scale Across Time Zones",
    superText: "TOKYO NIGHT · LONDON MORNING · MUMBAI EVENING",
    vo: "One assistant. Every time zone. Every language.",
    notes: "Fast 3-panel cinematic montage across Tokyo, London, and Mumbai—all resolving in WhatsApp.",
    renderHTML: () => `
      <div class="mg-scene">
        <div class="mg-trio">
          <div class="mg-glass mg-city-card" style="border-color:rgba(236,72,153,0.4);">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#f9a8d4;">TOKYO · 02:14 AM</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin:8px 0 4px;">日本語</div>
            <div class="mg-badge-green">Resolved ✓</div>
          </div>
          <div class="mg-glass mg-city-card" style="border-color:rgba(56,189,248,0.4);">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#7dd3fc;">LONDON · 08:30 AM</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin:8px 0 4px;">English</div>
            <div class="mg-badge-green">Resolved ✓</div>
          </div>
          <div class="mg-glass mg-city-card" style="border-color:rgba(245,158,11,0.4);">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#fcd34d;">MUMBAI · 06:45 PM</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;margin:8px 0 4px;">Hinglish</div>
            <div class="mg-badge-green">Resolved ✓</div>
          </div>
        </div>
      </div>`
  },
  {
    id: 7,
    start: 22,
    end: 26,
    mood: "emerald",
    shot: "GRAPHICS · 00:22 – 00:26",
    title: "Enterprise Proof & Impact",
    superText: "0s HOLD TIME · 24/7 RESOLUTION · 94% CSAT",
    vo: "Enterprise speed that still feels human.",
    notes: "Dark obsidian & emerald glassmorphism telemetry wave with bold performance metrics.",
    renderHTML: () => `
      <div class="mg-scene">
        <div class="mg-metrics-row">
          <div class="mg-glass mg-metric-card">
            <div class="mg-metric-val">0s</div>
            <div class="mg-metric-lbl">AVG HOLD TIME</div>
          </div>
          <div class="mg-glass mg-metric-card" style="border-color:rgba(56,189,248,0.4);">
            <div class="mg-metric-val" style="color:#38bdf8;">24/7</div>
            <div class="mg-metric-lbl">RESOLUTION</div>
          </div>
          <div class="mg-glass mg-metric-card">
            <div class="mg-metric-val">94%</div>
            <div class="mg-metric-lbl">CUSTOMER CSAT</div>
          </div>
        </div>
      </div>`
  },
  {
    id: 8,
    start: 26,
    end: 30,
    mood: "emerald",
    shot: "END CARD · 00:26 – 00:30",
    title: "Always On. Always Human.",
    superText: "ALWAYS ON. ALWAYS HUMAN.",
    vo: "Support, right where your customers already are.",
    notes: "Minimalist obsidian end-card with pulsing emerald chat-sparkle mark and brand lockup.",
    renderHTML: () => `
      <div class="mg-scene">
        <div class="mg-glass" style="padding:26px 36px;text-align:center;border-color:rgba(37,211,102,0.5);box-shadow:0 0 80px rgba(37,211,102,0.2);">
          <div class="mg-wa-icon" style="margin:0 auto 12px;width:54px;height:54px;font-size:1.3rem;">✦</div>
          <div style="font-family:'Space Grotesk',sans-serif;font-size:1.45rem;font-weight:700;letter-spacing:0.04em;">AURA · WHATSAPP AI</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:0.74rem;color:#86efac;margin-top:6px;">FORTUNE 500 ENTERPRISE LAUNCH</div>
        </div>
      </div>`
  }
];

let currentTime = 0;
let isPlaying = false;
let lastTick = null;
let activeFrameId = null;
let voEnabled = false;
let currentMood = "tension";

const stageFrame = document.getElementById("stage-frame");
const bgCanvas = document.getElementById("bg-canvas");
const ctx = bgCanvas.getContext("2d");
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

// Atmospheric bokeh particles for 60fps Canvas backdrop
const orbs = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 73) % 100,
  y: (i * 41) % 100,
  r: 18 + (i % 5) * 14,
  vx: ((i % 2 === 0 ? 1 : -1) * (0.012 + (i % 4) * 0.006)),
  vy: ((i % 3 === 0 ? 1 : -1) * (0.008 + (i % 3) * 0.005))
}));

function drawBackdrop(tSec) {
  const w = (bgCanvas.width = stageFrame.clientWidth || 800);
  const h = (bgCanvas.height = stageFrame.clientHeight || 450);

  const palettes = {
    tension: ["#050d1a", "#0b1e38", "rgba(239,68,68,0.16)", "rgba(59,130,246,0.18)"],
    shift: ["#040b08", "#0c271c", "rgba(37,211,102,0.22)", "rgba(16,185,129,0.16)"],
    emerald: ["#050c09", "#0c2218", "rgba(37,211,102,0.20)", "rgba(56,189,248,0.14)"],
    warm: ["#140e06", "#0b1d15", "rgba(245,158,11,0.18)", "rgba(37,211,102,0.16)"],
    cyan: ["#060e16", "#0d1f2d", "rgba(56,189,248,0.20)", "rgba(37,211,102,0.14)"],
    global: ["#0d0818", "#121726", "rgba(236,72,153,0.16)", "rgba(56,189,248,0.16)"]
  };
  const [c1, c2, o1, o2] = palettes[currentMood] || palettes.emerald;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  orbs.forEach((o, idx) => {
    o.x = (o.x + o.vx + 100) % 100;
    o.y = (o.y + o.vy + 100) % 100;
    const cx = (o.x / 100) * w;
    const cy = (o.y / 100) * h;
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r * 2.2);
    rg.addColorStop(0, idx % 2 === 0 ? o1 : o2);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(cx, cy, o.r * 2.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Subtle horizontal anamorphic light sweep
  const sweepX = ((tSec * 90) % (w + 300)) - 150;
  const lg = ctx.createLinearGradient(sweepX - 120, 0, sweepX + 120, 0);
  lg.addColorStop(0, "rgba(255,255,255,0)");
  lg.addColorStop(0.5, "rgba(255,255,255,0.035)");
  lg.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = lg;
  ctx.fillRect(0, 0, w, h);
}

function animateCanvas(ts) {
  drawBackdrop(ts / 1000);
  requestAnimationFrame(animateCanvas);
}
requestAnimationFrame(animateCanvas);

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
  currentMood = frame.mood;
  timecodeEl.textContent = `${formatTime(currentTime)} / 00:30.0`;
  timelineProgress.style.width = `${(currentTime / TOTAL_DURATION) * 100}%`;
  timelineTrack.setAttribute("aria-valuenow", currentTime.toFixed(1));

  if (frame.id !== activeFrameId) {
    activeFrameId = frame.id;
    sceneArt.style.animation = "none";
    void sceneArt.offsetWidth;
    sceneArt.style.animation = "";
    sceneArt.innerHTML = frame.renderHTML();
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
    <div class="sb-thumb">
      <div class="sb-mini-badge">${f.superText}</div>
    </div>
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
