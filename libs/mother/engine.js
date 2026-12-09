// 小源统一多风格动效母库 · 核心引擎 v2.0
// 融合标准：GSAP 确定性单一暂停时间轴 + HyperFrames window.__timelines 合约 + 16:9 / 9:16 双画幅安全区支持
const VP = document.getElementById('vp');
const STAGE = document.getElementById('stage');
const BG_CANVAS = document.getElementById('bgCanvas');
const BG_CTX = BG_CANVAS.getContext('2d');
const FX_CANVAS = document.getElementById('fxCanvas');
const CTX = FX_CANVAS.getContext('2d');

const CO = '#FF5E45', GOLD = '#FFB800', BL = '#3D8BFF', GRN = '#4ADE80', CYN = '#00F0FF', MAG = '#FF2E93', PUR = '#A855F7';
const tl = gsap.timeline({ paused: true });

let _seed = 20261203;
function rnd() { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; }

function put(html, css = '', cls = '') {
  const d = document.createElement('div');
  d.className = 'ab ' + cls;
  d.style.cssText = css;
  d.innerHTML = html;
  STAGE.appendChild(d);
  return d;
}

function showFrom(el, fromV, toV, t) {
  tl.set(el, { opacity: 0 }, 0);
  tl.fromTo(el, Object.assign({ opacity: 0 }, fromV), Object.assign({ opacity: 1, immediateRender: false }, toV), t);
  return el;
}

function shake(t, k = 1) {
  tl.fromTo(STAGE, { x: 0, y: 0, rotation: 0 }, {
    keyframes: [
      { x: -18 * k, y: 12 * k, rotation: -0.6 * k, duration: 0.035 },
      { x: 16 * k, y: -10 * k, rotation: 0.5 * k, duration: 0.035 },
      { x: -10 * k, y: 6 * k, rotation: -0.3 * k, duration: 0.035 },
      { x: 5 * k, y: -3 * k, rotation: 0.12 * k, duration: 0.035 },
      { x: 0, y: 0, rotation: 0, duration: 0.05 }
    ],
    immediateRender: false
  }, t);
}

