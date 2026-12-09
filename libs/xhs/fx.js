// 自家动效 · 暗场光效（教学格式 v1 + 动效库，2026-11-27 起 38–40 共用）
// 依赖 lean.py 提供的 tl / put / at / T / STAGE。所有动效都是时间线上的确定动作，无随机（伪随机用种子）。
// 配色：深底 #07090F、白字、珊瑚 #FF6B4A、电光蓝 #3D8BFF。
const CO = "#FF6B4A", BL = "#3D8BFF", EZ = "expo.out";
let SEED = 7;
function rnd() { SEED = (SEED * 16807) % 2147483647; return (SEED - 1) / 2147483646; }
function vis(el, t, d) { tl.set(el, { opacity: 0 }, 0); tl.to(el, { opacity: 1, duration: d || 0.25 }, t); }
function off(els, t, d) { tl.to(els, { opacity: 0, duration: d || 0.25 }, t); }
function rise(el, t, y) { tl.set(el, { opacity: 0 }, 0); tl.fromTo(el, { opacity: 0, y: y == null ? 50 : y }, { opacity: 1, y: 0, duration: 0.45, ease: EZ, immediateRender: false }, t); }
function pop(el, t, r) { tl.set(el, { opacity: 0 }, 0); tl.fromTo(el, { opacity: 0, scale: 0.3, rotation: (r || 0) - 12 }, { opacity: 1, scale: 1, rotation: r || 0, duration: 0.42, ease: "back.out(2.2)", immediateRender: false }, t); }
function shake(t, k) { k = k || 1; tl.fromTo(STAGE, { x: 0, y: 0 }, { keyframes: [{ x: -14 * k, y: 9 * k, duration: 0.04 }, { x: 12 * k, y: -7 * k, duration: 0.04 }, { x: -6 * k, y: 4 * k, duration: 0.04 }, { x: 0, y: 0, duration: 0.05 }], immediateRender: false }, t); }

// ── 粒子：炸开 / 往上喷 / 聚合 ──
function dots(n, col) { const a = []; for (let i = 0; i < n; i++) { const s = 6 + rnd() * 10; a.push(put("", "left:0;top:0;width:" + s + "px;height:" + s + "px;border-radius:50%;background:" + (col || (i % 3 ? CO : BL)) + ";box-shadow:0 0 14px " + (col || (i % 3 ? CO : BL)) + ";opacity:0;z-index:70", "")); } return a; }
function burst(x, y, t, n, col, sp) { dots(n || 28, col).forEach(d => { const g = rnd() * 6.283, s = (sp || 320) * (0.35 + rnd()); tl.fromTo(d, { x: x, y: y, opacity: 1, scale: 1.4 }, { x: x + Math.cos(g) * s, y: y + Math.sin(g) * s, opacity: 0, scale: 0.2, duration: 0.7 + rnd() * 0.5, ease: "power2.out", immediateRender: false }, t); }); }
function fountain(x0, x1, y, t, n, col) { dots(n || 30, col).forEach(d => { tl.fromTo(d, { x: x0 + rnd() * (x1 - x0), y: y, opacity: 1 }, { y: y - 260 - rnd() * 360, opacity: 0, duration: 0.9 + rnd() * 0.6, ease: "power2.out", immediateRender: false }, t + rnd() * 0.3); }); }

