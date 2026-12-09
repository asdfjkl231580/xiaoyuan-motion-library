// 小源统一多风格动效母库 · 深色电影 & 超级科幻皮肤（21 招核准定稿版）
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

  // C01: 310px 烫金巨字飙升 + 110 颗火焰喷泉 + 扫光爆标
  C01() {
    const badge = put('🔥 60 秒短刀实测 · 播放量直接 × 2.5 倍',
      `left:450px;top:150px;width:1020px;text-align:center;padding:20px 36px;border-radius:999px;background:linear-gradient(135deg,${CO},#FF8A3D);font-size:44px;font-weight:900;color:#FFF;box-shadow:0 0 60px rgba(255,94,69,0.65);overflow:hidden;z-index:40;`);
    showFrom(badge, { y: -60, scale: 0.75 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(2)' }, 0.25);
    addSheen(badge, 0.75, 0.8);

    const big = put('<span class="n">0</span><span style="font-size:130px;color:#FFD02C;margin-left:18px;">+</span>',
      'left:0;right:0;top:310px;text-align:center;font-size:320px;font-weight:900;line-height:1;background:linear-gradient(180deg,#FFFFFF 0%,#FFD02C 56%,#FF7A33 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 76px rgba(255,184,0,0.6));z-index:40;');
    showFrom(big, { scale: 0.35, filter: 'blur(20px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.6)' }, 0.2);

    const o = { v: 0 };
    tl.to(o, { v: 924, duration: 1.5, ease: 'power3.out', onUpdate: () => big.querySelector('.n').textContent = Math.round(o.v).toLocaleString('en-US') }, 0.35);
    addFountain(320, 1600, 960, 0.45, 2.2, 120, [GOLD, CO, '#FFF3B0']);
    shake(1.85, 1.15); shockwave(960, 480, 1.85, GOLD, 980);
    addSparkBurst(960, 480, 1.85, 85, [GOLD, '#FFF', CO], 700);

    const sub = put('同样账号 · 同样内容 · 砍掉废话就是流量倍增器', 'left:0;right:0;top:730px;text-align:center;font-size:48px;font-weight:900;color:#CBD5E1;z-index:40;');
    showFrom(sub, { y: 40 }, { y: 0, duration: 0.45, ease: 'expo.out' }, 1.95);
  },

  // C02: 超级科技 · 全息 3D 能量柱阵列对比 + 激光倍数射线
  C02() {
    addSciFiBg(CYN);
    addBgLayer((t) => {
      BG_CTX.save();
      BG_CTX.strokeStyle = 'rgba(0,240,255,0.16)';
      BG_CTX.lineWidth = 2;
      for (let i = -7; i <= 7; i++) {
        BG_CTX.beginPath(); BG_CTX.moveTo(960 + i * 90, 720); BG_CTX.lineTo(960 + i * 240, 1080); BG_CTX.stroke();
      }
      for (let y = 740; y <= 1060; y += 52) {
        BG_CTX.beginPath(); BG_CTX.moveTo(140, y); BG_CTX.lineTo(1780, y); BG_CTX.stroke();
      }
      BG_CTX.restore();
    });

    const hdr = put('HOLOGRAPHIC ANALYTICS // 不同时长播放量实测', `left:0;right:0;top:92px;text-align:center;font-size:54px;font-weight:900;color:#FFF;text-shadow:0 0 36px ${CYN}66;`);
    showFrom(hdr, { y: -30 }, { y: 0, duration: 0.4 }, 0.1);

    const bars = [
      { label: '5分钟长片', val: 280, h: 165, col: '#64748B', x: 260, t: 0.4 },
      { label: '3分钟旧切片', val: 370, h: 225, col: BL, x: 640, t: 0.65 },
      { label: '90秒精剪版', val: 640, h: 360, col: CYN, x: 1020, t: 0.9 },
      { label: '60秒短刀', val: 924, h: 485, col: GOLD, x: 1400, t: 1.25 }
    ];
    bars.forEach((b, i) => {
      const col = put(`
        <div class="v" style="font-size:${i === 3 ? 76 : 56}px;font-weight:900;color:${b.col};text-shadow:0 0 30px ${b.col};margin-bottom:14px;">0</div>
        <div class="pillar" style="width:190px;height:${b.h}px;border-radius:18px 18px 4px 4px;background:linear-gradient(180deg,${b.col},${b.col}33);border:3px solid ${b.col};box-shadow:0 0 50px ${b.col}66,inset 0 2px 24px rgba(255,255,255,0.45);transform-origin:50% 100%;transform:scaleY(0);"></div>
        <div style="font-size:34px;font-weight:900;color:${i === 3 ? GOLD : '#CBD5E1'};margin-top:22px;white-space:nowrap;">${b.label}</div>`,
        `left:${b.x}px;bottom:140px;width:230px;display:flex;flex-direction:column;align-items:center;z-index:25;`);
      tl.to(col.querySelector('.pillar'), { scaleY: 1, duration: 0.85, ease: i === 3 ? 'elastic.out(0.75,0.55)' : 'power3.out' }, b.t);
      const o = { v: 0 };
      tl.to(o, { v: b.val, duration: 0.85, onUpdate: () => col.querySelector('.v').textContent = Math.round(o.v) }, b.t);
    });
    shake(1.75, 0.9); shockwave(1515, 290, 1.75, GOLD, 640);
    addSparkBurst(1515, 290, 1.75, 65, [GOLD, CYN, '#FFF'], 460);

    const tag = put('⚡ 播放量 × 2.5 倍 · 完播跃升', `left:1230px;top:190px;padding:14px 32px;border-radius:999px;background:${CO};font-size:34px;font-weight:900;color:#FFF;box-shadow:0 0 44px ${CO};white-space:nowrap;z-index:45;`);
    showFrom(tag, { y: 30, scale: 0.6 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(2.2)' }, 1.8);
  },

  // C03: 战斗机驾驶舱 HUD 仪表盘飙红报警
  C03() {
    addSciFiBg(CO);
    const title = put('⚠ 2 秒划走率 · 流量池生死仪表盘', 'left:0;right:0;top:76px;text-align:center;font-size:58px;font-weight:900;color:#FFF;');
    showFrom(title, { y: -24 }, { y: 0, duration: 0.4 }, 0.1);

    const svg = put(`<svg width="1200" height="680" viewBox="0 0 1200 680">
      <defs>
        <linearGradient id="hudArc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${GRN}"/><stop offset="48%" stop-color="${GOLD}"/><stop offset="100%" stop-color="${CO}"/>
        </linearGradient>
      </defs>
      <path d="M 150 560 A 450 450 0 0 1 1050 560" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="52" stroke-linecap="round"/>
      <path class="arc" d="M 150 560 A 450 450 0 0 1 1050 560" fill="none" stroke="url(#hudArc)" stroke-width="52" stroke-linecap="round" stroke-dasharray="1415" stroke-dashoffset="1415" style="filter:drop-shadow(0 0 24px ${CO});"/>
      <path d="M 225 560 A 375 375 0 0 1 975 560" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="4" stroke-dasharray="8 24"/>
      <text x="110" y="640" fill="${GRN}" font-size="38" font-weight="900">安全 35%</text>
      <text x="530" y="80" fill="${GOLD}" font-size="38" font-weight="900">警戒 50%</text>
      <text x="955" y="640" fill="${CO}" font-size="38" font-weight="900">死线 65%</text>
      <g class="ndl">
        <polygon points="600,150 582,560 618,560" fill="#FFFFFF" style="filter:drop-shadow(0 0 18px #FFF);"/>
        <circle cx="600" cy="560" r="36" fill="${CO}" stroke="#FFF" stroke-width="8"/>
      </g>
    </svg>`, 'left:360px;top:160px;width:1200px;height:680px;z-index:25;');

    const read = put('35%', `left:0;right:0;top:720px;text-align:center;font-size:138px;font-weight:900;color:${CO};text-shadow:0 0 55px ${CO}aa;z-index:35;`);
    tl.set(svg.querySelector('.ndl'), { rotation: -75, svgOrigin: '600 560' }, 0);
    tl.to(svg.querySelector('.arc'), { strokeDashoffset: 130, duration: 1.55, ease: 'power2.inOut' }, 0.45);
    tl.to(svg.querySelector('.ndl'), { rotation: 62, svgOrigin: '600 560', duration: 1.55, ease: 'elastic.out(0.7,0.48)' }, 0.45);
    const o = { v: 35 };
    tl.to(o, { v: 62, duration: 1.35, ease: 'power2.inOut', onUpdate: () => read.textContent = Math.round(o.v) + '%' }, 0.45);

    shake(1.85, 1.25); flash(1.85, 0.35, CO, 0.22); shockwave(960, 620, 1.85, CO, 900);
    const al = put('🚨 超过 54% · 系统直接锁死 300 播放池', `left:460px;top:905px;width:1000px;text-align:center;padding:18px 36px;border-radius:18px;background:rgba(255,94,69,0.22);border:3px solid ${CO};font-size:40px;font-weight:900;color:#FFD4CE;z-index:45;`);
    showFrom(al, { y: 40, scale: 0.85 }, { y: 0, scale: 1, duration: 0.4, ease: 'back.out(2)' }, 1.85);
  },

  // C04: 霓虹指数拐点曲线 + 发光彗星沿线飞驰冲破云霄
  C04() {
    const hdr = put('📈 线性死磕 vs 复利破局拐点', 'left:120px;top:82px;font-size:64px;font-weight:900;color:#FFF;');
    showFrom(hdr, { x: -40 }, { x: 0, duration: 0.4 }, 0.1);

    const svg = put(`<svg width="1680" height="800" viewBox="0 0 1680 800">
      <defs>
        <linearGradient id="c4a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(255,184,0,0.42)"/><stop offset="100%" stop-color="rgba(255,184,0,0)"/>
        </linearGradient>
      </defs>
      <line x1="80" y1="710" x2="1600" y2="710" stroke="rgba(255,255,255,0.2)" stroke-width="4"/>
      <line x1="80" y1="60" x2="80" y2="710" stroke="rgba(255,255,255,0.2)" stroke-width="4"/>
      <path class="lin" d="M 80 660 L 1560 490" fill="none" stroke="#64748B" stroke-width="9" stroke-dasharray="1550" stroke-dashoffset="1550" stroke-linecap="round"/>
      <text x="1280" y="565" fill="#94A3B8" font-size="38" font-weight="900">线性苦干</text>
      <path class="area" d="M 80 695 C 460 685, 760 650, 960 470 C 1160 290, 1340 130, 1560 75 L 1560 710 L 80 710 Z" fill="url(#c4a)" opacity="0"/>
      <path class="exp" d="M 80 695 C 460 685, 760 650, 960 470 C 1160 290, 1340 130, 1560 75" fill="none" stroke="${GOLD}" stroke-width="14" stroke-dasharray="2100" stroke-dashoffset="2100" stroke-linecap="round" style="filter:drop-shadow(0 0 26px ${GOLD});"/>
      <g class="node" opacity="0">
        <circle cx="960" cy="470" r="34" fill="rgba(255,94,69,0.32)"/>
        <circle cx="960" cy="470" r="16" fill="${CO}" stroke="#FFF" stroke-width="5"/>
        <rect x="640" y="330" width="330" height="82" rx="18" fill="${CO}"/>
        <text x="805" y="385" text-anchor="middle" fill="#FFF" font-size="38" font-weight="900">★ 破局拐点</text>
      </g>
      <text class="top" x="1230" y="135" fill="${GOLD}" font-size="54" font-weight="900" opacity="0">复利爆发 ↑</text>
    </svg>`, 'left:120px;top:190px;width:1680px;height:800px;z-index:25;');

    tl.to(svg.querySelector('.lin'), { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }, 0.35);
    tl.to(svg.querySelector('.exp'), { strokeDashoffset: 0, duration: 1.55, ease: 'power2.inOut' }, 0.8);
    tl.to(svg.querySelector('.area'), { opacity: 1, duration: 0.85 }, 1.45);
    tl.fromTo(svg.querySelector('.node'), { opacity: 0, scale: 0.4, svgOrigin: '960 470' }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)', immediateRender: false }, 1.62);
    shockwave(1080, 660, 1.65, CO, 580);
    addSparkBurst(1680, 265, 2.32, 75, [GOLD, '#FFF', CO], 560);
    tl.fromTo(svg.querySelector('.top'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, immediateRender: false }, 2.25);
  },

  // C05: 机械 3D 翻牌里程表 + 震屏火星落定
  C05() {
    const hdr = put('这堂原本我不喜欢的课，居然卖了', 'left:0;right:0;top:155px;text-align:center;font-size:62px;font-weight:900;color:#CBD5E1;');
    showFrom(hdr, { y: -30 }, { y: 0, duration: 0.4 }, 0.1);

    const digits = ['1', '0', '8', '6'];
    const row = put(digits.map(() => `
      <div class="tile" style="width:270px;height:380px;border-radius:36px;background:linear-gradient(180deg,#1E293B 49.2%,#05070D 49.6%,#05070D 50.4%,#131B2E 50.8%);border:3.5px solid rgba(255,184,0,0.42);box-shadow:0 36px 90px rgba(0,0,0,0.85),0 0 50px rgba(255,184,0,0.2);display:flex;align-items:center;justify-content:center;font-size:240px;font-weight:900;color:${GOLD};text-shadow:0 0 44px rgba(255,184,0,0.5);position:relative;overflow:hidden;">
        <span class="num">0</span>
      </div>`).join(''), 'left:340px;top:300px;width:1240px;display:flex;justify-content:space-between;perspective:1200px;z-index:35;');

    [...row.querySelectorAll('.tile')].forEach((tile, idx) => {
      const target = +digits[idx], sp = tile.querySelector('.num');
      showFrom(tile, { y: 70, scale: 0.8 }, { y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.6)' }, 0.25 + idx * 0.08);
      const o = { v: 0 };
      tl.to(o, { v: 10 + target + idx * 5, duration: 1.05 + idx * 0.22, ease: 'power3.out', onUpdate: () => sp.textContent = Math.floor(o.v) % 10 }, 0.5);
      tl.fromTo(tile, { rotationX: -36 }, { rotationX: 0, duration: 0.32, ease: 'back.out(2.2)', immediateRender: false }, 1.52 + idx * 0.22);
      addSheen(tile, 2.25 + idx * 0.08, 0.55);
    });
    shake(2.25, 1.25); shockwave(960, 490, 2.25, GOLD, 1020);
    addSparkBurst(960, 490, 2.25, 90, [GOLD, '#FFF', CO], 740);

    const sub = put('份  ·  市场要的，不一定等于你喜欢的', 'left:0;right:0;top:760px;text-align:center;font-size:60px;font-weight:900;color:#FFF;');
    showFrom(sub, { y: 36 }, { y: 0, duration: 0.45, ease: 'expo.out' }, 2.35);
  },

  // D02: 超级科技 · 神经网络节点光脉冲传导闭环
  D02() {
    addSciFiBg(CYN);
    const hdr = put('NEURAL FLYWHEEL // 流量闭环神经传导', `left:0;right:0;top:76px;text-align:center;font-size:56px;font-weight:900;color:#FFF;text-shadow:0 0 36px ${CYN}66;`);
    showFrom(hdr, { y: -24 }, { y: 0, duration: 0.4 }, 0.1);

    const nodes = [
      { x: 340, y: 540, title: '痛点选题', sub: '精准人群', col: BL },
      { x: 760, y: 310, title: '2秒强钩子', sub: '截停划走', col: CO },
      { x: 1180, y: 310, title: '高密短刀', sub: '拉爆完播', col: GOLD },
      { x: 1580, y: 540, title: '破池涨粉', sub: '数据反哺', col: GRN },
      { x: 960, y: 790, title: 'AI 迭代校准', sub: '下一批更准', col: CYN }
    ];
    const edges = [[0,1],[1,2],[2,3],[3,4],[4,0],[0,2],[1,4]];

    // Canvas neural signal pulses traveling along edges!
    addBgLayer((t) => {
      BG_CTX.save();
      edges.forEach(([a, b], idx) => {
        const na = nodes[a], nb = nodes[b];
        BG_CTX.strokeStyle = 'rgba(0,240,255,0.26)';
        BG_CTX.lineWidth = 4;
        BG_CTX.beginPath(); BG_CTX.moveTo(na.x, na.y); BG_CTX.lineTo(nb.x, nb.y); BG_CTX.stroke();

        const p = ((t * 0.9 - idx * 0.25) % 1 + 1) % 1;
        if (t > 0.35 + idx * 0.12) {
          const px = na.x + (nb.x - na.x) * p, py = na.y + (nb.y - na.y) * p;
          const g = BG_CTX.createRadialGradient(px, py, 2, px, py, 32);
          g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.4, CYN); g.addColorStop(1, 'transparent');
          BG_CTX.fillStyle = g;
          BG_CTX.beginPath(); BG_CTX.arc(px, py, 32, 0, Math.PI * 2); BG_CTX.fill();
        }
      });
      BG_CTX.restore();
    });

    nodes.forEach((n, i) => {
      const el = put(`
        <div style="font-size:40px;font-weight:900;color:#FFF;">${n.title}</div>
        <div style="font-size:26px;color:${n.col};margin-top:8px;">${n.sub}</div>`,
        `left:${n.x - 140}px;top:${n.y - 80}px;width:280px;height:160px;border-radius:26px;background:rgba(8,16,32,0.92);border:3.5px solid ${n.col};box-shadow:0 0 50px ${n.col}55,inset 0 0 24px ${n.col}22;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:30;`);
      showFrom(el, { scale: 0.3, filter: 'blur(12px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.45, ease: 'back.out(1.8)' }, 0.3 + i * 0.32);
      shockwave(n.x, n.y, 0.5 + i * 0.32, n.col, 360);
    });
  },

  // D03: 全息蓝图拆解 · 三块能量核心磁吸咬合
  D03() {
    addSciFiBg(BL);
    const hdr = put('BLUEPRINT CORE // 独立赚钱的三块能量模块', 'left:0;right:0;top:82px;text-align:center;font-size:56px;font-weight:900;color:#FFF;');
    showFrom(hdr, { y: -24 }, { y: 0, duration: 0.4 }, 0.1);

    const mods = [
      { id: 'MOD-01', name: '流量能力', desc: '让精准人看见你', col: BL, x: 350, fx: -500, fy: -260, t: 0.35 },
      { id: 'MOD-02', name: '转化能力', desc: '把信任变成收款', col: GOLD, x: 760, fx: 0, fy: -420, t: 0.8 },
      { id: 'MOD-03', name: '交付能力', desc: '把结果做透复购', col: GRN, x: 1170, fx: 500, fy: -260, t: 1.25 }
    ];
    mods.forEach((m) => {
      const el = put(`
        <div style="font-family:Menlo,monospace;font-size:24px;color:${m.col};letter-spacing:3px;margin-bottom:18px;">${m.id}</div>
        <div style="font-size:66px;font-weight:900;color:#FFF;">${m.name}</div>
        <div style="font-size:30px;color:#CBD5E1;margin-top:16px;">${m.desc}</div>`,
        `left:${m.x}px;top:310px;width:390px;height:380px;border-radius:30px;background:rgba(10,18,36,0.92);border:4px solid ${m.col};box-shadow:0 0 60px ${m.col}55,inset 0 0 30px ${m.col}22;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden;z-index:30;`);
      showFrom(el, { x: m.fx, y: m.fy, scale: 0.7, rotation: m.fx * 0.02 }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.65, ease: 'back.out(1.5)' }, m.t);
      addSheen(el, 2.05, 0.75);
    });
    shake(1.85, 1.3); flash(1.85, 0.45, GOLD, 0.2); shockwave(960, 500, 1.85, GOLD, 1080);
    addSparkBurst(960, 500, 1.85, 90, [BL, GOLD, GRN, '#FFF'], 760);

    const res = put('⚡ 三核磁吸闭环 = 从打工人跃迁为独立商业体', `left:360px;top:785px;width:1200px;text-align:center;padding:26px 40px;border-radius:22px;background:linear-gradient(90deg,${BL},${GOLD},${GRN});font-size:46px;font-weight:900;color:#050812;box-shadow:0 0 60px rgba(255,184,0,0.45);z-index:45;`);
    showFrom(res, { y: 60, scale: 0.85 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, 2.0);
  },

  // D05: 思维盲区超级科幻声呐雷达破框扫描
  D05() {
    addSciFiBg(GOLD);
    const hdr = put('SONAR SCAN // 照亮你思维里看不见的盲区', 'left:0;right:0;top:64px;text-align:center;font-size:56px;font-weight:900;color:#FFF;');
    showFrom(hdr, { y: -24 }, { y: 0, duration: 0.4 }, 0.1);

    const radar = put(`<svg width="820" height="820" viewBox="0 0 820 820">
      <circle cx="410" cy="410" r="370" fill="rgba(255,184,0,0.05)" stroke="${GOLD}" stroke-width="4" stroke-dasharray="16 14"/>
      <circle cx="410" cy="410" r="255" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2.5"/>
      <line x1="410" y1="40" x2="410" y2="780" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
      <line x1="40" y1="410" x2="780" y2="410" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
      <g class="beam"><path d="M 410 410 L 410 40 A 370 370 0 0 1 680 160 Z" fill="rgba(255,184,0,0.32)"/></g>
      <circle cx="410" cy="410" r="140" fill="rgba(61,139,255,0.22)" stroke="${BL}" stroke-width="6"/>
      <text x="410" y="398" text-anchor="middle" fill="#FFF" font-size="44" font-weight="900">已知</text>
      <text x="410" y="450" text-anchor="middle" fill="${CYN}" font-size="36" font-weight="900">思维舒适圈</text>
    </svg>`, 'left:550px;top:170px;width:820px;height:820px;z-index:20;');
    showFrom(radar, { scale: 0.6 }, { scale: 1, duration: 0.55, ease: 'expo.out' }, 0.15);
    tl.to(radar.querySelector('.beam'), { rotation: 360, svgOrigin: '410 410', duration: 3.4, ease: 'none' }, 0.35);

    const pings = [
      { x: 1210, y: 340, txt: '★ 隐藏爆款切口', col: GOLD, t: 0.78 },
      { x: 1240, y: 760, txt: '⚠ 致命动作盲区', col: CO, t: 1.62 },
      { x: 350, y: 690, txt: '✓ 外部破局视角', col: GRN, t: 2.52 }
    ];
    pings.forEach(p => {
      shockwave(p.x, p.y, p.t, p.col, 320);
      addSparkBurst(p.x, p.y, p.t, 32, [p.col, '#FFF'], 260);
      const tag = put(p.txt, `left:${p.x - 140}px;top:${p.y - 36}px;padding:16px 32px;border-radius:16px;background:rgba(10,16,30,0.94);border:3px solid ${p.col};font-size:36px;font-weight:900;color:${p.col};box-shadow:0 0 40px ${p.col}66;white-space:nowrap;z-index:45;`);
      showFrom(tag, { scale: 0.3 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' }, p.t + 0.05);
    });
  },

  // E01: 3D 真实网页进场 + 光标狙击弹大 + 放大镜 + 老虎机 + 红章砸屏
  E01() {
    const win = put('<img src="assets/search_pet.png" style="width:100%;height:100%;object-fit:cover;object-position:top left;display:block;">',
      'left:130px;top:110px;width:1280px;height:820px;border-radius:24px;overflow:hidden;border:3px solid rgba(255,255,255,0.22);box-shadow:0 40px 110px rgba(0,0,0,0.85),0 0 60px rgba(61,139,255,0.25);z-index:20;');
    tl.set(win, { opacity: 0 }, 0);
    tl.fromTo(win, { opacity: 0, rotationX: 28, rotationY: -14, y: 120, scale: 0.86, transformPerspective: 1600 },
      { opacity: 1, rotationX: 0, rotationY: 0, y: 0, scale: 1, duration: 0.72, ease: 'expo.out', immediateRender: false }, 0.08);

    const cur = put('<svg viewBox="0 0 70 84" width="60" height="72"><path d="M6 4 L6 66 L22 52 L34 78 L46 72 L34 48 L56 46 Z" fill="#FFF" stroke="#0B0F1A" stroke-width="5" stroke-linejoin="round"/></svg>',
      'left:0;top:0;z-index:80;filter:drop-shadow(0 10px 18px rgba(0,0,0,0.7));');
    tl.set(cur, { opacity: 0, x: 1180, y: 780 }, 0);
    tl.to(cur, { opacity: 1, duration: 0.14 }, 0.62);
    tl.to(cur, { x: 485, y: 215, duration: 0.5, ease: 'power3.inOut' }, 0.65);
    tl.to(cur, { scale: 0.78, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: '0 0' }, 1.18);
    shockwave(485, 215, 1.2, BL, 240);
    tl.to(cur, { opacity: 0, duration: 0.2 }, 1.65);

    const hl = put('', `left:345px;top:178px;width:270px;height:74px;border-radius:12px;border:5px solid ${BL};box-shadow:0 0 36px ${BL};z-index:30;`);
    showFrom(hl, { scale: 1.25 }, { scale: 1, duration: 0.24 }, 1.2);

    const pop = put('<div style="position:absolute;left:-410px;top:-115px;width:2400px;"><img src="assets/search_pet.png" style="width:100%;display:block;"></div>',
      `left:1180px;top:120px;width:620px;height:190px;border-radius:22px;overflow:hidden;border:5px solid ${CO};box-shadow:0 0 0 12px rgba(255,94,69,0.18),0 36px 90px rgba(0,0,0,0.85),0 0 70px rgba(255,94,69,0.5);z-index:45;`);
    showFrom(pop, { x: -720, y: 60, scale: 0.38 }, { x: 0, y: 0, scale: 1, duration: 0.52, ease: 'back.out(1.5)' }, 1.28);
    addSheen(pop, 1.68, 0.7);

    const lbl = put('9.8k 个仓库 · 怎么 3 秒筛出精华？', `left:1180px;top:334px;padding:14px 30px;border-radius:14px;background:${CO};font-size:34px;font-weight:900;color:#FFF;box-shadow:0 14px 36px rgba(255,94,69,0.5);z-index:46;`);
    showFrom(lbl, { y: 24, scale: 0.8 }, { y: 0, scale: 1, duration: 0.4, ease: 'back.out(2)' }, 1.55);

    const lens = put('<img src="assets/search_pet.png" style="position:absolute;left:-760px;top:-450px;width:2900px;">',
      `left:1080px;top:430px;width:360px;height:360px;border-radius:50%;overflow:hidden;border:10px solid ${GOLD};box-shadow:0 0 70px rgba(255,184,0,0.65),0 30px 80px rgba(0,0,0,0.85);z-index:48;`);
    showFrom(lens, { scale: 0.15, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(1.7)' }, 2.15);

    const slotBox = put(`
      <div style="font-size:28px;color:${GOLD};font-weight:900;margin-bottom:10px;">加上 stars:>1000 只剩</div>
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:94px;height:132px;overflow:hidden;border-radius:16px;background:#0D1322;border:3px solid ${BL};font-size:102px;font-weight:900;line-height:132px;text-align:center;"><div class="s1">${Array.from({length:12},(_,k)=>`<div>${k%10}</div>`).join('')}</div></div>
        <div style="width:94px;height:132px;overflow:hidden;border-radius:16px;background:#0D1322;border:3px solid ${BL};font-size:102px;font-weight:900;line-height:132px;text-align:center;"><div class="s2">${Array.from({length:13},(_,k)=>`<div>${k%10}</div>`).join('')}</div></div>
        <span style="font-size:74px;font-weight:900;color:${GOLD};margin-left:8px;">个</span>
      </div>`, 'left:1475px;top:510px;padding:28px 34px;border-radius:26px;background:rgba(10,15,28,0.95);border:3px solid rgba(255,184,0,0.55);z-index:50;');
    showFrom(slotBox, { x: 80, scale: 0.85 }, { x: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 2.4);
    tl.to(slotBox.querySelector('.s1'), { y: -132 * 11, duration: 0.8, ease: 'power3.out' }, 2.5);
    tl.to(slotBox.querySelector('.s2'), { y: -132 * 12, duration: 0.95, ease: 'power3.out' }, 2.5);
    addFountain(1480, 1820, 740, 2.7, 1.3, 60, [GOLD, BL, '#FFF']);

    const st = put('秒筛', `left:580px;top:380px;padding:16px 70px;border:14px solid ${CO};border-radius:28px;color:${CO};font-size:170px;font-weight:900;background:rgba(7,10,18,0.86);box-shadow:0 0 90px ${CO}cc;z-index:75;`);
    tl.set(st, { opacity: 0 }, 0);
    tl.fromTo(st, { opacity: 0, scale: 3.6, rotation: -30, filter: 'blur(12px)' }, { opacity: 1, scale: 1, rotation: -9, filter: 'blur(0px)', duration: 0.22, ease: 'power4.in', immediateRender: false }, 3.55);
    shake(3.77, 1.4); shockwave(810, 500, 3.77, CO, 820); addSparkBurst(810, 500, 3.77, 80, [CO, GOLD, '#FFF'], 600);
  },

  // E02: 超级科技 · 真人实拍钢铁侠 AR 战术 HUD 锁定
  E02() {
    const bg = put('<img src="assets/xiaoyuan.jpg" style="width:100%;height:100%;object-fit:cover;filter:contrast(1.12) saturate(1.06) brightness(0.92);">', 'inset:0;z-index:5;');
    tl.fromTo(bg, { scale: 1.12 }, { scale: 1.0, duration: 4.5, ease: 'power2.out' }, 0);
    put('', 'inset:0;background:radial-gradient(circle at 48% 42%,transparent 28%,rgba(3,8,18,0.82) 100%);z-index:8;');

    // AR Face-tracking dual rotating cyan HUD rings around Xiaoyuan's face!
    const ar = put(`<svg width="560" height="560" viewBox="0 0 560 560">
      <circle class="r1" cx="280" cy="280" r="245" fill="none" stroke="${CYN}" stroke-width="4" stroke-dasharray="80 30 16 30" style="filter:drop-shadow(0 0 18px ${CYN});"/>
      <circle class="r2" cx="280" cy="280" r="205" fill="none" stroke="${GOLD}" stroke-width="3" stroke-dasharray="120 70"/>
      <path d="M 55 130 V 55 H 130 M 430 55 H 505 V 130 M 505 430 V 505 H 430 M 130 505 H 55 V 430" fill="none" stroke="${CYN}" stroke-width="6"/>
    </svg>`, 'left:655px;top:170px;width:560px;height:560px;z-index:25;');
    showFrom(ar, { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.65, ease: 'expo.out' }, 0.25);
    tl.to(ar.querySelector('.r1'), { rotation: 180, svgOrigin: '280 280', duration: 4.5, ease: 'none' }, 0.25);
    tl.to(ar.querySelector('.r2'), { rotation: -220, svgOrigin: '280 280', duration: 4.5, ease: 'none' }, 0.25);
    shockwave(935, 450, 0.88, CYN, 680);

    // Connector line to floating AR biometric / speaker identity panel on right!
    const ln = put(`<svg width="1920" height="1080"><polyline class="pl" points="1165,390 1255,310 1330,310" fill="none" stroke="${CYN}" stroke-width="4" stroke-dasharray="300" stroke-dashoffset="300" style="filter:drop-shadow(0 0 12px ${CYN});"/></svg>`, 'inset:0;z-index:28;');
    tl.to(ln.querySelector('.pl'), { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 0.85);

    const panel = put(`
      <div style="font-family:Menlo,monospace;font-size:22px;color:${CYN};letter-spacing:3px;">AR-ID // SUBJECT LOCKED</div>
      <div style="font-size:64px;font-weight:900;color:#FFF;margin-top:8px;">肯元霖 · 小源</div>
      <div style="font-size:28px;color:${GOLD};margin-top:6px;">线下实录原声 · 认知纠偏主理人</div>
      <div style="display:flex;align-items:flex-end;gap:8px;height:58px;margin-top:22px;">
        ${Array.from({length:18},(_,i)=>`<div class="eq" style="flex:1;height:${18+(i*13)%38}px;background:linear-gradient(180deg,${CYN},${BL});border-radius:4px;"></div>`).join('')}
      </div>`, 'left:1330px;top:210px;width:520px;padding:30px 34px;border-radius:20px;background:rgba(4,16,32,0.82);border:2.5px solid ' + CYN + ';box-shadow:0 0 50px rgba(0,240,255,0.32);backdrop-filter:blur(12px);z-index:35;');
    showFrom(panel, { x: 80, scale: 0.88 }, { x: 0, scale: 1, duration: 0.48, ease: 'expo.out' }, 1.05);
    [...panel.querySelectorAll('.eq')].forEach((b, i) => {
      tl.to(b, { scaleY: 0.25 + (i % 4) * 0.45, duration: 0.18 + (i % 3) * 0.05, yoyo: true, repeat: 18, transformOrigin: '50% 100%', ease: 'sine.inOut' }, 1.1 + i * 0.03);
    });

    const bot = put('「健身健完体型不好看，那我健个屁啊！」', `left:260px;top:870px;width:1400px;text-align:center;padding:24px 40px;border-radius:18px;background:rgba(4,12,26,0.88);border:2.5px solid ${GOLD};font-size:50px;font-weight:900;color:#FFF;box-shadow:0 0 40px rgba(255,184,0,0.3);z-index:35;`);
    showFrom(bot, { y: 50 }, { y: 0, duration: 0.45, ease: 'back.out(1.6)' }, 1.55);
  },

  // E03: 超级科技 · 微信/AI 对话流光注入推演
  E03() {
    addSciFiBg(BL);
    const hdr = put('DIALOGUE ENGINE // 客户嫌贵时的高情商反杀', 'left:0;right:0;top:76px;text-align:center;font-size:56px;font-weight:900;color:#FFF;');
    showFrom(hdr, { y: -24 }, { y: 0, duration: 0.4 }, 0.1);

    const q1 = put('<div style="font-size:26px;color:#94A3B8;margin-bottom:8px;">客户提问</div><div style="font-size:48px;font-weight:900;">「你这套方案有点太贵了，能便宜点吗？」</div>',
      'left:160px;top:210px;width:1040px;padding:34px 44px;border-radius:28px 28px 28px 6px;background:rgba(20,30,52,0.92);border:2.5px solid rgba(255,255,255,0.2);z-index:25;');
    showFrom(q1, { x: -120 }, { x: 0, duration: 0.45, ease: 'back.out(1.5)' }, 0.35);

    const bad = put('<div style="font-size:26px;color:' + CO + ';margin-bottom:8px;">✕ 普通销售本能反应</div><div style="font-size:46px;font-weight:900;color:#FCA5A5;">「那我帮您向老板申请打个八折？」</div><div class="ln" style="position:absolute;left:24px;right:24px;top:58%;height:12px;border-radius:12px;background:' + CO + ';box-shadow:0 0 30px ' + CO + ';transform-origin:0 50%;transform:scaleX(0);"></div>',
      'right:160px;top:430px;width:960px;padding:34px 44px;border-radius:28px 28px 6px 28px;background:rgba(48,12,18,0.92);border:3px solid ' + CO + ';position:absolute;z-index:25;');
    showFrom(bad, { x: 120 }, { x: 0, duration: 0.45, ease: 'back.out(1.5)' }, 1.0);
    tl.to(bad.querySelector('.ln'), { scaleX: 1, duration: 0.25, ease: 'power4.out' }, 1.75);
    tl.to(bad, { opacity: 0.38, duration: 0.3 }, 1.95);
    shake(1.88, 0.9); addSparkBurst(1280, 520, 1.88, 45, [CO, '#FFF'], 420);

    // Energy flow line to pro reply
    const good = put('<div style="font-size:28px;color:' + GRN + ';margin-bottom:10px;">✓ 顾问级高阶回应（掌控定价权）</div><div style="font-size:48px;font-weight:900;color:#FFF;line-height:1.35;">「不同公司差很大，先花半小时看您现状，再算清一年能帮您省多少。」</div>',
      'right:160px;top:670px;width:1360px;padding:38px 48px;border-radius:28px 28px 6px 28px;background:linear-gradient(135deg,rgba(6,78,59,0.92),rgba(10,34,54,0.94));border:3.5px solid ' + GRN + ';box-shadow:0 0 70px rgba(74,222,128,0.38);overflow:hidden;z-index:35;');
    showFrom(good, { y: 80, scale: 0.88 }, { y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.7)' }, 2.15);
    addSheen(good, 2.75, 0.8);
    addSparkBurst(1160, 790, 2.45, 55, [GRN, GOLD, '#FFF'], 480);
  },

  // E04: 真人全屏丝滑缩屏成发光圆角画中画 + 右侧三步能量推进轨
  E04() {
    const pip = put('<img src="assets/xiaoyuan.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 25%;display:block;">',
      'left:0;top:0;width:1920px;height:1080px;overflow:hidden;z-index:20;box-shadow:0 36px 100px rgba(0,0,0,0.85);');
    tl.to(pip, { left: 90, top: 140, width: 760, height: 800, borderRadius: 36, border: `4px solid ${GOLD}`, boxShadow: `0 0 60px rgba(255,184,0,0.35),0 36px 90px rgba(0,0,0,0.85)`, duration: 0.85, ease: 'power3.inOut' }, 0.35);

    const hdr = put('🔥 三步把 3 小时录播变成高能短刀', 'left:920px;top:140px;font-size:52px;font-weight:900;color:#FFF;z-index:30;');
    showFrom(hdr, { x: 80 }, { x: 0, duration: 0.5, ease: 'expo.out' }, 0.8);

    const steps = [
      ['01', '拎出最炸金句放 00:00', '砍掉搬家铺垫与连接词', CO, 1.15],
      ['02', '每 15 秒给一次视觉反差', '用动态图形代替枯燥 PPT', GOLD, 1.85],
      ['03', '留白金句 + 评论区钩子', '让观众忍不住私聊转发', GRN, 2.55]
    ];
    steps.forEach(([no, t1, t2, col, st], i) => {
      const card = put(`
        <div style="width:94px;height:94px;border-radius:24px;background:${col}24;border:3px solid ${col};display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900;color:${col};flex-shrink:0;">${no}</div>
        <div><div style="font-size:44px;font-weight:900;color:#FFF;">${t1}</div><div style="font-size:30px;color:#94A3B8;margin-top:6px;">${t2}</div></div>`,
        `left:920px;top:${260 + i * 230}px;width:900px;padding:34px 38px;border-radius:26px;background:rgba(12,18,34,0.92);border:2.5px solid ${col};box-shadow:0 0 40px ${col}33;display:flex;align-items:center;gap:30px;overflow:hidden;z-index:30;`);
      showFrom(card, { x: 140, scale: 0.9 }, { x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, st);
      addSheen(card, st + 0.4, 0.65);
      addSparkBurst(980, 340 + i * 230, st + 0.12, 22, [col, '#FFF'], 220);
    });
  },

  // E05: 手机爆款通知瀑布 + 右侧实时数据看板狂飙
  E05() {
    const hdr = put('一条 60 秒好切片发出 2 小时后的真实反馈', 'left:100px;top:76px;font-size:56px;font-weight:900;color:#FFF;');
    showFrom(hdr, { y: -24 }, { y: 0, duration: 0.4 }, 0.1);

    const notifs = [
      ['🔥', '视频号 · 突破第二流量池', '2秒划走率 41%，正在加速推流', CO],
      ['↗️', '微信私聊转发 +86', '「太真实了，这段说的不就是我们吗」', GRN],
      ['💬', '评论区热议 +34', '「没人带真就不练腿哈哈哈，已收藏」', BL],
      ['⭐', '新增精准关注 +29', '来自你的主页 · 认知纠偏系列', GOLD]
    ];
    notifs.forEach(([ic, t1, t2, col], i) => {
      const n = put(`
        <div style="width:86px;height:86px;border-radius:22px;background:${col}22;border:2.5px solid ${col};display:flex;align-items:center;justify-content:center;font-size:44px;flex-shrink:0;">${ic}</div>
        <div><div style="font-size:38px;font-weight:900;color:#FFF;">${t1}</div><div style="font-size:28px;color:#94A3B8;margin-top:6px;">${t2}</div></div>`,
        `left:100px;top:${200 + i * 200}px;width:960px;padding:28px 34px;border-radius:24px;background:rgba(14,20,36,0.94);border:2px solid rgba(255,255,255,0.14);border-left:10px solid ${col};box-shadow:0 24px 60px rgba(0,0,0,0.6);display:flex;align-items:center;gap:26px;z-index:30;`);
      showFrom(n, { x: -120, scale: 0.92 }, { x: 0, scale: 1, duration: 0.45, ease: 'back.out(1.7)' }, 0.3 + i * 0.42);
      shake(0.45 + i * 0.42, 0.35);
    });

    // Right live glowing metrics monitor
    const dash = put(`
      <div style="font-family:Menlo,monospace;font-size:24px;color:${CYN};letter-spacing:3px;margin-bottom:26px;">LIVE TELEMETRY // 24H</div>
      <div style="font-size:34px;color:#94A3B8;">实时累计播放</div>
      <div class="pv" style="font-size:150px;font-weight:900;line-height:1.05;color:${GOLD};text-shadow:0 0 50px rgba(255,184,0,0.5);margin:10px 0 38px;">0</div>
      <div style="display:flex;gap:24px;">
        <div style="flex:1;padding:24px;border-radius:20px;background:rgba(74,222,128,0.12);border:2px solid ${GRN};"><div style="font-size:26px;color:${GRN};">完播率</div><div class="cr" style="font-size:66px;font-weight:900;color:#FFF;margin-top:6px;">0%</div></div>
        <div style="flex:1;padding:24px;border-radius:20px;background:rgba(61,139,255,0.14);border:2px solid ${BL};"><div style="font-size:26px;color:${CYN};">转发率</div><div class="sr" style="font-size:66px;font-weight:900;color:#FFF;margin-top:6px;">0%</div></div>
      </div>`, 'left:1120px;top:200px;width:700px;height:760px;padding:54px 48px;border-radius:30px;background:rgba(8,14,28,0.94);border:3px solid ' + CYN + ';box-shadow:0 0 70px rgba(0,240,255,0.22);z-index:30;');
    showFrom(dash, { x: 100 }, { x: 0, duration: 0.55, ease: 'expo.out' }, 0.35);
    const o = { pv: 0, cr: 0, sr: 0 };
    tl.to(o, { pv: 18420, cr: 24, sr: 6.8, duration: 2.2, ease: 'power3.out', onUpdate: () => {
      dash.querySelector('.pv').textContent = Math.round(o.pv).toLocaleString('en-US');
      dash.querySelector('.cr').textContent = Math.round(o.cr) + '%';
      dash.querySelector('.sr').textContent = o.sr.toFixed(1) + '%';
    } }, 0.55);
    addFountain(1160, 1780, 920, 1.5, 1.6, 80, [GOLD, CYN, GRN]);
  },

  // F01: 300 粒子引力涡旋坍缩 → 核爆闪白 → 真人品牌卡
  F01() {
    const cx = 540, cy = 540, R = 230;
    const parts = Array.from({ length: 300 }, (_, i) => ({
      ang0: rnd() * Math.PI * 2, rad0: 520 + rnd() * 980, spin: 2.4 + rnd() * 2.2,
      size: 2.5 + rnd() * 5, col: i % 3 === 0 ? GOLD : (i % 3 === 1 ? BL : '#FFF')
    }));
    addFxLayer((t) => {
      if (t > 2.2) return;
      const p = Math.min(1, Math.max(0, t / 1.3));
      const ease = 1 - Math.pow(1 - p, 3);
      const fade = t > 1.36 ? Math.max(0, 1 - (t - 1.36) / 0.55) : 1;
      parts.forEach(pt => {
        const rad = pt.rad0 * (1 - ease) + R * ease, ang = pt.ang0 + pt.spin * ease;
        const x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
        const pa = ang - 0.16 * (1 - ease * 0.6);
        const px = cx + Math.cos(pa) * (rad + 24 * (1 - ease)), py = cy + Math.sin(pa) * (rad + 24 * (1 - ease));
        CTX.save(); CTX.globalAlpha = Math.min(1, t * 2.2) * fade;
        CTX.strokeStyle = pt.col; CTX.lineWidth = pt.size; CTX.lineCap = 'round';
        CTX.shadowColor = pt.col; CTX.shadowBlur = 12;
        CTX.beginPath(); CTX.moveTo(px, py); CTX.lineTo(x, y); CTX.stroke(); CTX.restore();
      });
    });
    flash(1.28, 0.78, '#FFF', 0.25); shake(1.28, 1.1); shockwave(cx, cy, 1.28, CO, 860);
    addSparkBurst(cx, cy, 1.3, 85, [CO, GOLD, '#FFF'], 620);

    const ring = put(`<svg width="560" height="560" viewBox="0 0 560 560"><circle cx="280" cy="280" r="258" fill="none" stroke="${GOLD}" stroke-width="5" stroke-dasharray="140 60 40 60" style="filter:drop-shadow(0 0 18px ${GOLD});"/><circle cx="280" cy="280" r="240" fill="none" stroke="${BL}" stroke-width="3" stroke-dasharray="220 90"/></svg>`, `left:${cx - 280}px;top:${cy - 280}px;width:560px;height:560px;z-index:25;`);
    showFrom(ring, { scale: 0.3 }, { scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, 1.26);
    tl.to(ring, { rotation: 180, duration: 4.5, ease: 'none' }, 1.26);

    const ph = put('<img src="assets/brand_face.jpg" style="width:100%;height:100%;object-fit:cover;display:block;">', `left:${cx - R}px;top:${cy - R}px;width:${R*2}px;height:${R*2}px;border-radius:50%;overflow:hidden;border:8px solid ${CO};box-shadow:0 0 90px rgba(255,94,69,0.65);z-index:30;`);
    showFrom(ph, { scale: 0.45, filter: 'blur(24px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.55, ease: 'expo.out' }, 1.26);

    const nm = put('', 'left:880px;top:330px;z-index:35;');
    [...'小源说说'].forEach((c, i) => {
      const s = document.createElement('span'); s.textContent = c;
      s.style.cssText = 'display:inline-block;font-size:210px;font-weight:900;line-height:1.05;margin-right:8px;color:#FFF;text-shadow:0 0 50px rgba(61,139,255,0.65);';
      nm.appendChild(s);
      showFrom(s, { y: 90, scale: 1.6, filter: 'blur(14px)' }, { y: 0, scale: 1, filter: 'blur(0px)', duration: 0.36, ease: 'back.out(1.9)' }, 1.6 + i * 0.08);
    });
    const sl = put('把复杂商业讲透，让普通人听完就能用', 'left:890px;top:605px;font-size:48px;font-weight:900;color:#CBD5E1;z-index:35;');
    showFrom(sl, { y: 30 }, { y: 0, duration: 0.45 }, 2.1);
    [['认知纠偏', CO], ['AI 实战', BL], ['高能切片', GOLD]].forEach(([txt, col], i) => {
      const ch = put(txt, `left:${890 + i * 290}px;top:710px;width:265px;text-align:center;padding:18px 0;border-radius:18px;background:rgba(15,23,42,0.9);border:3px solid ${col};font-size:36px;font-weight:900;color:${col === GOLD ? GOLD : '#FFF'};box-shadow:0 0 36px ${col}66;overflow:hidden;z-index:35;`);
      showFrom(ch, { scale: 0.2, rotation: -12 }, { scale: 1, rotation: 0, duration: 0.42, ease: 'back.out(2.2)' }, 2.35 + i * 0.15);
      addSheen(ch, 2.8 + i * 0.15, 0.65);
    });
  },

  // F04: 深空粒子星云连线 → 电影感金句 + 光标点关注光爆
  F04() {
    const pts = Array.from({ length: 56 }, (_, i) => ({
      x: ((i * 293) % 1820) + 50, y: ((i * 199) % 980) + 50,
      vx: (((i * 17) % 11) - 5) * 18, vy: (((i * 23) % 11) - 5) * 14, r: 3 + (i % 4) * 1.5
    }));
    addBgLayer((t) => {
      BG_CTX.save();
      const cur = pts.map(p => ({ x: (p.x + p.vx * t + 1920) % 1920, y: (p.y + p.vy * t + 1080) % 1080, r: p.r }));
      BG_CTX.strokeStyle = 'rgba(255,184,0,0.20)'; BG_CTX.lineWidth = 2;
      for (let i = 0; i < cur.length; i++) for (let j = i + 1; j < cur.length; j++) {
        if (Math.hypot(cur[i].x - cur[j].x, cur[i].y - cur[j].y) < 220) {
          BG_CTX.beginPath(); BG_CTX.moveTo(cur[i].x, cur[i].y); BG_CTX.lineTo(cur[j].x, cur[j].y); BG_CTX.stroke();
        }
      }
      cur.forEach(p => { BG_CTX.fillStyle = GOLD; BG_CTX.beginPath(); BG_CTX.arc(p.x, p.y, p.r, 0, Math.PI * 2); BG_CTX.fill(); });
      BG_CTX.restore();
    });

    const quote = put('把这条转给<span style="color:' + GOLD + ';">正在死磕</span>的朋友', 'left:80px;right:80px;top:240px;text-align:center;font-size:112px;font-weight:900;color:#FFF;z-index:30;');
    showFrom(quote, { scale: 0.85, filter: 'blur(16px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.7, ease: 'expo.out' }, 0.25);

    const pill = put(`<img src="assets/brand_face.jpg" style="width:120px;height:120px;border-radius:50%;object-fit:cover;border:4px solid ${GOLD};">
      <div style="text-align:left;"><div style="font-size:48px;font-weight:900;color:#FFF;">小源说说</div><div style="font-size:30px;color:#94A3B8;">每天 1 分钟 · 给你外部纠偏视角</div></div>
      <div class="btn" style="margin-left:auto;padding:22px 54px;border-radius:999px;background:#FF2442;font-size:44px;font-weight:900;color:#FFF;box-shadow:0 0 44px rgba(255,36,66,0.65);">＋ 关注</div>`,
      'left:360px;top:540px;width:1200px;padding:34px 44px;border-radius:999px;background:rgba(14,20,36,0.92);border:3px solid rgba(255,255,255,0.2);display:flex;align-items:center;gap:34px;z-index:35;');
    showFrom(pill, { y: 80, scale: 0.9 }, { y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, 0.85);

    const cur = put('<svg viewBox="0 0 70 84" width="64" height="76"><path d="M6 4 L6 66 L22 52 L34 78 L46 72 L34 48 L56 46 Z" fill="#FFF" stroke="#0B0F1A" stroke-width="5"/></svg>', 'left:0;top:0;z-index:80;');
    tl.set(cur, { opacity: 0, x: 1620, y: 860 }, 0);
    tl.to(cur, { opacity: 1, duration: 0.15 }, 1.5);
    tl.to(cur, { x: 1380, y: 635, duration: 0.55, ease: 'power3.inOut' }, 1.55);
    tl.to(cur, { scale: 0.78, duration: 0.08, yoyo: true, repeat: 1 }, 2.15);
    tl.call(() => { const b = pill.querySelector('.btn'); b.textContent = '✓ 已关注'; b.style.background = '#1E293B'; b.style.boxShadow = `0 0 60px ${GOLD}`; }, [], 2.2);
    shake(2.2, 0.9); shockwave(1380, 635, 2.2, GOLD, 640);
    addSparkBurst(1380, 635, 2.2, 75, [GOLD, CO, '#FFF'], 520);
  }

});