function flash(t, op = 0.72, col = '#FFFFFF', dur = 0.18) {
  const fl = put('', `inset:0;background:${col};z-index:95;pointer-events:none;`);
  tl.set(fl, { opacity: 0 }, 0);
  tl.fromTo(fl, { opacity: op }, { opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, t);
}

function shockwave(cx, cy, t, col = GOLD, size = 800) {
  [0, 0.08].forEach((delay, idx) => {
    const r = put('', `left:${cx}px;top:${cy}px;width:${size}px;height:${size}px;margin-left:${-size/2}px;margin-top:${-size/2}px;border-radius:50%;border:${idx === 0 ? 10 : 5}px solid ${col};box-shadow:0 0 54px ${col},inset 0 0 32px ${col};pointer-events:none;z-index:82;`);
    tl.set(r, { opacity: 0, scale: 0.06 }, 0);
    tl.fromTo(r, { opacity: idx === 0 ? 0.95 : 0.65, scale: 0.06 }, { opacity: 0, scale: 1.18 + idx * 0.22, duration: 0.65 + idx * 0.12, ease: 'power3.out', immediateRender: false }, t + delay);
  });
}

function addSheen(container, t, dur = 0.75) {
  const sw = document.createElement('div');
  sw.style.cssText = 'position:absolute;top:-40%;left:-45%;width:38%;height:180%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent);transform:skewX(-24deg);pointer-events:none;z-index:30;';
  container.appendChild(sw);
  tl.set(sw, { opacity: 0 }, 0);
  tl.fromTo(sw, { opacity: 1, x: 0 }, { x: 2400, opacity: 0.08, duration: dur, ease: 'power2.inOut', immediateRender: false }, t);
}

// Deterministic Canvas layers (shared aliases for both dark-cinema & breakthrough worlds)
const BG_LAYERS = [];
const FX_LAYERS = [];
const BG_FNS = BG_LAYERS;
const FX_FNS = FX_LAYERS;
function addBgLayer(fn) { BG_LAYERS.push(fn); }
function addFxLayer(fn) { FX_LAYERS.push(fn); }

function addSparkBurst(cx, cy, t0, count = 75, cols = [GOLD, CO, '#FFFFFF'], spread = 580) {
  const parts = Array.from({ length: count }, () => ({
    ang: rnd() * Math.PI * 2,
    spd: spread * (0.28 + rnd() * 0.95),
    grav: 240 + rnd() * 380,
    r: 2.5 + rnd() * 5.5,
    life: 0.55 + rnd() * 0.55,
    col: cols[Math.floor(rnd() * cols.length)]
  }));
  addFxLayer((t) => {
    const dt = t - t0;
    if (dt < 0 || dt > 1.35) return;
    parts.forEach(p => {
      if (dt > p.life) return;
      const k = dt / p.life;
      const e1 = 1 - Math.pow(1 - k, 3);
      const e0 = 1 - Math.pow(1 - Math.max(0, k - 0.08), 3);
      const x = cx + Math.cos(p.ang) * p.spd * e1;
      const y = cy + Math.sin(p.ang) * p.spd * e1 + 0.5 * p.grav * dt * dt;
      const dt0 = Math.max(0, dt - 0.04);
      const px = cx + Math.cos(p.ang) * p.spd * e0;
      const py = cy + Math.sin(p.ang) * p.spd * e0 + 0.5 * p.grav * dt0 * dt0;
      CTX.save();
      CTX.globalAlpha = Math.max(0, 1 - k * k);
      CTX.strokeStyle = p.col;
      CTX.lineWidth = p.r * (1 - k * 0.55);
      CTX.lineCap = 'round';
      CTX.shadowColor = p.col;
      CTX.shadowBlur = 14;
      CTX.beginPath(); CTX.moveTo(px, py); CTX.lineTo(x, y); CTX.stroke();
      CTX.restore();
    });
  });
}

function addFountain(x0, x1, y0, t0, dur = 2.0, count = 95, cols = [GOLD, CO, '#FFF3B0']) {
  const parts = Array.from({ length: count }, () => ({
    delay: rnd() * dur * 0.72,
    x: x0 + rnd() * (x1 - x0),
    vx: (rnd() - 0.5) * 190,
    vy: -(390 + rnd() * 540),
    r: 3 + rnd() * 6,
    life: 0.8 + rnd() * 0.7,
    col: cols[Math.floor(rnd() * cols.length)]
  }));
  addFxLayer((t) => {
    const gdt = t - t0;
    if (gdt < 0 || gdt > dur + 1.5) return;
    parts.forEach(p => {
      const dt = gdt - p.delay;
      if (dt < 0 || dt > p.life) return;
      const k = dt / p.life;
      const x = p.x + p.vx * dt;
      const y = y0 + p.vy * dt + 145 * dt * dt;
      CTX.save();
      CTX.globalAlpha = Math.sin(k * Math.PI);
      CTX.fillStyle = p.col;
      CTX.shadowColor = p.col;
      CTX.shadowBlur = 16;
      CTX.beginPath(); CTX.arc(x, y, p.r * (1 - k * 0.5), 0, Math.PI * 2); CTX.fill();
      CTX.restore();
    });
  });
}

function addSciFiBg(accent = CYN) {
  const g1 = document.getElementById('glow1');
  const g2 = document.getElementById('glow2');
  if (g1) g1.style.background = `radial-gradient(circle, ${accent}38, transparent 62%)`;
  if (g2) g2.style.background = `radial-gradient(circle, ${BL}32, transparent 62%)`;
  put(`<svg width="1920" height="1080" style="opacity:0.45">
    <path d="M 44 120 V 44 H 120 M 1800 44 H 1876 V 120 M 1876 960 V 1036 H 1800 M 120 1036 H 44 V 960" fill="none" stroke="${accent}" stroke-width="4"/>
    <text x="72" y="88" fill="${accent}" font-size="20" font-family="Menlo,monospace">SYS.HUD // 60FPS DETERMINISTIC</text>
    <text x="1630" y="88" fill="${accent}" font-size="20" font-family="Menlo,monospace">LINK: ACTIVE</text>
  </svg>`, 'inset:0;z-index:4;pointer-events:none;');
}

function decodeText(el, finalText, t0, dur = 0.85) {
  const glyphs = '01アイウエオカキクケコ#$%@&*+=XZ97';
  const o = { p: 0 };
  tl.set(el, { opacity: 0 }, 0);
  tl.set(el, { opacity: 1 }, t0);
  tl.to(o, {
    p: 1, duration: dur, ease: 'power2.out',
    onUpdate: () => {
      const n = finalText.length;
      const locked = Math.floor(o.p * n);
      let out = '';
      for (let i = 0; i < n; i++) {
        if (i < locked) out += finalText[i];
        else out += glyphs[(Math.floor(o.p * 37) + i * 7) % glyphs.length];
      }
      el.textContent = out;
    }
  }, t0);
}

function renderAllCanvas() {
  BG_CTX.clearRect(0, 0, 1920, 1080);
  CTX.clearRect(0, 0, 1920, 1080);
  const t = tl.time();
  for (let i = 0; i < BG_LAYERS.length; i++) BG_LAYERS[i](t);
  for (let i = 0; i < FX_LAYERS.length; i++) FX_LAYERS[i](t);
}
tl.eventCallback('onUpdate', renderAllCanvas);

window.ALL_DEMOS = {};
window.__timelines = {};
window.seek = (sec) => { tl.seek(sec, false); tl.pause(); renderAllCanvas(); };
window.__seekTo = window.seek;
window.replay = () => { tl.restart(); };