// ── H1 字带残影砸进来（关键词开场）──
function ghostSlam(txt, t, y, sz, col) { sz = sz || 200; const box = put("", "left:0;right:0;top:" + (y || 330) + "px;text-align:center;z-index:40", "");
  [...txt].forEach((c, i) => { const w = document.createElement("span"); w.style.cssText = "position:relative;display:inline-block;font-size:" + sz + "px;font-weight:900;color:" + (col || "#fff") + ";text-shadow:0 0 40px rgba(255,107,74,.55)"; w.textContent = c; box.appendChild(w);
    [0.5, 0.25].forEach((o, k) => { const g = document.createElement("span"); g.textContent = c; g.style.cssText = "position:absolute;left:0;top:0;color:" + CO + ";opacity:0"; w.appendChild(g); tl.fromTo(g, { opacity: o, scale: 3 + k, filter: "blur(6px)" }, { opacity: 0, scale: 1, filter: "blur(0px)", duration: 0.3 + k * 0.1, ease: "power3.in", immediateRender: false }, t + i * 0.07); });
    tl.set(w, { opacity: 0 }, 0); tl.fromTo(w, { opacity: 0, scale: 3.2, z: 400 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, t + i * 0.07); });
  const tend = t + txt.length * 0.07 + 0.22; shake(tend, 1.2); burst(960, (y || 330) + sz / 2, tend, 40); return box; }

// ── 库06 爆闪连切 ──
function flashCut(items, t, step) { step = step || 0.28; items.forEach((it, i) => { const t0 = t + i * step; const el = put(it, "left:0;top:0;width:1920px;height:1080px;overflow:hidden;z-index:" + (50 + i) + ";background:#07090F", "");
  tl.set(el, { opacity: 0 }, 0); tl.set(el, { opacity: 1 }, t0); tl.fromTo(el, { scale: 1.12 }, { scale: 1.02, duration: step, ease: "none", immediateRender: false }, t0); tl.set(el, { opacity: 0 }, t0 + step);
  const fl = put("", "left:0;top:0;width:1920px;height:1080px;background:#fff;z-index:" + (51 + i), ""); tl.set(fl, { opacity: 0 }, 0); tl.fromTo(fl, { opacity: 0.7 }, { opacity: 0, duration: 0.1, immediateRender: false }, t0); }); return t + items.length * step; }
function imgFull(src) { return '<img src="assets/img/' + src + '" style="width:1920px;height:1080px;object-fit:cover;object-position:top">'; }
function bigWord(w, bg, fg) { return '<div style="width:1920px;height:1080px;background:' + bg + ';display:flex;align-items:center;justify-content:center;font-size:520px;font-weight:900;color:' + (fg || "#fff") + '">' + w + '</div>'; }

// ── I3 光点聚成圆 + 照片浮现 ──
function brandI3(t, t1) { const cx = 700, cy = 520, R = 190; const ds = dots(90, "#fff");
  ds.forEach((d, i) => { const g = i / 90 * 6.283, a = rnd() * 6.283, fr = 900 + rnd() * 400; tl.fromTo(d, { x: cx + Math.cos(a) * fr, y: cy + Math.sin(a) * fr, opacity: 0 }, { x: cx + Math.cos(g) * R, y: cy + Math.sin(g) * R, opacity: 1, duration: 0.7, ease: "power3.out", immediateRender: false }, t + rnd() * 0.2); tl.to(d, { opacity: 0, duration: 0.3 }, t + 1.0); });
  const ph = put('<img src="assets/img/brand_face.jpg" style="width:' + R * 2 + 'px;height:' + R * 2 + 'px;border-radius:50%;object-fit:cover;display:block;border:6px solid ' + CO + ';box-shadow:0 0 80px rgba(255,107,74,.6)">', "left:" + (cx - R) + "px;top:" + (cy - R) + "px;z-index:30", "");
  tl.set(ph, { opacity: 0 }, 0); tl.fromTo(ph, { opacity: 0, scale: 0.6, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.5, ease: EZ, immediateRender: false }, t + 0.6);
  const nm = put('<div style="font-size:46px;font-weight:900;color:#B8C4DC">你们好，我是</div><div style="font-size:170px;font-weight:900;color:#fff;line-height:1.1;text-shadow:0 0 50px rgba(61,139,255,.6)">根源</div><div style="font-size:42px;font-weight:900;color:#B8C4DC">这里只讲<span style="color:' + CO + '">普通人用得上</span>的 AI</div>', "left:980px;top:350px;z-index:30", "");
  tl.set(nm, { opacity: 0 }, 0); tl.fromTo(nm, { opacity: 0, x: 60, filter: "blur(10px)" }, { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.5, ease: EZ, immediateRender: false }, t + 0.8);
  off([ph, nm], t1); }

// ── 库14 发牌 + N4 底部玻璃胶囊 ──
let CAPS = [];
function dealAndDock(names, t, gap) { gap = gap || 0.22; const n = names.length, w = Math.min(300, 1600 / n - 30);
  const cards = names.map((nm, i) => { const c = put('<div class="fb" style="position:absolute;inset:0;border-radius:22px;background:linear-gradient(150deg,#1A2236,#0D111C);border:3px solid ' + BL + ';display:flex;align-items:center;justify-content:center;font-size:90px;font-weight:900;color:' + BL + ';backface-visibility:hidden">' + String(i + 1).padStart(2, "0") + '</div><div class="ff" style="position:absolute;inset:0;border-radius:22px;background:linear-gradient(150deg,#2A1712,#140B08);border:3px solid ' + CO + ';display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotateY(180deg);backface-visibility:hidden;padding:16px;text-align:center"><div style="font-size:34px;font-weight:900;color:' + CO + '">' + String(i + 1).padStart(2, "0") + '</div><div style="font-size:' + (w > 240 ? 40 : 32) + 'px;font-weight:900;color:#fff;margin-top:10px;white-space:normal;line-height:1.2">' + nm + '</div></div>', "left:" + (160 + i * ((1600) / n) + (1600 / n - w) / 2) + "px;top:360px;width:" + w + "px;height:320px;transform-style:preserve-3d;z-index:35", "");
    tl.set(c, { opacity: 0 }, 0); tl.fromTo(c, { opacity: 1, x: 960 - (160 + i * (1600 / n)) - w / 2, y: 700, rotation: -30 + i * 10, rotationY: 0 }, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, t + i * gap);
    tl.to(c, { rotationY: 180, duration: 0.45, ease: "power2.inOut" }, t + n * gap + 0.25 + i * 0.12); return c; });
  const tend = t + n * gap + 0.4 + n * 0.12 + 0.9;
  cards.forEach((c, i) => tl.to(c, { opacity: 0, y: 420, scale: 0.3, duration: 0.4, ease: "power2.in" }, tend + i * 0.04));
  const bar = put("", "left:0;right:0;top:1012px;display:flex;justify-content:center;gap:12px;z-index:65", ""); bar.id = "capbar";
  CAPS = names.map((nm, i) => { const p = document.createElement("div"); p.style.cssText = "height:44px;min-width:44px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);color:rgba(255,255,255,.5);font-size:22px;font-weight:900;display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap;backdrop-filter:blur(6px)"; p.innerHTML = '<b>' + String(i + 1).padStart(2, "0") + '</b><span style="max-width:0;overflow:hidden;display:inline-block;margin-left:0">' + nm + '</span>'; bar.appendChild(p); return p; });
  vis(bar, tend + 0.3, 0.4); return tend; }
function capOn(i, t) { CAPS.forEach((p, j) => { const on = i === j; tl.to(p, { backgroundColor: on ? "rgba(255,107,74,.9)" : "rgba(255,255,255,.08)", color: on ? "#fff" : "rgba(255,255,255,.5)", boxShadow: on ? "0 0 26px rgba(255,107,74,.8)" : "none", duration: 0.25 }, t); tl.to(p.querySelector("span"), { maxWidth: on ? 380 : 0, marginLeft: on ? 10 : 0, duration: 0.3 }, t); }); }

// ── T2 章节号冲过镜头 ──
function t2(n, title, t) { const num = put(String(n).padStart(2, "0"), "left:0;right:0;top:250px;text-align:center;font-size:420px;font-weight:900;line-height:1;color:transparent;-webkit-text-stroke:6px " + BL + ";text-shadow:0 0 60px rgba(61,139,255,.6);z-index:60", "");
  tl.set(num, { opacity: 0 }, 0); tl.fromTo(num, { opacity: 0, scale: 0.15 }, { keyframes: [{ opacity: 1, scale: 1, duration: 0.35, ease: EZ }, { scale: 1.1, duration: 0.25 }, { scale: 9, opacity: 0, duration: 0.3, ease: "power3.in" }], immediateRender: false }, t);
  const tt = put(title, "left:0;right:0;top:420px;text-align:center;font-size:110px;font-weight:900;color:#fff;text-shadow:0 0 40px rgba(255,107,74,.6);z-index:61", "");
  tl.set(tt, { opacity: 0 }, 0); tl.fromTo(tt, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3, ease: EZ, immediateRender: false }, t + 0.8); off(tt, t + 1.6, 0.3); return t + 1.9; }

