// K02 彩窗玻璃：每个位置一个同名函数，写法见 docs/写一套新的.md
K.K02 = (() => {
  const PAL = { gold: ["#fff3b0", "#ffd24a", "#f5a623", "#e8890c"], rose: ["#ff8fb1", "#ff3d6e", "#c2185b", "#7a0f3a"], blue: ["#8fd3ff", "#2f8fff", "#1b4fd0", "#102a7a"], green: ["#9ff0b0", "#2fbf71", "#127a45", "#0a4a2c"], violet: ["#d0a8ff", "#8a4dff", "#5a22c8", "#2e1070"], grey: ["#6b6570", "#4a4550", "#35303a", "#262229"] };
  const FAM = ["rose", "gold", "blue"]; let uid = 0;
  // 一块彩窗：把外框范围切成抖动的小三角，再按 clip 的形状裁出来
  const glass = (svg, clip, x, y, w, h, cols, rows, pick, glow) => { const id = "k2c" + (uid++), g = S("g", {}, svg), cp = S("clipPath", { id: id }, g); S("path", { d: clip, "clip-rule": "evenodd" }, cp);
    const gg = glow === false ? null : S("g", { "clip-path": "url(#" + id + ")", style: "filter: blur(40px)", opacity: 0.7 }, g), inner = S("g", { "clip-path": "url(#" + id + ")" }, g), P = [], cells = [];
    for (let r = 0; r <= rows; r++) { P.push([]); for (let c = 0; c <= cols; c++) { const ed = c === 0 || c === cols || r === 0 || r === rows; P[r].push([x + c / cols * w + (ed ? 0 : (rnd(uid * 31 + r * 17 + c) - 0.5) * w / cols * 0.7), y + r / rows * h + (ed ? 0 : (rnd(uid * 57 + r * 13 + c * 7) - 0.5) * h / rows * 0.7)]); } }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const q = [P[r][c], P[r][c + 1], P[r + 1][c + 1], P[r + 1][c]], mx = (q[0][0] + q[2][0]) / 2, my = (q[0][1] + q[2][1]) / 2;
      ((r + c) % 2 ? [[q[0], q[1], q[2]], [q[0], q[2], q[3]]] : [[q[0], q[1], q[3]], [q[1], q[2], q[3]]]).forEach((t, k) => { const col = pick(mx, my, r * cols + c + k * 91), pts = t.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" "), els = [S("polygon", { points: pts, fill: col, stroke: "#07040a", "stroke-width": 7, "stroke-linejoin": "round" }, inner)];
        if (gg) els.push(S("polygon", { points: pts, fill: col }, gg)); gsap.set(els, { opacity: 0.05 }); cells.push({ e: els, mx: mx, my: my }); }); }
    S("path", { d: clip, fill: "none", stroke: "#1a1210", "stroke-width": 20 }, g); S("path", { d: clip, fill: "none", stroke: "#3b2c1d", "stroke-width": 4 }, g);
    return { g: g, cells: cells }; };
  const lit = (w, fn, d) => w.cells.forEach((c, i) => tl.to(c.e, { opacity: 1, duration: d || 0.45, ease: "power2.out" }, fn(c, i)));
  const arch = (x, y, w, h) => "M" + x + " " + (y + h) + " L" + x + " " + (y + w / 2) + " A" + w / 2 + " " + w / 2 + " 0 0 1 " + (x + w) + " " + (y + w / 2) + " L" + (x + w) + " " + (y + h) + " Z";
  const circ = (cx, cy, r) => "M" + (cx - r) + " " + cy + " A" + r + " " + r + " 0 1 0 " + (cx + r) + " " + cy + " A" + r + " " + r + " 0 1 0 " + (cx - r) + " " + cy + " Z";
  const loz = (cx, cy, w, h) => "M" + cx + " " + (cy - h) + " L" + (cx + w) + " " + cy + " L" + cx + " " + (cy + h) + " L" + (cx - w) + " " + cy + " Z";
  const fam = (f, i) => PAL[f][Math.floor(rnd(i) * 4)];
  const rose = (cx, cy, r) => (mx, my, i) => { const d = Math.hypot(mx - cx, my - cy) / r, k = Math.floor(rnd(i) * 4); return d < 0.25 ? PAL.gold[k % 2] : d < 0.55 ? PAL.rose[k] : d < 0.8 ? PAL.gold[1 + k % 3] : (k % 2 ? PAL.blue[k] : PAL.violet[k]); };
  return {
    bg(sc, g) { D("wall", sc); },
    hook(sc, g) { const sv = SV(sc), ox = 1390, oy = 450, df = S("defs", {}, sv), lg = S("linearGradient", { id: "k2beam" + g.i, x1: 1, y1: 0, x2: 0, y2: 1 }, df);
      S("stop", { offset: 0, "stop-color": "#ffd98a", "stop-opacity": 0.5 }, lg); S("stop", { offset: 1, "stop-color": "#ffd98a", "stop-opacity": 0 }, lg);
      const beam = S("polygon", { points: "1090,500 1690,500 1500,1080 300,1080", fill: "url(#k2beam" + g.i + ")", opacity: 0 }, sv);
      const W = glass(sv, arch(1090, 80, 600, 830), 1090, 80, 600, 830, 8, 11, (mx, my, i) => { const d = Math.hypot(mx - ox, my - oy), k = Math.floor(rnd(i) * 4); return d < 95 ? PAL.gold[k % 2] : d < 205 ? PAL.rose[k] : d < 300 ? PAL.gold[1 + k % 3] : my > 740 ? PAL.green[k] : (k % 2 ? PAL.blue[k] : PAL.violet[k]); });
      lit(W, (c) => 0.4 + Math.hypot(c.mx - ox, c.my - oy) / 520 * 1.3 + rnd(c.mx) * 0.12, 0.5); tl.to(beam, { opacity: 1, duration: 1.2 }, 1.4);
      const dots = T(sc, "", "", 160, 130, "display:flex;gap:14px"); ["#ff3d6e", "#f5a623", "#ffd24a", "#2fbf71", "#2f8fff", "#8a4dff", "#fff"].forEach((c) => D("", dots).style.cssText = "width:12px;height:12px;border-radius:50%;background:" + c);
      tl.from(dots.children, { opacity: 0, scale: 0, duration: 0.3, stagger: 0.06 }, 0.2);
      const rom = T(sc, "rom", "I", 150, 220, "font-size:190px;line-height:1;color:#5a5148"); tl.from(rom, { opacity: 0, duration: 0.8 }, 0.3).to(rom, { opacity: 0.35, duration: 0.6 }, 1.1);
      tl.from(T(sc, "h", g.title, 150, 400, "font-size:190px;line-height:1.1"), { opacity: 0, y: 40, duration: 0.9, ease: "power3.out" }, 1.0);
      tl.from(T(sc, "lat", "IGNORANTIA · MMXXVI", 158, 625, "font-size:28px"), { opacity: 0, duration: 0.5 }, 1.5);
      const r = T(sc, "rule", "", 158, 682, "width:620px"); tl.from(r, { scaleX: 0, duration: 0.6, ease: "power2.out" }, 1.6);
      tl.from(T(sc, "", "“" + g.subtitle + "”", 156, 712, "font-size:46px;font-weight:700;white-space:nowrap"), { opacity: 0, y: 16, duration: 0.6 }, 1.9); },
    keyword(sc, g) { const sv = SV(sc), cx = 960, cy = 330, W = glass(sv, circ(cx, cy, 250), cx - 250, cy - 250, 500, 500, 8, 8, rose(cx, cy, 250));
      lit(W, (c) => 0.2 + Math.hypot(c.mx - cx, c.my - cy) / 250 * 0.9 + rnd(c.my) * 0.1); gsap.set(W.g, { svgOrigin: cx + " " + cy }); tl.to(W.g, { rotation: 4 * g.dur, duration: g.dur, ease: "none" }, 0);
      const t = T(sc, "h cen", g.html, 0, 650, "font-size:70px;line-height:100px"), b = t.querySelector("b"), k = g.kt;
      tl.from(t, { opacity: 0, y: 30, duration: 0.7, ease: "power3.out" }, 0.6).to(b, { scale: 1.4, duration: 0.3, ease: "back.out(3)" }, k).to(b, { scale: 1.15, duration: 0.5 }, k + 0.3);
      tl.from(T(sc, "rule", "", 660, 780, "width:600px;transform-origin:50% 50%"), { scaleX: 0, duration: 0.7 }, 0.9);
      tl.from(T(sc, "lat cen", "ROSA · VERBUM", 0, 800, "font-size:26px"), { opacity: 0, duration: 0.5 }, 1.1); },
    point(sc, g) { const sv = SV(sc), W = glass(sv, arch(1330, 110, 400, 780), 1330, 110, 400, 780, 5, 10, (mx, my, i) => (my < 420 ? fam("violet", i) : fam("blue", i)));
      lit(W, (c) => 0.3 + (890 - c.my) / 780 * 1.0 + rnd(c.mx) * 0.1);
      tl.from(T(sc, "rom", "?", 1330, 330, "width:400px;text-align:center;font-size:330px;line-height:1;color:#060308;text-shadow:0 0 30px #fff8"), { opacity: 0, duration: 0.8 }, 1.2);
      tl.from(T(sc, "h", g.heading, 150, 130, "font-size:100px"), { opacity: 0, y: 30, duration: 0.7, ease: "power3.out" }, 0.2);
      tl.from(T(sc, "rule", "", 156, 276, "width:700px"), { scaleX: 0, duration: 0.6 }, 0.5);
      g.items.forEach((s, i) => { const y = 360 + i * 160, t = g.cues[i], L = glass(sv, loz(200, y + 45, 44, 60), 156, y - 15, 88, 120, 2, 3, (mx, my, n) => fam(FAM[i], n + i * 9));
        tl.from(L.g, { opacity: 0, duration: 0.3 }, 0.5 + i * 0.1); lit(L, (c) => t + rnd(c.my) * 0.25, 0.3);
        tl.from(T(sc, "", s, 290, y, "font-size:62px;font-weight:900;line-height:90px;white-space:nowrap"), { opacity: 0, x: 30, duration: 0.5, ease: "power3.out" }, t + 0.1); }); },
    preview(sc, g) { const sv = SV(sc), cx = 960, cy = 800, r = 470, fan = "M" + (cx - r) + " " + cy + " A" + r + " " + r + " 0 0 1 " + (cx + r) + " " + cy + " Z";
      const sec = (mx, my) => Math.min(2, Math.floor((Math.PI - Math.atan2(cy - my, mx - cx)) / Math.PI * 3));
      const W = glass(sv, fan, cx - r, cy - r, r * 2, r, 14, 7, (mx, my, i) => Math.hypot(mx - cx, my - cy) < 110 ? "#fff6d0" : fam(FAM[sec(mx, my)], i));
      const step = Math.min(0.7, (g.dur - 2) / 3);
      lit(W, (c) => 1.0 + sec(c.mx, c.my) * step + rnd(c.mx) * 0.3);
      for (let i = 1; i < 3; i++) { const a = Math.PI - i * Math.PI / 3; S("line", { x1: cx, y1: cy, x2: cx + Math.cos(a) * r, y2: cy - Math.sin(a) * r, stroke: "#1a1210", "stroke-width": 18 }, sv); }
      tl.from(T(sc, "h cen", g.title, 0, 90, "font-size:88px"), { opacity: 0, y: 30, duration: 0.7, ease: "power3.out" }, 0.2);
      tl.from(T(sc, "lat cen", "TRIA · DISCENDA", 0, 214, "font-size:26px"), { opacity: 0, duration: 0.5 }, 0.5);
      g.chapters.forEach((n, i) => { const a = Math.PI - (i + 0.5) * Math.PI / 3, x = cx + Math.cos(a) * 300, y = cy - Math.sin(a) * 300, e = T(sc, "", '<span class="rom" style="font-size:44px;color:#fff;display:block">' + ["I", "II", "III"][i] + "</span>" + n, x - 160, y - 70, "width:320px;text-align:center;font-size:50px;font-weight:900;color:#fff;text-shadow:0 2px 0 #000,0 0 14px #000,0 0 14px #000");
        tl.from(e, { opacity: 0, scale: 0.7, duration: 0.5, ease: "back.out(2)" }, 1.3 + i * step); }); },
    intro(sc, g) { const sv = SV(sc), cx = 500, cy = 470, W = glass(sv, circ(cx, cy, 270), cx - 270, cy - 270, 540, 540, 8, 8, (mx, my, i) => Math.hypot(mx - cx, my - cy) < 190 ? fam("gold", i) : fam("blue", i));
      lit(W, (c) => 0.2 + Math.hypot(c.mx - cx, c.my - cy) / 270 * 0.8 + rnd(c.my) * 0.1);
      const cp = S("clipPath", { id: "k2b" + g.i }, sv); S("path", { d: circ(cx, cy, 262) }, cp);
      const bust = S("g", { "clip-path": "url(#k2b" + g.i + ")" }, sv); S("circle", { cx: cx, cy: 420, r: 86, fill: "#0b0709" }, bust); S("path", { d: "M300 760 C320 540 680 540 700 760 Z", fill: "#0b0709" }, bust);
      tl.from(bust, { opacity: 0, y: 40, duration: 0.7 }, 0.8);
      tl.from(T(sc, "", g.greeting, 880, 300, "font-size:52px;color:#c9b891"), { opacity: 0, duration: 0.5 }, 0.4);
      tl.from(T(sc, "h", g.name, 870, 350, "font-size:210px;line-height:1.15;color:#ffd24a"), { opacity: 0, y: 50, duration: 0.8, ease: "power3.out" }, 0.7);
      tl.from(T(sc, "rule", "", 884, 630, "width:560px"), { scaleX: 0, duration: 0.6 }, 1.1);
      tl.from(T(sc, "", g.slogan, 882, 662, "font-size:50px;font-weight:700;white-space:nowrap"), { opacity: 0, y: 16, duration: 0.6 }, g.st); },
    chapter(sc, g) { const sv = SV(sc), f = FAM[g.n - 1], W = glass(sv, "M0 0 H1920 V1080 H0 Z", 0, 0, 1920, 1080, 16, 9, (mx, my, i) => fam(rnd(i + 3) < 0.12 ? "gold" : f, i), false);
      lit(W, (c) => c.mx / 1920 * 0.7 + rnd(c.my) * 0.15, 0.35);
      const band = T(sc, "", "", 0, 330, "width:1920px;height:420px;background:#060308;border-top:10px solid #1a1210;border-bottom:10px solid #1a1210;box-shadow:0 0 80px #000"); tl.from(band, { scaleY: 0, duration: 0.5, ease: "power3.out" }, 0.2);
      tl.from(T(sc, "rom", ["I", "II", "III"][g.n - 1], 220, 360, "width:360px;text-align:center;font-size:330px;line-height:360px;color:" + PAL[f][1]), { opacity: 0, x: -60, duration: 0.6, ease: "power3.out" }, 0.45);
      tl.from(T(sc, "lat", "CAPITULUM · 第 " + g.n + " 章", 660, 400, "font-size:30px"), { opacity: 0, duration: 0.5 }, 0.6);
      tl.from(T(sc, "h", g.name, 650, 450, "font-size:170px;line-height:1.2"), { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }, 0.65); },
    flow(sc, g) { const sv = SV(sc); tl.from(T(sc, "h cen", g.title, 0, 60, "font-size:64px;letter-spacing:.3em"), { opacity: 0, scaleX: 1.6, duration: 0.8, ease: "power2.out" }, 0.15);
      [480, 960, 1440].forEach((x, i) => { const t = g.cues[i], W = glass(sv, arch(x - 150, 250, 300, 520), x - 150, 250, 300, 520, 5, 8, (mx, my, n) => Math.hypot(mx - x, my - 440) < 70 ? "#fff6d0" : fam(FAM[i], n + i * 50));
        tl.from(W.g, { opacity: 0, duration: 0.4 }, 0.2); lit(W, (c) => t + (770 - c.my) / 520 * 0.6 + rnd(c.mx + i) * 0.1);
        const r = T(sc, "rom", ["I", "II", "III"][i], x - 200, 158, "width:400px;text-align:center;font-size:66px"); tl.from(r, { opacity: 0, duration: 0.4 }, 0.3 + i * 0.1).to(r, { color: "#fff", duration: 0.3 }, t + 0.2);
        tl.from(T(sc, "", g.items[i], x - 200, 800, "width:400px;text-align:center;font-size:58px;font-weight:900"), { opacity: 0, y: 20, duration: 0.5 }, t + 0.4); }); },
    shot(sc, g) { const sv = SV(sc), o = shot(sc, g, 1180, 110, 130), f = FAM[(g.ch || 1) - 1];
      sv.style.zIndex = 2; const fr = "M90 110 H1310 V" + (150 + o.h) + " H90 Z M110 130 V" + (130 + o.h) + " H1290 V130 Z";
      const W = glass(sv, fr, 90, 110, 1220, o.h + 40, 30, 18, (mx, my, i) => fam(rnd(i) < 0.2 ? "gold" : f, i), false); lit(W, (c, i) => 0.2 + ((c.mx + c.my) / 2100) * 0.8, 0.3);
      tl.from(o.box, { opacity: 0, duration: 0.7 }, 0.3);
      const hl = D("hl", o.inn); hl.style.cssText = "left:" + (o.x - 8) + "px;top:" + (o.y - 8) + "px;width:" + (o.rw + 16) + "px;height:" + (o.rh + 16) + "px";
      const t = g.zt; zoom(o, t - 0.5, 1.0, "power2.inOut");
      tl.from(hl, { opacity: 0, scale: 1.6, duration: 0.5, ease: "power3.out" }, t + 0.2);
      const W2 = glass(sv, loz(1610, 300, 130, 170), 1480, 130, 260, 340, 4, 6, (mx, my, i) => Math.hypot(mx - 1610, my - 300) < 60 ? "#fff6d0" : fam("gold", i)); lit(W2, (c) => t + Math.hypot(c.mx - 1610, c.my - 300) / 170 * 0.6);
      tl.from(T(sc, "h", g.label, 1390, 520, "width:440px;white-space:normal;text-wrap:balance;text-align:center;font-size:54px;line-height:1.4"), { opacity: 0, y: 20, duration: 0.6 }, t + 0.3);
      tl.from(T(sc, "rule", "", 1460, 500, "width:300px"), { scaleX: 0, duration: 0.5 }, t + 0.2); },
    mindmap(sc, g) { const sv = SV(sc), cx = 960, cy = 450, P = [[380, 260], [1540, 260], [380, 640], [1540, 640]], F = ["rose", "gold", "blue", "green"];
      const ln = g.items.map((s, i) => S("line", { x1: cx, y1: cy, x2: P[i][0], y2: P[i][1], stroke: "#3b2c1d", "stroke-width": 8 }, sv));
      const W = glass(sv, circ(cx, cy, 170), cx - 170, cy - 170, 340, 340, 6, 6, rose(cx, cy, 170)); lit(W, (c) => 0.2 + Math.hypot(c.mx - cx, c.my - cy) / 170 * 0.6);
      tl.from(T(sc, "", g.center, cx - 170, cy - 40, "width:340px;text-align:center;font-size:54px;font-weight:900;line-height:80px;color:#fff;text-shadow:0 2px 0 #000,0 0 16px #000,0 0 16px #000"), { opacity: 0, scale: 0.6, duration: 0.5 }, 0.7);
      g.items.forEach((s, i) => { const p = P[i], t = g.cues[i], w = glass(sv, circ(p[0], p[1], 84), p[0] - 84, p[1] - 84, 168, 168, 3, 3, (mx, my, n) => fam(F[i], n + i * 7));
        draw(ln[i], t - 0.4, 0.5); tl.from(w.g, { opacity: 0, scale: 0.5, svgOrigin: p[0] + " " + p[1], duration: 0.4, ease: "back.out(2)" }, t - 0.1); lit(w, (c) => t + rnd(c.mx) * 0.3, 0.3);
        tl.from(T(sc, "", s, p[0] - 280, p[1] + 100, "width:560px;text-align:center;font-size:52px;font-weight:900"), { opacity: 0, y: 20, duration: 0.5 }, t + 0.15); }); },
    number(sc, g) { const sv = SV(sc), cx = 960, cy = 430, r = 340, ring = circ(cx, cy, r) + " " + circ(cx, cy, 215);
      const W = glass(sv, ring, cx - r, cy - r, r * 2, r * 2, 12, 12, (mx, my, i) => fam(["gold", "rose", "gold", "violet"][Math.floor(((Math.atan2(my - cy, mx - cx) + Math.PI) / 6.2832) * 4) % 4], i));
      lit(W, (c) => 0.4 + ((Math.atan2(c.mx - cx, cy - c.my) + 6.2832) % 6.2832) / 6.2832 * 1.6, 0.3);
      const n = T(sc, "rom cen", "", 0, cy - 90, "font-size:130px;line-height:180px;color:#ffd24a;text-shadow:0 0 30px #f5a623"); count(n, g.value, 0.4, 1.7, (v) => g.prefix + Math.round(v) + g.suffix);
      tl.from(n, { opacity: 0, duration: 0.5 }, 0.3);
      tl.from(T(sc, "h cen", g.label, 0, 800, "font-size:62px"), { opacity: 0, y: 20, duration: 0.6 }, 1.3); },
    recap(sc, g) { const sv = SV(sc); tl.from(T(sc, "h cen", g.done, 0, 100, "font-size:130px"), { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }, 0.2);
      g.chapters.forEach((n, i) => { const x = 480 + i * 480, t = 0.9 + i * 0.5, W = glass(sv, loz(x, 520, 130, 190), x - 130, 330, 260, 380, 4, 6, (mx, my, k) => Math.hypot(mx - x, my - 520) < 60 ? "#fff6d0" : fam(FAM[i], k + i * 11));
        tl.from(W.g, { opacity: 0, y: -60, duration: 0.5, ease: "bounce.out" }, 0.4 + i * 0.12); lit(W, (c) => t + Math.hypot(c.mx - x, c.my - 520) / 190 * 0.4, 0.3);
        const ck = S("path", { d: "M" + (x - 34) + " 522 L" + (x - 8) + " 550 L" + (x + 40) + " 490", fill: "none", stroke: "#060308", "stroke-width": 14, "stroke-linecap": "round", "stroke-linejoin": "round" }, sv); draw(ck, t + 0.4, 0.3);
        tl.from(T(sc, "", n, x - 220, 740, "width:440px;text-align:center;font-size:58px;font-weight:900"), { opacity: 0, y: 20, duration: 0.5 }, t + 0.3); }); },
    follow(sc, g) { const sv = SV(sc), t = g.ft, bx = 610, by = 470, bw = 700, bh = 220, rr = "M" + (bx + 110) + " " + by + " H" + (bx + bw - 110) + " A110 110 0 0 1 " + (bx + bw - 110) + " " + (by + bh) + " H" + (bx + 110) + " A110 110 0 0 1 " + (bx + 110) + " " + by + " Z";
      tl.from(T(sc, "h cen", g.line, 0, 180, "font-size:92px"), { opacity: 0, y: 30, duration: 0.7, ease: "power3.out" }, 0.3);
      const W0 = glass(sv, rr, bx, by, bw, bh, 10, 4, (mx, my, i) => fam("grey", i), false), W1 = glass(sv, rr, bx, by, bw, bh, 10, 4, (mx, my, i) => fam(rnd(i) < 0.5 ? "gold" : "rose", i));
      tl.from(W0.g, { opacity: 0, scale: 0.8, svgOrigin: "960 580", duration: 0.5, ease: "back.out(2)" }, 0.7); lit(W0, () => 0.8, 0.3); lit(W1, (c) => t + Math.hypot(c.mx - 960, c.my - 580) / 360 * 0.35, 0.25);
      tl.to([W0.g, W1.g], { scale: 1.08, svgOrigin: "960 580", duration: 0.15 }, t).to([W0.g, W1.g], { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)" }, t + 0.15);
      tl.from(T(sc, "", "", 740, 520, "width:440px;height:120px;border-radius:60px;background:#060308;border:5px solid #3b2c1d"), { opacity: 0, scale: 0.6, duration: 0.4, ease: "back.out(2)" }, 0.9);
      const st = "font-size:76px;font-weight:900;line-height:100px;color:#fff", a = T(sc, "cen", g.button, 0, 530, st), b = T(sc, "cen", g.done, 0, 530, st);
      gsap.set(b, { opacity: 0 }); tl.from(a, { opacity: 0, duration: 0.4 }, 1.0).set(a, { opacity: 0 }, t).set(b, { opacity: 1 }, t); },
    nav(sc, g) { const w = T(sc, "", "", 1500, 50, "width:340px;display:flex;justify-content:flex-end;align-items:center;gap:14px;font-size:28px;font-weight:700;z-index:5");
      g.chapters.forEach((n, i) => { const on = i + 1 === g.ch; D("", w).style.cssText = "width:" + (on ? 20 : 12) + "px;height:" + (on ? 20 : 12) + "px;border-radius:50%;background:" + PAL[FAM[i]][1] + ";opacity:" + (on ? 1 : 0.35) + (on ? ";box-shadow:0 0 16px " + PAL[FAM[i]][1] : ""); if (on) D("", w, n); });
      tl.from(w, { opacity: 0, duration: 0.5 }, 0.3); },
    sub(el, s, e) { tl.fromTo(el, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.2 }, s).set(el, { autoAlpha: 0 }, e); },
    trans(sc, t, g) { const sv = S("svg", { width: 1920, height: 1080, viewBox: "0 0 1920 1080", class: "ov", style: "left:0;top:0;overflow:visible" }, R), cols = 8, rows = 5, P = [];
      for (let r = 0; r <= rows; r++) { P.push([]); for (let c = 0; c <= cols; c++) P[r].push([c / cols * 1920 + (c % cols ? (rnd(g.i * 7 + r * 9 + c) - 0.5) * 150 : 0), r / rows * 1080 + (r % rows ? (rnd(g.i * 5 + r * 3 + c * 11) - 0.5) * 130 : 0)]); }
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const q = [P[r][c], P[r][c + 1], P[r + 1][c + 1], P[r + 1][c]];
        [[q[0], q[1], q[2]], [q[0], q[2], q[3]]].forEach((tr, k) => { const i = r * cols * 2 + c * 2 + k, mx = (tr[0][0] + tr[1][0] + tr[2][0]) / 3, my = (tr[0][1] + tr[1][1] + tr[2][1]) / 3, a = Math.atan2(my - 540, mx - 960);
          const e = S("polygon", { points: tr.map((p) => p[0].toFixed(0) + "," + p[1].toFixed(0)).join(" "), fill: fam(["rose", "gold", "blue", "violet", "green"][Math.floor(rnd(i + g.i) * 5)], i), stroke: "#07040a", "stroke-width": 8, "stroke-linejoin": "round" }, sv);
          gsap.set(e, { opacity: 0, transformOrigin: "50% 50%" });
          tl.to(e, { opacity: 1, duration: 0.12 }, t - 0.32 + Math.hypot(mx - 960, my - 540) / 1100 * 0.22).to(e, { x: Math.cos(a) * (500 + rnd(i) * 800), y: Math.sin(a) * (400 + rnd(i) * 500) + 250, rotation: (rnd(i + 5) - 0.5) * 400, opacity: 0, duration: 0.7, ease: "power2.in" }, t + 0.02 + rnd(i + 9) * 0.12); }); } }
  };
})();
