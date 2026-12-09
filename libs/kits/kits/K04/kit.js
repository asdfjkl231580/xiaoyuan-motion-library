// K04 手绘笔记：每个位置一个同名函数，写法见 docs/写一套新的.md
K.K04 = (() => {
  const INK = "#23263a", RED = "#e8452c", BLU = "#2b5fd9", YEL = "#f2b100", GRN = "#2aa25f";
  const P = (sc, d, col, w) => S("path", { class: "ink", d: d, stroke: col, "stroke-width": w || 8 }, sc._sv);
  const wr = (el, t, per) => { split(el).forEach((c, i) => { gsap.set(c, { clipPath: "inset(0 100% 0 0)" }); tl.to(c, { clipPath: "inset(0 0% 0 0)", duration: per * 1.2, ease: "none" }, t + i * per); }); return el; };
  const hl = (sc, x, y, w, h, t, rot) => { const e = T(sc, "hl", "", x, y, "width:" + w + "px;height:" + h + "px;transform:rotate(" + (rot || -1) + "deg)"); tl.from(e, { scaleX: 0, duration: 0.45, ease: "power2.out" }, t); return e; };
  const starD = (x, y, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832 - 1.5708, q = i % 2 ? r * 0.42 : r; d += (i ? " L" : "M") + (x + Math.cos(a) * q).toFixed(0) + " " + (y + Math.sin(a) * q).toFixed(0); } return d + " Z"; };
  return {
    bg(sc, g) { D("margin", sc); [150, 517, 884].forEach((y) => D("hole", sc).style.top = y + "px");
      const sv = SV(sc), f = S("filter", { id: "k4w" + g.i }, S("defs", {}, sv)); S("feTurbulence", { type: "fractalNoise", baseFrequency: 0.02, numOctaves: 2, seed: 3 + g.i }, f); S("feDisplacementMap", { in: "SourceGraphic", scale: 9 }, f);
      sc._sv = S("g", { filter: "url(#k4w" + g.i + ")" }, sv); sv.style.zIndex = 3;
      tl.to(sv, { x: 2.5, y: -1.5, rotation: 0.22, transformOrigin: "50% 50%", duration: 0.12, repeat: Math.floor(g.dur / 0.12), yoyo: true, ease: "steps(1)" }, 0); },
    hook(sc, g) { const tp = T(sc, "tape", "笔记 #1 · " + META.series, 300, 96, "transform:rotate(-5deg)"); tl.from(tp, { y: -160, rotation: -20, duration: 0.5, ease: "back.out(1.6)" }, 0.1);
      hl(sc, 372, 730, 1150, 86, 1.9); wr(T(sc, "mf", g.title, 420, 220, "font-size:300px;line-height:1.1;transform:rotate(-3deg)"), 0.35, 0.17);
      draw(P(sc, "M470 270 C760 160 1300 170 1450 300 C1560 410 1420 610 1000 630 C640 650 380 570 390 410 C400 300 560 220 880 210 C1100 205 1330 240 1480 320", RED, 9), 1.4, 0.8, "power1.inOut");
      const s = T(sc, "w", g.subtitle, 392, 718, "font-size:76px;transform:rotate(-1deg)"); split(s).forEach((c, i) => { c.style.opacity = 0; tl.set(c, { opacity: 1 }, 1.95 + i * 0.03); });
      draw(P(sc, "M1640 770 C1760 730 1790 590 1620 490", BLU), 2.4, 0.4); draw(P(sc, "M1668 470 L1612 486 L1640 538", BLU), 2.8, 0.15); draw(P(sc, starD(1640, 210, 90), YEL), 1.8, 0.5);
      draw(P(sc, "M300 560 C296 620 298 680 302 730", RED, 16), 2.2, 0.3); draw(P(sc, "M300 790 v8", RED, 22), 2.6, 0.1);
       },
    keyword(sc, g) { const t = T(sc, "w", g.html, 0, 380, "width:1920px;text-align:center;font-size:" + (g.html.length > 30 ? 74 : 104) + "px;line-height:150px;transform:rotate(-1deg)"), b = t.querySelector("b"), k = g.kt, h = document.createElement("i");
      b.appendChild(h); tl.from(t, { opacity: 0, y: 30, duration: 0.5 }, 0.3).from(h, { scaleX: 0, duration: 0.4, ease: "power2.out" }, k).to(b, { scale: 1.3, rotation: -3, duration: 0.3, ease: "back.out(3)" }, k);
      draw(P(sc, "M420 590 C700 560 1100 620 1500 580", RED, 9), 0.9, 0.5); draw(P(sc, "M470 624 C760 600 1080 650 1440 616", RED, 6), 1.2, 0.4);
      draw(P(sc, "M960 150 C900 150 880 210 910 250 C925 270 930 285 930 300 h60 C990 285 995 270 1010 250 C1040 210 1020 150 960 150 Z M935 318 h50 M942 336 h36", INK, 7), 0.4, 0.8);
      [[-70, -30], [0, -60], [70, -30]].forEach((v, i) => draw(P(sc, "M" + (960 + v[0] * 1.3) + " " + (190 + v[1] * 1.2) + " l" + v[0] * 0.5 + " " + v[1] * 0.5, YEL, 9), 1.1 + i * 0.08, 0.15));
      draw(P(sc, starD(330, 280, 46), YEL, 7), 1.3, 0.4); draw(P(sc, starD(1620, 720, 56), BLU, 7), 1.5, 0.4);
      tl.from(T(sc, "", "↑ 记住这个词！", 1180, 690, "font-size:46px;color:" + BLU + ";transform:rotate(-4deg);white-space:nowrap"), { opacity: 0, duration: 0.3 }, k + 0.3); },
    point(sc, g) { wr(T(sc, "w", g.heading, 320, 100, "font-size:110px;transform:rotate(-2deg)"), 0.2, 0.07); draw(P(sc, "M320 250 C460 228 620 262 760 240 S940 250 1000 236", RED, 9), 0.7, 0.4);
      draw(P(sc, "M1560 300 C1420 300 1340 410 1350 520 C1360 650 1460 720 1570 720 C1700 720 1790 630 1790 510 C1790 390 1700 300 1560 300 Z", INK, 8), 0.4, 0.8);
      draw(P(sc, "M1470 470 c-22 -22 -44 8 -22 26 c26 20 54 -18 28 -44 M1650 470 c-22 -22 -44 8 -22 26 c26 20 54 -18 28 -44", INK, 6), 1.0, 0.4); draw(P(sc, "M1480 610 q22 -30 44 0 t44 0 t44 0", INK, 7), 1.3, 0.3);
      ["?", "?", "?"].forEach((q, i) => tl.from(T(sc, "mf", q, 1450 + i * 120, 130 + (i % 2) * 40, "font-size:120px;color:" + RED + ";transform:rotate(" + (-14 + i * 14) + "deg)"), { opacity: 0, scale: 0, duration: 0.3, ease: "back.out(3)" }, 1.5 + i * 0.15));
      g.items.forEach((s, i) => { const y = 350 + i * 170, t = g.cues[i]; draw(P(sc, "M330 " + y + " h70 v70 h-70 Z", INK, 7), 0.5 + i * 0.1, 0.4);
        draw(P(sc, "M322 " + (y - 8) + " L410 " + (y + 80) + " M410 " + (y - 8) + " L322 " + (y + 80), RED, 10), t + 0.3, 0.25); wr(T(sc, "w", s, 450, y - 16, "font-size:68px;line-height:100px"), t, 0.04); }); },
    preview(sc, g) { wr(T(sc, "w", g.title, 320, 90, "font-size:96px;transform:rotate(-2deg)"), 0.2, 0.05); hl(sc, 836, 180, 330, 30, 0.9, -2);
      const road = P(sc, "M330 800 C520 800 560 640 760 640 S960 760 1140 640 S1330 400 1560 420", INK, 7); road.setAttribute("stroke-dasharray", "26 22"); tl.from(road, { opacity: 0, duration: 0.6 }, 0.4);
      const step = Math.min(0.6, (g.dur - 2) / 3), X = [[430, 790], [900, 690], [1480, 420]], C = [RED, BLU, GRN];
      g.chapters.forEach((n, i) => { const x = X[i][0], y = X[i][1], t = 0.9 + i * step; draw(P(sc, "M" + x + " " + y + " v-150 l110 36 l-110 40", C[i], 9), t, 0.4);
        tl.from(T(sc, "mf", String(i + 1), x + 26, y - 150, "font-size:54px;color:" + C[i]), { opacity: 0, duration: 0.2 }, t + 0.3); wr(T(sc, "w", n, x - 60, y + 26, "font-size:62px"), t + 0.25, 0.05); });
      draw(P(sc, starD(1700, 300, 60), YEL, 8), 0.9 + 3 * step, 0.4); },
    intro(sc, g) { draw(P(sc, "M560 250 C420 250 340 350 340 470 C340 600 440 690 560 690 C700 690 790 590 790 470 C790 350 700 250 560 250 Z", INK, 9), 0.2, 0.8);
      draw(P(sc, "M470 430 v40 M650 430 v40", INK, 12), 0.9, 0.2); draw(P(sc, "M450 550 C500 630 620 630 670 550", INK, 9), 1.1, 0.3); draw(P(sc, "M420 300 l-30 -70 M500 262 l-10 -80 M580 250 l10 -84 M660 268 l34 -74 M720 310 l52 -56", INK, 8), 0.7, 0.5);
      const hand = P(sc, "M800 560 C880 540 930 480 950 400 M950 400 l-40 -30 M950 400 l-6 -52 M950 400 l34 -40", INK, 9); draw(hand, 1.2, 0.4); tl.to(hand, { rotation: 10, svgOrigin: "800 560", duration: 0.25, repeat: 7, yoyo: true, ease: "sine.inOut" }, 1.6);
      draw(P(sc, "M450 700 C400 760 380 840 390 900 M670 700 C720 760 740 840 730 900", INK, 9), 1.0, 0.4);
      tl.from(T(sc, "w", g.greeting, 1050, 250, "font-size:60px;transform:rotate(-2deg)"), { opacity: 0, duration: 0.3 }, 0.5);
      wr(T(sc, "w", g.name, 1040, 310, "font-size:260px;line-height:1.2;transform:rotate(-3deg)"), 0.7, 0.3);
      draw(P(sc, "M1020 620 C1200 590 1420 640 1620 600", RED, 10), 1.3, 0.4); const t = g.st; hl(sc, 1030, 706, 780, 70, t); wr(T(sc, "w", g.slogan, 1046, 690, "font-size:54px;line-height:100px"), t, 0.04); },
    chapter(sc, g) { const C = [RED, BLU, GRN][g.n - 1]; wr(T(sc, "mf", "#" + g.n, 330, 240, "font-size:520px;line-height:1;color:" + C + ";transform:rotate(-6deg)"), 0.15, 0.25);
      draw(P(sc, "M300 520 C300 260 560 180 760 260 C940 340 960 620 760 760 C560 880 300 780 300 520 Z", INK, 9), 0.4, 0.7);
      const tp = T(sc, "tape", "第 " + g.n + " 章", 1040, 300, "font-size:54px;transform:rotate(4deg)"); tl.from(tp, { x: 300, rotation: 30, opacity: 0, duration: 0.4, ease: "back.out(1.6)" }, 0.5);
      wr(T(sc, "w", g.name, 1030, 420, "font-size:190px;line-height:1.2;transform:rotate(-2deg)"), 0.7, 0.1);
      draw(P(sc, "M1030 690 C1250 660 1500 710 1800 670", C, 12), 1.2, 0.3); draw(P(sc, "M1060 730 C1280 706 1500 748 1760 716", C, 7), 1.4, 0.3); draw(P(sc, starD(1720, 250, 70), YEL, 8), 1.1, 0.4); },
    flow(sc, g) { wr(T(sc, "w", g.title + " ↓", 320, 80, "font-size:110px;transform:rotate(-2deg)"), 0.15, 0.08); draw(P(sc, "M320 226 C420 206 520 242 620 220 S760 230 800 216", RED, 9), 0.6, 0.4);
      const cols = ["#ffe873", "#ffb3c7", "#a9dcff"], rot = [-5, 3, -2], xs = [330, 800, 1270];
      g.items.forEach((s, i) => { const t = g.cues[i], n = D("note", sc, '<span class="mf" style="display:block;font-size:110px;line-height:1.1;color:#23263a99">' + (i + 1) + "</span>" + s);
        n.style.cssText = "left:" + xs[i] + "px;top:340px;width:400px;height:400px;padding:44px 30px 0;font-size:62px;background:" + cols[i]; gsap.set(n, { rotation: rot[i] });
        tl.from(n, { scale: 1.7, opacity: 0, rotation: rot[i] * 4, y: -80, duration: 0.32, ease: "power3.in" }, t - 0.3).to(n, { scale: 0.96, duration: 0.06 }, t + 0.02).to(n, { scale: 1, duration: 0.2, ease: "back.out(3)" }, t + 0.08);
        draw(P(sc, "M" + (xs[i] + 250) + " 670 l44 50 l96 -130", RED, 14), t + 0.4, 0.3, "power2.out");
        if (i < 2) { draw(P(sc, "M" + (xs[i] + 415) + " 530 C" + (xs[i] + 430) + " 480 " + (xs[i] + 450) + " 480 " + (xs[i] + 462) + " 530", BLU), t + 0.6, 0.2); draw(P(sc, "M" + (xs[i] + 440) + " 514 L" + (xs[i] + 464) + " 536 L" + (xs[i] + 478) + " 506", BLU), t + 0.8, 0.1); } }); },
    shot(sc, g) { const o = shot(sc, g, 1100, 300, 130), t = g.zt; o.box.style.cssText += ";border:14px solid #fff;box-sizing:content-box;box-shadow:8px 16px 30px rgba(40,30,10,.3);transform:rotate(-1.5deg)";
      tl.from(o.box, { y: -900, rotation: -14, duration: 0.6, ease: "back.out(1.2)" }, 0.15);
      [[270, 110, -30], [1340, 96, 28]].forEach((p, i) => tl.from(T(sc, "", "", p[0], p[1], "width:150px;height:46px;background:#ffd9a0cc;transform:rotate(" + p[2] + "deg);z-index:2"), { opacity: 0, scale: 1.6, duration: 0.2 }, 0.75 + i * 0.1));
      zoom(o, t - 0.5, 1.0, "power2.inOut");
      const sv = S("svg", { width: o.rw + 120, height: o.rh + 100, style: "left:" + (o.x - 60) + "px;top:" + (o.y - 50) + "px;overflow:visible" }, o.inn), w = o.rw + 120, h = o.rh + 100;
      const ring = S("path", { class: "ink", d: "M" + w * 0.12 + " " + h * 0.5 + " C" + w * 0.1 + " " + h * 0.05 + " " + w * 0.9 + " " + h * 0.02 + " " + w * 0.92 + " " + h * 0.5 + " C" + w * 0.94 + " " + h * 0.98 + " " + w * 0.1 + " " + h * 1.0 + " " + w * 0.1 + " " + h * 0.45 + " C" + w * 0.12 + " " + h * 0.2 + " " + w * 0.4 + " " + h * 0.08 + " " + w * 0.7 + " " + h * 0.1, stroke: RED, "stroke-width": 7 }, sv);
      draw(ring, t + 0.3, 0.5, "power1.inOut");
      const n = D("note", sc, g.label); n.style.cssText = "left:1470px;top:300px;width:380px;padding:40px 26px;font-size:54px;background:#ffe873;transform:rotate(4deg);z-index:4"; tl.from(n, { scale: 1.7, opacity: 0, y: -80, duration: 0.3, ease: "power3.in" }, t + 0.1).to(n, { scale: 1, duration: 0.2, ease: "back.out(3)" }, t + 0.4);
      draw(P(sc, "M1560 660 C1560 760 1480 800 1400 790", BLU, 9), t + 0.6, 0.3); draw(P(sc, "M1440 760 L1396 790 L1436 826", BLU, 9), t + 0.9, 0.15); },
    mindmap(sc, g) { const cx = 1000, cy = 450, C = [RED, BLU, GRN, YEL], Q = [[470, 230], [1560, 230], [470, 680], [1560, 680]];
      draw(P(sc, "M820 450 C790 360 880 320 930 350 C960 290 1070 290 1090 350 C1160 320 1230 380 1190 450 C1240 520 1160 590 1090 560 C1060 610 950 610 920 560 C850 590 780 530 820 450 Z", INK, 9), 0.2, 0.9);
      tl.from(T(sc, "w", g.center, cx - 200, cy - 50, "width:400px;text-align:center;font-size:66px;line-height:100px"), { opacity: 0, scale: 0.5, duration: 0.3, ease: "back.out(2)" }, 0.8);
      g.items.forEach((s, i) => { const q = Q[i], t = g.cues[i], L = q[0] < cx, sx = L ? 800 : 1210, sy = cy + (q[1] < cy ? -60 : 60), ex = L ? q[0] + 250 : q[0] - 250;
        draw(P(sc, "M" + sx + " " + sy + " C" + (sx + ex) / 2 + " " + sy + " " + (sx + ex) / 2 + " " + q[1] + " " + ex + " " + q[1], C[i], 9), t - 0.4, 0.4);
        wr(T(sc, "w", s, q[0] - 250, q[1] - 56, "width:500px;text-align:center;font-size:58px;line-height:100px"), t, 0.04); draw(P(sc, "M" + (q[0] - 200) + " " + (q[1] + 46) + " q100 -18 200 0 t200 -4", C[i], 7), t + 0.3, 0.3); }); },
    number(sc, g) { const n = T(sc, "mf", "", 300, 170, "width:1100px;text-align:center;font-size:400px;line-height:1.1;transform:rotate(-3deg)"); count(n, g.value, 0.3, 1.6, (v) => Math.round(v) + g.suffix);
      tl.from(n, { opacity: 0, scale: 0.6, duration: 0.3, ease: "back.out(2)" }, 0.2); draw(P(sc, starD(1560, 330, 150), YEL, 12), 0.6, 0.7); draw(P(sc, "M1480 300 v30 M1640 300 v30 M1500 380 C1530 420 1590 420 1620 380", INK, 9), 1.3, 0.3);
      draw(P(sc, "M380 620 C640 590 1000 640 1320 600", RED, 12), 1.7, 0.4);
      for (let i = 0; i < 5; i++) draw(P(sc, i < 4 ? "M" + (1500 + i * 34) + " 560 v90" : "M1480 640 L1630 570", INK, 8), 1.0 + i * 0.12, 0.12);
      hl(sc, 560, 726, 800, 80, 1.9); wr(T(sc, "w", g.label, 580, 706, "font-size:76px;line-height:110px"), 1.9, 0.05); },
    recap(sc, g) { wr(T(sc, "w", g.done, 320, 90, "font-size:170px;transform:rotate(-3deg)"), 0.2, 0.1); draw(P(sc, "M320 310 C520 280 800 330 1060 290", RED, 12), 0.8, 0.4);
      [[1130, 120, 50, -40], [1190, 200, 70, 0], [1150, 290, 50, 40]].forEach((v, i) => draw(P(sc, "M" + v[0] + " " + v[1] + " l" + v[2] + " " + v[3], YEL, 10), 0.9 + i * 0.08, 0.15));
      g.chapters.forEach((n, i) => { const y = 420 + i * 150, t = 1.0 + i * 0.45; draw(P(sc, "M340 " + y + " h80 v80 h-80 Z", INK, 8), 0.5 + i * 0.1, 0.4); draw(P(sc, "M350 " + (y + 36) + " l36 44 l80 -110", GRN, 14), t + 0.25, 0.3, "power2.out"); wr(T(sc, "w", n, 480, y - 16, "font-size:80px;line-height:110px"), t, 0.05); });
      draw(P(sc, "M1400 600 C1400 450 1560 400 1660 470 C1770 550 1760 730 1630 780 C1500 830 1400 740 1400 600 Z", RED, 10), 2.2, 0.5); tl.from(T(sc, "mf", "A+", 1450, 500, "font-size:190px;color:" + RED + ";transform:rotate(-12deg)"), { opacity: 0, scale: 2, duration: 0.25, ease: "power3.in" }, 2.6); },
    follow(sc, g) { const t = g.ft; wr(T(sc, "w", g.line, 320, 130, "font-size:110px;transform:rotate(-2deg)"), 0.3, 0.05); draw(P(sc, "M320 290 C620 260 1100 310 1560 270", BLU, 9), 1.0, 0.5);
      const f = hl(sc, 620, 460, 700, 220, t, -2); f.style.borderRadius = "60px 30px 50px 24px"; draw(P(sc, "M620 490 C620 450 660 440 700 444 L1250 440 C1310 440 1330 470 1326 520 L1320 630 C1320 680 1290 692 1240 690 L690 694 C640 694 618 670 620 620 Z", INK, 10), 0.8, 0.8);
      const a = T(sc, "w", g.button, 620, 500, "width:700px;text-align:center;font-size:110px;line-height:140px;transform:rotate(-2deg);z-index:4"), b = T(sc, "w", g.done, 620, 500, "width:700px;text-align:center;font-size:110px;line-height:140px;transform:rotate(-2deg);z-index:4");
      gsap.set(b, { opacity: 0 }); tl.from(a, { opacity: 0, duration: 0.3 }, 1.4).set(a, { opacity: 0 }, t).set(b, { opacity: 1 }, t).from(b, { scale: 1.5, duration: 0.3, ease: "back.out(3)" }, t);
      draw(P(sc, "M1560 380 C1500 440 1440 470 1370 500", RED, 9), 1.8, 0.3); draw(P(sc, "M1420 450 L1366 502 L1436 520", RED, 9), 2.1, 0.15); tl.from(T(sc, "", "点这里！", 1500, 300, "font-size:54px;color:" + RED + ";transform:rotate(8deg);white-space:nowrap"), { opacity: 0, duration: 0.2 }, 2.2);
      [[520, 430], [1400, 700], [470, 660]].forEach((p, i) => draw(P(sc, "M" + p[0] + " " + p[1] + " c-30 -50 -100 -10 -60 40 l60 60 l60 -60 c40 -50 -30 -90 -60 -40 Z", RED, 8), t + 0.15 + i * 0.12, 0.35)); },
    nav(sc, g) { const C = ["#ffb3c7", "#a9dcff", "#b9ecc4"][g.ch - 1], e = T(sc, "tape", "第 " + g.ch + " 章 · " + g.chapters[g.ch - 1], 1480, 34, "background:" + C + ";transform:rotate(3deg);font-size:34px;z-index:5"); tl.from(e, { y: -120, rotation: 20, duration: 0.4, ease: "back.out(1.6)" }, 0.5); },
    sub(el, s, e) { tl.fromTo(el, { autoAlpha: 0, clipPath: "inset(0 100% 0 0)" }, { autoAlpha: 1, clipPath: "inset(0 0% 0 0)", duration: 0.3, ease: "none" }, s).set(el, { autoAlpha: 0 }, e); },
    trans(sc, t, g) { gsap.set(sc, { y: 1100, rotation: 4, transformOrigin: "0 0" }); tl.to(sc, { y: 0, rotation: 0, duration: 0.65, ease: "power3.inOut" }, t); }
  };
})();
