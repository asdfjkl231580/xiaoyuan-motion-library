// K10 漫画波普：每个位置一个同名函数，写法见 docs/写一套新的.md
K.K10 = (() => {
  const RED = "#ff2d2d", CY = "#19c8ff", YE = "#ffd60a", PK = "#ff7ac8", GN = "#2bd96b", EL = "elastic.out(1.1, 0.45)";
  const BG = { hook: YE, keyword: CY, point: RED, preview: PK, intro: YE, flow: CY, shot: YE, mindmap: PK, number: RED, recap: CY, follow: YE };
  const burst = (cx, cy, r1, r2, n, rot) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * 6.2832 + (rot || 0), r = i % 2 ? r1 : r2 * (0.86 + rnd(i + n) * 0.28); p.push((cx + Math.cos(a) * r).toFixed(1) + "," + (cy + Math.sin(a) * r).toFixed(1)); } return p.join(" "); };
  const bst = (sc, cx, cy, r1, r2, n, fill, t, sw) => { const e = S("polygon", { points: burst(cx, cy, r1, r2, n), fill: fill, stroke: "#000", "stroke-width": sw || 12, "stroke-linejoin": "round" }, sc._sv); tl.from(e, { scale: 0, rotation: -120, svgOrigin: cx + " " + cy, duration: 0.45, ease: "back.out(2.2)" }, t); return e; };
  const spd = (sc, g) => { const e = D("spd", sc); sc.insertBefore(e, sc.firstChild); tl.to(e, { rotation: 8 * g.dur, duration: g.dur + 1.2, ease: "none" }, 0); };
  // 一个字一个字砸下来，落地时压扁再弹回
  const slam = (el, t, gap) => { split(el).forEach((c, i) => { const s = t + i * (gap || 0.11); tl.from(c, { scale: 4, opacity: 0, rotation: (rnd(i) - 0.5) * 60, duration: 0.16, ease: "power4.in" }, s).fromTo(c, { scaleY: 0.6, scaleX: 1.25 }, { scaleY: 1, scaleX: 1, immediateRender: false, transformOrigin: "50% 100%", duration: 0.5, ease: "elastic.out(1.2, 0.4)" }, s + 0.16); }); return el; };
  const shake = (sc, t) => tl.to(sc, { x: 14, y: -10, duration: 0.04, repeat: 9, yoyo: true, ease: "steps(1)" }, t);
  const pop = (e, t, o) => tl.from(e, Object.assign({ scale: 0, duration: 0.5, ease: EL }, o || {}), t);
  const sfx = (sc, text, x, y, size, col, rot, t) => { const e = T(sc, "sfx", text, x, y, "font-size:" + size + "px;color:" + col + ";transform:rotate(" + rot + "deg);z-index:6"); pop(e, t, { rotation: rot - 40 }); return e; };
  const bub = (sc, html, x, y, size, t, css) => { const e = D("bub", sc, html); e.style.cssText = "left:" + x + "px;top:" + y + "px;font-size:" + size + "px;padding:" + size * 0.45 + "px " + size * 0.95 + "px;" + (css || ""); pop(e, t, { transformOrigin: "20% 0%" }); tl.to(e, { rotation: -1.5, duration: 0.3, repeat: 3, yoyo: true, ease: "sine.inOut" }, t + 0.6); return e; };
  const lab = (sc, text, x, y, size, t, rot) => { const e = D("lab", sc, text); e.style.cssText = "left:" + x + "px;top:" + y + "px;font-size:" + size + "px;padding:" + size * 0.12 + "px " + size * 0.55 + "px;transform:rotate(" + (rot || -3) + "deg);z-index:5"; tl.from(e, { x: -900, duration: 0.4, ease: "back.out(1.6)" }, t); return e; };
  return {
    bg(sc, g) { sc.style.background = g.type === "chapter" ? [YE, CY, PK][g.n - 1] : BG[g.type]; D("dots", sc); sc._sv = SV(sc); },
    hook(sc, g) { spd(sc, g); const s = bst(sc, 960, 440, 330, 640, 18, RED, 0.15, 14); tl.to(s, { rotation: 14, duration: g.dur, ease: "none" }, 0.6);
      slam(T(sc, "imp", g.title, 0, 210, "width:1920px;text-align:center;font-size:" + fz(g.title, 400, 1500, 0.5) + "px;transform:skewX(-7deg) rotate(-3deg)"), 0.55); shake(sc, 0.7);
      sfx(sc, "啥?!", 1380, 70, 110, CY, 12, 1.5); bub(sc, g.subtitle, 360, 700, 72, 1.9); },
    keyword(sc, g) { const k = g.kt, parts = g.html.replace(/<\/?b>/g, "|").split("|"); spd(sc, g); bub(sc, parts[0].replace(/，$/, "") + "……", 150, 90, parts[0].length > 12 ? 60 : 76, 0.3);
      const s = bst(sc, 960, 560, 300, 560, 16, YE, k - 0.35, 14); tl.to(s, { rotation: 10, duration: g.dur, ease: "none" }, k);
      slam(T(sc, /[一-龥]/.test(g.key) ? "cnb" : "imp", g.key, 0, 400, "width:1920px;text-align:center;font-size:" + (g.key.length > 3 ? 340 : 360) + "px;transform:skewX(-6deg) rotate(-2deg);color:" + RED + ";-webkit-text-stroke-color:#000"), k - 0.15, 0.08); shake(sc, k);
      if (parts[2] && parts[2].trim()) sfx(sc, parts[2].trim() + "!", 1330, 800, 110, "#fff", -8, k + 0.5); sfx(sc, "就是它!", 1400, 250, 100, PK, 10, k + 0.3); },
    point(sc, g) { lab(sc, g.heading + "……", 110, 70, 90, 0.2); sfx(sc, "晕~", 1500, 90, 150, YE, 10, 0.9);
      g.items.forEach((s, i) => { const y = 280 + i * 200, t = g.cues[i], p = D("pn", sc, s); p.style.cssText = "left:" + (170 + i * 70) + "px;top:" + y + "px;width:1250px;height:160px;line-height:136px;padding-left:190px;font-size:" + (s.length > 10 ? 64 : 76) + "px;font-weight:700;transform:skewX(-8deg);overflow:visible";
        tl.from(p, { x: 1900, duration: 0.3, ease: "power4.out" }, t - 0.1); shake(sc, t + 0.2); const b = bst(sc, 250 + i * 70, y + 80, 62, 110, 11, YE, t + 0.2, 9); sc.appendChild(sc._sv); sc._sv.style.zIndex = 4;
        const x = T(sc, "sfx", "✗", 212 + i * 70, y + 18, "font-size:110px;color:" + RED + ";z-index:6"); pop(x, t + 0.3); }); },
    preview(sc, g) { spd(sc, g); bub(sc, g.title + "！", 420, 70, 76, 0.2); const step = Math.min(0.55, (g.dur - 2) / 3), C = [YE, CY, GN];
      g.chapters.forEach((n, i) => { const x = 380 + i * 580, t = 0.8 + i * step, c = T(sc, "", "", x - 190, 300, "width:380px;height:380px;border-radius:50%;background:" + C[i] + ";border:14px solid #000;box-shadow:16px 16px 0 #000");
        tl.from(c, { y: -900, duration: 0.5, ease: "bounce.out" }, t); tl.from(T(sc, "imp", String(i + 1), x - 190, 330, "width:380px;text-align:center;font-size:300px"), { scale: 0, rotation: -90, duration: 0.5, ease: EL }, t + 0.35);
        const l = lab(sc, n, x - 190, 720, 72, t + 0.4, [-3, 2, -2][i]); l.style.width = "380px"; l.style.textAlign = "center"; l.style.padding = "8px 0"; }); },
    intro(sc, g) { spd(sc, g); const p = D("pn", sc); p.style.cssText = "left:130px;top:150px;width:620px;height:700px;background:" + CY + ";transform:rotate(-3deg)"; pop(p, 0.15, { rotation: -30, ease: "back.out(1.9)" });
      p.innerHTML = '<svg width="620" height="700" viewBox="0 0 620 700"><g stroke="#000" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"><path d="M120 720 C130 560 490 560 500 720 Z" fill="#ff2d2d"/><circle cx="310" cy="330" r="190" fill="#ffe0bd"/><path d="M130 300 C110 120 300 70 380 130 C500 100 540 240 490 320 C450 250 400 230 330 240 C260 250 200 240 130 300 Z" fill="#000"/><circle cx="250" cy="350" r="26" fill="#fff"/><circle cx="380" cy="350" r="26" fill="#fff"/><circle cx="256" cy="354" r="8" fill="#000"/><circle cx="386" cy="354" r="8" fill="#000"/><path d="M240 420 C280 480 350 480 390 420 Z" fill="#fff"/></g></svg>';
      bub(sc, g.greeting, 860, 130, 70, 0.6, "border-radius:60px"); slam(T(sc, "cnb", g.name, 850, 320, "font-size:330px;transform:skewX(-6deg) rotate(-2deg)"), 0.9, 0.2); shake(sc, 1.1);
      sfx(sc, "嗨!", 620, 60, 150, PK, -12, 1.2); lab(sc, g.slogan, 850, 740, 56, g.st, 2); },
    chapter(sc, g) { spd(sc, g); const C = [RED, YE, CY][g.n - 1], s = bst(sc, 560, 500, 280, 520, 16, C, 0.1, 14); tl.to(s, { rotation: 20, duration: g.dur, ease: "none" }, 0.5);
      slam(T(sc, "imp", String(g.n), 360, 180, "width:400px;text-align:center;font-size:640px"), 0.3); shake(sc, 0.46); sfx(sc, "第" + g.n + "章!", 940, 200, 130, g.n === 1 ? CY : RED, -8, 0.6);
      slam(T(sc, "cnb", g.name, 900, 400, "font-size:210px;transform:skewX(-6deg) rotate(-2deg)"), 0.8, 0.08); },
    flow(sc, g) { lab(sc, g.title + "！", 90, 60, 86, 0.15); const box = [[90, 240, 560, 660, -3], [690, 220, 560, 680, 2], [1290, 270, 540, 640, -2]], fx = ["CLICK!", "OK!", "GO!"];
      g.items.forEach((s, i) => { const b = box[i], t = g.cues[i] - 0.3, p = D("pn", sc); p.style.cssText = "left:" + b[0] + "px;top:" + b[1] + "px;width:" + b[2] + "px;height:" + b[3] + "px"; gsap.set(p, { rotation: b[4] });
        D("", p).style.cssText = "position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 120%, #ffd60a 0 5deg, #fff 5deg 10deg)"; const u = T(p, "", s, 0, b[3] - 190, "width:100%;text-align:center;font-size:84px;font-weight:700"), f = T(p, "sfx", fx[i], 240, 110, "font-size:96px;color:" + RED + ";transform:rotate(-10deg)");
        tl.from(p, { scale: 0, rotation: b[4] - 30, duration: 0.5, ease: "back.out(1.9)" }, t).from(f, { scale: 0, duration: 0.4, ease: "elastic.out(1.2, 0.4)" }, t + 0.4).from(u, { y: 200, duration: 0.35, ease: "back.out(2)" }, t + 0.25);
        bst(sc, b[0] + 30, b[1] + 30, 70, 120, 12, RED, t + 0.3, 9); const n = T(sc, "imp", String(i + 1), b[0] + 2, b[1] - 48, "font-size:130px;-webkit-text-stroke-width:8px;text-shadow:none;z-index:6"); pop(n, t + 0.42, { ease: "back.out(3)", duration: 0.3 }); });
      sc.appendChild(sc._sv); sc._sv.style.zIndex = 5; },
    shot(sc, g) { const t = g.zt, p = D("pn", sc), o = shot(p, g, 1180, 0, 0); p.style.cssText = "left:100px;top:130px;width:1204px;height:" + (o.h + 24) + "px"; gsap.set(p, { rotation: -2 }); pop(p, 0.15, { rotation: -30, ease: "back.out(1.9)" });
      zoom(o, t - 0.3, 0.5, "back.out(1.4)");
      const hl = D("", o.inn); hl.style.cssText = "position:absolute;left:" + (o.x - 14) + "px;top:" + (o.y - 14) + "px;width:" + (o.rw + 28) + "px;height:" + (o.rh + 28) + "px;border:9px solid " + RED + ";border-radius:16px;box-shadow:0 0 0 5px #000, inset 0 0 0 4px #000"; pop(hl, t + 0.2, { scale: 3 }); tl.to(hl, { scale: 1.15, duration: 0.25, yoyo: true, repeat: 7, ease: "sine.inOut" }, t + 0.8);
      sfx(sc, "这里!", 1340, 90, 130, RED, 8, t + 0.2); shake(sc, t + 0.3); const b = bub(sc, g.label, 1360, 360, 58, t + 0.4, "white-space:normal;width:480px;line-height:1.3;padding:36px 40px;font-weight:700");
      bst(sc, 1740, 800, 60, 110, 10, CY, t + 0.7, 9); sc._sv.style.zIndex = 4; },
    mindmap(sc, g) { const cx = 960, cy = 450, Q = [[120, 110], [1260, 110], [120, 600], [1260, 600]], C = ["#fff", YE, CY, "#fff"]; const s = bst(sc, cx, cy, 200, 330, 16, RED, 0.15, 14); tl.to(s, { rotation: 12, duration: g.dur, ease: "none" }, 0.6);
      slam(T(sc, "cnb", g.center, cx - 300, cy - 60, "width:600px;text-align:center;font-size:110px;z-index:6"), 0.5, 0.07);
      g.items.forEach((x, i) => { const q = Q[i], t = g.cues[i], b = bub(sc, x, q[0], q[1], x.length > 6 ? 58 : 68, t, "width:540px;text-align:center;padding:44px 0;font-weight:700;background:" + C[i] + ";transform-origin:" + (q[0] < cx ? "100%" : "0%") + " " + (q[1] < cy ? "100%" : "0%")); shake(sc, t + 0.1);
        const n = T(sc, "imp", String(i + 1), q[0] - 30, q[1] - 70, "font-size:120px;-webkit-text-stroke-width:8px;text-shadow:8px 8px 0 #000;z-index:7"); pop(n, t + 0.2, { ease: "back.out(3)", duration: 0.3 }); }); },
    number(sc, g) { spd(sc, g); const s = bst(sc, 960, 430, 380, 700, 20, YE, 0.15, 14); tl.to(s, { rotation: 14, duration: g.dur, ease: "none" }, 0.6);
      const n = T(sc, "imp", "", 0, 230, "width:1920px;text-align:center;font-size:420px;transform:skewX(-7deg) rotate(-3deg)"); count(n, g.value, 0.4, 1.3, (v) => g.prefix + Math.round(v) + g.suffix); pop(n, 0.3, { scale: 3, ease: "power4.in", duration: 0.2 }); shake(sc, 0.5); tl.to(n, { scale: 1.12, duration: 0.15, yoyo: true, repeat: 1 }, 1.7); shake(sc, 1.7);
      sfx(sc, "哇!", 1440, 80, 170, CY, 12, 1.8); bub(sc, g.label, 520, 740, 72, 1.5, "font-weight:700");
      [[200, 250, 50], [300, 720, 36], [1680, 520, 44], [1560, 800, 30]].forEach((p, i) => bst(sc, p[0], p[1], p[2] * 0.5, p[2], 5, "#fff", 1.0 + i * 0.12, 7)); },
    recap(sc, g) { spd(sc, g); slam(T(sc, "cnb", g.done, 0, 70, "width:1920px;text-align:center;font-size:210px;transform:skewX(-6deg) rotate(-2deg)"), 0.2, 0.09); shake(sc, 0.4); sfx(sc, "CLEAR!", 1400, 250, 110, YE, 10, 0.9);
      g.chapters.forEach((n, i) => { const x = 420 + i * 540, t = 0.9 + i * 0.45; const st = bst(sc, x, 560, 90, 190, 5, YE, t, 12); tl.to(st, { rotation: 360, duration: 0.6, ease: "power2.out" }, t);
        pop(T(sc, "sfx", "✓", x - 60, 490, "width:120px;text-align:center;font-size:130px;color:" + GN + ";z-index:6"), t + 0.3); const l = lab(sc, n, x - 190, 780, 68, t + 0.35, [-3, 2, -2][i]); l.style.width = "380px"; l.style.textAlign = "center"; l.style.padding = "8px 0"; }); },
    follow(sc, g) { const t = g.ft; spd(sc, g); bub(sc, g.line, 250, 90, 90, 0.3, "font-weight:700");
      const mk = (txt, bg) => { const e = T(sc, "cnb", txt, 560, 470, "width:800px;height:270px;line-height:240px;text-align:center;font-size:150px;background:" + bg + ";border:14px solid #000;border-radius:60px;box-shadow:0 26px 0 #000;text-shadow:8px 8px 0 #000;-webkit-text-stroke-width:10px"); return e; };
      const a = mk(g.button, RED), b = mk(g.done, GN); pop(a, 0.9); gsap.set(b, { opacity: 0 });
      tl.to(a, { y: 22, boxShadow: "0 4px 0 #000", duration: 0.1 }, t - 0.1).set(a, { opacity: 0 }, t).set(b, { opacity: 1 }, t).fromTo(b, { y: 22, scale: 0.92 }, { y: 0, scale: 1, duration: 0.6, ease: EL }, t); shake(sc, t);
      const s = bst(sc, 960, 600, 500, 760, 22, "#fff", t, 12); sc._sv.style.zIndex = 0; sfx(sc, "THANKS!", 1320, 330, 120, CY, 10, t + 0.2); sfx(sc, "点它!", 250, 520, 120, PK, -12, 1.5); },
    nav(sc, g) { const e = D("lab", sc, "第" + g.ch + "章 " + g.chapters[g.ch - 1]); e.style.cssText = "left:1500px;top:40px;font-size:38px;padding:6px 26px;transform:rotate(2deg);z-index:8;box-shadow:6px 6px 0 #fff"; tl.from(e, { x: 600, duration: 0.4, ease: "back.out(1.6)" }, 0.4); },
    sub(el, s, e) { tl.fromTo(el, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(3)" }, s).set(el, { autoAlpha: 0 }, e); },
    trans(sc, t, g) { const f = D("ov", R); f.style.cssText = "left:0;top:0;width:1920px;height:1080px;background:" + (g.i % 2 ? "#000" : RED) + ";clip-path:polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)";
      tl.to(f, { clipPath: "polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)", duration: 0.28, ease: "power3.in" }, t - 0.3).to(f, { clipPath: "polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%)", duration: 0.3, ease: "power3.out" }, t + 0.04); }
  };
})();