// ── 截图窗口 + U4 光标点一下、那块弹出放大 ──
function win(img, x, y, w, h, t, t1, scroll) { const f = put('<img src="assets/img/' + img + '" style="display:block;width:100%;height:100%;object-fit:cover;object-position:top left">', "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;overflow:hidden;border-radius:16px;border:2px solid rgba(255,255,255,.16);box-shadow:0 30px 90px rgba(0,0,0,.7),0 0 0 1px rgba(61,139,255,.25);z-index:20", "");
  tl.set(f, { opacity: 0 }, 0); tl.fromTo(f, { opacity: 0, rotationX: 22, y: 80, transformPerspective: 1600, transformOrigin: "50% 100%" }, { opacity: 1, rotationX: 0, y: 0, duration: 0.6, ease: EZ, immediateRender: false }, t);
  if (scroll) tl.fromTo(f.querySelector("img"), { objectPosition: "0% 0%" }, { objectPosition: "0% " + (scroll[1] || 100) + "%", duration: scroll[0], ease: "power1.inOut", immediateRender: false }, t + 0.6);
  if (t1) off(f, t1); f.G = { x: x, y: y, w: w, h: h, img: img }; return f; }
function cursorAt(x, y, t, fromX, fromY) { const c = put('<svg viewBox="0 0 70 84" width="54" height="64"><path d="M6 4 L6 66 L22 52 L34 78 L46 72 L34 48 L56 46 Z" fill="#fff" stroke="#111" stroke-width="5" stroke-linejoin="round"/></svg>', "left:0;top:0;z-index:80;filter:drop-shadow(0 6px 12px rgba(0,0,0,.6))", "");
  tl.set(c, { opacity: 0 }, 0); tl.set(c, { x: fromX == null ? x + 260 : fromX, y: fromY == null ? y + 200 : fromY }, 0); tl.to(c, { opacity: 1, duration: 0.15 }, t - 0.55); tl.to(c, { x: x, y: y, duration: 0.5, ease: "power2.inOut" }, t - 0.55);
  tl.to(c, { scale: 0.8, duration: 0.07, yoyo: true, repeat: 1, transformOrigin: "0 0" }, t); const r = put("", "left:0;top:0;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;border:7px solid " + BL + ";z-index:79", "");
  tl.set(r, { opacity: 0, x: x, y: y }, 0); tl.fromTo(r, { opacity: 1, scale: 0.3 }, { opacity: 0, scale: 2.6, duration: 0.5, immediateRender: false }, t + 0.02); return c; }
