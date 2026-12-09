// 场景 E（真实界面 & 真人口播联动：E01–E05）+ 场景 F（品牌卡 & 电影级收尾转化：F01–F05）
Object.assign(window.ALL_DEMOS, {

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

  // =========================================================================
  // 场景 F：品牌卡 & 电影级收尾转化（F01 – F05）
  // =========================================================================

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

  // F02: 超级科技 · 全息投影底座射出立体光锥 → 悬浮 3D 玻璃名片
  F02() {
    addSciFiBg(CYN);
    // Emitter base + upward volumetric hologram cone
    const base = put('', `left:660px;top:920px;width:600px;height:46px;border-radius:50%;background:radial-gradient(ellipse,${CYN},${BL}44,transparent 72%);box-shadow:0 0 80px ${CYN};z-index:15;`);
    showFrom(base, { scale: 0.2 }, { scale: 1, duration: 0.45, ease: 'expo.out' }, 0.15);

    const cone = put(`<svg width="1400" height="840" viewBox="0 0 1400 840">
      <defs><linearGradient id="hc" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="rgba(0,240,255,0.45)"/><stop offset="100%" stop-color="rgba(0,240,255,0.0)"/></linearGradient></defs>
      <polygon points="480,820 920,820 1340,30 60,30" fill="url(#hc)"/>
    </svg>`, 'left:260px;top:120px;width:1400px;height:840px;transform-origin:50% 100%;z-index:16;');
    showFrom(cone, { scaleY: 0 }, { scaleY: 1, duration: 0.65, ease: 'expo.out' }, 0.4);

    // Floating holographic 3D glass card!
    const card = put(`
      <img src="assets/brand_face.jpg" style="width:280px;height:280px;border-radius:32px;object-fit:cover;border:4px solid ${CYN};box-shadow:0 0 45px ${CYN}88;flex-shrink:0;">
      <div>
        <div style="font-family:Menlo,monospace;font-size:26px;color:${CYN};letter-spacing:5px;">HOLOGRAM PROFILE // VERIFIED</div>
        <div style="font-size:132px;font-weight:900;color:#FFF;line-height:1.1;text-shadow:0 0 40px ${CYN}88;">根源 · 小源</div>
        <div style="font-size:40px;color:#CBD5E1;margin-top:12px;">关注我，用 AI 和底层认知拉开 10 倍差距</div>
      </div>`, 'left:280px;top:250px;width:1360px;padding:64px 70px;border-radius:40px;background:rgba(6,22,44,0.82);border:3px solid ' + CYN + ';box-shadow:0 0 90px rgba(0,240,255,0.38),inset 0 0 40px rgba(0,240,255,0.16);display:flex;align-items:center;gap:64px;overflow:hidden;z-index:35;');
    showFrom(card, { y: 220, scale: 0.5, rotationX: 40, filter: 'blur(18px)', transformPerspective: 1400 },
      { y: 0, scale: 1, rotationX: 0, filter: 'blur(0px)', duration: 0.85, ease: 'expo.out' }, 0.72);
    addSheen(card, 1.6, 0.9);
    tl.to(card, { y: -16, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.6);
    addFountain(680, 1240, 940, 0.55, 2.8, 70, [CYN, BL, '#FFF']);
  },

  // F03: 双斜色带赛车扫幕 → 终极金句火星绽放
  F03() {
    const b1 = put('', `left:-1100px;top:-260px;width:1050px;height:1650px;background:${CO};transform:skewX(-18deg);z-index:70;`);
    const b2 = put('', `left:-1100px;top:-260px;width:950px;height:1650px;background:${BL};transform:skewX(-18deg);z-index:69;`);
    tl.set([b1, b2], { opacity: 0 }, 0);
    tl.fromTo(b1, { opacity: 1, x: 0 }, { x: 4200, duration: 0.78, ease: 'power3.inOut', immediateRender: false }, 0.15);
    tl.fromTo(b2, { opacity: 1, x: 0 }, { x: 4200, duration: 0.78, ease: 'power3.inOut', immediateRender: false }, 0.28);

    const q = put(`
      <div style="font-size:44px;color:${GOLD};letter-spacing:10px;margin-bottom:28px;">★ FINAL TAKEAWAY</div>
      <div style="font-size:150px;font-weight:900;line-height:1.18;color:#FFF;text-shadow:0 0 70px rgba(255,184,0,0.45);">人看不到自己<br><span style="color:${GOLD};">思维里没有的东西</span></div>
      <div style="font-size:48px;color:#94A3B8;margin-top:42px;letter-spacing:10px;">——  小源说说  ——</div>`,
      'left:80px;right:80px;top:240px;text-align:center;z-index:45;');
    showFrom(q, { x: -200, scale: 0.88, filter: 'blur(16px)' }, { x: 0, scale: 1, filter: 'blur(0px)', duration: 0.65, ease: 'expo.out' }, 0.65);
    shake(0.95, 1.15); shockwave(960, 520, 0.95, GOLD, 1080);
    addSparkBurst(960, 520, 0.95, 95, [GOLD, CO, BL, '#FFF'], 760);
    addFountain(320, 1600, 1040, 1.2, 2.2, 85, [GOLD, '#FFF', CO]);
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
  },

  // F05: 能量收纳打包 → 评论区打出暗号光爆触发
  F05() {
    const cards = ['完整逐字稿', '30种动效模板', '切片短刀SOP'].map((txt, i) => {
      const x = 280 + i * 480;
      const c = put(`<div style="font-size:28px;color:${GOLD};margin-bottom:14px;">✦ 附赠资料 0${i + 1}</div><div style="font-size:48px;font-weight:900;color:#FFF;">${txt}</div>`,
        `left:${x}px;top:150px;width:400px;padding:44px 30px;border-radius:26px;background:rgba(16,24,42,0.94);border:3px solid ${i === 1 ? GOLD : BL};box-shadow:0 24px 60px rgba(0,0,0,0.7);text-align:center;z-index:35;`);
      showFrom(c, { y: -80, scale: 0.8 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 0.2 + i * 0.18);
      tl.to(c, { x: 960 - (x + 200), y: 310, scale: 0.22, rotation: (i - 1) * 18, opacity: 0, duration: 0.52, ease: 'power3.in' }, 1.45 + i * 0.08);
      return c;
    });

    const folder = put(`<div style="font-size:32px;font-weight:900;opacity:0.9;">评论区回复暗号「切片」</div><div style="font-size:66px;font-weight:900;margin-top:10px;">整套打包发你</div>`,
      `left:660px;top:380px;width:600px;height:280px;border-radius:36px;background:linear-gradient(155deg,${CO},#D9381E);box-shadow:0 0 90px rgba(255,94,69,0.65);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FFF;overflow:hidden;z-index:40;`);
    showFrom(folder, { scale: 0.4 }, { scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 1.15);
    tl.to(folder, { scale: 1.1, duration: 0.12, yoyo: true, repeat: 1 }, 2.02);
    shake(2.02, 1.15); shockwave(960, 520, 2.02, GOLD, 840);
    addSparkBurst(960, 520, 2.02, 85, [GOLD, CO, '#FFF'], 620);
    addSheen(folder, 2.2, 0.7);

    // Comment box auto-typing code word & firing!
    const cbox = put(`<span class="tx" style="flex:1;font-size:46px;font-weight:900;color:#64748B;">说点什么…</span><span class="sb" style="padding:18px 46px;border-radius:999px;background:${CO};font-size:40px;font-weight:900;color:#FFF;">发送</span>`,
      'left:460px;top:760px;width:1000px;height:118px;border-radius:999px;background:rgba(15,23,42,0.94);border:3px solid rgba(255,184,0,0.55);display:flex;align-items:center;padding:0 18px 0 46px;z-index:45;');
    showFrom(cbox, { y: 60 }, { y: 0, duration: 0.45, ease: 'expo.out' }, 2.25);
    tl.call(() => { const t = cbox.querySelector('.tx'); t.textContent = '切片'; t.style.color = '#FFF'; }, [], 2.9);
    addSparkBurst(1350, 820, 3.15, 70, [GOLD, CO, '#FFF'], 500);
    shockwave(1350, 820, 3.15, CO, 520);
  }
});
