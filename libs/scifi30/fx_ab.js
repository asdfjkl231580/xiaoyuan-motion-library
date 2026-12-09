// 场景 A（爆点开场 · 前3秒锁喉：A01–A05）+ 场景 B（观点反转 & 痛点重击：B01–B05）
Object.assign(window.ALL_DEMOS, {

  // A01: 电影预告级 7帧快闪 + 红蓝残影巨字砸屏 + 冲击波火星
  A01() {
    const cuts = [
      { html: '<img src="assets/tsinghua.png" style="width:100%;height:100%;object-fit:cover;filter:contrast(1.15)">', rot: -2 },
      { html: `<div style="width:100%;height:100%;background:${CO};display:flex;align-items:center;justify-content:center;font-size:560px;font-weight:900;color:#FFF;">狠</div>`, rot: 2 },
      { html: '<img src="assets/clawd.png" style="width:100%;height:100%;object-fit:cover;">', rot: -1.5 },
      { html: `<div style="width:100%;height:100%;background:${BL};display:flex;align-items:center;justify-content:center;font-size:560px;font-weight:900;color:#FFF;">快</div>`, rot: 2 },
      { html: '<img src="assets/trending.png" style="width:100%;height:100%;object-fit:cover;">', rot: -2 },
      { html: `<div style="width:100%;height:100%;background:#FFF;display:flex;align-items:center;justify-content:center;font-size:560px;font-weight:900;color:#05070D;">准</div>`, rot: 1.5 },
      { html: '<img src="assets/xiaoyuan.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 25%;filter:contrast(1.18) saturate(1.15);">', rot: 0 }
    ];
    const step = 0.20;
    cuts.forEach((c, i) => {
      const t0 = 0.05 + i * step;
      const el = put(c.html, `inset:0;overflow:hidden;z-index:${30 + i};`);
      tl.set(el, { opacity: 0 }, 0); tl.set(el, { opacity: 1 }, t0);
      tl.fromTo(el, { scale: 1.18, rotation: c.rot }, { scale: 1.02, rotation: 0, duration: step, ease: 'none', immediateRender: false }, t0);
      tl.set(el, { opacity: 0 }, t0 + step);
      flash(t0, i === 6 ? 0.55 : 0.32, '#FFF', 0.08);
    });
    const tDrop = 1.50;
    const wm = put('SHORT KNIFE · V4 · SHORT KNIFE', 'left:-180px;top:310px;font-size:290px;font-weight:900;white-space:nowrap;color:transparent;-webkit-text-stroke:3px rgba(255,255,255,0.08);z-index:8;');
    showFrom(wm, { x: 0 }, { x: -320, duration: 3.4, ease: 'none' }, tDrop);

    const box = put('', 'left:0;right:0;top:290px;text-align:center;z-index:55;');
    [...'爆款切片'].forEach((ch, i) => {
      const sp = document.createElement('span');
      sp.style.cssText = 'position:relative;display:inline-block;margin:0 16px;font-size:260px;font-weight:900;line-height:1.05;';
      sp.innerHTML = `<span class="g1" style="position:absolute;inset:0;color:${CO};opacity:0">${ch}</span><span class="g2" style="position:absolute;inset:0;color:${CYN};opacity:0">${ch}</span><span style="position:relative;color:#FFF;text-shadow:0 0 60px rgba(255,184,0,0.65),0 24px 50px rgba(0,0,0,0.85);">${ch}</span>`;
      box.appendChild(sp);
      const ti = tDrop + i * 0.08;
      tl.set(sp, { opacity: 0 }, 0);
      tl.fromTo(sp, { opacity: 0, scale: 4.2, filter: 'blur(22px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.24, ease: 'power4.in', immediateRender: false }, ti);
      tl.fromTo(sp.querySelector('.g1'), { opacity: 0.85, scale: 3.4, x: -36, filter: 'blur(8px)' }, { opacity: 0, scale: 1, x: 0, filter: 'blur(0px)', duration: 0.36, ease: 'power3.out', immediateRender: false }, ti + 0.03);
      tl.fromTo(sp.querySelector('.g2'), { opacity: 0.75, scale: 2.6, x: 36, filter: 'blur(8px)' }, { opacity: 0, scale: 1, x: 0, filter: 'blur(0px)', duration: 0.42, ease: 'power3.out', immediateRender: false }, ti + 0.05);
    });
    const tHit = tDrop + 0.52;
    shake(tHit, 1.45); flash(tHit, 0.48, GOLD, 0.22); shockwave(960, 440, tHit, GOLD, 980);
    addSparkBurst(960, 440, tHit, 95, [GOLD, CO, '#FFF', CYN], 720);
    const bar = put('', `left:410px;top:635px;width:1100px;height:10px;border-radius:10px;background:linear-gradient(90deg,${BL},${GOLD},${CO});box-shadow:0 0 36px ${GOLD};transform-origin:50% 50%;z-index:55;`);
    showFrom(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: 'expo.out' }, tHit + 0.12);
    const sub = put('2 秒留存  ·  60 秒短刀  ·  流量破池', `left:420px;top:695px;width:1080px;text-align:center;padding:24px 44px;border-radius:999px;background:rgba(15,23,42,0.86);border:3px solid ${GOLD};font-size:48px;font-weight:900;color:#FFD02C;box-shadow:0 0 50px rgba(255,184,0,0.35);overflow:hidden;z-index:55;`);
    showFrom(sub, { y: 70, scale: 0.85 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, tHit + 0.28);
    addSheen(sub, tHit + 0.72, 0.85);
  },

  // A02: 超级科技 · 量子全息扫描解密开场（Sci-Fi HUD 青蓝全息）
  A02() {
    addSciFiBg(CYN);
    // Animated holographic perspective grid on BG_CANVAS
    addBgLayer((t) => {
      BG_CTX.save();
      BG_CTX.strokeStyle = 'rgba(0,240,255,0.16)';
      BG_CTX.lineWidth = 2;
      const shift = (t * 90) % 60;
      for (let i = -8; i <= 8; i++) {
        BG_CTX.beginPath(); BG_CTX.moveTo(960 + i * 75, 560); BG_CTX.lineTo(960 + i * 310, 1080); BG_CTX.stroke();
      }
      for (let r = 0; r < 10; r++) {
        const y = 580 + Math.pow((r * 60 + shift) / 600, 1.8) * 500;
        BG_CTX.beginPath(); BG_CTX.moveTo(0, y); BG_CTX.lineTo(1920, y); BG_CTX.stroke();
      }
      BG_CTX.restore();
    });

    // Dual rotating concentric HUD rings behind headline
    const hud = put(`<svg width="880" height="880" viewBox="0 0 880 880">
      <circle class="r1" cx="440" cy="440" r="390" fill="none" stroke="${CYN}" stroke-width="3" stroke-dasharray="90 35 15 35" opacity="0.5"/>
      <circle class="r2" cx="440" cy="440" r="320" fill="none" stroke="${BL}" stroke-width="5" stroke-dasharray="160 80" opacity="0.65"/>
      <circle cx="440" cy="440" r="260" fill="none" stroke="rgba(0,240,255,0.22)" stroke-width="2" stroke-dasharray="6 14"/>
    </svg>`, 'left:520px;top:100px;width:880px;height:880px;z-index:12;');
    showFrom(hud, { scale: 0.4 }, { scale: 1, duration: 0.75, ease: 'expo.out' }, 0.08);
    tl.to(hud.querySelector('.r1'), { rotation: 160, svgOrigin: '440 440', duration: 5, ease: 'none' }, 0);
    tl.to(hud.querySelector('.r2'), { rotation: -210, svgOrigin: '440 440', duration: 5, ease: 'none' }, 0);

    // Laser horizontal scanline sweeping top-to-bottom
    const scan = put('', `left:0;top:0;width:1920px;height:8px;background:linear-gradient(90deg,transparent,${CYN},#FFF,${CYN},transparent);box-shadow:0 0 50px ${CYN},0 0 110px ${CYN};z-index:60;`);
    tl.set(scan, { opacity: 0 }, 0);
    tl.fromTo(scan, { opacity: 1, y: 120 }, { y: 920, duration: 1.2, ease: 'power2.inOut', immediateRender: false }, 0.25);
    tl.to(scan, { opacity: 0, duration: 0.25 }, 1.42);

    const code = put('DECRYPTING SIGNAL // 0x7F9A', `left:0;right:0;top:240px;text-align:center;font-family:Menlo,monospace;font-size:32px;letter-spacing:8px;color:${CYN};text-shadow:0 0 24px ${CYN};z-index:40;`);
    showFrom(code, { y: -20 }, { y: 0, duration: 0.35 }, 0.25);

    const title = put('', `left:0;right:0;top:350px;text-align:center;font-size:210px;font-weight:900;color:#FFF;letter-spacing:14px;text-shadow:0 0 55px ${CYN}aa,0 0 120px ${BL};z-index:45;`);
    decodeText(title, '降维打击系统', 0.45, 1.35);

    const tLock = 1.82;
    flash(tLock, 0.42, CYN, 0.2); shake(tLock, 1.05); shockwave(960, 480, tLock, CYN, 940);
    addSparkBurst(960, 480, tLock, 80, [CYN, BL, '#FFF'], 680);

    const sub = put('ACCESS GRANTED  ·  用 AI 重构个人生产力', `left:410px;top:670px;width:1100px;text-align:center;padding:22px 38px;border:2px solid ${CYN};background:rgba(0,240,255,0.12);font-size:44px;font-weight:900;color:${CYN};letter-spacing:4px;box-shadow:0 0 40px rgba(0,240,255,0.28);z-index:45;`);
    showFrom(sub, { scaleX: 0.2, y: 30 }, { scaleX: 1, y: 0, duration: 0.45, ease: 'expo.out' }, tLock + 0.15);
  },

  // A03: 重工业黑金科技 · 高能激光对角线切割装甲幕布揭幕
  A03() {
    // Hidden fiery gold core title underneath armor plates
    const core = put(`
      <div style="font-size:42px;color:${GOLD};letter-spacing:10px;margin-bottom:20px;">BLACK GOLD EDITION</div>
      <div style="font-size:215px;font-weight:900;line-height:1.08;background:linear-gradient(180deg,#FFF8D6 0%,${GOLD} 55%,#D97706 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 60px rgba(255,184,0,0.55));">打破认知天花板</div>
      <div style="font-size:46px;color:#E2E8F0;margin-top:34px;letter-spacing:6px;">普通人破局的三把手术刀</div>`,
      'left:80px;right:80px;top:290px;text-align:center;z-index:15;');
    showFrom(core, { scale: 0.82 }, { scale: 1, duration: 0.65, ease: 'back.out(1.4)' }, 1.28);

    // Two interlocking brushed obsidian armor plates covering the entire screen
    const plateA = put('<div style="position:absolute;left:160px;top:220px;font-size:130px;font-weight:900;color:rgba(255,255,255,0.08);letter-spacing:16px;">LOCKED</div>',
      'inset:0;background:linear-gradient(135deg,#181D2B,#090C14);clip-path:polygon(0 0,100% 0,0 100%);border-bottom:4px solid rgba(255,184,0,0.3);z-index:30;');
    const plateB = put('<div style="position:absolute;right:160px;bottom:200px;font-size:130px;font-weight:900;color:rgba(255,255,255,0.08);letter-spacing:16px;">ARMOR</div>',
      'inset:0;background:linear-gradient(315deg,#1C2233,#0B0F19);clip-path:polygon(100% 0,100% 100%,0 100%);z-index:30;');

    // Diagonal laser cutter burning from bottom-left (0,1080) to top-right (1920,0)
    const cutSvg = put(`<svg width="1920" height="1080">
      <line class="l1" x1="0" y1="1080" x2="1920" y2="0" stroke="${CO}" stroke-width="24" stroke-dasharray="2250" stroke-dashoffset="2250" style="filter:drop-shadow(0 0 36px ${CO});"/>
      <line class="l2" x1="0" y1="1080" x2="1920" y2="0" stroke="#FFFFFF" stroke-width="8" stroke-dasharray="2250" stroke-dashoffset="2250"/>
    </svg>`, 'inset:0;z-index:50;');

    tl.to([cutSvg.querySelector('.l1'), cutSvg.querySelector('.l2')], { strokeDashoffset: 0, duration: 0.95, ease: 'power2.inOut' }, 0.2);
    // Sparks along the laser cut path!
    [0.35, 0.55, 0.75, 0.95, 1.12].forEach((ts, idx) => {
      const k = (idx + 1) / 6;
      addSparkBurst(1920 * k, 1080 * (1 - k), ts, 36, [GOLD, CO, '#FFF'], 420);
    });

    // Armor plates blast apart!
    tl.to(cutSvg, { opacity: 0, duration: 0.25 }, 1.22);
    flash(1.22, 0.65, GOLD, 0.22); shake(1.22, 1.35); shockwave(960, 540, 1.24, GOLD, 1050);
    tl.to(plateA, { x: -1200, y: -700, rotation: -8, opacity: 0, duration: 0.8, ease: 'power3.in' }, 1.24);
    tl.to(plateB, { x: 1200, y: 700, rotation: 8, opacity: 0, duration: 0.8, ease: 'power3.in' }, 1.24);
    addFountain(320, 1600, 1020, 1.4, 2.0, 85, [GOLD, '#FFF3B0', CO]);
  },

  // A04: 未来苹果 VisionOS · 极光流体波纹 + 玻璃折射巨字
  A04() {
    // Dynamic Aurora Fluid Waves rendered on BG_CANVAS
    addBgLayer((t) => {
      BG_CTX.save();
      const blobs = [
        { cx: 520 + Math.sin(t * 1.4) * 260, cy: 420 + Math.cos(t * 1.1) * 160, r: 520, c: 'rgba(168,85,247,0.42)' },
        { cx: 1380 + Math.cos(t * 1.2) * 240, cy: 520 + Math.sin(t * 1.5) * 180, r: 540, c: 'rgba(0,240,255,0.36)' },
        { cx: 960 + Math.sin(t * 0.9 + 2) * 320, cy: 760 + Math.cos(t * 1.3) * 140, r: 480, c: 'rgba(255,46,147,0.32)' }
      ];
      blobs.forEach(b => {
        const g = BG_CTX.createRadialGradient(b.cx, b.cy, 20, b.cx, b.cy, b.r);
        g.addColorStop(0, b.c); g.addColorStop(1, 'transparent');
        BG_CTX.fillStyle = g;
        BG_CTX.beginPath(); BG_CTX.arc(b.cx, b.cy, b.r, 0, Math.PI * 2); BG_CTX.fill();
      });
      // Flowing fluid sine ribbons
      for (let w = 0; w < 3; w++) {
        BG_CTX.beginPath();
        for (let x = 0; x <= 1920; x += 24) {
          const y = 540 + Math.sin(x * 0.004 + t * 2.2 + w * 1.4) * (110 + w * 40) + Math.cos(x * 0.002 - t * 1.5) * 60;
          if (x === 0) BG_CTX.moveTo(x, y); else BG_CTX.lineTo(x, y);
        }
        BG_CTX.strokeStyle = w === 0 ? 'rgba(0,240,255,0.45)' : (w === 1 ? 'rgba(168,85,247,0.4)' : 'rgba(255,255,255,0.22)');
        BG_CTX.lineWidth = 4;
        BG_CTX.stroke();
      }
      BG_CTX.restore();
    });

    // Floating VisionOS spatial glass prism card
    const prism = put(`
      <div style="font-size:32px;letter-spacing:8px;color:rgba(255,255,255,0.75);margin-bottom:24px;">SPATIAL COGNITION · NEXT GEN</div>
      <div style="font-size:172px;font-weight:900;line-height:1.1;background:linear-gradient(120deg,#FFFFFF 0%,#A5F3FC 50%,#F0ABFC 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 14px 40px rgba(0,240,255,0.35));">审美即生产力</div>
      <div style="font-size:46px;color:rgba(241,245,249,0.9);margin-top:30px;">让每一条切片，看起来像百万级制作团队</div>`,
      'left:160px;top:240px;width:1600px;padding:110px 80px;text-align:center;border-radius:52px;background:rgba(255,255,255,0.08);border:2.5px solid rgba(255,255,255,0.28);backdrop-filter:blur(26px);box-shadow:0 40px 120px rgba(0,0,0,0.55),inset 0 2px 0 rgba(255,255,255,0.45);overflow:hidden;z-index:30;');

    showFrom(prism, { scale: 0.72, rotationX: 24, y: 90, filter: 'blur(22px)', transformPerspective: 1600 },
      { scale: 1, rotationX: 0, y: 0, filter: 'blur(0px)', duration: 1.05, ease: 'expo.out' }, 0.25);
    addSheen(prism, 1.35, 1.0);
    tl.to(prism, { y: -14, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.4);
  },

  // A05: 超级科幻 · 曲速星空隧道（Warp Speed 冲镜刹停炸出暴论）
  A05() {
    const stars = Array.from({ length: 190 }, () => ({
      ang: rnd() * Math.PI * 2,
      z0: 0.08 + rnd() * 0.92,
      col: rnd() > 0.35 ? '#FFFFFF' : (rnd() > 0.5 ? CYN : GOLD)
    }));
    addBgLayer((t) => {
      const warp = t < 1.55 ? Math.min(1, t / 0.8) : Math.max(0.08, 1 - (t - 1.55) * 1.4);
      const speed = t < 1.55 ? 1.85 : 0.12;
      BG_CTX.save();
      stars.forEach(s => {
        const z = ((s.z0 - t * speed) % 1 + 1) % 1;
        const r1 = (1 - z) * 1250;
        const r0 = Math.max(0, r1 - (40 + warp * 240) * (1 - z));
        const x1 = 960 + Math.cos(s.ang) * r1, y1 = 540 + Math.sin(s.ang) * r1;
        const x0 = 960 + Math.cos(s.ang) * r0, y0 = 540 + Math.sin(s.ang) * r0;
        BG_CTX.strokeStyle = s.col;
        BG_CTX.lineWidth = 1.5 + (1 - z) * 4.5;
        BG_CTX.globalAlpha = Math.min(1, (1 - z) * 1.3);
        BG_CTX.beginPath(); BG_CTX.moveTo(x0, y0); BG_CTX.lineTo(x1, y1); BG_CTX.stroke();
      });
      BG_CTX.restore();
    });

    const pre = put('HYPER-DRIVE // ENGAGED', `left:0;right:0;top:490px;text-align:center;font-family:Menlo,monospace;font-size:48px;letter-spacing:14px;color:${CYN};text-shadow:0 0 36px ${CYN};z-index:20;`);
    showFrom(pre, { scale: 0.6 }, { scale: 1.35, duration: 1.2, ease: 'power2.in' }, 0.15);
    tl.to(pre, { opacity: 0, scale: 3.5, duration: 0.25 }, 1.32);

    // Beat 2 (1.55s): 曲速骤停爆发！
    flash(1.55, 0.85, '#FFFFFF', 0.28); shake(1.55, 1.5); shockwave(960, 540, 1.55, CYN, 1180);
    addSparkBurst(960, 540, 1.56, 100, [CYN, GOLD, '#FFF'], 820);

    const boom = put(`
      <div style="font-size:210px;font-weight:900;line-height:1.1;color:#FFF;text-shadow:0 0 70px ${CYN}aa,0 0 120px ${BL};">别做平庸切片</div>
      <div style="font-size:66px;font-weight:900;color:${GOLD};margin-top:26px;letter-spacing:6px;">前 2 秒，就要把观众吸进屏幕里</div>`,
      'left:60px;right:60px;top:330px;text-align:center;z-index:45;');
    showFrom(boom, { scale: 0.12, filter: 'blur(26px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.52, ease: 'expo.out' }, 1.56);
  },

  // =========================================================================
  // 场景 B：观点反转 & 痛点重击（B01 – B05）
  // =========================================================================

  // B01: 激光红斩劈碎旧认知 → 喷泉飙出新判断
  B01() {
    const oldSub = put('多数人的误区', 'left:0;right:0;top:240px;text-align:center;font-size:48px;color:#64748B;');
    const oldT = put('讲得越全越好', 'left:0;right:0;top:350px;text-align:center;font-size:220px;font-weight:900;color:#94A3B8;clip-path:polygon(0 0,100% 0,100% 52%,0 48%);');
    const oldB = put('讲得越全越好', 'left:0;right:0;top:350px;text-align:center;font-size:220px;font-weight:900;color:#64748B;clip-path:polygon(0 48%,100% 52%,100% 100%,0 100%);');
    showFrom(oldSub, { y: -20 }, { y: 0, duration: 0.3 }, 0.08);
    showFrom(oldT, { scale: 0.88 }, { scale: 1, duration: 0.35 }, 0.16);
    showFrom(oldB, { scale: 0.88 }, { scale: 1, duration: 0.35 }, 0.16);

    const slash = put('', `left:120px;top:480px;width:1680px;height:18px;border-radius:18px;background:linear-gradient(90deg,transparent,${CO},#FFF,${CO},transparent);box-shadow:0 0 60px ${CO};transform-origin:0 50%;z-index:45;`);
    tl.set(slash, { opacity: 0, rotation: -3 }, 0);
    tl.fromTo(slash, { opacity: 1, scaleX: 0 }, { scaleX: 1, duration: 0.18, ease: 'power4.out', immediateRender: false }, 1.1);
    tl.to(slash, { opacity: 0, duration: 0.25 }, 1.38);
    shake(1.22, 1.3); flash(1.22, 0.42, CO, 0.18); addSparkBurst(960, 490, 1.22, 85, [CO, GOLD, '#FFF'], 680);
    tl.to(oldT, { x: -150, y: -110, rotation: -7, opacity: 0, filter: 'blur(12px)', duration: 0.48, ease: 'power3.in' }, 1.25);
    tl.to(oldB, { x: 150, y: 120, rotation: 7, opacity: 0, filter: 'blur(12px)', duration: 0.48, ease: 'power3.in' }, 1.25);
    tl.to(oldSub, { opacity: 0, duration: 0.3 }, 1.25);

    const neo = put(`
      <div style="font-size:46px;color:${GOLD};letter-spacing:6px;margin-bottom:20px;">★ 真相恰恰相反</div>
      <div style="font-size:210px;font-weight:900;background:linear-gradient(180deg,#FFF,#FFD02C,#FF7A33);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 60px rgba(255,184,0,0.5));">一次只打透一点</div>
      <div style="font-size:48px;color:#E2E8F0;margin-top:26px;">删掉 70% 铺垫，完播直接翻倍</div>`,
      'left:60px;right:60px;top:290px;text-align:center;z-index:50;');
    showFrom(neo, { scale: 0.4, filter: 'blur(18px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.52, ease: 'back.out(1.6)' }, 1.65);
    addFountain(320, 1600, 980, 1.75, 1.8, 100, [GOLD, CO, '#FFF']);
  },

  // B02: 超级科技 · 赛博系统红屏报错 → 覆写升级 v2.0
  B02() {
    addSciFiBg(CO);
    const err = put(`
      <div style="display:flex;align-items:center;justify-content:space-between;background:${CO};padding:18px 34px;font-family:Menlo,monospace;font-size:30px;font-weight:900;color:#FFF;">
        <span>⚠ SYSTEM ERROR // 0x404_NO_VIEWS</span><span>CRITICAL</span>
      </div>
      <div style="padding:70px 60px;text-align:center;">
        <div style="font-size:126px;font-weight:900;color:${CO};text-shadow:0 0 40px ${CO}88;">认知死循环</div>
        <div style="font-size:44px;color:#FCA5A5;margin-top:22px;">只顾自己讲爽 × 0 外部反馈 = 永远卡在 300 播放</div>
      </div>`, 'left:210px;top:250px;width:1500px;border-radius:24px;overflow:hidden;background:rgba(28,8,12,0.94);border:4px solid ' + CO + ';box-shadow:0 0 90px rgba(255,94,69,0.45);z-index:30;');

    showFrom(err, { scale: 1.35 }, { scale: 1, duration: 0.28, ease: 'power4.out' }, 0.15);
    shake(0.35, 1.2);
    // Glitch jitter before override
    tl.to(err, { x: -24, skewX: 6, duration: 0.06, yoyo: true, repeat: 5 }, 1.45);
    tl.to(err, { opacity: 0, scale: 0.85, filter: 'blur(14px)', duration: 0.28 }, 1.85);

    // Override cyan beam wipe!
    flash(1.88, 0.6, CYN, 0.22); shake(1.88, 1.1); shockwave(960, 540, 1.88, CYN, 980);
    addSparkBurst(960, 540, 1.88, 80, [CYN, GRN, '#FFF'], 680);

    const ok = put(`
      <div style="display:flex;align-items:center;justify-content:space-between;background:linear-gradient(90deg,${BL},${CYN});padding:18px 34px;font-family:Menlo,monospace;font-size:30px;font-weight:900;color:#050812;">
        <span>✓ SYSTEM OVERRIDE // UPGRADED TO V4.0</span><span>ONLINE</span>
      </div>
      <div style="padding:70px 60px;text-align:center;">
        <div style="font-size:132px;font-weight:900;color:${CYN};text-shadow:0 0 46px ${CYN}88;">开启外部纠偏</div>
        <div style="font-size:44px;color:#E2E8F0;margin-top:24px;">用真实市场数据 + 外部教练，瞬间跳出低维循环</div>
      </div>`, 'left:210px;top:250px;width:1500px;border-radius:24px;overflow:hidden;background:rgba(6,18,32,0.95);border:4px solid ' + CYN + ';box-shadow:0 0 90px rgba(0,240,255,0.4);z-index:35;');
    showFrom(ok, { scale: 0.72, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.45, ease: 'back.out(1.6)' }, 1.92);
    addSheen(ok, 2.45, 0.8);
  },

  // B03: 3D 巨石砸翻认知天平 + 火星四射
  B03() {
    const hdr = put('为什么努力却没结果？权重放错了', 'left:0;right:0;top:86px;text-align:center;font-size:66px;font-weight:900;color:#FFF;z-index:20;');
    showFrom(hdr, { y: -30 }, { y: 0, duration: 0.4 }, 0.1);

    const svg = put(`<svg width="1600" height="780" viewBox="0 0 1600 780">
      <polygon points="800,410 720,700 880,700" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.35)" stroke-width="4"/>
      <rect x="520" y="700" width="560" height="28" rx="14" fill="#334155"/>
      <g class="beam">
        <rect x="180" y="394" width="1240" height="28" rx="14" fill="linear-gradient(90deg,#94A3B8,#FFF)" stroke="#FFF" stroke-width="3"/>
        <circle cx="800" cy="408" r="28" fill="${GOLD}" stroke="#FFF" stroke-width="6"/>
        <rect x="210" y="235" width="360" height="150" rx="24" fill="rgba(100,116,139,0.38)" stroke="#94A3B8" stroke-width="4"/>
        <text x="390" y="325" text-anchor="middle" fill="#CBD5E1" font-size="50" font-weight="900">自嗨式专业度</text>
        <g class="rw" opacity="0">
          <rect x="1020" y="185" width="390" height="200" rx="26" fill="${GOLD}" style="filter:drop-shadow(0 0 40px rgba(255,184,0,0.65));"/>
          <text x="1215" y="298" text-anchor="middle" fill="#0A0E18" font-size="56" font-weight="900">观众真实痛点</text>
        </g>
      </g>
    </svg>`, 'left:160px;top:170px;width:1600px;height:780px;z-index:25;');

    tl.set(svg.querySelector('.beam'), { rotation: -15, svgOrigin: '800 408' }, 0);
    tl.fromTo(svg.querySelector('.rw'), { opacity: 0, y: -360 }, { opacity: 1, y: 0, duration: 0.42, ease: 'power4.in', immediateRender: false }, 1.0);
    shake(1.42, 1.4); shockwave(1375, 480, 1.42, GOLD, 740);
    addSparkBurst(1375, 480, 1.42, 80, [GOLD, CO, '#FFF'], 580);
    tl.to(svg.querySelector('.beam'), { rotation: 14, svgOrigin: '800 408', duration: 1.2, ease: 'elastic.out(0.75,0.42)' }, 1.42);
  },

  // B04: 视觉撕裂双屏对撞（左红错 vs 右绿对 + 闪电 VS）
  B04() {
    const leftP = put(`
      <div style="position:absolute;left:130px;top:290px;width:720px;">
        <div style="font-size:38px;color:#FFD4CE;letter-spacing:4px;margin-bottom:18px;">✕ 普通做法</div>
        <div style="font-size:112px;font-weight:900;line-height:1.18;color:#FFF;">自己闷头练<br>动作越练越偏</div>
        <div style="font-size:38px;color:rgba(255,255,255,0.8);margin-top:28px;">引体做60下，肩膀反而前扣</div>
      </div>`, `inset:0;background:linear-gradient(135deg,#991B1B,#450A0A);clip-path:polygon(0 0,56% 0,46% 100%,0 100%);z-index:20;`);

    const rightP = put(`
      <div style="position:absolute;right:120px;top:290px;width:720px;text-align:right;">
        <div style="font-size:38px;color:#BBF7D0;letter-spacing:4px;margin-bottom:18px;">✓ 高手做法</div>
        <div style="font-size:112px;font-weight:900;line-height:1.18;color:#FFF;">请顾问纠偏<br>一年只调三次</div>
        <div style="font-size:38px;color:rgba(255,255,255,0.85);margin-top:28px;">平时不打扰，关键节点拉回正轨</div>
      </div>`, `inset:0;background:linear-gradient(315deg,#065F46,#022C22);clip-path:polygon(56% 0,100% 0,100% 100%,46% 100%);z-index:20;`);

    showFrom(leftP, { x: -1100 }, { x: 0, duration: 0.62, ease: 'expo.out' }, 0.2);
    showFrom(rightP, { x: 1100 }, { x: 0, duration: 0.62, ease: 'expo.out' }, 0.35);

    const seam = put(`<svg width="1920" height="1080"><line x1="1075" y1="0" x2="883" y2="1080" stroke="${GOLD}" stroke-width="14" style="filter:drop-shadow(0 0 36px ${GOLD});"/></svg>`, 'inset:0;z-index:35;');
    showFrom(seam, { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: 'power4.out' }, 0.9);

    const vs = put('VS', `left:870px;top:450px;width:180px;height:180px;border-radius:50%;background:linear-gradient(135deg,${GOLD},${CO});border:8px solid #FFF;display:flex;align-items:center;justify-content:center;font-size:78px;font-weight:900;color:#0A0E18;box-shadow:0 0 80px ${GOLD};z-index:45;`);
    showFrom(vs, { scale: 3.4, rotation: -35 }, { scale: 1, rotation: 0, duration: 0.32, ease: 'power4.in' }, 0.92);
    shake(1.24, 1.45); flash(1.24, 0.55, GOLD, 0.2); shockwave(960, 540, 1.24, GOLD, 920);
    addSparkBurst(960, 540, 1.24, 95, [GOLD, '#FFF', CO, GRN], 740);
  },

  // B05: 超级科技 · 战术准星 HUD 全屏搜索锁死真痛点
  B05() {
    addSciFiBg(CO);
    const decoys = [
      ['设备不够好？', 240, 220], ['剪辑软件不够贵？', 1320, 240], ['灯光不够亮？', 280, 780], ['发片时间不对？', 1310, 770]
    ];
    decoys.forEach(([txt, x, y], i) => {
      const d = put(txt, `left:${x}px;top:${y}px;font-size:48px;font-weight:900;color:rgba(148,163,184,0.45);z-index:15;`);
      showFrom(d, { opacity: 0 }, { opacity: 0.45, duration: 0.4 }, 0.1 + i * 0.08);
      tl.to(d, { opacity: 0.12, filter: 'blur(4px)', duration: 0.35 }, 1.75);
    });

    const target = put('前 2 秒没人想看', 'left:0;right:0;top:430px;text-align:center;font-size:150px;font-weight:900;color:#FFF;z-index:30;');
    showFrom(target, { scale: 0.9 }, { scale: 1, duration: 0.4 }, 0.2);

    // Tactical sniper crosshair hunting across screen then snapping dead-center!
    const ret = put(`<svg width="460" height="460" viewBox="0 0 460 460">
      <circle cx="230" cy="230" r="185" fill="none" stroke="${CO}" stroke-width="5" stroke-dasharray="40 24"/>
      <circle cx="230" cy="230" r="120" fill="none" stroke="${GOLD}" stroke-width="3"/>
      <line x1="230" y1="0" x2="230" y2="110" stroke="${CO}" stroke-width="5"/>
      <line x1="230" y1="350" x2="230" y2="460" stroke="${CO}" stroke-width="5"/>
      <line x1="0" y1="230" x2="110" y2="230" stroke="${CO}" stroke-width="5"/>
      <line x1="350" y1="230" x2="460" y2="230" stroke="${CO}" stroke-width="5"/>
    </svg>`, 'left:0;top:0;width:460px;height:460px;margin:-230px 0 0 -230px;z-index:55;filter:drop-shadow(0 0 24px ' + CO + ');');

    tl.set(ret, { x: 380, y: 260, scale: 1.4, opacity: 0 }, 0);
    tl.to(ret, { opacity: 1, duration: 0.2 }, 0.25);
    tl.to(ret, { x: 1460, y: 310, rotation: 45, duration: 0.42, ease: 'power2.inOut' }, 0.4);
    tl.to(ret, { x: 420, y: 780, rotation: -30, duration: 0.42, ease: 'power2.inOut' }, 0.85);
    tl.to(ret, { x: 960, y: 525, rotation: 0, scale: 0.95, duration: 0.42, ease: 'expo.out' }, 1.32);

    // LOCKED!
    shake(1.74, 1.3); flash(1.74, 0.45, CO, 0.2); shockwave(960, 525, 1.74, CO, 880);
    addSparkBurst(960, 525, 1.74, 75, [CO, GOLD, '#FFF'], 640);
    tl.to(target, { color: GOLD, scale: 1.08, textShadow: `0 0 70px ${CO},0 0 120px ${GOLD}`, duration: 0.25, ease: 'back.out(2)' }, 1.74);

    const locked = put('TARGET LOCKED // 唯一真病因', `left:610px;top:690px;width:700px;text-align:center;padding:16px 30px;border:3px solid ${CO};background:rgba(255,94,69,0.22);font-family:Menlo,monospace;font-size:34px;font-weight:900;color:${CO};z-index:60;`);
    showFrom(locked, { y: 30, scale: 0.8 }, { y: 0, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 1.85);
  }
});