// 截图上的区域 r（原图像素，iw 原图宽）在 t 被点一下并弹出：放大浮到 (tx,ty)，宽 tw；label 标签
function popOut(f, iw, r, t, t1, tx, ty, tw, label) { t1 = Math.max(t1, t + 1.1); const s = f.G.w / iw, X = f.G.x + r[0] * s, Y = f.G.y + r[1] * s, W = r[2] * s, H = r[3] * s;
  const c = cursorAt(X + W * 0.5, Y + H * 0.5, t); off(c, t + 0.6, 0.2);
  const hl = put("", "left:" + (X - 6) + "px;top:" + (Y - 6) + "px;width:" + (W + 12) + "px;height:" + (H + 12) + "px;border:4px solid " + BL + ";border-radius:10px;box-shadow:0 0 30px rgba(61,139,255,.7);z-index:24", ""); vis(hl, t + 0.05, 0.15);
  const k = tw / r[2], ch = r[3] * k; const card = put('<div style="position:absolute;left:' + (-r[0] * k) + 'px;top:' + (-r[1] * k) + 'px;width:' + (iw * k) + 'px"><img src="assets/img/' + f.G.img + '" style="width:100%;display:block"></div>', "left:" + tx + "px;top:" + ty + "px;width:" + tw + "px;height:" + ch + "px;overflow:hidden;border-radius:16px;border:4px solid " + CO + ";box-shadow:0 0 0 10px rgba(255,107,74,.15),0 40px 100px rgba(0,0,0,.8),0 0 70px rgba(255,107,74,.45);z-index:40", "");
  tl.set(card, { opacity: 0 }, 0); tl.fromTo(card, { opacity: 0, x: X - tx, y: Y - ty, scale: W / tw, transformOrigin: "0 0" }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.4)", immediateRender: false }, t + 0.15);
  let lb = null; if (label) { lb = put(label, "left:" + tx + "px;top:" + (ty + ch + 18) + "px;padding:10px 24px;border-radius:12px;background:" + CO + ";color:#fff;font-size:34px;font-weight:900;z-index:41", ""); pop(lb, t + 0.45); }
  off([hl, card].concat(lb ? [lb] : []), t1); return card; }

