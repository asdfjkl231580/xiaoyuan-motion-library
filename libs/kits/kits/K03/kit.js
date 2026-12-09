// K03 杂志排版：每个位置一个同名函数，写法见 docs/写一套新的.md
K.K03 = (() => {
  const RED = "#d6301f", SEC = { hook: "A BEGINNER’S GUIDE", keyword: "PULL QUOTE", point: "THE PROBLEM", preview: "CONTENTS", intro: "EDITOR", chapter: "CHAPTER", flow: "STEP BY STEP", shot: "FIGURE", mindmap: "ANATOMY", number: "BY THE NUMBERS", recap: "RECAP", follow: "LETTERS" };
  // 遮罩里的字：返回里面那层，从下面升上来
  const mk = (sc, cls, html, x, y, h, css) => { const m = D("mk", sc); m.style.cssText = "left:" + x + "px;top:" + y + "px;height:" + h + "px"; const e = D(cls, m, html); e.style.cssText = "line-height:" + h + "px;" + (css || ""); return e; };
  const up = (e, t, d) => tl.from(e, { yPercent: 108, duration: d || 0.8, ease: "power4.out" }, t);
  const rule = (sc, x, y, w, t) => { const r = T(sc, "rule", "", x, y, "width:" + w + "px"); tl.from(r, { scaleX: 0, duration: 0.8, ease: "power3.inOut" }, t); return r; };
  return {
    bg(sc, g) { const top = T(sc, "top", "<span>ISSUE 01 — " + META.series + "</span><span>" + (g.ch && g.type !== "chapter" ? "" : SEC[g.type]) + "</span><span>P. " + String(g.i + 1).padStart(2, "0") + "</span>", 110, 60);
      if (g.type === "chapter") return; tl.from(top.children, { opacity: 0, y: -14, duration: 0.5, stagger: 0.08 }, 0.1); rule(sc, 110, 108, 1700, 0.1); },
    hook(sc, g) { const t = mk(sc, "d", g.title, 96, 140, 500, "font-size:" + fz(g.title, 470, 1640, 0.56) + "px;letter-spacing:-.035em");
      tl.from(split(t), { yPercent: 105, duration: 1.0, stagger: 0.07, ease: "power4.out" }, 0.3);
      tl.from(T(sc, "", "", 1560, 510, "width:74px;height:74px;border-radius:50%;background:" + RED), { scale: 0, duration: 0.5, ease: "back.out(2.5)" }, 1.3);
      rule(sc, 110, 680, 1700, 1.1); up(mk(sc, "h", g.subtitle.replace("＝", '<span class="red">＝</span>'), 110, 720, 110, "font-size:72px"), 1.5);
      tl.from(T(sc, "", '<span class="it" style="font-size:30px;color:#111">Editor’s note</span><br>给完全零基础的人。', 1380, 724, "width:430px;font-size:26px;line-height:1.75;color:#555;border-left:2px solid #111;padding-left:28px"), { opacity: 0, x: 30, duration: 0.7 }, 1.9);
      tl.to(t.parentNode, { scale: 1.03, transformOrigin: "0 100%", duration: g.dur, ease: "none" }, 0); },
    keyword(sc, g) { const q = T(sc, "d red", "“", 110, 90, "font-size:520px;line-height:520px"); tl.from(q, { opacity: 0, y: -60, duration: 0.7, ease: "power3.out" }, 0.2);
      const parts = g.html.split(/(?<=，)/), k = g.kt;
      parts.forEach((p, i) => up(mk(sc, "h", p, 330, 320 + i * 140, 140, "font-size:" + (parts.length > 1 ? 92 : 110) + "px"), 0.5 + i * 0.18));
      const b = sc.querySelector("b"), r = rule(sc, 330, 320 + parts.length * 140 + 30, 1300, 0.9);
      if (b) { b.style.display = "inline-block"; tl.to(b, { scale: 1.25, transformOrigin: "50% 80%", duration: 0.35, ease: "back.out(3)" }, k); }
      tl.from(T(sc, "it", "— the one word to remember", 334, 320 + parts.length * 140 + 56, "font-size:34px;color:#666"), { opacity: 0, duration: 0.6 }, 1.2);
      tl.from(T(sc, "", "", 1650, 320 + parts.length * 140 + 6, "width:50px;height:50px;border-radius:50%;background:" + RED), { scale: 0, duration: 0.4, ease: "back.out(3)" }, k); },
    point(sc, g) { up(mk(sc, "h", g.heading, 110, 150, 150, "font-size:92px"), 0.2); tl.from(T(sc, "it red", "and what goes wrong.", 116, 310, "font-size:36px"), { opacity: 0, duration: 0.5 }, 0.6);
      const v = T(sc, "vr", "", 700, 150, "height:720px"); tl.from(v, { scaleY: 0, duration: 0.8, ease: "power3.inOut" }, 0.3);
      tl.from(T(sc, "d", "?", 150, 380, "font-size:520px;line-height:520px;color:transparent;-webkit-text-stroke:2.5px #111"), { opacity: 0, rotation: -12, duration: 0.8, ease: "power3.out" }, 0.7);
      g.items.forEach((s, i) => { const y = 170 + i * 240, t = g.cues[i]; rule(sc, 770, y + 210, 1040, t + 0.1);
        up(mk(sc, "it red", "No. " + (i + 1), 770, y, 60, "font-size:40px"), t, 0.5); up(mk(sc, "h", s, 770, y + 70, 110, "font-size:" + (s.length > 10 ? 68 : 80) + "px"), t + 0.08); }); },
    preview(sc, g) { up(mk(sc, "d", "Contents", 104, 140, 230, "font-size:210px;letter-spacing:-.03em"), 0.2); tl.from(T(sc, "h", g.title, 1100, 250, "font-size:54px"), { opacity: 0, x: 30, duration: 0.6 }, 0.6);
      const step = Math.min(0.55, (g.dur - 2) / 3);
      g.chapters.forEach((n, i) => { const y = 440 + i * 150, t = 0.8 + i * step; up(mk(sc, "h", n, 110, y, 120, "font-size:88px"), t, 0.6);
        const dl = T(sc, "", "", 560, y + 78, "width:980px;height:0;border-top:4px dotted #111;transform-origin:0 50%"); tl.from(dl, { scaleX: 0, duration: 0.7, ease: "power2.out" }, t + 0.15);
        up(mk(sc, "d red", "0" + (i + 1), 1600, y, 120, "font-size:120px"), t + 0.3, 0.6); }); },
    intro(sc, g) { const ph = T(sc, "", "", 110, 150, "width:520px;height:740px;background:#111;overflow:hidden"); tl.from(ph, { clipPath: "inset(100% 0 0 0)", duration: 0.9, ease: "power4.inOut" }, 0.1);
      D("", ph).style.cssText = "position:absolute;left:150px;top:190px;width:220px;height:220px;border-radius:50%;background:" + RED; D("", ph).style.cssText = "position:absolute;left:40px;top:450px;width:440px;height:440px;border-radius:50%;background:#f3efe6";
      tl.from(ph.children, { y: 80, duration: 1.0, stagger: 0.1, ease: "power3.out" }, 0.3);
      tl.from(T(sc, "it", "words by", 720, 190, "font-size:40px;color:#666"), { opacity: 0, duration: 0.5 }, 0.5); tl.from(T(sc, "h", g.greeting, 720, 250, "font-size:50px"), { opacity: 0, duration: 0.5 }, 0.5);
      up(mk(sc, "h", g.name, 706, 310, 330, "font-size:300px"), 0.7); rule(sc, 720, 680, 1090, 1.0);
      up(mk(sc, "h", g.slogan, 720, 710, 100, "font-size:60px"), g.st); },
    chapter(sc, g) { sc.style.background = RED; sc.style.color = "#fff";
      up(mk(sc, "d", "0" + g.n, 60, 60, 800, "font-size:900px;letter-spacing:-.05em;color:#f3efe6"), 0.15, 0.9);
      const r = T(sc, "rule", "", 1080, 520, "width:730px;background:#fff"); tl.from(r, { scaleX: 0, duration: 0.7, ease: "power3.inOut" }, 0.4);
      tl.from(T(sc, "it", "Chapter " + ["One", "Two", "Three"][g.n - 1], 1084, 440, "font-size:54px;color:#fff"), { opacity: 0, duration: 0.5 }, 0.5);
      up(mk(sc, "h", g.name, 1076, 550, 200, "font-size:176px;color:#111"), 0.6); },
    flow(sc, g) { const en = ["Step one.", "Step two.", "Step three."]; tl.from(T(sc, "h", g.title, 110, 140, "font-size:92px"), { opacity: 0, y: 30, duration: 0.6, ease: "power3.out" }, 0.15);
      tl.from(T(sc, "it red", "Three steps, nothing more.", 114, 258, "font-size:34px"), { opacity: 0, duration: 0.5 }, 0.4);
      g.items.forEach((s, i) => { const x = 110 + i * 570, t = g.cues[i], v = T(sc, "vr", "", x, 340, "height:560px"); tl.from(v, { scaleY: 0, duration: 0.7, ease: "power3.inOut" }, 0.2 + i * 0.1);
        up(mk(sc, "d", "0" + (i + 1), x + 36, 340, 300, "font-size:300px;color:transparent;-webkit-text-stroke:2.5px #111"), 0.35 + i * 0.1, 0.7);
        const f = T(sc, "d red", "0" + (i + 1), x + 36, 340, "font-size:300px;line-height:300px"); gsap.set(f, { clipPath: "inset(100% 0 0 0)" }); tl.to(f, { clipPath: "inset(0% 0 0 0)", duration: 0.55, ease: "power3.inOut" }, t);
        tl.from(T(sc, "h", s, x + 40, 680, "font-size:68px"), { opacity: 0, y: 26, duration: 0.5, ease: "power3.out" }, t + 0.15); tl.from(T(sc, "it", en[i], x + 42, 786, "font-size:32px;color:#666"), { opacity: 0, duration: 0.5 }, t + 0.35); }); },
    shot(sc, g) { const o = shot(sc, g, 1220, 110, 160), t = g.zt; o.box.style.border = "2px solid #111";
      tl.from(o.box, { clipPath: "inset(0 100% 0 0)", duration: 0.9, ease: "power4.inOut" }, 0.2);
      zoom(o, t - 0.5, 1.0, "power2.inOut");
      const r = D("ring", o.inn); r.style.cssText = "left:" + (o.x - 26) + "px;top:" + (o.y - 22) + "px;width:" + (o.rw + 52) + "px;height:" + (o.rh + 44) + "px"; tl.from(r, { clipPath: "inset(0 100% 0 0)", duration: 0.5, ease: "power2.out" }, t + 0.25);
      tl.from(T(sc, "it", "Fig. " + (g.ch || 1) + " — " + META.topic, 110, 170 + o.h, "font-size:28px;color:#666"), { opacity: 0, duration: 0.5 }, 0.8);
      const v = T(sc, "vr", "", 1400, 160, "height:" + o.h + "px"); tl.from(v, { scaleY: 0, duration: 0.7, ease: "power3.inOut" }, 0.4);
      tl.from(T(sc, "it red", "Note", 1440, 170, "font-size:54px"), { opacity: 0, duration: 0.5 }, t); tl.from(T(sc, "", "", 1440, 260, "width:60px;height:6px;background:#111"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.4 }, t + 0.1);
      tl.from(T(sc, "h", g.label, 1440, 300, "width:380px;white-space:normal;font-size:60px;line-height:1.35"), { opacity: 0, y: 30, duration: 0.6, ease: "power3.out" }, t + 0.2); },
    mindmap(sc, g) { up(mk(sc, "h", g.center, 110, 150, 190, "font-size:170px"), 0.2); tl.from(T(sc, "it red", "an anatomy, in four parts.", 880, 250, "font-size:40px"), { opacity: 0, duration: 0.5 }, 0.7);
      rule(sc, 110, 400, 1700, 0.5);
      g.items.forEach((s, i) => { const x = 110 + i * 425, t = g.cues[i], v = T(sc, "vr", "", x, 400, "height:440px"); tl.from(v, { scaleY: 0, duration: 0.6, ease: "power3.inOut" }, t - 0.3);
        tl.from(T(sc, "", "", x - 11, 389, "width:24px;height:24px;border-radius:50%;background:" + RED), { scale: 0, duration: 0.3, ease: "back.out(3)" }, t - 0.3);
        up(mk(sc, "d", "0" + (i + 1), x + 30, 430, 170, "font-size:170px"), t - 0.1, 0.6);
        tl.from(T(sc, "h", s, x + 34, 630, "width:390px;white-space:normal;font-size:50px;line-height:1.3"), { opacity: 0, y: 24, duration: 0.5 }, t + 0.1); }); },
    number(sc, g) { const n = mk(sc, "d red", "", 100, 150, 520, "font-size:560px;letter-spacing:-.04em"); 
      const o = { v: 0 }; tl.to(o, { v: g.value, duration: 1.8, ease: "power2.out", onUpdate: () => { n.innerHTML = Math.round(o.v) + '<span style="font-size:300px">' + g.suffix + "</span>"; } }, 0.3); up(n, 0.2, 0.9);
      tl.from(T(sc, "", "★", 1500, 180, "font-size:200px;line-height:200px;color:#111"), { scale: 0, rotation: -180, duration: 0.7, ease: "back.out(2)" }, 1.0);
      rule(sc, 110, 700, 1700, 0.8); up(mk(sc, "h", g.label, 110, 730, 120, "font-size:84px"), 1.2); tl.from(T(sc, "it", "stars, as of today", 1500, 760, "font-size:34px;color:#666"), { opacity: 0, duration: 0.5 }, 1.5); },
    recap(sc, g) { up(mk(sc, "h", g.done, 100, 140, 260, "font-size:230px"), 0.2); rule(sc, 110, 440, 1700, 0.6);
      g.chapters.forEach((n, i) => { const x = 110 + i * 570, t = 0.9 + i * 0.45; up(mk(sc, "d red", "✓", x, 470, 170, "font-size:150px"), t, 0.5); up(mk(sc, "h", n, x, 650, 120, "font-size:84px"), t + 0.12, 0.6);
        tl.from(T(sc, "it", "chapter " + (i + 1) + ", done.", x + 4, 780, "font-size:32px;color:#666"), { opacity: 0, duration: 0.5 }, t + 0.4); }); },
    follow(sc, g) { const t = g.ft; tl.from(T(sc, "it red", "Dear reader,", 114, 160, "font-size:50px"), { opacity: 0, duration: 0.5 }, 0.2); up(mk(sc, "h", g.line, 110, 240, 160, "font-size:124px"), 0.4); rule(sc, 110, 440, 1700, 0.8);
      const bt = T(sc, "h", g.button, 110, 520, "width:620px;height:210px;line-height:200px;text-align:center;font-size:110px;border:5px solid #111"); tl.from(bt, { clipPath: "inset(0 100% 0 0)", duration: 0.7, ease: "power4.inOut" }, 1.0);
      const b2 = T(sc, "h", g.done, 110, 520, "width:620px;height:210px;line-height:210px;text-align:center;font-size:110px;background:#111;color:#f3efe6"); gsap.set(b2, { clipPath: "inset(0 100% 0 0)" }); tl.to(b2, { clipPath: "inset(0 0% 0 0)", duration: 0.45, ease: "power4.inOut" }, t);
      tl.from(T(sc, "", "", 800, 590, "width:74px;height:74px;border-radius:50%;background:" + RED), { scale: 0, duration: 0.5, ease: "back.out(3)" }, t + 0.3);
      tl.from(T(sc, "it", "tell me in the comments —", 940, 596, "font-size:48px;color:#666"), { opacity: 0, x: 30, duration: 0.6 }, 1.4); },
    nav(sc, g) { const e = sc.querySelector(".top").children[1]; e.innerHTML = "CHAPTER 0" + g.ch + ' — <span style="font-family:Noto Serif SC;font-weight:900;letter-spacing:.1em;color:' + RED + '">' + g.chapters[g.ch - 1] + "</span>"; },
    sub(el, s, e) { tl.fromTo(el, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power3.out" }, s).set(el, { autoAlpha: 0 }, e); },
    trans(sc, t, g) { gsap.set(sc, { x: 1920 }); tl.to(sc, { x: 0, duration: 0.8, ease: "power4.inOut" }, t); }
  };
})();
