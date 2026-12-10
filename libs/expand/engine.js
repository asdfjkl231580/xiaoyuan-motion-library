// 扩充库引擎：每个动效是一个「给时间 t 画出这一帧」的函数，所以可以跳到任意一秒、每次结果都一样。
const W = 1920, H = 1080, PI2 = Math.PI * 2, FXS = {};
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sg = (t, a, b) => cl((t - a) / (b - a)), lp = (a, b, x) => a + (b - a) * x;
const rn = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const E = { o: (x) => 1 - Math.pow(1 - x, 3), i: (x) => x * x * x, io: (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  bk: (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }, el: (x) => x <= 0 ? 0 : x >= 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - .75) * 2.0944) + 1,
  bo: (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; } };
const P = { k: "#0b0d14", w: "#f5f3ee", r: "#ff4d4f", o: "#ff8a3d", y: "#ffd23f", g: "#3ddc97", b: "#3d8bff", v: "#9b6bff", p: "#ff6fb5", c: "#22d3ee", gr: "#8a8f9c", pa: "#efe6d2", ink: "#1a1612" };
const FT = '"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif', SF = '"Songti SC","Noto Serif SC",serif', MN = 'Menlo,Consolas,monospace', IM = 'Impact,"Arial Black",sans-serif', KT = '"Kaiti SC","KaiTi",serif', XK = '"Xingkai SC","Kaiti SC",serif', DD = 'Didot,"Playfair Display",Georgia,serif';
const bg = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, W, H); };
// 换字：舞台网址带 &txt={"旧字":"新字"} 时，精确匹配或忽略空格匹配整段字都会被换掉
const TXT = (() => { try { return JSON.parse(new URLSearchParams(location.search).get("txt") || "{}"); } catch (e) { return {}; } })();
const TXT_NS = Object.fromEntries(Object.entries(TXT).map(([k, v]) => [String(k).replace(/\s+/g, ""), v]));
const subTxt = (s) => { const str = String(s); if (TXT[str] != null) return TXT[str]; const ns = str.replace(/\s+/g, ""); return TXT_NS[ns] != null ? TXT_NS[ns] : str; };
const tx = (c, s, x, y, z, col, al, f, w) => { s = subTxt(s); c.font = (w || 900) + " " + z + "px " + (f || FT); c.fillStyle = col || "#fff"; c.textAlign = al || "center"; c.textBaseline = "middle"; c.fillText(s, x, y); };
const tw = (c, s, z, f, w) => { s = subTxt(s); c.font = (w || 900) + " " + z + "px " + (f || FT); return c.measureText(s).width; };
const rr = (c, x, y, w, h, r, fill, stroke, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 4; c.stroke(); } };
const ci = (c, x, y, r, fill, stroke, lw) => { c.beginPath(); c.arc(x, y, Math.max(r, 0), 0, PI2); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 4; c.stroke(); } };
const arc = (c, x, y, r, a0, a1, col, lw) => { c.beginPath(); c.arc(x, y, r, a0, a1); c.strokeStyle = col; c.lineWidth = lw || 6; c.lineCap = "round"; c.stroke(); };
// 折线：pts=[x,y,x,y…]，p 是画到几成
const ln = (c, pts, col, lw, p = 1) => { const n = pts.length / 2 - 1; if (n < 1 || p <= 0) return; c.beginPath(); c.moveTo(pts[0], pts[1]); const k = p * n; for (let i = 1; i <= n; i++) { if (i <= k) c.lineTo(pts[i * 2], pts[i * 2 + 1]); else { const f = k - (i - 1); if (f > 0) c.lineTo(lp(pts[i * 2 - 2], pts[i * 2], f), lp(pts[i * 2 - 1], pts[i * 2 + 1], f)); break; } } c.strokeStyle = col; c.lineWidth = lw || 6; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(); };
const poly = (c, pts, fill, stroke, lw) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 4; c.stroke(); } };
const star = (c, x, y, r, n, fill, r2) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * PI2 - Math.PI / 2, q = i % 2 ? (r2 || r * .45) : r; p.push(x + Math.cos(a) * q, y + Math.sin(a) * q); } poly(c, p, fill); };
const gw = (c, col, b) => { c.shadowColor = col; c.shadowBlur = b; }, ng = (c) => { c.shadowBlur = 0; c.shadowColor = "transparent"; };
const ga = (c, a) => { c.globalAlpha = cl(a); };
const at = (c, x, y, rot, sx, fn, sy) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (sx != null) c.scale(sx, sy == null ? sx : sy); fn(); c.restore(); };
const gn = (c, t, a) => { const f = Math.floor(t * 24); c.fillStyle = "rgba(255,255,255," + (a || .08) + ")"; for (let i = 0; i < 420; i++) c.fillRect(rn(i + f * 7.1) * W, rn(i * 3.3 + f) * H, 2, 2); };
const vg = (c, a) => { const g = c.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .98); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0," + (a || .7) + ")"); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const lb = (c, p) => { const h = 140 * p; c.fillStyle = "#000"; c.fillRect(0, 0, W, h); c.fillRect(0, H - h, W, h); };
const lg = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
const rg = (c, x, y, r0, r1, stops) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
const ty = (s, p) => { const u = Array.from(subTxt(s)); return u.slice(0, Math.round(u.length * cl(p))).join(""); };
const hsl = (h, s, l, a) => "hsla(" + h + "," + s + "%," + l + "%," + (a == null ? 1 : a) + ")";
// 火柴人：(x,y) 是脚下，s 是身高，a 是手臂抬起的角度，w 是走路相位
const man = (c, x, y, s, col, a = 0, w = 0) => { c.strokeStyle = col; c.lineWidth = s * .07; c.lineCap = "round"; ci(c, x, y - s * .86, s * .13, null, col, s * .07); c.beginPath(); c.moveTo(x, y - s * .73); c.lineTo(x, y - s * .35); const sw = Math.sin(w) * s * .16; c.moveTo(x, y - s * .35); c.lineTo(x - s * .14 + sw, y); c.moveTo(x, y - s * .35); c.lineTo(x + s * .14 - sw, y); c.moveTo(x, y - s * .64); c.lineTo(x - s * .22, y - s * .64 + Math.sin(-a + .9) * s * .26); c.moveTo(x, y - s * .64); c.lineTo(x + s * .24 * Math.cos(a), y - s * .64 - Math.sin(a) * s * .26); c.stroke(); };
// 垫在背景上的示范标题
const BGT = (c, t, s, col) => { ga(c, E.o(sg(t, .5, 1.5))); tx(c, s || "这里放你的标题", W / 2, H / 2, 110, col || "#fff"); ga(c, 1); };
// 登记一个平面动效：F(编号, 名字, 场景, 风格, 说明, 秒数, 画法)
const F = (id, n, cat, st, d, dur, draw) => { FXS[id] = { id, n, cat, st, d, dur, draw, dim: "2D" }; };
// 登记一个立体动效：setup(T) 建场景并返回 update(t)；over 是叠在上面的平面字
const F3 = (id, n, cat, st, d, dur, setup, over) => { FXS[id] = { id, n, cat, st, d, dur, setup, draw: over, dim: "3D" }; };