// ── 库12 放大镜（带连线）──
function lens(f, iw, cx, cy, t, t1, lx, ly, size, z) { t1 = Math.max(t1, t + 1.1); size = size || 380; z = z || 2.6; const s = f.G.w / iw, X = f.G.x + cx * s, Y = f.G.y + cy * s;
  const L = put('<img src="assets/img/' + f.G.img + '" style="position:absolute;left:' + (size / 2 - cx * s * z) + 'px;top:' + (size / 2 - cy * s * z) + 'px;width:' + (f.G.w * z) + 'px">', "left:" + lx + "px;top:" + ly + "px;width:" + size + "px;height:" + size + "px;border-radius:50%;overflow:hidden;border:10px solid " + CO + ";box-shadow:0 0 60px rgba(255,107,74,.7),0 30px 80px rgba(0,0,0,.7);z-index:45", "");
  const ring = put("", "left:" + (X - 50) + "px;top:" + (Y - 50) + "px;width:100px;height:100px;border-radius:50%;border:6px solid " + CO + ";z-index:44", "");
  const ln = put('<svg width="1920" height="1080"><path d="M' + X + ' ' + Y + ' L ' + (lx + size / 2) + ' ' + (ly + size / 2) + '" stroke="' + CO + '" stroke-width="5" stroke-dasharray="1600" stroke-dashoffset="1600" fill="none"/></svg>', "left:0;top:0;z-index:43", "");
  pop(ring, t); vis(ln, t + 0.1, 0.05); tl.to(ln.querySelector("path"), { strokeDashoffset: 0, duration: 0.4 }, t + 0.1);
  tl.set(L, { opacity: 0 }, 0); tl.fromTo(L, { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }, t + 0.35);
  off([L, ring, ln], t1); return L; }

