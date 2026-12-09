// K05 纸张拼贴：每个位置一个同名函数，写法见 docs/写一套新的.md
K.K05 = (() => {
  const ST = "steps(5)", RED = "#e63946", NAVY = "#1d3557", YEL = "#f1c40f", TEAL = "#2a9d8f", WH = "#f7f2e6", BK = "#111";
  const F = [["Anton", RED, WH], ["Playfair Display", BK, YEL], ["Space Mono", YEL, BK], ["Archivo Black", NAVY, WH], ["EB Garamond", TEAL, BK], ["Inter", BK, RED]];
  const torn = (seed, amp, n) => { const p = []; n = n || 14; for (let i = 0; i <= n; i++) p.push([i / n * 100, rnd(seed + i) * amp]); for (let i = 0; i <= n; i++) p.push([100 - rnd(seed + 40 + i) * amp * 0.6, i / n * 100]); for (let i = n; i >= 0; i--) p.push([i / n * 100, 100 - rnd(seed + 80 + i) * amp]); for (let i = n; i >= 0; i--) p.push([rnd(seed + 120 + i) * amp * 0.6, i / n * 100]); return "polygon(" + p.map((q) => q[0].toFixed(1) + "% " + q[1].toFixed(1) + "%").join(",") + ")"; };
  // 一张纸：外层带投影，里层撕边
  const pp = (sc, x, y, w, h, bg, html, css, seed, amp, n) => { const wr = D("sh", sc), e = D("pp", wr, html || ""); e.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;background:" + bg + ";clip-path:" + torn(seed || x + y, amp == null ? 5 : amp, n) + ";" + (css || ""); gsap.set(wr, { transformOrigin: (x + w / 2) + "px " + (y + h / 2) + "px" }); wr.e = e; return wr; };
  const fly = (wr, t, from, rot) => { gsap.set(wr, { rotation: rot || 0 }); tl.from(wr, Object.assign({ rotation: (rot || 3) * 5, duration: 0.42, ease: ST }, from), t); return wr; };
  // 剪报字：每个字一张小纸
  const ransom = (sc, text, x, y, size, t, gap, seed) => { const cw = (c, i, s) => s * (/[一-龥]/.test(c) ? 1.08 : 0.74) + (i % 3) * s * 0.08 + s * 0.09, tw = (s) => Array.from(text).reduce((a, c, i) => a + cw(c, i, s), 0);
    if (x == null) { if (tw(size) > 1700) size = size * 1700 / tw(size); x = 960 - tw(size) / 2; } else if (x + tw(size) > 1840) size = size * (1840 - x) / tw(size);  // x 传 null 就居中；太宽就缩
    let cx = x; return Array.from(text).map((c, i) => { const f = F[(i + (seed || 0)) % 6], w = size * (/[一-龥]/.test(c) ? 1.08 : 0.74) + (i % 3) * size * 0.08, wr = pp(sc, cx, y + (i % 2) * size * 0.14, w, size * 1.3, f[1], c, "font-family:'" + f[0] + "','Noto Serif SC';color:" + f[2] + ";font-size:" + size + "px;line-height:1;font-weight:" + (i % 2 ? 400 : 900), 30 + i * 7 + (seed || 0), 6, 8);
    fly(wr, t + i * (gap || 0.16), { y: -900 }, (rnd(i + 3 + (seed || 0)) - 0.5) * 16); cx += w + size * 0.09; return wr; }); };
  const half = (sc, x, y, d, col, t, dur) => { const wr = D("sh", sc), e = D("pp dot", wr); e.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + d + "px;height:" + d + "px;background-color:" + col; tl.from(e, { scale: 0, rotation: -90, duration: 0.5, ease: ST }, t).to(e, { rotation: 40, duration: dur - t - 0.6, ease: "steps(" + Math.max(3, Math.round((dur - t) * 3)) + ")" }, t + 0.5); return wr; };
  const pin = (sc, x, y, t) => { const p = D("pin", sc); p.style.cssText = "left:" + x + "px;top:" + y + "px"; tl.from(p, { scale: 3, opacity: 0, duration: 0.2, ease: "steps(3)" }, t); return p; };
  const starC = "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
  return {
    bg(sc, g) { const sv = S("svg", { width: 1920, height: 1080, class: "tex" }, sc), f = S("filter", { id: "k5n" + g.i }, sv); S("feTurbulence", { type: "fractalNoise", baseFrequency: 0.9, numOctaves: 2, seed: 7 }, f); S("feColorMatrix", { values: "0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .15  0 0 0 .5 0" }, f); S("rect", { width: 1920, height: 1080, filter: "url(#k5n" + g.i + ")" }, sv);
      // 噪点滤镜在隐藏的场景里也会被画出来，所以只在这一段出现时才打开
      gsap.set(sv, { opacity: 0 }); tl.set(sv, { opacity: 0.5 }, 0.001).set(sv, { opacity: 0 }, g.dur + 1.19); },
    hook(sc, g) { half(sc, 1180, 70, 620, RED, 0.1, g.dur); fly(pp(sc, 150, 150, 1500, 560, WH, "", "", 1), 0.3, { x: -1900 }, -1);
      ransom(sc, g.title, 190, 216, 250, 0.75, 0.2);
      const ph = pp(sc, 1500, 520, 240, 380, NAVY, "!", "font-family:Anton;font-size:300px;line-height:1;color:" + YEL, 17, 4); fly(ph, 2.0, { y: 700 }, 6);
      fly(pp(sc, 300, 740, 1240, 130, "#f3e3b5", g.subtitle, "font-size:66px;white-space:nowrap", 9, 9, 10), 2.3, { x: -1700 }, -3); },
    keyword(sc, g) { const k = g.kt, parts = g.html.replace(/<\/?b>/g, "|").split("|"); half(sc, 120, 120, 420, YEL, 0.1, g.dur);
      fly(pp(sc, 260, 250, 1400, 150, WH, parts[0].replace(/，$/, ""), "font-size:" + (parts[0].length > 12 ? 70 : 96) + "px;white-space:nowrap", 3, 8, 12), 0.3, { x: -1900 }, -2);
      const rs = ransom(sc, parts[1], null, 450, 250, k - 0.3, 0.12, 2); rs.forEach((w, i) => tl.to(w, { rotation: "+=" + (i % 2 ? 6 : -6), duration: 0.3, ease: "steps(2)", yoyo: true, repeat: 1 }, k + 0.6));
      if (parts[2] && parts[2].trim()) fly(pp(sc, 1220, 790, 440, 110, BK, parts[2], "font-size:66px;color:" + WH + ";white-space:nowrap", 5, 9, 8), k + 0.2, { x: 900 }, 3);
      const st = pp(sc, 1500, 130, 200, 200, RED, "", "", 2, 0); st.e.style.clipPath = starC; fly(st, k, { scale: 0 }, 12); },
    point(sc, g) { fly(pp(sc, 130, 90, 640, 130, BK, g.heading, "font-size:84px;color:" + WH + ";white-space:nowrap", 11, 8, 10), 0.2, { y: -300 }, -2);
      const scr = pp(sc, 1280, 230, 520, 620, NAVY, "", "", 21, 4); for (let i = 0; i < 9; i++) D("", scr.e).style.cssText = "position:absolute;left:" + (50 + (i % 3) * 30) + "px;top:" + (60 + i * 58) + "px;height:22px;width:" + (140 + rnd(i) * 250) + "px;background:" + [WH, "#a8dadc", YEL][i % 3] + ";clip-path:" + torn(i, 20, 6);
      fly(scr, 0.4, { y: 900 }, 4); const q = pp(sc, 1600, 110, 230, 260, RED, "?", "font-family:'Anton';font-size:210px;color:" + WH, 31, 6, 8); fly(q, 1.0, { scale: 0 }, 12);
      g.items.forEach((s, i) => { const y = 300 + i * 190, t = g.cues[i], c = [WH, "#f3e3b5", WH][i]; fly(pp(sc, 150 + i * 30, y, 1000, 140, c, s, "font-size:" + (s.length > 10 ? 58 : 70) + "px;justify-content:flex-start;padding-left:170px;white-space:nowrap", 50 + i * 9, 7, 12), t, { x: -1900 }, [-2, 1.5, -1][i]);
        fly(pp(sc, 170 + i * 30, y + 12, 116, 116, [RED, NAVY, TEAL][i], "✗", "font-family:'Anton';font-size:84px;color:" + WH, 70 + i, 9, 6), t + 0.3, { scale: 3, opacity: 0 }, -8); }); },
    preview(sc, g) { half(sc, 1380, 60, 420, TEAL, 0.1, g.dur); fly(pp(sc, 130, 90, 1020, 140, BK, g.title, "font-size:80px;color:" + WH + ";white-space:nowrap", 13, 8, 12), 0.2, { y: -300 }, -2);
      const step = Math.min(0.55, (g.dur - 2) / 3), C = [RED, YEL, TEAL];
      g.chapters.forEach((n, i) => { const x = 170 + i * 540, y = 380 - i * 30, t = 0.8 + i * step; fly(pp(sc, x, y, 460, 480, WH, n, "font-size:74px;align-items:flex-end;padding-bottom:70px", 40 + i * 13, 4), t, { y: 900 }, [-4, 3, -2][i]);
        fly(pp(sc, x + 40, y - 60, 200, 230, C[i], String(i + 1), "font-family:'Anton';font-size:190px;color:" + (i === 1 ? BK : WH), 80 + i * 5, 7, 8), t + 0.25, { y: -700 }, [6, -5, 8][i]); }); },
    intro(sc, g) { half(sc, 170, 150, 640, RED, 0.1, g.dur); fly(pp(sc, 280, 470, 430, 470, NAVY, "", "border-radius:210px 210px 0 0", 5, 4), 0.3, { y: 800 }, -2);
      const hd = pp(sc, 385, 230, 220, 260, "#f0c9a0", "", "border-radius:50%", 7, 3, 16); fly(hd, 0.55, { y: -800 }, 3); fly(pp(sc, 370, 200, 250, 110, BK, "", "border-radius:120px 120px 20px 20px", 8, 10, 10), 0.75, { y: -800 }, -4);
      fly(pp(sc, 920, 200, 420, 100, "#f3e3b5", g.greeting, "font-size:54px;white-space:nowrap", 15, 9, 8), 0.5, { x: 1200 }, -3);
      ransom(sc, g.name, 930, 340, 270, 0.8, 0.25, 1); const t = g.st;
      fly(pp(sc, 900, 760, 860, 120, WH, g.slogan, "font-size:56px;white-space:nowrap", 19, 8, 12), t, { x: 1400 }, 2); },
    chapter(sc, g) { const C = [RED, YEL, TEAL][g.n - 1]; sc.style.background = NAVY; half(sc, 1150, -160, 900, C, 0.05, g.dur);
      fly(pp(sc, 170, 160, 620, 720, C, String(g.n), "font-family:'Anton';font-size:640px;line-height:1;color:" + (g.n === 2 ? BK : WH), 3 + g.n, 4), 0.15, { y: -1100 }, -5);
      fly(pp(sc, 640, 260, 300, 110, BK, "第 " + g.n + " 章", "font-size:60px;color:" + WH + ";white-space:nowrap", 23, 9, 8), 0.5, { x: 1500 }, 5);
      ransom(sc, g.name, 880, 440, 190, 0.6, 0.12, g.n); },
    flow(sc, g) { fly(pp(sc, 130, 70, 420, 130, BK, g.title, "font-size:84px;color:" + WH + ";white-space:nowrap", 11, 8, 10), 0.15, { y: -300 }, -2);
      const xs = [150, 740, 1330], ys = [290, 340, 270], rot = [-5, 3, -3], chip = [RED, YEL, TEAL], sv = SV(sc);
      const thr = S("path", { d: "M376 " + (ys[0] - 2) + " Q670 440 966 " + (ys[1] - 2) + " Q1260 420 1556 " + (ys[2] - 2), fill: "none", stroke: "#c1121f", "stroke-width": 5, "stroke-dasharray": "16 12" }, sv); gsap.set(thr, { clipPath: "inset(0 100% 0 0)" });
      g.items.forEach((s, i) => { const t = g.cues[i] - 0.3, wr = pp(sc, xs[i], ys[i], 440, 500, WH, s, "font-size:64px;padding-top:150px", 60 + i * 11, 4);
        const ch = D("pp", wr.e, String(i + 1)); ch.style.cssText = "left:40px;top:44px;width:150px;height:150px;font-family:'Anton';font-size:120px;background:" + chip[i] + ";color:" + (i === 1 ? BK : WH) + ";clip-path:" + torn(90 + i * 5, 8, 6);
        gsap.set(wr, { transformOrigin: (xs[i] + 226) + "px " + ys[i] + "px" }); fly(wr, t, { y: 900 }, rot[i]); const p = pin(wr, xs[i] + 204, ys[i] - 18, t + 0.45);
        tl.to(wr, { rotation: rot[i] + 3, duration: 0.3, ease: "steps(2)" }, t + 0.6).to(wr, { rotation: rot[i], duration: 0.3, ease: "steps(2)" }, t + 0.9); });
      tl.to(thr, { clipPath: "inset(0 0% 0 0)", duration: g.cues[2] - g.cues[0] + 0.5, ease: "steps(14)" }, g.cues[0] + 0.3); },
    shot(sc, g) { const t = g.zt, bk = pp(sc, 110, 110, 1240, 790, WH, "", "", 7, 2.5, 20), o = shot(bk.e, g, 1160, 40, 40); o.box.style.clipPath = torn(3, 1.5, 24);
      fly(bk, 0.2, { x: -1900 }, -1.5); pin(sc, 700, 96, 0.65).style.zIndex = 5;
      zoom(o, t - 0.5, 1.0, "steps(8)");
      const hl = D("", o.inn); hl.style.cssText = "position:absolute;left:" + (o.x - 12) + "px;top:" + (o.y - 12) + "px;width:" + (o.rw + 24) + "px;height:" + (o.rh + 24) + "px;border:8px solid " + YEL + ";box-shadow:4px 6px 0 #0006"; tl.from(hl, { scale: 2.2, opacity: 0, duration: 0.3, ease: "steps(3)" }, t + 0.25);
      const ar = pp(sc, 1280, 300, 200, 150, RED, "", "", 2, 0); ar.e.style.clipPath = "polygon(0% 50%, 45% 0%, 45% 28%, 100% 28%, 100% 72%, 45% 72%, 45% 100%)"; fly(ar, t + 0.4, { x: 800 }, -6); tl.to(ar, { x: -24, duration: 0.3, ease: "steps(2)", yoyo: true, repeat: 5 }, t + 0.9);
      fly(pp(sc, 1410, 470, 420, 300, YEL, g.label, "font-size:56px;line-height:1.3;padding:0 30px", 33, 5), t + 0.2, { y: 900 }, 4); },
    mindmap(sc, g) { const cx = 960, cy = 450, Q = [[190, 150], [1290, 150], [190, 610], [1290, 610]], C = [WH, YEL, "#a8dadc", "#f3e3b5"], sv = SV(sc);
      const c = pp(sc, cx - 230, cy - 120, 460, 240, RED, g.center, "font-size:84px;color:" + WH + ";white-space:nowrap", 4, 7, 10); fly(c, 0.2, { scale: 0 }, -3);
      g.items.forEach((s, i) => { const q = Q[i], t = g.cues[i], th = S("line", { x1: cx, y1: cy, x2: q[0] + 220, y2: q[1] + 80, stroke: "#c1121f", "stroke-width": 5, "stroke-dasharray": "16 12" }, sv);
        gsap.set(th, { opacity: 0 }); tl.set(th, { opacity: 1 }, t + 0.35); fly(pp(sc, q[0], q[1], 440, 160, C[i], s, "font-size:" + (s.length > 6 ? 54 : 62) + "px;white-space:nowrap", 20 + i * 9, 7, 10), t, { x: q[0] < cx ? -900 : 900 }, [-4, 3, 3, -3][i]); pin(sc, q[0] + 198, q[1] - 16, t + 0.4).style.zIndex = 5; });
      sc.appendChild(c); pin(sc, cx - 22, cy - 138, 0.7); },
    number(sc, g) { half(sc, 1260, 100, 560, NAVY, 0.1, g.dur); const st = pp(sc, 150, 190, 330, 330, YEL, "", "", 2, 0); st.e.style.clipPath = starC; fly(st, 0.2, { scale: 0 }, -10); tl.to(st, { rotation: 350, duration: g.dur - 1, ease: "steps(" + Math.round(g.dur * 3) + ")" }, 0.7);
      const rs = ransom(sc, g.value + g.suffix, 520, 170, 330, 0.4, 0.3, 3); rs.forEach((w, i) => tl.to(w, { scale: 1.12, duration: 0.2, ease: "steps(2)", yoyo: true, repeat: 1 }, 1.9));
      fly(pp(sc, 400, 720, 1100, 140, WH, g.label, "font-size:80px;white-space:nowrap", 27, 8, 12), 1.5, { x: -1900 }, -2); },
    recap(sc, g) { half(sc, 1300, 40, 460, YEL, 0.1, g.dur); fly(pp(sc, 130, 80, 900, 200, BK, g.done, "font-size:140px;color:" + WH + ";white-space:nowrap", 11, 6, 12), 0.2, { y: -400 }, -3);
      g.chapters.forEach((n, i) => { const x = 170 + i * 540, t = 0.9 + i * 0.45; fly(pp(sc, x, 400, 460, 420, WH, n, "font-size:72px;align-items:flex-end;padding-bottom:60px", 60 + i * 7, 4), t, { y: 900 }, [-3, 2, -4][i]);
        fly(pp(sc, x + 130, 440, 200, 200, [RED, TEAL, NAVY][i], "✓", "font-size:140px;color:" + WH + ";border-radius:50%", 90 + i, 5, 12), t + 0.35, { scale: 3, opacity: 0 }, 8); }); },
    follow(sc, g) { const t = g.ft; half(sc, 110, 420, 480, TEAL, 0.1, g.dur); fly(pp(sc, 180, 130, 1500, 170, WH, g.line, "font-size:104px;white-space:nowrap", 3, 7, 14), 0.3, { x: -1900 }, -2);
      const a = pp(sc, 610, 440, 700, 260, RED, g.button, "font-size:130px;color:" + WH + ";white-space:nowrap", 41, 5), b = pp(sc, 590, 420, 740, 300, YEL, g.done, "font-size:130px;white-space:nowrap", 43, 5);
      fly(a, 0.9, { y: 900 }, -3); fly(b, t, { scale: 2.4, opacity: 0 }, 4); tl.to(b, { rotation: 7, duration: 0.3, ease: "steps(2)", yoyo: true, repeat: 3 }, t + 0.5);
      [[1420, 380, 150], [1560, 620, 110], [470, 330, 90]].forEach((p, i) => { const s = pp(sc, p[0], p[1], p[2], p[2], [RED, NAVY, YEL][i], "", "", 2, 0); s.e.style.clipPath = starC; fly(s, t + 0.15 + i * 0.12, { scale: 0 }, i * 14); }); },
    nav(sc, g) { const e = pp(sc, 1470, 36, 380, 70, BK, g.ch + " / 3 · " + g.chapters[g.ch - 1], "font-size:34px;color:" + WH + ";white-space:nowrap", 12, 10, 8); e.style.zIndex = 30; fly(e, 0.4, { y: -200 }, 2); },
    sub(el, s, e) { el.style.clipPath = torn(Math.round(s * 10), 8, 12); tl.fromTo(el, { autoAlpha: 0, y: 40, rotation: -2 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.2, ease: "steps(3)" }, s).set(el, { autoAlpha: 0 }, e); },
    trans(sc, t, g) { const wr = D("ov sh", R), e = D("pp", wr); e.style.cssText = "left:-200px;top:-100px;width:2400px;height:1300px;background:" + [NAVY, RED, TEAL, YEL][g.i % 4] + ";clip-path:" + torn(23 + g.i, 3, 30);
      gsap.set(wr, { x: -2600 }); tl.to(wr, { x: 0, duration: 0.36, ease: ST }, t - 0.38).to(wr, { x: 2600, duration: 0.4, ease: ST }, t + 0.06); }
  };
})();
