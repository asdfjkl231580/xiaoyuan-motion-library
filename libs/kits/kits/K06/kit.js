// K06 瑞士大字：每个位置一个同名函数，写法见 docs/写一套新的.md
K.K06 = (() => {
  const X = "expo.out", RED = "#e30613", cut = (e, t) => tl.from(e, { opacity: 0, duration: 0.01 }, t);
  const blk = (sc, cls, x, y, w, h) => T(sc, cls, "", x, y, "width:" + w + "px;height:" + h + "px");
  return {
    bg(sc, g) { if (g.type === "keyword" || g.type === "number") sc.classList.add("inv"); if (g.type === "chapter") sc.classList.add("redbg"); D("grid", sc);
      cut(D("id", sc, String(g.i + 1).padStart(2, "0") + " / " + { hook: "入门", keyword: "关键词", point: "问题", preview: "目录", intro: "作者", chapter: "章节", flow: "步骤", shot: "图示", mindmap: "结构", number: "数字", recap: "回顾", follow: "互动" }[g.type] + " — " + META.en), 0.1); },
    hook(sc, g) { const t = T(sc, "hv", g.title, 40, 520, "font-size:520px"); tl.from(t, { x: 2000, duration: 0.45, ease: X }, 0.2).to(t, { x: -260, duration: g.dur - 0.9, ease: "none" }, 0.9);
      tl.from(blk(sc, "red", 1280, 0, 640, 600), { yPercent: -100, duration: 0.35, ease: X }, 0.6); const p = g.subtitle.split("＝");
      cut(T(sc, "cn", p[0], 80, 160, "font-size:96px;line-height:1.1"), 1.1); if (p[1]) cut(T(sc, "cn", "＝" + p[1], 80, 280, "font-size:96px;line-height:1.1"), 1.5);
      tl.from(T(sc, "blk", "", 80, 420, "width:1120px;height:18px;transform-origin:0 50%"), { scaleX: 0, duration: 0.3, ease: X }, 1.9);
      const inv = T(sc, "", "", 0, 0, "width:1920px;height:1080px;background:#fff;mix-blend-mode:difference;opacity:0"); tl.set(inv, { opacity: 1 }, 2.55).set(inv, { opacity: 0 }, 2.67).set(inv, { opacity: 1 }, 2.79).set(inv, { opacity: 0 }, 3.2); },
    keyword(sc, g) { const k = g.kt, parts = g.html.replace(/<\/?b>/g, "|").split("|"), w = T(sc, /[一-龥]/.test(g.key) ? "cn" : "hv", g.key, 0, 0, "font-size:" + fz(g.key, g.key.length > 3 ? 470 : 640, 1000, 0.58) + "px;line-height:1;letter-spacing:-.04em;transform-origin:0 0");
      gsap.set(w, { rotation: -90, x: 60, y: 1060 }); tl.from(w, { y: 2400, duration: 0.5, ease: X }, 0.2).set(w, { color: RED }, k).to(w, { y: 1010, duration: g.dur, ease: "none" }, 0.7);
      const L = parts[0].split(/(?<=[，、])/).filter((s) => s.trim()); L.forEach((s, i) => cut(T(sc, "cn", s, 880, 200 + i * 124, "font-size:" + (L.length > 2 ? 84 : 100) + "px;line-height:1.1"), 0.5 + i * 0.25));
      tl.from(T(sc, "red", "", 880, 220 + L.length * 124, "width:960px;height:18px;transform-origin:0 50%"), { scaleX: 0, duration: 0.3, ease: X }, k - 0.1);
      cut(T(sc, "cn", "→ " + g.key + (parts[2] || ""), 880, 270 + L.length * 124, "font-size:110px;line-height:1.1;color:" + RED), k);
      const sq = blk(sc, "red", 1640, 800, 280, 280); tl.from(sq, { xPercent: 100, duration: 0.3, ease: X }, k + 0.2); },
    point(sc, g) { cut(T(sc, "cn", g.heading, 80, 150, "font-size:120px;line-height:1"), 0.3); const sq = blk(sc, "red", 1440, 0, 480, 480); tl.from(sq, { yPercent: -100, duration: 0.35, ease: X }, 0.5);
      const xx = T(sc, "hv", "×", 1440, -60, "width:480px;text-align:center;font-size:560px;color:#fff;letter-spacing:0"); cut(xx, 0.85);
      g.items.forEach((s, i) => { const y = 340 + i * 190, t = g.cues[i], r = T(sc, "blk", "", 80, y, "width:1280px;height:14px;transform-origin:0 50%"); tl.from(r, { scaleX: 0, duration: 0.25, ease: X }, t - 0.15);
        cut(T(sc, "hv", "0" + (i + 1), 80, y + 36, "font-size:110px;color:" + RED + ";letter-spacing:-.04em"), t); const e = T(sc, "cn", s, 280, y + 34, "font-size:" + (s.length > 10 ? 84 : 110) + "px;line-height:1.1"); tl.from(e, { x: 200, duration: 0.3, ease: X }, t); cut(e, t); }); },
    preview(sc, g) { cut(T(sc, "cn", g.title, 80, 130, "font-size:84px;line-height:1"), 0.3); const step = Math.min(0.55, (g.dur - 2) / 3), C = [["#000", "#fff"], [RED, "#fff"], ["#e9e9e9", "#000"]];
      g.chapters.forEach((n, i) => { const t = 0.8 + i * step, b = T(sc, "", "", 0, 260 + i * 210, "width:1920px;height:210px;overflow:hidden;background:" + C[i][0] + ";color:" + C[i][1]);
        T(b, "hv", "0" + (i + 1), 60, -34, "font-size:300px"); T(b, "cn", n, 560, 34, "font-size:130px;line-height:1.1"); T(b, "", "→", 1700, 20, "font-size:140px;line-height:1.1");
        tl.from(b, { x: i % 2 ? -1920 : 1920, duration: 0.4, ease: X }, t); }); },
    intro(sc, g) { const c = T(sc, "red", "", 1300, 110, "width:460px;height:460px;border-radius:50%"); tl.from(c, { scale: 0, duration: 0.35, ease: X }, 0.3);
      cut(T(sc, "cn", g.greeting, 80, 170, "font-size:84px;line-height:1.1"), 0.5); const n = T(sc, "cn", g.name, 40, 440, "font-size:620px;line-height:1;letter-spacing:-.04em"); tl.from(n, { x: -1600, duration: 0.45, ease: X }, 0.7);
      const t = g.st; tl.from(T(sc, "blk", "", 80, 400, "width:1100px;height:18px;transform-origin:0 50%"), { scaleX: 0, duration: 0.3, ease: X }, 1.0);
      cut(T(sc, "cn", g.slogan, 80, 290, "font-size:68px;line-height:1.1"), t); tl.to(c, { x: 80, y: 420, duration: 0.3, ease: X }, t); },
    chapter(sc, g) { const n = T(sc, "hv", String(g.n), 1000, -160, "font-size:1500px;line-height:1300px;color:#000"); tl.from(n, { x: 1200, duration: 0.45, ease: X }, 0.1);
      cut(T(sc, "", "Chapter 0" + g.n + " / 03", 80, 330, "font-size:56px;letter-spacing:.02em"), 0.4); tl.from(T(sc, "", "", 80, 420, "width:880px;height:18px;background:#fff;transform-origin:0 50%"), { scaleX: 0, duration: 0.3, ease: X }, 0.5);
      const e = T(sc, "cn", g.name, 70, 470, "font-size:230px;line-height:1.1"); tl.from(e, { x: -1400, duration: 0.4, ease: X }, 0.6); },
    flow(sc, g) { cut(T(sc, "cn", g.title, 80, 130, "font-size:60px"), 0.2); const ys = [240, 464, 688], sq = blk(sc, "red", 800, 254, 1040, 196), ns = [], rows = []; gsap.set(sq, { opacity: 0 });
      g.items.forEach((s, i) => { ns.push(T(sc, "hv", String(i + 1), 60, 180, "font-size:900px;line-height:760px;opacity:0")); rows.push(T(sc, "cn", s, 800, ys[i], "width:1040px;height:210px;border-top:14px solid #000;padding-top:30px;font-size:110px;color:#bdbdbd")); });
      tl.from(rows, { opacity: 0, duration: 0.01, stagger: 0.09 }, 0.25);
      g.items.forEach((s, i) => { const t = g.cues[i]; tl.set(ns, { opacity: 0 }, t).set(ns[i], { opacity: 1 }, t).from(ns[i], { x: -120, duration: 0.3, ease: X }, t);
        tl.set(sq, { opacity: 1 }, t).to(sq, { y: ys[i] - 240, duration: i ? 0.25 : 0.01, ease: X }, t); tl.set(rows, { color: "#bdbdbd" }, t).set(rows[i], { color: "#fff" }, t + (i ? 0.12 : 0)); if (i) tl.set(rows[i - 1], { color: "#000" }, t); }); },
    shot(sc, g) { const o = shot(sc, g, 1200, 80, 150), t = g.zt; o.img.style.filter = "grayscale(1) contrast(1.1)"; tl.from(o.box, { clipPath: "inset(0 0 100% 0)", duration: 0.4, ease: X }, 0.2);
      zoom(o, t - 0.3, 0.5, X);
      const hl = D("hl", o.inn), h1 = D("red", o.inn), v1 = D("red", o.inn); hl.style.cssText = "left:" + (o.x - 10) + "px;top:" + (o.y - 10) + "px;width:" + (o.rw + 20) + "px;height:" + (o.rh + 20) + "px";
      h1.style.cssText = "left:0;top:" + o.cy + "px;width:" + o.w + "px;height:2px"; v1.style.cssText = "left:" + o.cx + "px;top:0;width:2px;height:" + o.h * 1.3 + "px";
      tl.from(h1, { scaleX: 0, transformOrigin: "0 50%", duration: 0.3, ease: X }, t).from(v1, { scaleY: 0, transformOrigin: "50% 0", duration: 0.3, ease: X }, t + 0.1); cut(hl, t + 0.3); tl.set([h1, v1], { opacity: 0 }, t + 0.7);
      const sq = blk(sc, "red", 1360, 150, 120, 120); tl.from(sq, { scale: 0, duration: 0.25, ease: X }, t + 0.2); cut(T(sc, "", "Fig. " + String(g.i + 1).padStart(2, "0"), 1510, 180, "font-size:44px"), t + 0.2);
      tl.from(T(sc, "blk", "", 1360, 310, "width:480px;height:14px;transform-origin:0 50%"), { scaleX: 0, duration: 0.3, ease: X }, t + 0.3);
      cut(T(sc, "cn", g.label, 1360, 350, "width:480px;white-space:normal;font-size:76px;line-height:1.2"), t + 0.4); },
    mindmap(sc, g) { const Q = [[0, 130], [960, 130], [0, 510], [960, 510]], cells = g.items.map((s, i) => { const c = T(sc, "", "", Q[i][0], Q[i][1], "width:960px;height:380px;overflow:hidden;color:#bdbdbd");
        T(c, "hv", "0" + (i + 1), i % 2 ? 560 : 60, 30, "font-size:230px"); T(c, "cn", s, i % 2 ? 180 : 60, 250, "width:" + (i % 2 ? 700 : 760) + "px;text-align:" + (i % 2 ? "right" : "left") + ";font-size:76px;line-height:1.1"); return c; });
      tl.from(T(sc, "blk", "", 0, 503, "width:1920px;height:14px;transform-origin:0 50%"), { scaleX: 0, duration: 0.35, ease: X }, 0.2).from(T(sc, "blk", "", 953, 130, "width:14px;height:760px;transform-origin:50% 0"), { scaleY: 0, duration: 0.35, ease: X }, 0.3);
      const c = T(sc, "cn", g.center, 760, 410, "width:400px;height:200px;line-height:200px;text-align:center;background:#000;color:#fff;font-size:84px;z-index:3"); tl.from(c, { scale: 0, duration: 0.3, ease: X }, 0.5);
      g.items.forEach((s, i) => { const t = g.cues[i]; tl.set(cells, { background: "transparent", color: "#bdbdbd" }, t); cells.forEach((c, j) => { if (j < i) tl.set(c, { color: "#000" }, t); }); tl.set(cells[i], { background: RED, color: "#fff" }, t).from(cells[i].children, { x: i % 2 ? 160 : -160, duration: 0.3, ease: X }, t); }); },
    number(sc, g) { const n = T(sc, "hv", "", 40, 150, "font-size:640px"); count(n, g.value, 0.3, 1.2, (v) => Math.round(v) + g.suffix); tl.from(n, { x: -1900, duration: 0.45, ease: X }, 0.2).to(n, { x: 60, duration: g.dur, ease: "none" }, 0.7);
      const sq = blk(sc, "red", 1480, 0, 440, 440); tl.from(sq, { yPercent: -100, duration: 0.35, ease: X }, 0.6); cut(T(sc, "", g.prefix, 1480, 40, "width:440px;text-align:center;font-size:330px;line-height:360px;color:#fff"), 0.95);
      const b = T(sc, "red", "", 0, 740, "width:1920px;height:150px;transform-origin:0 50%"); tl.from(b, { scaleX: 0, duration: 0.35, ease: X }, 1.5); cut(T(sc, "cn", g.label, 80, 754, "font-size:100px;line-height:120px;color:#fff"), 1.7); },
    recap(sc, g) { const h = T(sc, "cn", g.done, 60, 130, "font-size:230px;line-height:1"); tl.from(h, { x: -1900, duration: 0.45, ease: X }, 0.2); tl.from(blk(sc, "red", 1500, 110, 340, 250), { scale: 0, duration: 0.3, ease: X }, 0.6); cut(T(sc, "hv", "3/3", 1500, 150, "width:340px;text-align:center;font-size:170px;color:#fff;letter-spacing:-.04em"), 0.85);
      g.chapters.forEach((n, i) => { const t = 0.9 + i * 0.45, b = T(sc, "blk", "", 80, 430 + i * 160, "width:1760px;height:140px;transform-origin:0 50%;color:#fff;overflow:hidden"); T(b, "hv", "0" + (i + 1), 30, 10, "font-size:120px;color:" + RED); T(b, "cn", n, 260, 6, "font-size:100px;line-height:128px"); T(b, "cn", "✓ DONE", 1400, 24, "font-size:70px;line-height:92px");
        tl.from(b, { scaleX: 0, duration: 0.35, ease: X }, t); cut(b.children, t + 0.25); }); },
    follow(sc, g) { const t = g.ft; cut(T(sc, "cn", g.line, 80, 150, "font-size:130px;line-height:1.1"), 0.3); tl.from(T(sc, "blk", "", 80, 330, "width:1760px;height:18px;transform-origin:0 50%"), { scaleX: 0, duration: 0.35, ease: X }, 0.6);
      const a = T(sc, "cn", g.button, 80, 420, "width:900px;height:380px;line-height:380px;text-align:center;font-size:200px;color:#fff;background:" + RED), b = T(sc, "cn", g.done, 80, 420, "width:900px;height:380px;line-height:380px;text-align:center;font-size:200px;color:#fff;background:#000");
      tl.from(a, { x: -1100, duration: 0.4, ease: X }, 0.9); gsap.set(b, { opacity: 0 }); tl.set(b, { opacity: 1 }, t).fromTo(b, { scale: 1.12 }, { scale: 1, transformOrigin: "0 100%", duration: 0.3, ease: X }, t);
      cut(T(sc, "hv", "←", 1060, 400, "font-size:420px;color:" + RED + ";letter-spacing:0"), 1.4);
      const inv = T(sc, "", "", 0, 0, "width:1920px;height:1080px;background:#fff;mix-blend-mode:difference;opacity:0;z-index:60"); tl.set(inv, { opacity: 1 }, t).set(inv, { opacity: 0 }, t + 0.1).set(inv, { opacity: 1 }, t + 0.2).set(inv, { opacity: 0 }, t + 0.3); },
    nav(sc, g) { const e = T(sc, "", '<span style="display:inline-block;width:26px;height:26px;background:' + RED + ';margin-right:16px"></span>0' + g.ch + " / 03 — <span class='cn'>" + g.chapters[g.ch - 1] + "</span>", 1400, 64, "width:440px;text-align:right;font-size:30px;letter-spacing:.04em;white-space:nowrap"); cut(e, 0.2); },
    sub(el, s, e) { tl.set(el, { autoAlpha: 1 }, s).set(el, { autoAlpha: 0 }, e); },
    trans(sc, t, g) { const c = g.i % 2 ? RED : "#000", f = D("ov", R); f.style.cssText = "right:0;top:0;width:640px;height:600px;background:" + c + ";transform-origin:100% 0;visibility:hidden";
      tl.set(f, { visibility: "visible" }, t - 0.3).fromTo(f, { scale: 0.2 }, { scale: 3.4, duration: 0.3, ease: "power4.in" }, t - 0.3).to(f, { x: 2400, duration: 0.3, ease: X }, t + 0.04).set(f, { visibility: "hidden" }, t + 0.36); }
  };
})();