// ── K2 关键词：变珊瑚色、弹一下、迸星火 ──
function kwChip(txt, x, y, t, t1, sz) { const e = put(txt, "left:" + x + "px;top:" + y + "px;font-size:" + (sz || 64) + "px;font-weight:900;color:#fff;z-index:45", ""); rise(e, t - 0.25, 30);
  tl.to(e, { color: "#FF8466", textShadow: "0 0 48px rgba(255,107,74,.9)", duration: 0.1 }, t); tl.fromTo(e, { scale: 1 }, { scale: 1.25, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, t);
  const r = e.getBoundingClientRect ? 0 : 0; burst(x + (sz || 64) * txt.length * 0.45, y + (sz || 64) * 0.5, t, 18, CO, 200); if (t1) off(e, t1); return e; }

// ── K4 数字从 0 飙升 + 粒子往上喷 + 一震 ──
function countUp(x, y, to, t, d, sz, suf, t1, pre) { const e = put((pre || "") + '<span class="cnum">0</span>' + (suf || ""), "left:" + x + "px;top:" + y + "px;font-size:" + (sz || 160) + "px;font-weight:900;color:#fff;text-shadow:0 0 50px rgba(61,139,255,.7);z-index:45", "");
  rise(e, t - 0.1, 20); const sp = e.querySelector(".cnum"), o = { v: 0 }; tl.to(o, { v: to, duration: d || 1, ease: "power2.out", onUpdate: () => { sp.textContent = Math.round(o.v).toLocaleString("en-US"); } }, t);
  fountain(x, x + (sz || 160) * 2.4, y + (sz || 160), t + 0.1, 26); shake(t + (d || 1), 0.6); if (t1) off(e, t1); return e; }

// ── 库16 老虎机数字 ──
function slot(txt, x, y, t, sz, t1) { sz = sz || 140; const box = put("", "left:" + x + "px;top:" + y + "px;display:flex;gap:8px;z-index:45", ""); const cols = [];
  [...txt].forEach((ch, i) => { const d = /[0-9]/.test(ch); const c = document.createElement("div"); c.style.cssText = "height:" + sz * 1.15 + "px;overflow:hidden;" + (d ? "width:" + sz * 0.72 + "px;border-radius:14px;background:linear-gradient(#1A2236,#0D111C);border:2px solid rgba(61,139,255,.5)" : "");
    const strip = document.createElement("div"); strip.style.cssText = "text-align:center;font-size:" + sz + "px;font-weight:900;line-height:" + sz * 1.15 + "px;color:#fff";
    strip.innerHTML = d ? Array.from({ length: 21 }, (_, k) => "<div>" + ((+ch + k + 1) % 10) + "</div>").join("") : "<div>" + ch + "</div>"; c.appendChild(strip); box.appendChild(c);
    if (d) { tl.fromTo(strip, { y: 0 }, { y: -sz * 1.15 * 19, duration: 0.9 + i * 0.12, ease: "power3.out", immediateRender: false }, t); } });
  vis(box, t - 0.1, 0.15); if (t1) off(box, t1); return box; }

// ── 库08 发光大印章 ──
function stamp(txt, x, y, t, t1, rot, col) { col = col || CO; const s = put(txt, "left:" + x + "px;top:" + y + "px;padding:8px 40px;border:10px solid " + col + ";border-radius:20px;color:" + col + ";font-size:110px;font-weight:900;background:rgba(7,9,15,.8);box-shadow:0 0 60px " + col + "aa;text-shadow:0 0 30px " + col + ";z-index:60", "");
  tl.set(s, { opacity: 0 }, 0); tl.fromTo(s, { opacity: 0, scale: 3, rotation: (rot == null ? -8 : rot) * 3 }, { opacity: 1, scale: 1, rotation: rot == null ? -8 : rot, duration: 0.2, ease: "power4.in", immediateRender: false }, t); shake(t + 0.2, 0.8); if (t1) off(s, t1); return s; }

// ── 库27 终端：逐行打出 ──
function terminal(title, lines, x, y, w, t, t1, step) { step = step || 0.35; const box = put('<div style="height:46px;background:#1B2030;border-radius:14px 14px 0 0;display:flex;align-items:center;padding-left:18px;gap:9px"><i style="width:14px;height:14px;border-radius:50%;background:#FF5F57"></i><i style="width:14px;height:14px;border-radius:50%;background:#FEBC2E"></i><i style="width:14px;height:14px;border-radius:50%;background:#28C840"></i><span style="margin-left:14px;color:#8B95AD;font-size:22px">' + title + '</span></div><div class="tb" style="padding:22px 28px;font-family:Menlo,monospace;font-size:28px;line-height:1.65;color:#D6DEEB;white-space:pre"></div>', "left:" + x + "px;top:" + y + "px;width:" + w + "px;border-radius:14px;background:rgba(10,13,22,.95);border:2px solid rgba(61,139,255,.35);box-shadow:0 30px 80px rgba(0,0,0,.7);z-index:30", "");
  rise(box, t - 0.3); const tb = box.querySelector(".tb");
  lines.forEach((l, i) => { const d = document.createElement("div"); d.innerHTML = l; d.style.opacity = 0; tb.appendChild(d); tl.to(d, { opacity: 1, duration: 0.05 }, (Array.isArray(step) ? step[i] : t + i * step)); });
  if (t1) off(box, t1); return box; }

// ── 库07 聊天发送 ──
function chatSend(me, reply, x, y, t, tr, t1, title) { const w = put('<div style="font-size:26px;font-weight:900;color:#8B95AD;margin-bottom:20px">' + (title || "Claude Code") + '</div><div class="ms" style="margin-left:auto;max-width:640px;padding:20px 26px;border-radius:22px 22px 6px 22px;background:' + CO + ';color:#fff;font-size:34px;font-weight:900;opacity:0">' + me + '</div><div class="rp" style="margin-top:22px;max-width:700px;padding:20px 26px;border-radius:22px 22px 22px 6px;background:#1A2236;color:#E6ECF8;font-size:32px;font-weight:700;opacity:0">' + reply + '</div>', "left:" + x + "px;top:" + y + "px;width:820px;padding:30px;border-radius:24px;background:rgba(10,13,22,.92);border:2px solid rgba(255,255,255,.12);white-space:normal;z-index:30", "");
  rise(w, t - 0.3); const ms = w.querySelector(".ms"), rp = w.querySelector(".rp"); tl.fromTo(ms, { opacity: 0, y: 80, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)", immediateRender: false }, t); tl.fromTo(rp, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.35, immediateRender: false }, tr);
  if (t1) off(w, t1); return w; }

// ── 库11 声波流入 ──
function waveInto(x, y, tx, ty, t, t1) { const bars = []; for (let i = 0; i < 40; i++) { const h = 30 + 140 * Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.37)); bars.push(put("", "left:" + (x + i * 16) + "px;top:" + (y - h / 2) + "px;width:9px;height:" + h + "px;border-radius:5px;background:" + (i % 2 ? CO : BL) + ";box-shadow:0 0 12px " + (i % 2 ? CO : BL) + ";z-index:30", "")); }
  bars.forEach((b, i) => { tl.set(b, { opacity: 0 }, 0); tl.fromTo(b, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.2, immediateRender: false }, t + i * 0.015); tl.to(b, { x: tx - (x + i * 16), y: ty - y, scale: 0.2, opacity: 0, duration: 0.5, ease: "power3.in" }, t + 0.9 + i * 0.02); }); }

