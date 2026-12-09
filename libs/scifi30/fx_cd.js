// 场景 C（数据核爆 & 商业实证：C01–C05）+ 场景 D（逻辑拆解 & 结构推进：D01–D05）
Object.assign(window.ALL_DEMOS, {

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

  // =========================================================================
  // 场景 D：逻辑拆解 & 结构推进（D01 – D05）
  // =========================================================================

  // D01: 3D 空间弧形甩牌 → 翻面变阵 → 景深聚焦放大 → 底部胶囊锁定
  D01() {
    const hdr = put('爆款切片 · 五步流水线', 'left:0;right:0;top:72px;text-align:center;font-size:58px;font-weight:900;color:#CBD5E1;letter-spacing:6px;');
    showFrom(hdr, { y: -40 }, { y: 0, duration: 0.4 }, 0.1);
    const data = [['01','找真痛点','公域强共鸣',BL],['02','炸前 2 秒','倒叙强钩子',CO],['03','狠心跳切','删光废话水词',GOLD],['04','视觉锚点','关键转折出画',GRN],['05','数据回灌','24h校准留存',CYN]];
    const W = 310, H = 430, GAP = 42, X0 = (1920 - (5 * W + 4 * GAP)) / 2;
    const cards = data.map(([no, title, sub, col], i) => {
      const x = X0 + i * (W + GAP);
      const wrap = put(`
        <div class="inner" style="position:relative;width:100%;height:100%;transform-style:preserve-3d;">
          <div style="position:absolute;inset:0;border-radius:28px;backface-visibility:hidden;background:linear-gradient(150deg,#1B243B,#0B101D);border:3px solid ${BL};display:flex;flex-direction:column;align-items:center;justify-content:center;"><div style="font-size:130px;font-weight:900;color:transparent;-webkit-text-stroke:4px ${BL};">${no}</div></div>
          <div class="front" style="position:absolute;inset:0;border-radius:28px;backface-visibility:hidden;transform:rotateY(180deg);overflow:hidden;background:linear-gradient(155deg,#1D2538,#0C101B);border:4px solid ${col};box-shadow:0 30px 80px rgba(0,0,0,0.8),0 0 45px ${col}44;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;text-align:center;">
            <div style="padding:8px 24px;border-radius:999px;background:${col}28;border:2px solid ${col};font-size:30px;font-weight:900;color:${col};margin-bottom:26px;">第 ${no} 步</div>
            <div style="font-size:56px;font-weight:900;color:#FFF;">${title}</div>
            <div style="font-size:30px;color:#94A3B8;margin-top:20px;">${sub}</div>
          </div>
        </div>`, `left:${x}px;top:275px;width:${W}px;height:${H}px;perspective:1400px;z-index:${25 + i};`);
      tl.set(wrap, { opacity: 0 }, 0);
      tl.fromTo(wrap, { opacity: 1, x: 960 - (x + W/2), y: 760, rotation: (i - 2) * 18, scale: 0.7 }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.52, ease: 'back.out(1.4)', immediateRender: false }, 0.16 + i * 0.1);
      tl.to(wrap.querySelector('.inner'), { rotationY: 180, duration: 0.52, ease: 'back.inOut(1.3)' }, 1.1 + i * 0.11);
      addSparkBurst(x + W/2, 490, 1.38 + i * 0.11, 16, [col, '#FFF'], 220);
      return wrap;
    });
    cards.forEach((c, i) => {
      if (i === 1) {
        tl.to(c, { scale: 1.32, y: -20, zIndex: 60, duration: 0.52, ease: 'back.out(1.7)' }, 2.2);
        addSheen(c.querySelector('.front'), 2.5, 0.75);
        shockwave(X0 + (W + GAP) + W/2, 470, 2.28, CO, 620);
      } else {
        tl.to(c, { scale: 0.84, opacity: 0.35, filter: 'blur(5px)', duration: 0.48 }, 2.2);
      }
    });
    cards.forEach((c, i) => tl.to(c, { y: 560, scale: 0.22, opacity: 0, filter: 'blur(0px)', duration: 0.45, ease: 'power3.in' }, 3.6 + i * 0.04));
    const dock = put(data.map(([no, title], i) => `<div style="padding:18px 34px;border-radius:999px;background:${i === 1 ? CO : 'rgba(255,255,255,0.08)'};border:2.5px solid ${i === 1 ? CO : 'rgba(255,255,255,0.2)'};font-size:34px;font-weight:900;color:${i === 1 ? '#FFF' : '#94A3B8'};box-shadow:${i === 1 ? '0 0 40px ' + CO : 'none'};">${no}${i === 1 ? ' · ' + title : ''}</div>`).join(''), 'left:0;right:0;top:910px;display:flex;justify-content:center;gap:22px;z-index:70;');
    showFrom(dock, { y: 80, scale: 0.85 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, 3.95);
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

  // D04: 3D 透视时间公路 · 顾问三节点光柱冲天
  D04() {
    const hdr = put('一年只出现 3 次的「顾问模型」', 'left:0;right:0;top:76px;text-align:center;font-size:66px;font-weight:900;color:#FFF;');
    showFrom(hdr, { y: -24 }, { y: 0, duration: 0.4 }, 0.1);

    const road = put(`<svg width="1920" height="500" viewBox="0 0 1920 500">
      <defs><linearGradient id="rd" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${BL}"/><stop offset="50%" stop-color="${GOLD}"/><stop offset="100%" stop-color="${GRN}"/></linearGradient></defs>
      <polygon points="120,420 1800,420 1560,120 360,120" fill="rgba(61,139,255,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="3"/>
      <line class="tr" x1="200" y1="300" x2="1720" y2="300" stroke="url(#rd)" stroke-width="14" stroke-dasharray="1600" stroke-dashoffset="1600" stroke-linecap="round" style="filter:drop-shadow(0 0 24px ${GOLD});"/>
      <text x="150" y="380" fill="#64748B" font-size="34" font-weight="900">1 月</text>
      <text x="1680" y="380" fill="#64748B" font-size="34" font-weight="900">12 月</text>
    </svg>`, 'left:0;top:520px;width:1920px;height:500px;z-index:15;');
    tl.to(road.querySelector('.tr'), { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0.3);

    const pillars = [
      { x: 480, title: '第 1 次 · 提醒', sub: '发现动作走形', col: BL, t: 0.85 },
      { x: 960, title: '第 2 次 · 纠偏', sub: '拉回正确发力', col: GOLD, t: 1.55 },
      { x: 1440, title: '第 3 次 · 定方向', sub: '跳过 3 年弯路', col: GRN, t: 2.25 }
    ];
    pillars.forEach((p) => {
      const beam = put('', `left:${p.x - 16}px;top:220px;width:32px;height:600px;background:linear-gradient(180deg,transparent,${p.col}aa,${p.col});filter:blur(6px);transform-origin:50% 100%;z-index:22;`);
      showFrom(beam, { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: 'expo.out' }, p.t);
      const card = put(`<div style="font-size:42px;font-weight:900;color:${p.col};white-space:nowrap;">${p.title}</div><div style="font-size:30px;color:#E2E8F0;margin-top:8px;white-space:nowrap;">${p.sub}</div>`,
        `left:${p.x - 205}px;top:270px;width:410px;padding:28px 20px;border-radius:22px;background:rgba(10,16,32,0.92);border:3px solid ${p.col};box-shadow:0 0 50px ${p.col}66;text-align:center;z-index:35;`);
      showFrom(card, { y: 60, scale: 0.7 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, p.t + 0.12);
      shockwave(p.x, 820, p.t, p.col, 380);
      addSparkBurst(p.x, 820, p.t, 36, [p.col, '#FFF'], 320);
    });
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
  }
});
