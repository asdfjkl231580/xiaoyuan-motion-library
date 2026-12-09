// K01 流光线描：每个位置一个同名函数，写法见 docs/写一套新的.md
K.K01 = (() => {
  const PAL = { blue: ["#6f9bff", "#9fb4ff", "#2c4fd0"], amber: ["#ffb04a", "#ffcf8f", "#ff7a1a"], violet: ["#b07bff", "#d7bcff", "#6a2be0"], green: ["#4be3a4", "#a8f5d4", "#0f9c66"], rose: ["#ff6b9a", "#ffb3c9", "#d81b60"] };
  const BY = { hook: "blue", keyword: "violet", point: "rose", preview: "blue", intro: "amber", recap: "blue", follow: "rose" }, CH = ["amber", "green", "violet"];
  const col = (g) => PAL[BY[g.type] && !(g.ch && g.type === "keyword") ? BY[g.type] : g.ch ? CH[g.ch - 1] : "blue"];
  const G = (sc, c) => S("g", { style: "filter: drop-shadow(0 0 10px " + c[0] + ") drop-shadow(0 0 34px " + c[2] + ")" }, SV(sc));
  const rays = (par, cx, cy, r, n, c) => { const k = S("g", {}, par); for (let i = 0; i < n; i++) { const a = i / n * 6.2832, r2 = r + 30 + (i % 3 === 0 ? 100 : 36) + rnd(i) * 28; S("line", { class: "neo ray", x1: cx + Math.cos(a) * r, y1: cy + Math.sin(a) * r, x2: cx + Math.cos(a) * r2, y2: cy + Math.sin(a) * r2, stroke: c[0], "stroke-width": i % 3 === 0 ? 3 : 1.5, opacity: 0.8 }, k); } gsap.set(k, { svgOrigin: cx + " " + cy }); return k; };
  const halo = (par, cx, cy, r, c, t, g) => { const ry = rays(par, cx, cy, r + 30, 72, c), h = S("circle", { class: "neo", cx: cx, cy: cy, r: r, stroke: "#fff", "stroke-width": 6 }, par), h2 = S("circle", { class: "neo", cx: cx, cy: cy, r: r + 20, stroke: c[0], "stroke-width": 2, "stroke-dasharray": "4 14" }, par);
    tl.from(ry.querySelectorAll(".ray"), { opacity: 0, scale: 0.2, svgOrigin: cx + " " + cy, duration: 0.5, stagger: 0.006, ease: "power2.out" }, t + 0.3); draw(h, t, 0.9); tl.from(h2, { opacity: 0, duration: 0.5 }, t + 0.7); tl.to(ry, { rotation: 6 * g.dur, duration: g.dur, ease: "none" }, 0); return ry; };
  const star4 = (par, x, y, s, c) => { const p = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832 - 1.5708, r = i % 2 ? s * 0.3 : s; p.push((x + Math.cos(a) * r).toFixed(1) + "," + (y + Math.sin(a) * r).toFixed(1)); } const e = S("polygon", { class: "neo", points: p.join(" "), stroke: "#fff", "stroke-width": 4, fill: "#05060c" }, par); gsap.set(e, { svgOrigin: x + " " + y }); return e; };
  return {
    bg(sc, g) { const c = col(g); sc.style.setProperty("--c", c[0]); sc.style.setProperty("--c2", c[1]); sc.style.setProperty("--d", c[2]);
      sc.style.background = "radial-gradient(ellipse at 62% 45%, " + c[2] + "38 0%, #05060c00 62%), #05060c";
      for (let i = 0; i < 70; i++) { const s = D("st", sc); s.style.cssText = "left:" + (rnd(i + g.i * 9) * 1920).toFixed(0) + "px;top:" + (rnd(i + 200 + g.i) * 1080).toFixed(0) + "px;opacity:" + (0.15 + rnd(i + 400) * 0.5).toFixed(2); if (i % 6 === 0) tl.to(s, { opacity: 1, scale: 2.2, duration: 0.5, yoyo: true, repeat: 1 }, rnd(i) * Math.max(g.dur - 1.2, 0.5)); } },
    hook(sc, g) { const c = col(g), gl = G(sc, c), cx = 1400, cy = 500; halo(gl, cx, cy, 270, c, 0.1, g);
      const head = S("path", { class: "neo", stroke: "#fff", "stroke-width": 5, fill: "#05060c", d: "M1350 750 C1350 685 1322 675 1310 642 C1268 648 1243 632 1246 600 C1232 592 1232 579 1242 571 C1230 564 1230 551 1240 545 C1212 540 1206 527 1222 508 C1238 488 1243 478 1240 458 C1233 358 1308 298 1400 298 C1512 298 1572 378 1567 470 C1564 542 1522 582 1512 632 C1507 672 1520 715 1580 750" }, gl);
      const sh = S("path", { class: "neo", stroke: "#fff", "stroke-width": 5, fill: "#05060c", d: "M1350 750 C1262 780 1180 820 1150 900 L1790 900 C1760 830 1680 780 1580 750" }, gl);
      const hair = S("path", { class: "neo", stroke: c[1], "stroke-width": 3, d: "M1262 420 C1290 330 1420 290 1500 340 M1300 372 C1360 330 1470 330 1540 420 M1548 470 C1556 520 1530 560 1512 600" }, gl);
      const eye = S("path", { class: "neo", stroke: "#fff", "stroke-width": 9, d: "M1278 480 L1318 476" }, gl), ph = S("g", {}, gl);
      S("rect", { class: "neo", x: 1090, y: 580, width: 96, height: 170, rx: 14, stroke: "#ffd27a", "stroke-width": 4, transform: "rotate(-12 1138 665)" }, ph);
      for (let i = 0; i < 5; i++) S("line", { class: "neo", x1: 1138, y1: 550, x2: 1138, y2: 520, stroke: "#ffd27a", "stroke-width": 3, transform: "rotate(" + (-60 + i * 22) + " 1138 670)" }, ph);
      draw(head, 0.5, 1.2); draw(sh, 0.9, 0.8); draw(hair, 1.2, 0.8);
      tl.from(eye, { opacity: 0, duration: 0.15 }, 1.6).to(eye, { attr: { d: "M1150 500 L1318 476" }, duration: 0.35, ease: "power3.out" }, 1.65).to(eye, { attr: { d: "M1278 480 L1318 476" }, duration: 0.3 }, 2.1);
      tl.from(ph, { opacity: 0, y: 40, duration: 0.6, ease: "power2.out" }, 1.7);
      tl.from(T(sc, "", "— 第一句 · 它的名字叫", 150, 300, "font-size:30px;letter-spacing:.5em;color:#8f97b8"), { opacity: 0, x: -30, duration: 0.6 }, 0.3);
      tl.from(split(T(sc, "big", g.title, 140, 350, "font-size:" + fz(g.title, 230, 960, 0.56) + "px;line-height:1.1")), { opacity: 0, filter: "blur(28px)", y: 30, duration: 0.8, stagger: 0.09, ease: "power2.out" }, 0.6);
      tl.from(T(sc, "lat", "NON · SCIRE · " + META.latin, 152, 620, "font-size:30px"), { opacity: 0, scaleX: 1.5, transformOrigin: "0 50%", duration: 0.9, ease: "power2.out" }, 1.3);
      type(T(sc, "", "“" + g.subtitle + "”", 150, 710, "font-size:54px;font-weight:700"), 1.6, 0.05); },
    keyword(sc, g) { const c = col(g), gl = G(sc, c), ry = halo(gl, 960, 450, 300, c, 0, g); gsap.set(ry, { opacity: 0.55 });
      const orb = S("g", {}, gl); gsap.set(orb, { svgOrigin: "960 450" });
      [0, 2.1, 4.2].forEach((a, i) => S("circle", { cx: 960 + Math.cos(a) * 360, cy: 450 + Math.sin(a) * 360, r: 9 + i * 3, fill: "#fff" }, orb));
      tl.from(orb, { opacity: 0, duration: 0.5 }, 0.5).to(orb, { rotation: 50 * g.dur, duration: g.dur, ease: "none" }, 0);
      const t = T(sc, "mid cen", g.html, 0, 400, "font-size:74px;line-height:100px"), b = t.querySelector("b");
      tl.from(t, { opacity: 0, filter: "blur(22px)", scale: 1.15, duration: 0.8, ease: "power2.out" }, 0.3);
      const k = g.kt; tl.to(b, { scale: 1.45, duration: 0.3, ease: "back.out(3)" }, k).to(b, { scale: 1.18, duration: 0.5 }, k + 0.3);
      const ln = S("path", { class: "neo", stroke: "#fff", "stroke-width": 3, d: "M330 560 C700 590 1220 590 1590 560" }, gl); draw(ln, 0.8, 0.9);
      tl.from(T(sc, "lat cen", "VERBUM · CLAVIS", 0, 610, "font-size:26px"), { opacity: 0, duration: 0.6 }, 1.1); },
    point(sc, g) { const c = col(g), gl = G(sc, c); halo(gl, 1480, 480, 240, c, 0.1, g);
      const qm = S("path", { class: "neo", stroke: "#fff", "stroke-width": 14, d: "M1390 410 C1390 300 1570 300 1570 410 C1570 490 1480 490 1480 570" }, gl), qd = S("circle", { cx: 1480, cy: 640, r: 13, fill: "#fff" }, gl);
      draw(qm, 0.5, 1.0); tl.from(qd, { opacity: 0, scale: 0, svgOrigin: "1480 640", duration: 0.3, ease: "back.out(3)" }, 1.4);
      tl.from(T(sc, "big", g.heading, 150, 120, "font-size:96px"), { opacity: 0, filter: "blur(20px)", duration: 0.6 }, 0.2);
      tl.from(T(sc, "lat", "PRIMA · VICE", 156, 250, "font-size:26px"), { opacity: 0, duration: 0.5 }, 0.5);
      g.items.forEach((s, i) => { const y = 370 + i * 150, t = g.cues[i], d = star4(gl, 190, y + 40, 30, c), e = T(sc, "mid", s, 250, y, "font-size:62px;line-height:80px");
        const ln = S("line", { class: "neo", x1: 250, y1: y + 104, x2: 1050, y2: y + 104, stroke: c[0], "stroke-width": 1.5, opacity: 0.6 }, gl);
        tl.from(d, { scale: 0, rotation: -90, duration: 0.5, ease: "back.out(2)" }, t).from(e, { opacity: 0, x: 40, filter: "blur(14px)", duration: 0.5 }, t + 0.1); draw(ln, t + 0.15, 0.6); }); },
    preview(sc, g) { const c = col(g), gl = G(sc, c);
      tl.from(T(sc, "big cen", g.title, 0, 110, "font-size:92px"), { opacity: 0, filter: "blur(22px)", y: 20, duration: 0.7 }, 0.2);
      tl.from(T(sc, "lat cen", "AB · INITIO · TRIA", 0, 240, "font-size:26px"), { opacity: 0, duration: 0.5 }, 0.5);
      const arc = S("path", { class: "neo", stroke: "#fff", "stroke-width": 3, d: "M180 800 C640 800 1180 640 1760 380" }, gl); draw(arc, 0.4, 1.3);
      const L = arc.getTotalLength();
      g.chapters.forEach((n, i) => { const p = arc.getPointAtLength(L * (0.2 + i * 0.3)), t = 0.9 + i * Math.min(0.6, (g.dur - 2) / 3), s = star4(gl, p.x, p.y, 54, c);
        tl.from(s, { scale: 0, rotation: -120, duration: 0.6, ease: "back.out(2)" }, t);
        tl.from(T(sc, "lat", ["I", "II", "III"][i], p.x - 100, p.y - 150, "width:200px;text-align:center;font-size:60px;letter-spacing:0;color:#fff"), { opacity: 0, y: 20, duration: 0.4 }, t + 0.1);
        tl.from(T(sc, "mid", n, p.x - 200, p.y + 70, "width:400px;text-align:center;font-size:58px"), { opacity: 0, y: 20, filter: "blur(12px)", duration: 0.5 }, t + 0.2); }); },
    intro(sc, g) { const c = col(g), gl = G(sc, c); halo(gl, 520, 470, 230, c, 0.1, g);
      const hd = S("circle", { class: "neo", cx: 520, cy: 410, r: 80, stroke: "#fff", "stroke-width": 5 }, gl), bd = S("path", { class: "neo", stroke: "#fff", "stroke-width": 5, d: "M350 640 C370 510 670 510 690 640" }, gl);
      draw(hd, 0.4, 0.7); draw(bd, 0.7, 0.7);
      tl.from(T(sc, "", g.greeting, 880, 290, "font-size:52px;color:#cfd3e6"), { opacity: 0, x: -20, duration: 0.5 }, 0.4);
      tl.from(split(T(sc, "big", g.name, 870, 340, "font-size:220px;line-height:1.15")), { opacity: 0, filter: "blur(26px)", y: 30, duration: 0.7, stagger: 0.12 }, 0.7);
      tl.from(T(sc, "lat", "SALVE · AMICE", 884, 610, "font-size:26px"), { opacity: 0, scaleX: 1.5, transformOrigin: "0 50%", duration: 0.7 }, 1.1);
      type(T(sc, "", g.slogan, 880, 680, "font-size:50px;font-weight:700"), g.st, 0.06); },
    chapter(sc, g) { const c = col(g), gl = G(sc, c); halo(gl, 960, 400, 250, c, 0, g);
      tl.from(T(sc, "big cen", "0" + g.n, 0, 250, "font-family:'Playfair Display',serif;font-size:270px;line-height:300px;font-weight:400"), { opacity: 0, scale: 0.5, filter: "blur(30px)", duration: 0.7, ease: "power3.out" }, 0.25);
      tl.from(T(sc, "lat cen", "CAPITULUM · " + ["I", "II", "III"][g.n - 1], 0, 720, "font-size:28px"), { opacity: 0, duration: 0.5 }, 0.6);
      tl.from(split(T(sc, "big cen", g.name, 0, 770, "font-size:110px")), { opacity: 0, y: 40, filter: "blur(18px)", duration: 0.6, stagger: 0.07 }, 0.7); },
    flow(sc, g) { const c = col(g), gl = G(sc, c), Y = 520, xs = [460, 960, 1460];
      tl.from(T(sc, "big", g.title, 150, 100, "font-size:84px"), { opacity: 0, filter: "blur(20px)", duration: 0.6 }, 0.15);
      tl.from(T(sc, "lat", "PRIMUM · TRES GRADUS", 156, 214, "font-size:26px"), { opacity: 0, duration: 0.6 }, 0.35);
      const th = S("path", { class: "neo", stroke: "#fff", "stroke-width": 3, d: "M120 560 C300 440 360 520 460 520 S760 620 960 520 S1300 420 1460 520 S1700 600 1820 480" }, gl); draw(th, 0.2, 0.9);
      const dot = S("circle", { r: 13, fill: "#fff" }, gl), L = th.getTotalLength(), pr = { p: 0 }, put = () => { const pt = th.getPointAtLength(pr.p * L); dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y); }; put();
      tl.from(dot, { opacity: 0, duration: 0.2 }, 0.5);
      xs.forEach((x, i) => { const o = S("g", {}, gl), t = g.cues[i];
        S("circle", { class: "neo", cx: x, cy: Y, r: 118, stroke: "#fff", "stroke-width": 5, fill: "#0a0806" }, o); S("circle", { class: "neo", cx: x, cy: Y, r: 140, stroke: c[0], "stroke-width": 2, "stroke-dasharray": "3 12" }, o);
        for (let j = 0; j < 24; j++) { const a = j / 24 * 6.283; S("line", { class: "neo", x1: x + Math.cos(a) * 156, y1: Y + Math.sin(a) * 156, x2: x + Math.cos(a) * (176 + (j % 2) * 26), y2: Y + Math.sin(a) * (176 + (j % 2) * 26), stroke: c[0], "stroke-width": 2 }, o); }
        gsap.set(o, { svgOrigin: x + " " + Y, opacity: 0.16 });
        tl.to(pr, { p: [0.215, 0.5, 0.79][i], duration: 0.6, ease: "power2.inOut", onUpdate: put }, t - 0.55);
        tl.to(o, { opacity: 1, scale: 1.08, duration: 0.25, ease: "power2.out" }, t).to(o, { scale: 1, duration: 0.5 }, t + 0.25);
        tl.from(T(sc, "mid", "0" + (i + 1), x - 250, Y - 55, "width:500px;text-align:center;font-family:'Playfair Display',serif;font-size:84px;font-weight:400"), { opacity: 0, scale: 0.4, duration: 0.4, ease: "back.out(2)" }, t);
        tl.from(T(sc, "mid", g.items[i], x - 250, Y + 200, "width:500px;text-align:center;font-size:60px"), { opacity: 0, y: 24, filter: "blur(12px)", duration: 0.5 }, t + 0.1); });
      tl.to(pr, { p: 1, duration: 0.7, ease: "power2.in", onUpdate: put }, g.dur - 0.8); },
    shot(sc, g) { const c = col(g), o = shot(sc, g, 1240, 110, 120), gl = G(sc, c);
      o.img.style.filter = "brightness(.82) saturate(.8)";
      const fr = S("rect", { class: "neo", x: 96, y: 106, width: 1268, height: o.h + 28, rx: 22, stroke: "#fff", "stroke-width": 4 }, gl); draw(fr, 0.1, 1.0);
      tl.from(o.box, { opacity: 0, scale: 0.96, duration: 0.7, ease: "power2.out" }, 0.25);
      const hl = D("hl", o.inn); hl.style.cssText = "left:" + (o.x - 8) + "px;top:" + (o.y - 8) + "px;width:" + (o.rw + 16) + "px;height:" + (o.rh + 16) + "px";
      const t = g.zt;
      zoom(o, t - 0.5, 1.0, "power2.inOut");
      tl.from(hl, { opacity: 0, scale: 1.8, duration: 0.5, ease: "power3.out" }, t + 0.2).to(hl, { opacity: 0.35, duration: 0.25, yoyo: true, repeat: 3 }, t + 0.9);
      const ry = halo(gl, 1640, 300, 90, c, 0.4, g); gsap.set(ry, { scale: 0.6 });
      const ar = S("path", { class: "neo", stroke: "#fff", "stroke-width": 5, d: "M1612 300 L1668 300 M1646 276 L1670 300 L1646 324" }, gl); draw(ar, 0.9, 0.5);
      tl.from(T(sc, "mid", g.label, 1420, 470, "width:440px;white-space:normal;text-wrap:balance;font-size:54px;line-height:1.35;text-align:center"), { opacity: 0, y: 24, filter: "blur(14px)", duration: 0.6 }, t + 0.3);
      tl.from(T(sc, "lat", "HIC · PREME", 1420, 700, "width:440px;text-align:center;font-size:24px"), { opacity: 0, duration: 0.5 }, t + 0.6); },
    mindmap(sc, g) { const c = col(g), gl = G(sc, c), cx = 960, cy = 450, P = [[400, 250], [1520, 250], [400, 640], [1520, 640]];
      halo(gl, cx, cy, 150, c, 0, g);
      tl.from(T(sc, "mid", g.center, cx - 150, cy - 40, "width:300px;text-align:center;font-size:58px;line-height:80px"), { opacity: 0, scale: 0.6, duration: 0.5 }, 0.5);
      g.items.forEach((s, i) => { const p = P[i], t = g.cues[i], sx = cx + (p[0] < cx ? -170 : 170), th = S("path", { class: "neo", stroke: "#fff", "stroke-width": 3, d: "M" + sx + " " + cy + " C" + (sx + p[0]) / 2 + " " + cy + " " + (sx + p[0]) / 2 + " " + p[1] + " " + p[0] + " " + p[1] }, gl), st = star4(gl, p[0], p[1], 34, c);
        draw(th, t - 0.4, 0.6); tl.from(st, { scale: 0, rotation: 120, duration: 0.5, ease: "back.out(2)" }, t);
        tl.from(T(sc, "mid", s, p[0] - 280, p[1] + 52, "width:560px;text-align:center;font-size:54px"), { opacity: 0, y: 20, filter: "blur(12px)", duration: 0.5 }, t + 0.1); }); },
    number(sc, g) { const c = col(g), gl = G(sc, c); halo(gl, 960, 430, 290, c, 0, g);
      const arc = S("circle", { class: "neo", cx: 960, cy: 430, r: 262, stroke: c[1], "stroke-width": 14, transform: "rotate(-90 960 430)" }, gl); draw(arc, 0.4, 1.6, "power2.out");
      const n = T(sc, "big cen", "", 0, 300, "font-family:'Playfair Display',serif;font-weight:400;font-size:140px;line-height:260px");
      count(n, g.value, 0.4, 1.6, (v) => g.prefix + Math.round(v) + g.suffix); tl.from(n, { opacity: 0, scale: 0.7, duration: 0.5 }, 0.3);
      tl.from(T(sc, "mid cen", g.label, 0, 780, "font-size:66px"), { opacity: 0, y: 24, filter: "blur(14px)", duration: 0.6 }, 1.2); },
    recap(sc, g) { const c = col(g), gl = G(sc, c);
      tl.from(split(T(sc, "big cen", g.done, 0, 110, "font-size:140px")), { opacity: 0, y: 40, filter: "blur(22px)", duration: 0.6, stagger: 0.08 }, 0.2);
      g.chapters.forEach((n, i) => { const x = 480 + i * 480, t = 0.9 + i * 0.5, r = S("circle", { class: "neo", cx: x, cy: 540, r: 96, stroke: "#fff", "stroke-width": 5 }, gl), ck = S("path", { class: "neo", stroke: c[1], "stroke-width": 12, d: "M" + (x - 44) + " 542 L" + (x - 10) + " 578 L" + (x + 50) + " 502" }, gl);
        draw(r, t, 0.5); draw(ck, t + 0.35, 0.35, "power2.out");
        tl.from(T(sc, "mid", n, x - 220, 680, "width:440px;text-align:center;font-size:60px"), { opacity: 0, y: 20, filter: "blur(12px)", duration: 0.5 }, t + 0.3); }); },
    follow(sc, g) { const c = col(g), gl = G(sc, c), t = g.ft;
      tl.from(T(sc, "big cen", g.line, 0, 170, "font-size:96px"), { opacity: 0, filter: "blur(22px)", y: 20, duration: 0.7 }, 0.3);
      const ry = rays(gl, 960, 580, 330, 48, c); tl.from(ry, { opacity: 0, scale: 0.5, duration: 0.5, ease: "power2.out" }, t).to(ry, { rotation: 20, duration: g.dur - t, ease: "none" }, t);
      const bt = S("rect", { class: "neo", x: 660, y: 490, width: 600, height: 180, rx: 90, stroke: "#fff", "stroke-width": 6, fill: "#05060c" }, gl); draw(bt, 0.8, 0.9);
      const a = T(sc, "mid cen", g.button, 0, 530, "font-size:84px;line-height:100px"), b = T(sc, "mid cen", g.done, 0, 530, "font-size:84px;line-height:100px;color:#05060c;text-shadow:none");
      tl.from(a, { opacity: 0, duration: 0.4 }, 1.3).set(a, { opacity: 0 }, t).set(b, { opacity: 1 }, t); gsap.set(b, { opacity: 0 });
      tl.to(bt, { fill: "#ffffff", scale: 1.1, svgOrigin: "960 580", duration: 0.18, ease: "power2.out" }, t).to(bt, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)" }, t + 0.18); },
    nav(sc, g) { const c = col(g), w = T(sc, "lat", "", 1380, 48, "width:440px;text-align:right;font-size:28px;letter-spacing:.3em");
      w.innerHTML = g.chapters.map((n, i) => '<span style="margin-left:18px;color:' + (i + 1 === g.ch ? "#fff" : "#5d6480") + ";text-shadow:" + (i + 1 === g.ch ? "0 0 14px " + c[0] : "none") + '">' + ["I", "II", "III"][i] + (i + 1 === g.ch ? ' <span style="font-family:Noto Serif SC;letter-spacing:.1em">' + n + "</span>" : "") + "</span>").join("");
      tl.from(w, { opacity: 0, duration: 0.5 }, 0.3); },
    sub(el, s, e) { tl.fromTo(el, { autoAlpha: 0, filter: "blur(10px)" }, { autoAlpha: 1, filter: "blur(0px)", duration: 0.22 }, s).set(el, { autoAlpha: 0 }, e); },
    trans(sc, t, g) { const c = col(g), f = D("ov", R); f.style.cssText = "inset:0;opacity:0;background:radial-gradient(circle at 55% 48%, #fff 0%, #eef2ff 30%, " + c[0] + " 62%, transparent 92%)";
      tl.to(f, { opacity: 1, duration: 0.24, ease: "power2.in" }, t - 0.24).to(f, { opacity: 0, duration: 0.55, ease: "power2.out" }, t + 0.02); }
  };
})();