// ── 库17 代码瀑布 ──
function codeRain(t, t1, lines) { const cols = []; for (let c = 0; c < 9; c++) { const col = put(Array.from({ length: 30 }, (_, k) => lines[(c * 7 + k) % lines.length]).join("<br>"), "left:" + (40 + c * 210) + "px;top:-1400px;font-family:Menlo,monospace;font-size:22px;line-height:1.8;color:" + (c % 3 ? "rgba(61,139,255,.55)" : "rgba(255,107,74,.6)") + ";white-space:nowrap;z-index:5", "");
  tl.set(col, { opacity: 0 }, 0); tl.set(col, { opacity: 1 }, t); tl.fromTo(col, { y: 0 }, { y: 2400, duration: 3 + c * 0.25, ease: "none", immediateRender: false }, t); cols.push(col); } off(cols, t1, 0.4); }

// ── 库20 对比滑杆 ──
function slider(lHtml, rHtml, x, y, w, h, t, tm, t1) { const box = put('<div style="position:absolute;inset:0">' + rHtml + '</div><div class="lf" style="position:absolute;left:0;top:0;bottom:0;width:100%;overflow:hidden">' + lHtml + '</div><div class="hd" style="position:absolute;top:0;bottom:0;left:100%;width:8px;margin-left:-4px;background:#fff;box-shadow:0 0 30px #fff"></div>', "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;border-radius:20px;overflow:hidden;border:3px solid rgba(255,255,255,.2);z-index:30", "");
  rise(box, t); tl.fromTo(box.querySelector(".lf"), { width: "100%" }, { width: "0%", duration: 0.9, ease: "power2.inOut", immediateRender: false }, tm); tl.fromTo(box.querySelector(".hd"), { left: "100%" }, { left: "0%", duration: 0.9, ease: "power2.inOut", immediateRender: false }, tm);
  if (t1) off(box, t1); return box; }

// ── 库09 扇形摊牌 → 网格 ──
function fanToGrid(htmls, t, tg, t1, cw, ch) { cw = cw || 300; ch = ch || 190; const n = htmls.length, cols = Math.ceil(n / 2);
  const els = htmls.map((h, i) => { const e = put(h, "left:" + (960 - cw / 2) + "px;top:" + (560 - ch / 2) + "px;width:" + cw + "px;height:" + ch + "px;border-radius:18px;overflow:hidden;border:2px solid rgba(255,255,255,.2);background:#0D111C;box-shadow:0 20px 50px rgba(0,0,0,.6);z-index:" + (30 + i), "");
    tl.set(e, { opacity: 0 }, 0); tl.fromTo(e, { opacity: 0, y: 300, rotation: 0 }, { opacity: 1, y: 0, rotation: (i - (n - 1) / 2) * 12, x: (i - (n - 1) / 2) * 60, transformOrigin: "50% 160%", duration: 0.5, ease: "back.out(1.4)", immediateRender: false }, t + i * 0.06);
    const gx = 960 - (cols * (cw + 30)) / 2 + (i % cols) * (cw + 30) + cw / 2 - 960, gy = (Math.floor(i / cols) - 0.5) * (ch + 30);
    tl.to(e, { rotation: 0, x: gx, y: gy, duration: 0.55, ease: "power3.inOut" }, tg + i * 0.04); return e; }); if (t1) off(els, t1); return els; }

