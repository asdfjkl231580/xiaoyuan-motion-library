// Antigravity 30种差异化视频动效库（9:16 竖屏 1080×1920 · GSAP 时间轴驱动 · 网页预览与视频逐帧导出同源）
window.AG_DEMOS = {

  // =========================================================================
  // 一、爆点开场 & 情绪重击（AG01 – AG05）
  // =========================================================================

  // AG01: 电影级聚光扫字
  AG01() {
    const tag = put('<span class="tag-pill"><span style="width:10px;height:10px;border-radius:50%;background:' + PAL.gold + '"></span>电影级开场 · 聚光扫字</span>', 'top:470px;left:0;right:0;text-align:center;');
    showFrom(tag, { y: 30 }, { y: 0, duration: 0.45, ease: 'power3.out' }, 0.15);

    const wrap = put(`
      <div style="position:relative;text-align:center;line-height:1.25;">
        <div style="font-size:108px;font-weight:700;color:${PAL.mut};opacity:0.22;">别用战术勤奋<br>掩盖战略懒惰</div>
        <div class="lit" style="position:absolute;inset:0;font-size:108px;font-weight:700;
          background:linear-gradient(120deg,#FFFFFF 0%,#FFD02C 55%,#FF6B4A 100%);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
          clip-path:circle(0% at 15% 50%);filter:drop-shadow(0 0 36px rgba(255,184,0,0.45));">别用战术勤奋<br>掩盖战略懒惰</div>
      </div>`, 'top:620px;left:70px;right:70px;');

    const beam = put('', 'top:540px;left:0;width:260px;height:480px;background:radial-gradient(ellipse,rgba(255,208,44,0.38),transparent 70%);pointer-events:none;mix-blend-mode:screen;');
    tl.set(beam, { opacity: 0, x: -120 }, 0);
    tl.to(beam, { opacity: 1, duration: 0.25 }, 0.45);
    tl.to(beam, { x: 960, duration: 1.5, ease: 'power2.inOut' }, 0.5);
    tl.to(beam, { opacity: 0, duration: 0.35 }, 1.9);

    tl.to(wrap.querySelector('.lit'), { clipPath: 'circle(140% at 50% 50%)', duration: 1.55, ease: 'power2.inOut' }, 0.5);

    const bar = put('', `top:990px;left:240px;width:600px;height:8px;border-radius:8px;background:linear-gradient(90deg,${PAL.gold},${PAL.coral});transform-origin:50% 50%;box-shadow:0 0 24px ${PAL.gold};`);
    showFrom(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: 'expo.out' }, 1.65);

    const sub = put('方向不对，越拼命离终点越远', `top:1050px;left:80px;right:80px;text-align:center;font-size:44px;color:${PAL.mut};`);
    showFrom(sub, { y: 24 }, { y: 0, duration: 0.5, ease: 'power3.out' }, 1.95);
  },

  // AG02: 撕纸揭示反常识
  AG02() {
    const under = put(`
      <div style="text-align:center;">
        <div style="font-size:34px;color:${PAL.coral};letter-spacing:4px;margin-bottom:22px;">★ 真相揭晓</div>
        <div style="font-size:104px;font-weight:700;line-height:1.22;color:${PAL.gold};text-shadow:0 0 40px rgba(255,184,0,0.35);">你只是在<br>低效空转</div>
        <div style="margin-top:34px;display:inline-block;padding:14px 36px;border-radius:16px;background:rgba(255,94,82,0.18);border:2px solid ${PAL.coral};font-size:38px;color:${PAL.tx};">没有反馈的重复 = 原地踏步</div>
      </div>`, 'top:650px;left:70px;right:70px;z-index:5;');
    showFrom(under, { scale: 0.88 }, { scale: 1, duration: 0.65, ease: 'back.out(1.6)' }, 1.35);

    const jaggedTop = 'polygon(0 0,100% 0,100% 88%,92% 96%,84% 86%,75% 98%,66% 87%,57% 97%,48% 86%,39% 98%,30% 87%,21% 96%,12% 86%,4% 95%,0 88%)';
    const jaggedBot = 'polygon(0 12%,4% 5%,12% 14%,21% 4%,30% 13%,39% 2%,48% 14%,57% 3%,66% 13%,75% 2%,84% 14%,92% 4%,100% 12%,100% 100%,0 100%)';

    const topP = put(`
      <div style="position:absolute;bottom:110px;left:0;right:0;text-align:center;color:#141824;">
        <div style="font-size:36px;color:#64748B;letter-spacing:3px;margin-bottom:16px;">你以为的努力</div>
        <div style="font-size:96px;font-weight:700;">每天加班 12 小时</div>
      </div>`, `top:0;left:0;width:1080px;height:1020px;background:#F3ECE0;clip-path:${jaggedTop};z-index:20;box-shadow:0 20px 60px rgba(0,0,0,0.45);`);
    const botP = put(`
      <div style="position:absolute;top:110px;left:0;right:0;text-align:center;color:#141824;">
        <div style="font-size:42px;color:#475569;">感觉自己拼尽了全力…</div>
      </div>`, `top:900px;left:0;width:1080px;height:1020px;background:#EAE0CE;clip-path:${jaggedBot};z-index:19;`);

    const flash = put('', `top:952px;left:0;width:1080px;height:14px;background:${PAL.coral};box-shadow:0 0 40px ${PAL.coral};z-index:25;transform-origin:0 50%;`);
    showFrom(flash, { scaleX: 0 }, { scaleX: 1, duration: 0.28, ease: 'power4.out' }, 0.95);
    tl.to(flash, { opacity: 0, duration: 0.2 }, 1.35);
    tl.to(topP, { y: -760, rotation: -5, duration: 0.75, ease: 'power3.inOut' }, 1.25);
    tl.to(botP, { y: 760, rotation: 4, duration: 0.75, ease: 'power3.inOut' }, 1.25);
    burst(540, 960, 1.3, 28, PAL.gold, 340);
  },

  // AG03: 物理弹簧字块砸落堆叠
  AG03() {
    const hdr = put('爆款短视频 · 三条铁律', `top:340px;left:0;right:0;text-align:center;font-size:44px;color:${PAL.mut};letter-spacing:3px;`);
    showFrom(hdr, { y: -20 }, { y: 0, duration: 0.35 }, 0.1);

    const blocks = [
      { no: '03', txt: '给出反常识结论', sub: '看完立刻想转发给朋友', bg: `linear-gradient(135deg,${PAL.coral},#E03E32)`, col: '#FFF', y: 1120, rot: -1.5, t: 0.35 },
      { no: '02', txt: '前 2 秒直接炸场', sub: '绝不用“然后/所以”开头', bg: `linear-gradient(135deg,${PAL.gold},#EA8C00)`, col: '#111827', y: 820, rot: 1.8, t: 1.15 },
      { no: '01', txt: '只切一个真痛点', sub: '60秒讲透，不凑3分钟', bg: `linear-gradient(135deg,${PAL.blue},#1D4ED8)`, col: '#FFF', y: 520, rot: -1.2, t: 1.95 },
    ];
    blocks.forEach((b) => {
      const el = put(`
        <div style="display:flex;align-items:center;gap:28px;padding:42px 44px;border-radius:30px;background:${b.bg};box-shadow:0 28px 60px rgba(0,0,0,0.45);color:${b.col};">
          <div style="font-size:88px;font-weight:700;opacity:0.9;line-height:1;">${b.no}</div>
          <div>
            <div style="font-size:56px;font-weight:700;line-height:1.15;">${b.txt}</div>
            <div style="font-size:30px;opacity:0.86;margin-top:8px;">${b.sub}</div>
          </div>
        </div>`, `top:${b.y}px;left:90px;width:900px;transform-origin:50% 100%;`);
      tl.set(el, { opacity: 0, y: -900, rotation: b.rot * 4, scaleY: 1.18, scaleX: 0.9 }, 0);
      tl.to(el, { opacity: 1, y: 0, rotation: b.rot, scaleY: 0.88, scaleX: 1.06, duration: 0.36, ease: 'power4.in' }, b.t);
      tl.to(el, { scaleY: 1, scaleX: 1, duration: 0.45, ease: 'elastic.out(1.2,0.45)' }, b.t + 0.36);
      tl.to(STAGE, { y: 14, duration: 0.06, yoyo: true, repeat: 1 }, b.t + 0.35);
      burst(540, b.y + 180, b.t + 0.36, 16, PAL.gold, 260);
    });
  },

  // AG04: 荧光笔实时手绘划重点
  AG04() {
    const card = put(`
      <div style="font-size:30px;color:${PAL.mut};margin-bottom:36px;letter-spacing:2px;">✎ 编辑部金句摘录</div>
      <div style="font-size:66px;font-weight:700;line-height:1.72;color:${PAL.tx};">
        真正拉开差距的，<br>
        从来不是你有多努力，<br>
        而是身边有没有一个<br>
        <span style="position:relative;display:inline-block;padding:0 14px;">
          <span class="hl1" style="position:absolute;left:0;right:0;bottom:8px;height:46px;background:rgba(255,184,0,0.42);border-radius:10px;transform:scaleX(0);transform-origin:0 50%;z-index:-1;"></span>
          能随时给你纠偏的人
        </span>。
      </div>
      <div style="margin-top:46px;font-size:50px;font-weight:700;color:${PAL.tx};">
        方向对了，
        <span style="position:relative;display:inline-block;padding:0 12px;color:${PAL.coral};">
          <span class="hl2" style="position:absolute;left:0;right:0;bottom:4px;height:14px;background:${PAL.coral};border-radius:8px;transform:scaleX(0);transform-origin:0 50%;"></span>
          慢就是快
        </span>。
      </div>`, 'top:500px;left:70px;width:940px;padding:64px 54px;z-index:10;', 'glass');

    showFrom(card, { y: 50, scale: 0.96 }, { y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }, 0.2);
    tl.to(card.querySelector('.hl1'), { scaleX: 1, duration: 0.85, ease: 'power2.inOut' }, 0.95);
    tl.to(card.querySelector('.hl2'), { scaleX: 1, duration: 0.65, ease: 'power3.out' }, 2.05);
    burst(420, 1130, 2.5, 18, PAL.coral, 200);
  },

  // AG05: 故障切片冲击
  AG05() {
    const wrap = put(`
      <div style="position:relative;text-align:center;">
        <div class="r" style="position:absolute;inset:0;font-size:102px;font-weight:700;line-height:1.25;color:#FF3B5C;opacity:0;">你以为的努力<br>其实在自我感动</div>
        <div class="b" style="position:absolute;inset:0;font-size:102px;font-weight:700;line-height:1.25;color:#00E5FF;opacity:0;">你以为的努力<br>其实在自我感动</div>
        <div class="m" style="position:relative;font-size:102px;font-weight:700;line-height:1.25;color:${PAL.tx};">你以为的努力<br><span style="color:${PAL.gold};">其实在自我感动</span></div>
      </div>`, 'top:680px;left:60px;right:60px;');

    const r = wrap.querySelector('.r'), b = wrap.querySelector('.b'), m = wrap.querySelector('.m');
    tl.set([r, b, m], { opacity: 0 }, 0);
    // Glitch stutter frames
    const steps = [
      [0.25, -24, 24, 8, -8, 1],
      [0.34, 28, -28, -6, 6, 1],
      [0.43, -16, 18, 4, -4, 0.9],
      [0.52, 12, -12, 0, 0, 0.6],
      [0.62, 0, 0, 0, 0, 0]
    ];
    tl.set(m, { opacity: 1 }, 0.25);
    steps.forEach(([t, rx, bx, ry, by, op]) => {
      tl.set(r, { x: rx, y: ry, opacity: op }, t);
      tl.set(b, { x: bx, y: by, opacity: op }, t);
      tl.set(m, { x: rx * 0.25, skewX: rx * 0.35 }, t);
    });
    tl.to(m, { x: 0, skewX: 0, scale: 1.04, duration: 0.25, ease: 'back.out(2)' }, 0.64);

    // Scanline flashes
    for (let i = 0; i < 4; i++) {
      const sl = put('', `top:${620 + i * 110}px;left:0;width:1080px;height:${6 + i * 3}px;background:${i % 2 ? '#00E5FF' : '#FF3B5C'};opacity:0;z-index:30;`);
      tl.set(sl, { opacity: 0.75 }, 0.28 + i * 0.08);
      tl.set(sl, { opacity: 0 }, 0.35 + i * 0.08);
    }

    const pill = put('⚡ 2 秒抓眼球 · 强烈反差破冰', `top:1060px;left:220px;width:640px;text-align:center;padding:18px 30px;border-radius:16px;background:rgba(255,94,82,0.16);border:2px solid ${PAL.coral};font-size:36px;color:${PAL.coral};`);
    showFrom(pill, { y: 30, scale: 0.9 }, { y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.8)' }, 0.95);
  },

  // =========================================================================
  // 二、动态数据 & 商业洞察（AG06 – AG10）
  // =========================================================================

  // AG06: 3D 立体柱状图升起 + 倍数爆标
  AG06() {
    const card = put(`
      <div style="font-size:32px;color:${PAL.mut};margin-bottom:14px;">📊 视频号 41 条真实播放实测</div>
      <div style="font-size:56px;font-weight:700;color:${PAL.tx};margin-bottom:108px;">60秒短刀 vs 3分钟长片</div>
      <div style="position:relative;height:460px;display:flex;align-items:flex-end;justify-content:space-around;padding:0 50px 20px;border-bottom:3px solid ${PAL.line};">
        <div style="display:flex;flex-direction:column;align-items:center;width:260px;">
          <div class="v1" style="font-size:58px;font-weight:700;color:${PAL.mut};margin-bottom:16px;">0</div>
          <div class="b1" style="width:170px;height:150px;border-radius:20px 20px 4px 4px;background:linear-gradient(180deg,#64748B,#334155);transform-origin:50% 100%;transform:scaleY(0);"></div>
          <div style="font-size:34px;color:${PAL.mut};margin-top:20px;white-space:nowrap;">3分钟以上</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;width:260px;position:relative;">
          <div class="badge" style="position:absolute;top:-70px;padding:10px 26px;border-radius:999px;background:${PAL.coral};color:#FFF;font-size:34px;font-weight:700;white-space:nowrap;box-shadow:0 10px 30px rgba(255,94,82,0.5);opacity:0;">播放 × 2.5倍</div>
          <div class="v2" style="font-size:74px;font-weight:700;color:${PAL.gold};margin-bottom:14px;">0</div>
          <div class="b2" style="width:170px;height:295px;border-radius:20px 20px 4px 4px;background:linear-gradient(180deg,#FFD02C,#FF7A33);box-shadow:0 0 46px rgba(255,184,0,0.42);transform-origin:50% 100%;transform:scaleY(0);"></div>
          <div style="font-size:36px;font-weight:700;color:${PAL.gold};margin-top:20px;white-space:nowrap;">60秒短刀</div>
        </div>
      </div>`, 'top:450px;left:60px;width:960px;padding:52px 46px;', 'glass');

    showFrom(card, { y: 40 }, { y: 0, duration: 0.45 }, 0.15);
    const o1 = { v: 0 }, o2 = { v: 0 };
    tl.to(card.querySelector('.b1'), { scaleY: 1, duration: 0.75, ease: 'power3.out' }, 0.55);
    tl.to(o1, { v: 370, duration: 0.75, onUpdate: () => card.querySelector('.v1').textContent = Math.round(o1.v) }, 0.55);
    tl.to(card.querySelector('.b2'), { scaleY: 1, duration: 1.05, ease: 'elastic.out(0.85,0.65)' }, 1.1);
    tl.to(o2, { v: 924, duration: 0.95, onUpdate: () => card.querySelector('.v2').textContent = Math.round(o2.v) }, 1.1);
    tl.fromTo(card.querySelector('.badge'), { opacity: 0, y: 30, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(2.2)', immediateRender: false }, 2.0);
    burst(680, 680, 2.05, 22, PAL.gold, 220);
  },

  // AG07: 仪表盘压力表指针飙红
  AG07() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};letter-spacing:2px;">⚠ 流量池生死警戒线</div>
        <div style="font-size:58px;font-weight:700;margin-top:10px;color:${PAL.tx};">前 2 秒划走率</div>
        <svg width="780" height="440" viewBox="0 0 780 440" style="margin-top:24px;">
          <defs>
            <linearGradient id="gArc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#4ADE80"/>
              <stop offset="52%" stop-color="#FFB800"/>
              <stop offset="100%" stop-color="#FF5E52"/>
            </linearGradient>
          </defs>
          <path d="M 90 360 A 300 300 0 0 1 690 360" fill="none" stroke="${PAL.line}" stroke-width="40" stroke-linecap="round"/>
          <path class="arc" d="M 90 360 A 300 300 0 0 1 690 360" fill="none" stroke="url(#gArc)" stroke-width="40" stroke-linecap="round" stroke-dasharray="945" stroke-dashoffset="945"/>
          <text x="80" y="420" fill="${PAL.green}" font-size="30" font-weight="700">安全 35%</text>
          <text x="340" y="40" fill="${PAL.gold}" font-size="30" font-weight="700">警戒 50%</text>
          <text x="585" y="420" fill="${PAL.coral}" font-size="30" font-weight="700">死线 65%</text>
          <g class="needle">
            <polygon points="390,95 376,360 404,360" fill="${PAL.tx}"/>
            <circle cx="390" cy="360" r="24" fill="${PAL.coral}" stroke="#FFF" stroke-width="6"/>
          </g>
        </svg>
        <div class="read" style="font-size:112px;font-weight:700;color:${PAL.coral};margin-top:-20px;">35%</div>
        <div class="warn" style="margin-top:12px;display:inline-block;padding:14px 34px;border-radius:14px;background:rgba(255,94,82,0.18);border:2px solid ${PAL.coral};font-size:34px;color:${PAL.coral};opacity:0;">超 54% 直接锁死 300 播放池</div>
      </div>`, 'top:470px;left:60px;width:960px;padding:54px 40px;', 'glass');

    showFrom(card, { scale: 0.94 }, { scale: 1, duration: 0.45 }, 0.15);
    tl.set(card.querySelector('.needle'), { rotation: -75, svgOrigin: '390 360' }, 0);
    tl.to(card.querySelector('.arc'), { strokeDashoffset: 110, duration: 1.55, ease: 'power2.inOut' }, 0.55);
    tl.to(card.querySelector('.needle'), { rotation: 58, svgOrigin: '390 360', duration: 1.55, ease: 'elastic.out(0.7,0.5)' }, 0.55);
    const o = { v: 35 };
    tl.to(o, { v: 62, duration: 1.35, ease: 'power2.inOut', onUpdate: () => card.querySelector('.read').textContent = Math.round(o.v) + '%' }, 0.55);
    tl.fromTo(card.querySelector('.warn'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, 1.9);
  },

  // AG08: 双环占比进度环
  AG08() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">旧工厂算力分配诊断</div>
        <div style="font-size:56px;font-weight:700;margin-top:10px;">为什么累死却没人看？</div>
        <svg width="620" height="620" viewBox="0 0 620 620" style="margin:26px auto 0;display:block;">
          <circle cx="310" cy="310" r="240" fill="none" stroke="${PAL.line}" stroke-width="40"/>
          <circle class="r1" cx="310" cy="310" r="240" fill="none" stroke="${PAL.coral}" stroke-width="40" stroke-linecap="round"
            stroke-dasharray="1508" stroke-dashoffset="1508" transform="rotate(-90 310 310)"/>
          <circle cx="310" cy="310" r="172" fill="none" stroke="${PAL.line}" stroke-width="34"/>
          <circle class="r2" cx="310" cy="310" r="172" fill="none" stroke="${PAL.gold}" stroke-width="34" stroke-linecap="round"
            stroke-dasharray="1081" stroke-dashoffset="1081" transform="rotate(-90 310 310)"/>
          <text class="pct" x="310" y="305" text-anchor="middle" fill="${PAL.coral}" font-size="112" font-weight="700">0%</text>
          <text x="310" y="365" text-anchor="middle" fill="${PAL.mut}" font-size="34" font-weight="700">都在防出错</text>
        </svg>
        <div style="display:flex;justify-content:center;gap:40px;margin-top:20px;font-size:34px;font-weight:700;">
          <span style="color:${PAL.coral};">● 90% 合规审计</span>
          <span style="color:${PAL.gold};">● 10% 观众留存</span>
        </div>
      </div>`, 'top:430px;left:60px;width:960px;padding:52px 40px;', 'glass');

    showFrom(card, { y: 36 }, { y: 0, duration: 0.45 }, 0.15);
    tl.to(card.querySelector('.r1'), { strokeDashoffset: 1508 * 0.10, duration: 1.4, ease: 'power3.out' }, 0.5);
    tl.to(card.querySelector('.r2'), { strokeDashoffset: 1081 * 0.90, duration: 1.1, ease: 'power3.out' }, 1.1);
    const o = { v: 0 };
    tl.to(o, { v: 90, duration: 1.4, ease: 'power3.out', onUpdate: () => card.querySelector('.pct').textContent = Math.round(o.v) + '%' }, 0.5);
  },

  // AG09: 折线拐点爆发曲线
  AG09() {
    const card = put(`
      <div style="font-size:32px;color:${PAL.mut};">📈 复利增长对比</div>
      <div style="font-size:56px;font-weight:700;margin-top:8px;margin-bottom:26px;">死磕努力 vs 找到破局拐点</div>
      <svg width="860" height="540" viewBox="0 0 860 540">
        <defs>
          <linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(255,184,0,0.38)"/>
            <stop offset="100%" stop-color="rgba(255,184,0,0)"/>
          </linearGradient>
        </defs>
        <line x1="60" y1="470" x2="820" y2="470" stroke="${PAL.line}" stroke-width="3"/>
        <line x1="60" y1="50" x2="60" y2="470" stroke="${PAL.line}" stroke-width="3"/>
        <!-- Linear gray line -->
        <path class="lin" d="M 60 440 L 800 310" fill="none" stroke="#64748B" stroke-width="7" stroke-dasharray="780" stroke-dashoffset="780" stroke-linecap="round"/>
        <text x="640" y="365" fill="#94A3B8" font-size="30" font-weight="700">线性苦干</text>
        <!-- Exponential gold curve -->
        <path class="area" d="M 60 460 C 260 455, 420 430, 520 320 C 620 210, 710 110, 800 65 L 800 470 L 60 470 Z" fill="url(#gArea)" opacity="0"/>
        <path class="exp" d="M 60 460 C 260 455, 420 430, 520 320 C 620 210, 710 110, 800 65" fill="none" stroke="${PAL.gold}" stroke-width="10" stroke-dasharray="1020" stroke-dashoffset="1020" stroke-linecap="round" style="filter:drop-shadow(0 0 16px rgba(255,184,0,0.65));"/>
        <!-- Inflection dot -->
        <g class="dot" opacity="0">
          <circle cx="520" cy="320" r="24" fill="rgba(255,94,82,0.28)"/>
          <circle cx="520" cy="320" r="12" fill="${PAL.coral}" stroke="#FFF" stroke-width="4"/>
          <rect x="330" y="210" width="230" height="64" rx="14" fill="${PAL.coral}"/>
          <text x="445" y="253" text-anchor="middle" fill="#FFF" font-size="30" font-weight="700">★ 破局拐点</text>
        </g>
        <text class="lbl" x="625" y="105" fill="${PAL.gold}" font-size="36" font-weight="700" opacity="0">复利起飞 ↑</text>
      </svg>`, 'top:470px;left:60px;width:960px;padding:52px 48px;', 'glass');

    showFrom(card, { y: 36 }, { y: 0, duration: 0.45 }, 0.15);
    tl.to(card.querySelector('.lin'), { strokeDashoffset: 0, duration: 1.0, ease: 'power2.out' }, 0.45);
    tl.to(card.querySelector('.exp'), { strokeDashoffset: 0, duration: 1.45, ease: 'power2.inOut' }, 0.9);
    tl.to(card.querySelector('.area'), { opacity: 1, duration: 0.8 }, 1.5);
    tl.fromTo(card.querySelector('.dot'), { opacity: 0, scale: 0.5, transformOrigin: '520px 320px' }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)', immediateRender: false }, 1.65);
    tl.to(card.querySelector('.lbl'), { opacity: 1, duration: 0.4 }, 2.15);
  },

  // AG10: 机械翻页里程表数字
  AG10() {
    const hdr = put('这堂原本我不喜欢的课，居然卖了', `top:570px;left:60px;right:60px;text-align:center;font-size:48px;color:${PAL.mut};`);
    showFrom(hdr, { y: 24 }, { y: 0, duration: 0.4 }, 0.15);

    const digits = ['1', '0', '8', '6'];
    const row = put(digits.map((d, i) => `
      <div class="tile" style="width:190px;height:260px;border-radius:26px;background:linear-gradient(180deg,#1E293B 49%,#0B0F1A 49.5%,#0B0F1A 50.5%,#161E31 51%);
        border:2.5px solid rgba(255,255,255,0.18);box-shadow:0 24px 60px rgba(0,0,0,0.65);
        display:flex;align-items:center;justify-content:center;font-size:158px;font-weight:700;color:${PAL.gold};
        text-shadow:0 0 32px rgba(255,184,0,0.4);position:relative;perspective:800px;">
        <span class="num">0</span>
      </div>`).join(''), 'top:710px;left:90px;width:900px;display:flex;justify-content:space-between;');

    const tiles = [...row.querySelectorAll('.tile')];
    tiles.forEach((tile, idx) => {
      const target = +digits[idx];
      const sp = tile.querySelector('.num');
      showFrom(tile, { y: 40, scale: 0.85 }, { y: 0, scale: 1, duration: 0.35, ease: 'back.out(1.6)' }, 0.3 + idx * 0.08);
      const o = { v: 0 };
      const spins = 10 + target + idx * 4;
      tl.to(o, {
        v: spins,
        duration: 1.1 + idx * 0.22,
        ease: 'power3.out',
        onUpdate: () => { sp.textContent = Math.floor(o.v) % 10; }
      }, 0.55);
      tl.fromTo(tile, { rotationX: -28 }, { rotationX: 0, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, 1.55 + idx * 0.22);
    });
    burst(540, 840, 2.35, 30, PAL.gold, 340);

    const sub = put('份 · 市场要的，不一定等于你喜欢的', `top:1050px;left:60px;right:60px;text-align:center;font-size:44px;font-weight:700;color:${PAL.tx};`);
    showFrom(sub, { y: 24 }, { y: 0, duration: 0.45 }, 2.25);
  },

  // =========================================================================
  // 三、认知模型 & 关系推演（AG11 – AG15）
  // =========================================================================

  // AG11: 天平失衡与翻转
  AG11() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">⚖ 认知权重天平</div>
        <div style="font-size:54px;font-weight:700;margin-top:8px;">为什么好内容反而卖不动？</div>
        <svg width="860" height="560" viewBox="0 0 860 560" style="margin-top:20px;">
          <!-- Base pillar -->
          <polygon points="430,270 390,480 470,480" fill="${PAL.line}"/>
          <rect x="300" y="480" width="260" height="22" rx="11" fill="${PAL.mut}"/>
          <!-- Beam group -->
          <g class="beam">
            <rect x="110" y="260" width="640" height="18" rx="9" fill="${PAL.tx}"/>
            <circle cx="430" cy="269" r="18" fill="${PAL.gold}"/>
            <!-- Left weight -->
            <rect x="120" y="155" width="210" height="100" rx="18" fill="rgba(100,116,139,0.35)" stroke="#94A3B8" stroke-width="3"/>
            <text x="225" y="216" text-anchor="middle" fill="#E2E8F0" font-size="34" font-weight="700">自嗨专业度</text>
            <!-- Right weight (drops in) -->
            <g class="rw" opacity="0">
              <rect x="525" y="135" width="225" height="120" rx="18" fill="${PAL.gold}"/>
              <text x="637" y="206" text-anchor="middle" fill="#111827" font-size="36" font-weight="700">观众真痛点</text>
            </g>
          </g>
        </svg>
        <div class="cap" style="font-size:40px;font-weight:700;color:${PAL.gold};opacity:0;">放上「真实痛点」，天平瞬间翻转</div>
      </div>`, 'top:470px;left:60px;width:960px;padding:52px 44px;', 'glass');

    showFrom(card, { y: 36 }, { y: 0, duration: 0.4 }, 0.15);
    tl.set(card.querySelector('.beam'), { rotation: -14, svgOrigin: '430 270' }, 0);
    tl.fromTo(card.querySelector('.rw'), { opacity: 0, y: -150 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power4.in', immediateRender: false }, 0.9);
    tl.to(card.querySelector('.beam'), { rotation: 14, svgOrigin: '430 270', duration: 1.15, ease: 'elastic.out(0.8,0.45)' }, 1.38);
    tl.fromTo(card.querySelector('.cap'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, immediateRender: false }, 1.9);
    burst(690, 740, 1.4, 20, PAL.gold, 220);
  },

  // AG12: 冰山模型下潜揭示
  AG12() {
    const card = put(`
      <div style="position:relative;height:860px;overflow:hidden;border-radius:24px;">
        <div class="world" style="position:absolute;top:0;left:0;width:100%;height:1320px;">
          <!-- Above water -->
          <div style="height:460px;background:linear-gradient(180deg,rgba(56,189,248,0.18),rgba(56,189,248,0.06));position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:26px;">
            <div style="font-size:32px;color:#38BDF8;font-weight:700;margin-bottom:14px;">水面之上 · 10%</div>
            <svg width="420" height="210" viewBox="0 0 420 210">
              <polygon points="210,16 330,206 90,206" fill="rgba(224,242,254,0.88)" stroke="#38BDF8" stroke-width="4"/>
              <text x="210" y="158" text-anchor="middle" fill="#0F172A" font-size="38" font-weight="700">剪辑 / 话术</text>
            </svg>
          </div>
          <!-- Waterline -->
          <div style="height:8px;background:linear-gradient(90deg,#38BDF8,#818CF8,#38BDF8);box-shadow:0 0 24px #38BDF8;"></div>
          <!-- Underwater -->
          <div style="height:850px;background:linear-gradient(180deg,rgba(15,23,42,0.92),rgba(7,10,18,0.99));position:relative;display:flex;flex-direction:column;align-items:center;padding-top:16px;">
            <svg width="760" height="500" viewBox="0 0 760 500">
              <polygon points="260,0 500,0 680,220 530,470 210,470 80,220" fill="rgba(255,184,0,0.14)" stroke="${PAL.gold}" stroke-width="5"/>
              <text x="380" y="150" text-anchor="middle" fill="${PAL.gold}" font-size="44" font-weight="700">水面之下 · 90%</text>
              <text x="380" y="235" text-anchor="middle" fill="#FFFFFF" font-size="56" font-weight="700">选题判断 · 人性洞察</text>
              <text x="380" y="320" text-anchor="middle" fill="#CBD5E1" font-size="44" font-weight="700">真实经历与信任壁垒</text>
            </svg>
          </div>
        </div>
      </div>`, 'top:420px;left:60px;width:960px;padding:24px;', 'glass');

    showFrom(card, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.15);
    tl.to(card.querySelector('.world'), { y: -330, duration: 1.75, ease: 'power2.inOut' }, 1.15);
  },

  // AG13: 飞轮正循环加速旋转
  AG13() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">🔄 正向增长飞轮</div>
        <div style="font-size:54px;font-weight:700;margin-top:8px;">让流量自己滚起来</div>
        <div style="position:relative;width:780px;height:780px;margin:24px auto 0;">
          <svg class="ring" width="780" height="780" viewBox="0 0 780 780" style="position:absolute;inset:0;">
            <circle cx="390" cy="390" r="265" fill="none" stroke="${PAL.line}" stroke-width="10" stroke-dasharray="18 14"/>
            <path d="M 390 125 A 265 265 0 0 1 655 390" fill="none" stroke="${PAL.gold}" stroke-width="12" stroke-linecap="round"/>
            <path d="M 655 390 A 265 265 0 0 1 390 655" fill="none" stroke="${PAL.coral}" stroke-width="12" stroke-linecap="round"/>
            <path d="M 390 655 A 265 265 0 0 1 125 390" fill="none" stroke="${PAL.blue}" stroke-width="12" stroke-linecap="round"/>
            <path d="M 125 390 A 265 265 0 0 1 390 125" fill="none" stroke="${PAL.green}" stroke-width="12" stroke-linecap="round"/>
          </svg>
          <div style="position:absolute;left:285px;top:285px;width:210px;height:210px;border-radius:50%;background:rgba(255,184,0,0.14);border:3px solid ${PAL.gold};display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:700;color:${PAL.gold};">爆款闭环</div>
          <div class="n1" style="position:absolute;left:255px;top:40px;width:270px;padding:20px 14px;border-radius:20px;background:${PAL.card};border:3px solid ${PAL.gold};font-size:33px;font-weight:700;white-space:nowrap;">1. 炸裂前2秒</div>
          <div class="n2" style="position:absolute;right:-35px;top:340px;width:270px;padding:20px 14px;border-radius:20px;background:${PAL.card};border:3px solid ${PAL.coral};font-size:33px;font-weight:700;white-space:nowrap;">2. 高完播留存</div>
          <div class="n3" style="position:absolute;left:255px;bottom:40px;width:270px;padding:20px 14px;border-radius:20px;background:${PAL.card};border:3px solid ${PAL.blue};font-size:33px;font-weight:700;white-space:nowrap;">3. 算法推大池</div>
          <div class="n4" style="position:absolute;left:-35px;top:340px;width:270px;padding:20px 14px;border-radius:20px;background:${PAL.card};border:3px solid ${PAL.green};font-size:33px;font-weight:700;white-space:nowrap;">4. 数据反哺</div>
        </div>
      </div>`, 'top:400px;left:60px;width:960px;padding:44px 40px;', 'glass');

    showFrom(card, { scale: 0.94 }, { scale: 1, duration: 0.45 }, 0.15);
    ['.n1', '.n2', '.n3', '.n4'].forEach((s, i) => {
      showFrom(card.querySelector(s), { scale: 0.5 }, { scale: 1, duration: 0.45, ease: 'back.out(2)' }, 0.35 + i * 0.35);
    });
    tl.to(card.querySelector('.ring'), { rotation: 360, duration: 3.6, ease: 'power1.in' }, 0.4);
  },

  // AG14: 漏斗逐层流失透视
  AG14() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">🔻 短视频流量漏斗透视</div>
        <div style="font-size:54px;font-weight:700;margin-top:8px;margin-bottom:36px;">观众都在哪一层跑光了？</div>
        <svg width="860" height="580" viewBox="0 0 860 580">
          <g class="f1" opacity="0">
            <polygon points="40,30 680,30 605,170 115,170" fill="rgba(61,139,255,0.25)" stroke="${PAL.blue}" stroke-width="4"/>
            <text x="360" y="114" text-anchor="middle" fill="${PAL.tx}" font-size="44" font-weight="700">100% 初始曝光</text>
          </g>
          <g class="f2" opacity="0">
            <polygon points="130,205 590,205 505,345 215,345" fill="rgba(255,184,0,0.25)" stroke="${PAL.gold}" stroke-width="4"/>
            <text x="360" y="290" text-anchor="middle" fill="${PAL.tx}" font-size="42" font-weight="700">52% 扛过前 2 秒</text>
          </g>
          <g class="f3" opacity="0">
            <polygon points="230,380 490,380 420,520 300,520" fill="rgba(74,222,128,0.28)" stroke="${PAL.green}" stroke-width="4"/>
            <text x="360" y="465" text-anchor="middle" fill="${PAL.tx}" font-size="38" font-weight="700">18% 完播转化</text>
          </g>
          <text class="lk" x="612" y="286" fill="${PAL.coral}" font-size="32" font-weight="700" opacity="0">← 卡点流失</text>
        </svg>
      </div>`, 'top:440px;left:60px;width:960px;padding:52px 44px;', 'glass');

    showFrom(card, { y: 36 }, { y: 0, duration: 0.4 }, 0.15);
    ['.f1', '.f2', '.f3'].forEach((s, i) => {
      tl.fromTo(card.querySelector(s), { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.5)', immediateRender: false }, 0.45 + i * 0.55);
    });
    tl.fromTo(card.querySelector('.lk'), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out', immediateRender: false }, 1.45);
  },

  // AG15: 思维盲区破框雷达
  AG15() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">📡 认知盲区扫描雷达</div>
        <div style="font-size:52px;font-weight:700;margin-top:8px;">人看不到思维里没有的东西</div>
        <svg width="680" height="680" viewBox="0 0 680 680" style="margin:24px auto 0;display:block;">
          <circle cx="340" cy="340" r="290" fill="rgba(255,184,0,0.06)" stroke="${PAL.gold}" stroke-width="4" stroke-dasharray="14 14"/>
          <circle cx="340" cy="340" r="195" fill="none" stroke="${PAL.line}" stroke-width="2"/>
          <g class="beam" style="transform-origin:340px 340px;">
            <path d="M 340 340 L 340 50 A 290 290 0 0 1 560 150 Z" fill="rgba(255,184,0,0.28)"/>
          </g>
          <circle cx="340" cy="340" r="115" fill="rgba(61,139,255,0.22)" stroke="${PAL.blue}" stroke-width="5"/>
          <text x="340" y="330" text-anchor="middle" fill="${PAL.tx}" font-size="38" font-weight="700">已知</text>
          <text x="340" y="376" text-anchor="middle" fill="${PAL.blue}" font-size="34" font-weight="700">舒适圈</text>
          <g class="p1" opacity="0"><circle cx="515" cy="175" r="16" fill="${PAL.gold}"/><text x="545" y="185" fill="${PAL.gold}" font-size="30" font-weight="700">新机会</text></g>
          <g class="p2" opacity="0"><circle cx="525" cy="510" r="16" fill="${PAL.coral}"/><text x="550" y="520" fill="${PAL.coral}" font-size="30" font-weight="700">隐藏坑</text></g>
          <g class="p3" opacity="0"><circle cx="150" cy="495" r="16" fill="${PAL.green}"/><text x="68" y="545" fill="${PAL.green}" font-size="30" font-weight="700">破局点</text></g>
        </svg>
      </div>`, 'top:420px;left:60px;width:960px;padding:48px 40px;', 'glass');

    showFrom(card, { scale: 0.94 }, { scale: 1, duration: 0.45 }, 0.15);
    tl.to(card.querySelector('.beam'), { rotation: 360, svgOrigin: '340 340', duration: 3.4, ease: 'none' }, 0.35);
    tl.fromTo(card.querySelector('.p1'), { opacity: 0, scale: 0.4, transformOrigin: '515px 175px' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, 0.75);
    tl.fromTo(card.querySelector('.p2'), { opacity: 0, scale: 0.4, transformOrigin: '525px 510px' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, 1.65);
    tl.fromTo(card.querySelector('.p3'), { opacity: 0, scale: 0.4, transformOrigin: '150px 495px' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, 2.45);
  },

  // =========================================================================
  // 四、真实场景 & 交互微情境（AG16 – AG20）
  // =========================================================================

  // AG16: 微信真实对话推演（先演示错法，再给高情商回法）
  AG16() {
    const card = put(`
      <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:24px;border-bottom:2px solid ${PAL.line};margin-bottom:32px;">
        <span style="font-size:36px;font-weight:700;">💬 客户说「太贵了」怎么回？</span>
        <span style="font-size:26px;color:${PAL.green};">● 实战话术</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:28px;">
        <div class="m1" style="align-self:flex-start;max-width:74%;padding:26px 34px;border-radius:24px 24px 24px 6px;background:${PAL.softBg};border:2px solid ${PAL.line};font-size:40px;font-weight:700;">客户：这套方案有点太贵了…</div>
        <div class="m2" style="align-self:flex-end;max-width:78%;padding:26px 34px;border-radius:24px 24px 6px 24px;background:rgba(255,94,82,0.18);border:2px solid ${PAL.coral};font-size:38px;position:relative;">
          <div style="font-size:26px;color:${PAL.coral};margin-bottom:6px;">✕ 新手本能反应</div>
          <span style="text-decoration:line-through;opacity:0.75;">那我申请给你打个八折？</span>
        </div>
        <div class="m3" style="align-self:flex-end;max-width:86%;padding:30px 36px;border-radius:24px 24px 6px 24px;background:linear-gradient(135deg,rgba(74,222,128,0.22),rgba(56,189,248,0.14));border:2.5px solid ${PAL.green};font-size:40px;font-weight:700;line-height:1.4;">
          <div style="font-size:28px;color:${PAL.green};margin-bottom:8px;">✓ 顾问式回应</div>
          不同公司差很大，先花半小时看您现状，再算能帮您省多少。
        </div>
      </div>`, 'top:470px;left:60px;width:960px;padding:48px 44px;', 'glass');

    showFrom(card, { y: 40 }, { y: 0, duration: 0.4 }, 0.15);
    showFrom(card.querySelector('.m1'), { x: -40, scale: 0.9 }, { x: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 0.45);
    showFrom(card.querySelector('.m2'), { x: 40, scale: 0.9 }, { x: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 1.25);
    showFrom(card.querySelector('.m3'), { x: 40, scale: 0.88 }, { x: 0, scale: 1, duration: 0.55, ease: 'back.out(1.8)' }, 2.15);
  },

  // AG17: 手机通知连环弹窗瀑布
  AG17() {
    const hdr = put('一条 60 秒好切片发出 2 小时后…', `top:410px;left:60px;right:60px;text-align:center;font-size:44px;color:${PAL.mut};`);
    showFrom(hdr, { y: -20 }, { y: 0, duration: 0.35 }, 0.1);

    const items = [
      { ic: '🔥', title: '视频号 · 流量突破', desc: '2秒划走率 41%，正在进入下一个大流量池', time: '刚刚', col: PAL.gold },
      { ic: '↗️', title: '微信私聊转发 +42', desc: '「太真实了，这段说的不就是我们吗」', time: '1分钟前', col: PAL.green },
      { ic: '💬', title: '评论区热议 +18', desc: '「我也总是没人带就不练腿哈哈哈」', time: '2分钟前', col: PAL.blue },
      { ic: '✨', title: '新增精准关注 +15', desc: '来自你的主页 · 认知纠偏系列', time: '3分钟前', col: PAL.coral },
    ];
    items.forEach((it, i) => {
      const n = put(`
        <div style="display:flex;align-items:center;gap:26px;">
          <div style="width:88px;height:88px;border-radius:22px;background:rgba(255,255,255,0.08);border:2px solid ${it.col};display:flex;align-items:center;justify-content:center;font-size:44px;flex-shrink:0;">${it.ic}</div>
          <div style="flex:1;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:36px;font-weight:700;color:${PAL.tx};">${it.title}</span>
              <span style="font-size:24px;color:${PAL.mut};">${it.time}</span>
            </div>
            <div style="font-size:29px;color:${PAL.mut};margin-top:8px;">${it.desc}</div>
          </div>
        </div>`, `top:${520 + i * 205}px;left:70px;width:940px;padding:30px 34px;border-left:8px solid ${it.col};`, 'glass');
      showFrom(n, { y: -60, scale: 0.92 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.7)' }, 0.4 + i * 0.48);
    });
  },

  // AG18: 搜索框实时打字 + 结果命中
  AG18() {
    const query = '为什么视频没人看';
    const card = put(`
      <div style="font-size:32px;color:${PAL.mut};margin-bottom:24px;">🔍 观众每天都在搜的真实问题</div>
      <div style="display:flex;align-items:center;gap:20px;padding:28px 34px;border-radius:999px;background:${PAL.softBg};border:3px solid ${PAL.blue};box-shadow:0 0 36px rgba(61,139,255,0.28);">
        <span style="font-size:44px;">🔍</span>
        <span class="qtxt" style="font-size:46px;font-weight:700;color:${PAL.tx};"></span>
        <span class="caret" style="width:5px;height:52px;background:${PAL.gold};display:inline-block;"></span>
      </div>
      <div style="margin-top:34px;display:flex;flex-direction:column;gap:18px;">
        <div class="r1" style="padding:26px 32px;border-radius:20px;background:${PAL.softBg};font-size:36px;color:${PAL.mut};opacity:0;">前 2 秒带「然后/所以」，划走率 60%</div>
        <div class="r2" style="padding:26px 32px;border-radius:20px;background:rgba(255,184,0,0.16);border:2.5px solid ${PAL.gold};font-size:38px;font-weight:700;color:${PAL.gold};opacity:0;">★ 60秒短刀 + 痛点前置 → 播放直接翻倍</div>
        <div class="r3" style="padding:26px 32px;border-radius:20px;background:${PAL.softBg};font-size:36px;color:${PAL.mut};opacity:0;">硬凑 3 分钟长片，完播率只剩 1%</div>
      </div>`, 'top:500px;left:60px;width:960px;padding:52px 44px;', 'glass');

    showFrom(card, { y: 36 }, { y: 0, duration: 0.4 }, 0.15);
    const o = { len: 0 };
    tl.to(o, {
      len: query.length, duration: 1.1, ease: 'none',
      onUpdate: () => card.querySelector('.qtxt').textContent = query.slice(0, Math.round(o.len))
    }, 0.5);
    tl.to(card.querySelector('.caret'), { opacity: 0, duration: 0.35, repeat: 6, yoyo: true }, 0.5);
    ['.r1', '.r2', '.r3'].forEach((s, i) => {
      tl.fromTo(card.querySelector(s), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', immediateRender: false }, 1.7 + i * 0.28);
    });
  },

  // AG19: 3D 卡片翻转揭秘
  AG19() {
    const hdr = put('🔄 一秒扭转旧观念', `top:450px;left:0;right:0;text-align:center;font-size:44px;color:${PAL.mut};`);
    showFrom(hdr, { y: 20 }, { y: 0, duration: 0.35 }, 0.1);

    const wrap = put(`
      <div class="card3d" style="width:880px;height:640px;position:relative;transform-style:preserve-3d;">
        <div class="glass" style="position:absolute;inset:0;backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:50px;text-align:center;border-color:${PAL.coral};">
          <div style="padding:10px 28px;border-radius:999px;background:rgba(255,94,82,0.18);color:${PAL.coral};font-size:32px;font-weight:700;margin-bottom:32px;">✕ 旧思维 · 误区</div>
          <div style="font-size:74px;font-weight:700;line-height:1.3;">把 3 小时干货<br>全都塞进一条片</div>
        </div>
        <div class="glass" style="position:absolute;inset:0;backface-visibility:hidden;transform:rotateY(180deg);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:50px;text-align:center;border-color:${PAL.gold};box-shadow:0 30px 90px rgba(255,184,0,0.28);">
          <div style="padding:10px 28px;border-radius:999px;background:rgba(255,184,0,0.2);color:${PAL.gold};font-size:32px;font-weight:700;margin-bottom:32px;">✓ 新思维 · 破局</div>
          <div style="font-size:74px;font-weight:700;line-height:1.3;color:${PAL.gold};">一条只打透<br>一个具体痛点</div>
        </div>
      </div>`, 'top:570px;left:100px;width:880px;height:640px;perspective:1600px;');

    const c3d = wrap.querySelector('.card3d');
    showFrom(wrap, { scale: 0.85, y: 40 }, { scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.5)' }, 0.25);
    tl.to(c3d, { rotationY: 180, duration: 1.05, ease: 'back.inOut(1.3)' }, 1.45);
    burst(540, 890, 2.0, 26, PAL.gold, 340);
  },

  // AG20: 交互开关拨动瞬间变阵
  AG20() {
    const card = put(`
      <div style="font-size:32px;color:${PAL.mut};margin-bottom:10px;">🎛 人性真相 · 靠自律 vs 有人带</div>
      <div style="font-size:52px;font-weight:700;margin-bottom:38px;">为什么非得请教练？</div>
      <div style="display:flex;flex-direction:column;gap:26px;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:34px 36px;border-radius:22px;background:rgba(255,94,82,0.12);border:2px solid rgba(255,94,82,0.45);">
          <div><div style="font-size:44px;font-weight:700;">练肩</div><div style="font-size:28px;color:${PAL.coral};margin-top:4px;">✕ 没人带 · 自动跳过</div></div>
          <div style="width:128px;height:62px;border-radius:999px;background:rgba(255,94,82,0.4);position:relative;"><div style="width:46px;height:46px;border-radius:50%;background:#FFF;position:absolute;top:8px;left:8px;"></div></div>
        </div>
        <div class="r2" style="display:flex;align-items:center;justify-content:space-between;padding:34px 36px;border-radius:22px;background:rgba(255,94,82,0.12);border:2px solid rgba(255,94,82,0.45);">
          <div><div style="font-size:44px;font-weight:700;">练腿</div><div class="st" style="font-size:28px;color:${PAL.coral};margin-top:4px;">✕ 太痛苦 · 绝不自己练</div></div>
          <div class="trk" style="width:128px;height:62px;border-radius:999px;background:rgba(255,94,82,0.4);position:relative;"><div class="knb" style="width:46px;height:46px;border-radius:50%;background:#FFF;position:absolute;top:8px;left:8px;"></div></div>
        </div>
      </div>`, 'top:520px;left:60px;width:960px;padding:54px 44px;', 'glass');

    showFrom(card, { y: 40 }, { y: 0, duration: 0.45 }, 0.15);
    tl.to(card.querySelector('.knb'), { x: 66, duration: 0.45, ease: 'back.out(2)' }, 1.6);
    tl.to(card.querySelector('.trk'), { backgroundColor: '#22C55E', boxShadow: '0 0 28px rgba(34,197,94,0.7)', duration: 0.3 }, 1.6);
    tl.to(card.querySelector('.r2'), { backgroundColor: 'rgba(74,222,128,0.16)', borderColor: '#4ADE80', duration: 0.35 }, 1.6);
    tl.call(() => {
      const st = card.querySelector('.st');
      st.textContent = '✓ 有教练带 · 必须练完！';
      st.style.color = PAL.green;
    }, [], 1.65);
    burst(860, 960, 1.75, 22, PAL.green, 200);
  },

  // =========================================================================
  // 五、矢量隐喻 & 动态过程故事（AG21 – AG25）
  // =========================================================================

  // AG21: 轨迹偏离与外部纠偏回正
  AG21() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">🧭 轨迹偏离 vs 外部纠偏</div>
        <div style="font-size:52px;font-weight:700;margin-top:8px;">差 1 度，跑 1 年差千里</div>
        <svg width="860" height="540" viewBox="0 0 860 540" style="margin-top:20px;">
          <!-- Target ideal horizontal track -->
          <line x1="60" y1="270" x2="800" y2="270" stroke="rgba(74,222,128,0.45)" stroke-width="5" stroke-dasharray="14 12"/>
          <text x="720" y="242" fill="${PAL.green}" font-size="28" font-weight="700">目标轨道</text>
          <!-- Drifting red path -->
          <path class="drift" d="M 60 270 Q 280 280 420 420 T 790 495" fill="none" stroke="${PAL.coral}" stroke-width="10" stroke-dasharray="900" stroke-dashoffset="900" stroke-linecap="round"/>
          <text class="dlbl" x="590" y="510" fill="${PAL.coral}" font-size="30" font-weight="700" opacity="0">自己练：越跑越偏</text>
          <!-- Coach intervention arrow + corrected green path -->
          <g class="coach" opacity="0">
            <line x1="390" y1="455" x2="390" y2="330" stroke="${PAL.gold}" stroke-width="8" stroke-linecap="round"/>
            <polygon points="390,312 374,344 406,344" fill="${PAL.gold}"/>
            <rect x="275" y="458" width="230" height="54" rx="14" fill="${PAL.gold}"/>
            <text x="390" y="494" text-anchor="middle" fill="#111827" font-size="28" font-weight="700">★ 教练及时提醒</text>
          </g>
          <path class="fix" d="M 390 365 Q 520 275 790 270" fill="none" stroke="${PAL.green}" stroke-width="10" stroke-dasharray="500" stroke-dashoffset="500" stroke-linecap="round" style="filter:drop-shadow(0 0 14px rgba(74,222,128,0.65));"/>
        </svg>
      </div>`, 'top:470px;left:60px;width:960px;padding:50px 44px;', 'glass');

    showFrom(card, { y: 36 }, { y: 0, duration: 0.4 }, 0.15);
    tl.to(card.querySelector('.drift'), { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut' }, 0.45);
    tl.to(card.querySelector('.dlbl'), { opacity: 1, duration: 0.35 }, 1.25);
    tl.fromTo(card.querySelector('.coach'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.45, ease: 'back.out(2)', immediateRender: false }, 1.65);
    tl.to(card.querySelector('.fix'), { strokeDashoffset: 0, duration: 0.95, ease: 'power3.out' }, 2.05);
  },

  // AG22: 磁铁引力吸附（精准定位吸引精准客户）
  AG22() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">🧲 引力场模型</div>
        <div style="font-size:52px;font-weight:700;margin-top:8px;">好定位，自己把客户吸过来</div>
        <div style="position:relative;width:860px;height:620px;margin:20px auto 0;">
          <div class="w1" style="position:absolute;left:280px;top:160px;width:300px;height:300px;border-radius:50%;border:3px solid ${PAL.gold};opacity:0;"></div>
          <div class="w2" style="position:absolute;left:180px;top:60px;width:500px;height:500px;border-radius:50%;border:2px dashed rgba(255,184,0,0.45);opacity:0;"></div>
          <div class="core" style="position:absolute;left:320px;top:200px;width:220px;height:220px;border-radius:50%;background:linear-gradient(135deg,${PAL.gold},${PAL.coral});box-shadow:0 0 60px rgba(255,184,0,0.5);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#111827;font-size:40px;font-weight:700;">精准定位</div>
          <div class="p1" style="position:absolute;left:30px;top:40px;padding:16px 28px;border-radius:999px;background:${PAL.softBg};border:2px solid ${PAL.blue};font-size:30px;font-weight:700;">想副业变现</div>
          <div class="p2" style="position:absolute;right:20px;top:50px;padding:16px 28px;border-radius:999px;background:${PAL.softBg};border:2px solid ${PAL.green};font-size:30px;font-weight:700;">有技术缺流量</div>
          <div class="p3" style="position:absolute;left:20px;bottom:40px;padding:16px 28px;border-radius:999px;background:${PAL.softBg};border:2px solid ${PAL.coral};font-size:30px;font-weight:700;">做视频没人看</div>
          <div class="p4" style="position:absolute;right:30px;bottom:45px;padding:16px 28px;border-radius:999px;background:${PAL.softBg};border:2px solid ${PAL.gold};font-size:30px;font-weight:700;">想找靠谱教练</div>
        </div>
      </div>`, 'top:450px;left:60px;width:960px;padding:48px 40px;', 'glass');

    showFrom(card, { scale: 0.94 }, { scale: 1, duration: 0.4 }, 0.15);
    tl.to([card.querySelector('.w1'), card.querySelector('.w2')], { opacity: 0.85, scale: 1.06, duration: 0.7, stagger: 0.2, yoyo: true, repeat: 2 }, 0.55);
    tl.to(card.querySelector('.p1'), { x: 115, y: 85, duration: 1.1, ease: 'back.out(1.4)' }, 0.9);
    tl.to(card.querySelector('.p2'), { x: -105, y: 85, duration: 1.1, ease: 'back.out(1.4)' }, 1.05);
    tl.to(card.querySelector('.p3'), { x: 120, y: -85, duration: 1.1, ease: 'back.out(1.4)' }, 1.2);
    tl.to(card.querySelector('.p4'), { x: -115, y: -85, duration: 1.1, ease: 'back.out(1.4)' }, 1.35);
  },

  // AG23: 拼图严丝合缝咬合（商业闭环）
  AG23() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">🧩 独立赚钱三块拼图</div>
        <div style="font-size:52px;font-weight:700;margin-top:8px;">少一块，就只能拿死工资</div>
        <div style="position:relative;width:840px;height:520px;margin:40px auto 0;">
          <div class="z1" style="position:absolute;left:50px;top:90px;width:236px;height:236px;border-radius:28px;background:rgba(61,139,255,0.22);border:3px solid ${PAL.blue};display:flex;flex-direction:column;align-items:center;justify-content:center;"><div style="font-size:48px;font-weight:700;color:${PAL.blue};">流量</div><div style="font-size:26px;color:${PAL.mut};margin-top:10px;">让人看见你</div></div>
          <div class="z2" style="position:absolute;left:302px;top:90px;width:236px;height:236px;border-radius:28px;background:rgba(255,184,0,0.22);border:3px solid ${PAL.gold};display:flex;flex-direction:column;align-items:center;justify-content:center;"><div style="font-size:48px;font-weight:700;color:${PAL.gold};">转化</div><div style="font-size:26px;color:${PAL.mut};margin-top:10px;">让人愿意买</div></div>
          <div class="z3" style="position:absolute;left:554px;top:90px;width:236px;height:236px;border-radius:28px;background:rgba(74,222,128,0.22);border:3px solid ${PAL.green};display:flex;flex-direction:column;align-items:center;justify-content:center;"><div style="font-size:48px;font-weight:700;color:${PAL.green};">交付</div><div style="font-size:26px;color:${PAL.mut};margin-top:10px;">把结果做好</div></div>
          <div class="done" style="position:absolute;left:130px;bottom:24px;width:580px;padding:20px 30px;border-radius:18px;background:linear-gradient(90deg,${PAL.blue},${PAL.gold},${PAL.green});color:#111827;font-size:38px;font-weight:700;opacity:0;">✓ 三块咬合 = 独立收钱能力</div>
        </div>
      </div>`, 'top:470px;left:60px;width:960px;padding:52px 44px;', 'glass');

    showFrom(card, { y: 30 }, { y: 0, duration: 0.4 }, 0.15);
    showFrom(card.querySelector('.z1'), { x: -180, y: -80, rotation: -12 }, { x: 0, y: 0, rotation: 0, duration: 0.7, ease: 'back.out(1.6)' }, 0.45);
    showFrom(card.querySelector('.z2'), { y: -180, scale: 0.7 }, { y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.6)' }, 0.9);
    showFrom(card.querySelector('.z3'), { x: 180, y: -80, rotation: 12 }, { x: 0, y: 0, rotation: 0, duration: 0.7, ease: 'back.out(1.6)' }, 1.35);
    tl.fromTo(card.querySelector('.done'), { opacity: 0, scale: 0.85, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, 2.05);
    burst(540, 860, 2.08, 28, PAL.gold, 300);
  },

  // AG24: 齿轮咬合联动引擎
  AG24() {
    const gearPath = (cx, cy, rOut, rIn, teeth) => {
      let d = '';
      for (let i = 0; i < teeth; i++) {
        const a1 = (i / teeth) * Math.PI * 2;
        const a2 = ((i + 0.35) / teeth) * Math.PI * 2;
        const a3 = ((i + 0.5) / teeth) * Math.PI * 2;
        const a4 = ((i + 0.85) / teeth) * Math.PI * 2;
        const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
        d += (i === 0 ? `M ${p(rIn, a1)}` : ` L ${p(rIn, a1)}`) + ` L ${p(rOut, a2)} L ${p(rOut, a3)} L ${p(rIn, a4)}`;
      }
      return d + ' Z';
    };
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">⚙️ 系统杠杆引擎</div>
        <div style="font-size:52px;font-weight:700;margin-top:8px;">别靠蛮力，靠系统联动</div>
        <svg width="860" height="580" viewBox="0 0 860 580" style="margin-top:24px;">
          <g class="g1">
            <path d="${gearPath(280, 290, 175, 145, 12)}" fill="rgba(255,184,0,0.18)" stroke="${PAL.gold}" stroke-width="5"/>
            <circle cx="280" cy="290" r="76" fill="${PAL.bg}" stroke="${PAL.gold}" stroke-width="4"/>
          </g>
          <text x="280" y="302" text-anchor="middle" fill="${PAL.gold}" font-size="38" font-weight="700">好选题</text>

          <g class="g2">
            <path d="${gearPath(560, 195, 126, 102, 10)}" fill="rgba(61,139,255,0.2)" stroke="${PAL.blue}" stroke-width="5"/>
            <circle cx="560" cy="195" r="56" fill="${PAL.bg}" stroke="${PAL.blue}" stroke-width="4"/>
          </g>
          <text x="560" y="206" text-anchor="middle" fill="${PAL.blue}" font-size="30" font-weight="700">强开头</text>

          <g class="g3">
            <path d="${gearPath(575, 425, 118, 96, 9)}" fill="rgba(74,222,128,0.2)" stroke="${PAL.green}" stroke-width="5"/>
            <circle cx="575" cy="425" r="54" fill="${PAL.bg}" stroke="${PAL.green}" stroke-width="4"/>
          </g>
          <text x="575" y="436" text-anchor="middle" fill="${PAL.green}" font-size="30" font-weight="700">快节奏</text>
        </svg>
      </div>`, 'top:450px;left:60px;width:960px;padding:48px 40px;', 'glass');

    showFrom(card, { scale: 0.94 }, { scale: 1, duration: 0.4 }, 0.15);
    tl.to(card.querySelector('.g1'), { rotation: 180, svgOrigin: '280 290', duration: 3.6, ease: 'none' }, 0.3);
    tl.to(card.querySelector('.g2'), { rotation: -216, svgOrigin: '560 195', duration: 3.6, ease: 'none' }, 0.3);
    tl.to(card.querySelector('.g3'), { rotation: 240, svgOrigin: '575 425', duration: 3.6, ease: 'none' }, 0.3);
  },

  // AG25: 迷宫寻路一束光通关
  AG25() {
    const card = put(`
      <div style="text-align:center;">
        <div style="font-size:32px;color:${PAL.mut};">💡 自己摸索 vs 有人指路</div>
        <div style="font-size:52px;font-weight:700;margin-top:8px;">少走三年弯路的秘诀</div>
        <svg width="820" height="540" viewBox="0 0 820 540" style="margin-top:26px;">
          <!-- Maze walls -->
          <rect x="60" y="40" width="700" height="460" rx="18" fill="none" stroke="${PAL.line}" stroke-width="6"/>
          <path d="M 220 40 V 320 M 390 180 V 500 M 560 40 V 350 M 220 180 H 480 M 390 340 H 660" stroke="${PAL.line}" stroke-width="6" stroke-linecap="round"/>
          <!-- Dead-end gray attempt -->
          <path class="try" d="M 100 100 H 180 V 420 H 340 V 240 H 270" fill="none" stroke="${PAL.coral}" stroke-width="8" stroke-dasharray="900" stroke-dashoffset="900" stroke-linecap="round" stroke-linejoin="round"/>
          <text class="x1" x="255" y="220" fill="${PAL.coral}" font-size="36" font-weight="700" opacity="0">✕ 死胡同</text>
          <!-- Golden advisor direct path -->
          <path class="win" d="M 100 100 V 440 H 330 V 110 H 490 V 430 H 710 V 450" fill="none" stroke="${PAL.gold}" stroke-width="11" stroke-dasharray="1600" stroke-dashoffset="1600" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 18px rgba(255,184,0,0.75));"/>
          <circle cx="100" cy="100" r="14" fill="${PAL.blue}"/>
          <circle class="goal" cx="710" cy="450" r="20" fill="${PAL.green}" opacity="0"/>
          <text class="glbl" x="625" y="420" fill="${PAL.green}" font-size="32" font-weight="700" opacity="0">✓ 直达结果</text>
        </svg>
      </div>`, 'top:460px;left:60px;width:960px;padding:48px 40px;', 'glass');

    showFrom(card, { y: 36 }, { y: 0, duration: 0.4 }, 0.15);
    tl.to(card.querySelector('.try'), { strokeDashoffset: 0, duration: 1.0, ease: 'power2.inOut' }, 0.45);
    tl.to(card.querySelector('.x1'), { opacity: 1, duration: 0.25 }, 1.4);
    tl.to(card.querySelector('.try'), { opacity: 0.25, duration: 0.3 }, 1.65);
    tl.to(card.querySelector('.win'), { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 1.7);
    tl.to([card.querySelector('.goal'), card.querySelector('.glbl')], { opacity: 1, duration: 0.4 }, 3.0);
  },

  // =========================================================================
  // 六、电影感收束 & 真人口播画中画（AG26 – AG30）
  // =========================================================================

  // AG26: 真人实拍 + 动态对焦锁定框 + 身份字幕条
  AG26() {
    addTalkingHeadBg(1);
    const f = put(`
      <svg width="560" height="560" viewBox="0 0 560 560">
        <path d="M 20 110 V 20 H 110 M 450 20 H 540 V 110 M 540 450 V 540 H 450 M 110 540 H 20 V 450" fill="none" stroke="${PAL.gold}" stroke-width="10" stroke-linecap="round" style="filter:drop-shadow(0 0 16px rgba(255,184,0,0.75));"/>
        <circle cx="280" cy="280" r="10" fill="${PAL.coral}"/>
      </svg>`, 'top:470px;left:260px;width:560px;height:560px;z-index:20;');
    showFrom(f, { scale: 1.45 }, { scale: 1, duration: 0.65, ease: 'expo.out' }, 0.3);
    tl.to(f, { scale: 1.04, duration: 0.14, yoyo: true, repeat: 1 }, 1.0);

    const af = put('AF-LOCK · 真实原声', `top:410px;left:260px;padding:10px 26px;border-radius:12px;background:${PAL.gold};color:#111827;font-size:30px;font-weight:700;z-index:25;`);
    showFrom(af, { y: 20 }, { y: 0, duration: 0.35, ease: 'back.out(2)' }, 0.95);

    const lt = put(`
      <div style="display:flex;align-items:center;gap:24px;">
        <div style="width:12px;height:96px;border-radius:8px;background:linear-gradient(180deg,${PAL.gold},${PAL.coral});"></div>
        <div>
          <div style="font-size:58px;font-weight:700;color:#FFF;">肯元霖 · 小源说说</div>
          <div style="font-size:32px;color:#CBD5E1;margin-top:6px;">线下实录切片 · 讲普通人听得懂的商业真相</div>
        </div>
      </div>`, 'top:1380px;left:70px;width:940px;padding:34px 40px;z-index:25;', 'glass');
    showFrom(lt, { x: -80 }, { x: 0, duration: 0.55, ease: 'expo.out' }, 1.25);
  },

  // AG27: 悬浮声波玻璃金句弹幕条（压在真人画面上）
  AG27() {
    addTalkingHeadBg(1);
    const barsHtml = Array.from({ length: 10 }, (_, i) => `<div class="wb" style="width:9px;height:${22 + (i % 4) * 14}px;border-radius:6px;background:${PAL.gold};"></div>`).join('');
    const pill = put(`
      <div style="display:flex;align-items:center;gap:26px;">
        <div style="display:flex;align-items:center;gap:7px;height:70px;padding:0 10px;">${barsHtml}</div>
        <div style="flex:1;">
          <div style="font-size:26px;color:${PAL.gold};letter-spacing:2px;">★ 本条最高能金句</div>
          <div style="font-size:44px;font-weight:700;color:#FFF;line-height:1.3;margin-top:6px;">健身健完体型不好看，那我健个屁啊！</div>
        </div>
      </div>`, 'top:1270px;left:60px;width:960px;padding:32px 38px;z-index:25;border-color:rgba(255,184,0,0.45);', 'glass');
    showFrom(pill, { y: 60, scale: 0.92 }, { y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, 0.35);
    [...pill.querySelectorAll('.wb')].forEach((b, i) => {
      tl.to(b, { scaleY: 0.35 + (i % 3) * 0.55, duration: 0.22 + (i % 4) * 0.05, yoyo: true, repeat: 12, ease: 'sine.inOut' }, 0.4 + i * 0.04);
    });
  },

  // AG28: 真人画中画丝滑上浮 + 底部三步进度轨
  AG28() {
    const pip = put(`<img src="assets/xiaoyuan.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 24%;display:block;">`,
      'top:0;left:0;width:1080px;height:1920px;overflow:hidden;z-index:10;box-shadow:0 30px 90px rgba(0,0,0,0.75);');
    tl.to(pip, { top: 180, left: 90, width: 900, height: 840, borderRadius: 36, border: '3px solid rgba(255,255,255,0.22)', duration: 0.85, ease: 'power3.inOut' }, 0.35);

    const rail = put(`
      <div style="font-size:30px;color:${PAL.mut};margin-bottom:26px;">📌 短刀三段式结构</div>
      <div style="display:flex;align-items:center;justify-content:space-between;position:relative;">
        <div style="position:absolute;left:90px;right:90px;top:44px;height:6px;background:${PAL.line};"></div>
        <div class="fill" style="position:absolute;left:90px;width:690px;top:44px;height:6px;background:linear-gradient(90deg,${PAL.gold},${PAL.green});transform-origin:0 50%;transform:scaleX(0);"></div>
        ${[['01', '2秒炸场', '痛点前置'], ['02', '真相反转', '拆解因果'], ['03', '金句收刀', '引发转发']].map(([n, t1, t2], i) => `
          <div class="st${i}" style="position:relative;z-index:5;text-align:center;width:240px;opacity:0.35;">
            <div style="width:88px;height:88px;margin:0 auto;border-radius:50%;background:${PAL.card};border:4px solid ${PAL.gold};display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:700;color:${PAL.gold};">${n}</div>
            <div style="font-size:36px;font-weight:700;margin-top:18px;color:${PAL.tx};">${t1}</div>
            <div style="font-size:26px;color:${PAL.mut};margin-top:6px;">${t2}</div>
          </div>`).join('')}
      </div>`, 'top:1100px;left:60px;width:960px;padding:48px 42px;z-index:20;', 'glass');

    showFrom(rail, { y: 120 }, { y: 0, duration: 0.65, ease: 'expo.out' }, 0.75);
    tl.to(rail.querySelector('.st0'), { opacity: 1, scale: 1.06, duration: 0.35 }, 1.2);
    tl.to(rail.querySelector('.fill'), { scaleX: 0.5, duration: 0.55, ease: 'power2.inOut' }, 1.55);
    tl.to(rail.querySelector('.st1'), { opacity: 1, scale: 1.06, duration: 0.35 }, 2.0);
    tl.to(rail.querySelector('.fill'), { scaleX: 1, duration: 0.55, ease: 'power2.inOut' }, 2.35);
    tl.to(rail.querySelector('.st2'), { opacity: 1, scale: 1.06, duration: 0.35 }, 2.8);
  },

  // AG29: HTML5 Canvas 星空连线粒子金句凝结
  AG29() {
    const cvsWrap = put('<canvas id="c29" width="1080" height="1920"></canvas>', 'inset:0;z-index:5;');
    const cvs = cvsWrap.querySelector('#c29');
    const ctx = cvs.getContext('2d');
    const pts = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 239) % 980) + 50,
      y: ((i * 383) % 1760) + 80,
      vx: (((i * 19) % 11) - 5) * 18,
      vy: (((i * 29) % 11) - 5) * 18,
      r: 3 + (i % 4) * 1.5
    }));
    const state = { t: 0 };
    const draw = () => {
      ctx.clearRect(0, 0, 1080, 1920);
      const cur = pts.map(p => ({
        x: (p.x + p.vx * state.t + 1080) % 1080,
        y: (p.y + p.vy * state.t + 1920) % 1920,
        r: p.r
      }));
      ctx.strokeStyle = IS_WARM ? 'rgba(217,119,6,0.18)' : 'rgba(255,184,0,0.18)';
      ctx.lineWidth = 2;
      for (let i = 0; i < cur.length; i++) {
        for (let j = i + 1; j < cur.length; j++) {
          const d = Math.hypot(cur[i].x - cur[j].x, cur[i].y - cur[j].y);
          if (d < 220) {
            ctx.beginPath(); ctx.moveTo(cur[i].x, cur[i].y); ctx.lineTo(cur[j].x, cur[j].y); ctx.stroke();
          }
        }
      }
      cur.forEach(p => {
        ctx.fillStyle = PAL.gold;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
    };
    draw();
    tl.to(state, { t: 4.5, duration: 4.5, ease: 'none', onUpdate: draw }, 0);

    const q = put(`
      <div style="text-align:center;">
        <div style="font-size:30px;color:${PAL.gold};letter-spacing:6px;margin-bottom:28px;">✦ COGNITIVE UPGRADE</div>
        <div style="font-size:84px;font-weight:700;line-height:1.3;color:${PAL.tx};">你赚不到<br><span style="color:${PAL.gold};">认知以外</span>的钱</div>
        <div style="font-size:38px;color:${PAL.mut};margin-top:30px;">也看不见思维以外的盲区</div>
      </div>`, 'top:700px;left:70px;right:70px;z-index:15;');
    showFrom(q, { scale: 0.88, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.9, ease: 'expo.out' }, 0.45);
  },

  // AG30: 电影感三段式高转化结尾定格
  AG30() {
    addTalkingHeadBg(1);
    const veil = put('', 'inset:0;background:radial-gradient(circle at 50% 45%,rgba(12,18,32,0.86),rgba(6,9,16,0.96));z-index:10;');
    showFrom(veil, {}, { duration: 0.7 }, 0.2);

    const bar = put('', `top:680px;left:460px;width:160px;height:8px;border-radius:8px;background:linear-gradient(90deg,${PAL.gold},${PAL.coral});z-index:20;transform-origin:50% 50%;`);
    showFrom(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: 'expo.out' }, 0.55);

    const q1 = put('人看不到自己<br>思维里没有的东西', 'top:730px;left:70px;right:70px;text-align:center;font-size:74px;font-weight:700;line-height:1.3;color:#FFF;z-index:20;');
    showFrom(q1, { y: 36 }, { y: 0, duration: 0.6, ease: 'power3.out' }, 0.75);

    const q2 = put('身边有个教练，让你走在喜欢的轨道上', `top:960px;left:70px;right:70px;text-align:center;font-size:44px;font-weight:700;color:${PAL.gold};z-index:20;`);
    showFrom(q2, { y: 24 }, { y: 0, duration: 0.55, ease: 'power3.out' }, 1.15);

    const cta = put('💬 你现在最缺哪一类「外部教练」？评论区聊聊', `top:1090px;left:110px;width:860px;text-align:center;padding:24px 32px;border-radius:999px;background:rgba(255,255,255,0.08);border:2px solid rgba(255,184,0,0.55);font-size:34px;font-weight:700;color:#F8FAFC;z-index:20;`);
    showFrom(cta, { y: 24, scale: 0.92 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, 1.6);

    const brand = put('<span style="display:inline-block;width:70px;height:2px;background:rgba(255,255,255,0.3);vertical-align:middle;margin:0 20px;"></span>小源说说<span style="display:inline-block;width:70px;height:2px;background:rgba(255,255,255,0.3);vertical-align:middle;margin:0 20px;"></span>', 'top:1250px;left:0;right:0;text-align:center;font-size:34px;letter-spacing:8px;color:#94A3B8;z-index:20;');
    showFrom(brand, { y: 16 }, { y: 0, duration: 0.5 }, 1.95);
  }
};
