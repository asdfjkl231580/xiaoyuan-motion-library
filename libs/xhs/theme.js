// 白底主題（2026-11-30 主人挑定「暖白紙感」）。動效函數照舊寫暗場配色，這裡在載入時一次換成白底配色。
// 用法：shots.py 寫 THEME = "warm"，lean.py 會自動在場景代碼前呼叫 themeInit()、之後呼叫 relight()。
// 換色只在載入時做一次，跟時間無關，逐幀渲染結果固定。不想被換色的元素加 data-keep 屬性（例如壓在影片上的字）。
const K_STAGE_BG = { dark: "#07090F", warm: "#F4EFE6", cool: "#F5F7FB" };
let K_LIGHT = false, K_SB = K_STAGE_BG.dark;
const _kpc = s => { const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(/[, /]+/).map(Number); return { r: a[0], g: a[1], b: a[2], a: a[3] == null || isNaN(a[3]) ? 1 : a[3] }; };
let _kprobe = null;
const _krgb = s => { if (!_kprobe) { _kprobe = document.createElement("i"); document.body.appendChild(_kprobe); } _kprobe.style.color = ""; _kprobe.style.color = s; return _kpc(getComputedStyle(_kprobe).color); };
const _klum = c => 0.299 * c.r + 0.587 * c.g + 0.114 * c.b, _ksat = c => Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b);
const _kink = c => { const k = Math.min(1, (_klum(c) - 130) / 125), v = Math.round((1 - k) * 92); return "rgba(" + (18 + v) + "," + (21 + v) + "," + (28 + v) + "," + c.a + ")"; };
const _klightNeutral = c => c && c.a > 0 && _ksat(c) < 60 && _klum(c) > 130;
const _kpale = c => c && c.a > 0 && _ksat(c) >= 60 && _klum(c) > 170;   // 太淺的彩色字（例如打勾綠），白底上要壓深
const _kdeep = c => "rgba(" + Math.round(c.r * 0.3) + "," + Math.round(c.g * 0.68) + "," + Math.round(c.b * 0.5) + "," + c.a + ")";

function themeInit(name) {
  if (!name || name === "dark" || !K_STAGE_BG[name]) return;
  K_LIGHT = true; K_SB = K_STAGE_BG[name];
  const st = document.createElement("style");
  st.textContent = "html,body,#root,#vp{background:" + K_SB + " !important}#stage{color:#12151C}" +
    "#glow1{background:radial-gradient(circle,rgba(61,139,255,.16),transparent 60%) !important}#glow2{background:radial-gradient(circle,rgba(255,107,74,.16),transparent 60%) !important}" +
    "#grid{background-image:linear-gradient(rgba(0,0,0,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.045) 1px,transparent 1px) !important}";
  document.head.appendChild(st);
  const fix = v => { if (!v || typeof v !== "object") return v;
    if (typeof v.color === "string") { const c = _krgb(v.color); if (_klightNeutral(c)) v.color = _kink(c); }
    ["backgroundColor", "borderColor"].forEach(k => { if (typeof v[k] === "string") { const c = _krgb(v[k]); if (_klightNeutral(c) && c.a < 0.5) v[k] = "rgba(0,0,0," + (c.a * 0.7).toFixed(3) + ")"; } });
    return v; };
  ["to", "set"].forEach(m => { const o = tl[m].bind(tl); tl[m] = (a, b, c) => o(a, fix(b), c); });
  const of = tl.fromTo.bind(tl); tl.fromTo = (a, b, c, d) => of(a, fix(b), fix(c), d);
}

function relight() {
  if (!K_LIGHT) return; const acc = new WeakMap(), sc = STAGE.getBoundingClientRect().width / 1920 || 1;
  STAGE.querySelectorAll("*").forEach(e => {
    if (/^(IMG|VIDEO|svg|path|circle|AUDIO)$/i.test(e.tagName) || e.closest("[data-keep]") || /^(glow1|glow2|grid)$/.test(e.id)) return;
    const cs = getComputedStyle(e), bg = _kpc(cs.backgroundColor), bi = cs.backgroundImage, r = e.getBoundingClientRect(), small = r.width > 0 && r.width < 40 * sc;
    let on = acc.get(e.parentElement) || false;
    if (bi.includes("rgb(7, 9, 15)")) e.style.backgroundImage = bi.replace(/rgb\(7, 9, 15\)/g, K_SB);   // 往舞台底色漸隱的遮罩
    else if (bi.includes("gradient") && !/rgba\(255, 255, 255, 0\.[0-4]/.test(bi)) on = true;           // 深色或彩色漸層卡：字保持原色
    if (bg && bg.a > 0.5 && _ksat(bg) >= 60) on = true;                                                  // 珊瑚、藍色底：字保持白色
    if (bg && bg.a > 0 && _ksat(bg) < 60) {
      if (_klum(bg) < 75 && bg.a > 0.5) { e.style.backgroundColor = "rgba(255,255,255," + bg.a + ")"; if (cs.boxShadow !== "none" && !cs.boxShadow.includes("255, 107")) e.style.boxShadow = "0 24px 70px rgba(30,40,70,.16)"; on = false; }
      else if (_klum(bg) > 200 && bg.a < 0.5) e.style.backgroundColor = "rgba(0,0,0," + (bg.a * 0.7).toFixed(3) + ")";
      else if (_klum(bg) > 200 && small && !on) e.style.backgroundColor = "#FF6B4A";                      // 白色粒子改珊瑚色
    }
    acc.set(e, on); const c = _kpc(cs.color);
    if (!on) { if (_klightNeutral(c)) e.style.color = _kink(c); else if (_kpale(c)) e.style.color = _kdeep(c); }
    ["Top", "Right", "Bottom", "Left"].forEach(s => { const b = _kpc(cs["border" + s + "Color"]); if (parseFloat(cs["border" + s + "Width"]) > 0 && b && _ksat(b) < 60 && (b.a < 1 ? _klum(b) > 130 : _klum(b) < 90)) e.style["border" + s + "Color"] = b.a < 1 ? "rgba(0,0,0," + (b.a * 0.75).toFixed(3) + ")" : "rgba(0,0,0,.14)"; });
  });
}