// ── E1 清单打勾 + 光扫 ──
function checklist(items, x, y, t1) { const els = items.map(([txt, t], i) => { const e = put('<b class="bx" style="display:inline-block;width:64px;height:64px;margin-right:26px;border-radius:14px;border:4px solid ' + BL + ';vertical-align:middle;text-align:center;line-height:56px;font-size:46px;color:#fff">&nbsp;</b>' + txt, "left:" + x + "px;top:" + (y + i * 120) + "px;font-size:56px;font-weight:900;color:#fff;z-index:40", "");
  rise(e, t - 0.3, 20); const bx = e.querySelector(".bx"); tl.call(() => { bx.innerHTML = "✓"; }, null, t); tl.call(() => { bx.innerHTML = "&nbsp;"; }, null, t - 0.01); tl.to(bx, { backgroundColor: CO, borderColor: CO, boxShadow: "0 0 30px " + CO, duration: 0.15 }, t); tl.fromTo(bx, { scale: 1.4 }, { scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, t);
  const sw = put("", "left:" + x + "px;top:" + (y + i * 120) + "px;width:200px;height:70px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);z-index:41", ""); tl.set(sw, { opacity: 0 }, 0); tl.fromTo(sw, { opacity: 1, x: 0 }, { x: 1000, opacity: 0, duration: 0.6, immediateRender: false }, t + 0.05); return e; }); if (t1) off(els, t1); return els; }

// ── E2 关注按钮被点、光爆 ──
function followBtn(t, x, y) { x = x == null ? 760 : x; y = y == null ? 600 : y; const b = put('<span class="a">＋ 关注</span>', "left:" + x + "px;top:" + y + "px;padding:22px 70px;border-radius:999px;background:#FF2442;color:#fff;font-size:56px;font-weight:900;box-shadow:0 0 50px rgba(255,36,66,.7);z-index:60", "");
  pop(b, t - 0.6); cursorAt(x + 200, y + 50, t); tl.call(() => { b.querySelector(".a").textContent = "＋ 关注"; }, null, t - 0.01); tl.call(() => { b.querySelector(".a").textContent = "✓ 已关注"; }, null, t + 0.1); tl.to(b, { backgroundColor: "#2B3245", boxShadow: "0 0 80px rgba(255,107,74,.9)", duration: 0.2 }, t + 0.1); burst(x + 200, y + 50, t + 0.1, 40, null, 420); return b; }

// ── 库29 标语甩开 ──
function fling(l1, l2, t, tf, t1, hot) { const a = put(l1, "left:0;right:0;top:330px;text-align:center;font-size:90px;font-weight:900;color:#fff;z-index:45", ""); rise(a, t);
  tl.to(a, { x: -1400, rotation: -12, opacity: 0, duration: 0.45, ease: "power3.in" }, tf);
  const b = put(l2.replace(hot || "@@", '<span class="ht" style="color:#fff">' + (hot || "") + '</span>'), "left:0;right:0;top:420px;text-align:center;font-size:150px;font-weight:900;color:#fff;z-index:45", "");
  tl.set(b, { opacity: 0 }, 0); tl.fromTo(b, { opacity: 0, y: 160 }, { opacity: 1, y: 0, duration: 0.45, ease: EZ, immediateRender: false }, tf + 0.25);
  if (hot) tl.to(b.querySelector(".ht"), { color: "#FF8466", textShadow: "0 0 50px rgba(255,107,74,.9)", duration: 0.2 }, tf + 0.6); if (t1) off(b, t1); return b; }

// ── 软件 / 品牌图标卡 ──
function iconCard(img, name, x, y, t, t1, sz) { sz = sz || 170; const e = put('<img src="assets/img/' + img + '" style="width:' + sz + 'px;height:' + sz + 'px;display:block;margin:0 auto;border-radius:' + sz * 0.22 + 'px;filter:drop-shadow(0 0 30px rgba(61,139,255,.45))"><div style="margin-top:16px;font-size:38px;font-weight:900;color:#fff;text-align:center">' + name + '</div>', "left:" + x + "px;top:" + y + "px;width:" + (sz + 120) + "px;z-index:35", "");
  tl.set(e, { opacity: 0 }, 0); tl.fromTo(e, { opacity: 0, rotationY: 90, transformPerspective: 1000 }, { opacity: 1, rotationY: 0, duration: 0.5, ease: "back.out(1.6)", immediateRender: false }, t); burst(x + sz / 2 + 60, y + sz / 2, t + 0.2, 14, BL, 180); if (t1) off(e, t1); return e; }
