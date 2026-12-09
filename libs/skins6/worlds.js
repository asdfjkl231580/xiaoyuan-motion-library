// 6 大彻底跳出「暗黑网格霓虹」框架的全新视觉世界（共 12 招代表作）
Object.assign(window.WORLD_DEMOS, {

  // =========================================================================
  // 世界 1：📰 Vox / 纽约时报 · 复古报纸拼贴定格风（12fps Stop-Motion）
  // =========================================================================

  // W1_1: 头版头条撕报拼贴 + 粗红马克笔圈重点 + 拍立得胶带定格贴入
  W1_1() {
    VP.style.background = '#EAE1CD';
    // Dense vintage newspaper background texture
    const cols = Array.from({ length: 6 }, (_, i) => `
      <div style="flex:1;border-right:2px solid rgba(25,22,18,0.22);padding:20px 18px;font-family:Georgia,serif;color:rgba(25,22,18,0.28);font-size:21px;line-height:1.65;text-align:justify;">
        <div style="font-size:30px;font-weight:900;color:rgba(25,22,18,0.38);margin-bottom:10px;border-bottom:3px solid rgba(25,22,18,0.28);padding-bottom:6px;">THE DAILY INSIGHT · 0${i+1}</div>
        为什么同样努力三年，有人已经搭建起自动赚钱系统，有人却还在原地打转？数据复盘显示，90%的内容创作者败在「自嗨式表达」，把3小时演讲硬塞进一条视频，导致观众前2秒划走率飙升至60%以上。
        真正高完播的切片，靠的从来不是堆砌专业名词，而是先用一句话刺穿观众当下最尴尬的处境，再给出反常识的新解释。
        为什么同样努力三年，有人已经搭建起自动赚钱系统，有人却还在原地打转？
      </div>`).join('');
    const paper = put(`<div style="display:flex;width:1920px;height:1260px;padding:24px;">${cols}</div>`, 'left:0;top:0;z-index:5;');
    // Stop-motion camera zoom/pan stepped at ~10fps!
    tl.fromTo(paper, { scale: 1.0, y: 0 }, { scale: 1.12, y: -70, duration: 3.8, ease: 'steps(28)' }, 0);

    // Subtle paper grain overlay
    put('', 'inset:0;opacity:0.18;filter:url(#paperGrain);z-index:70;pointer-events:none;');

    // Torn newspaper headline strip slamming in (stepped stop-motion!)
    const strip = put(`
      <div style="font-size:28px;font-family:Georgia,serif;letter-spacing:6px;color:#57534E;border-bottom:3px solid #1C1917;padding-bottom:8px;margin-bottom:16px;">BREAKING CASE STUDY · NO.042</div>
      <div style="font-family:'HouDiHei','AliHealth',sans-serif;font-size:120px;line-height:1.18;color:#141210;">练得越狠，<br><span style="position:relative;display:inline-block;padding:0 16px;"><span class="mk" style="position:absolute;inset:10px 0;background:#FACC15;z-index:-1;transform:scaleX(0);transform-origin:0 50%;"></span>错得越深<svg width="560" height="190" viewBox="0 0 560 190" style="position:absolute;left:-26px;top:-22px;pointer-events:none;overflow:visible;"><path class="p" d="M 35 105 C 25 25, 515 15, 535 95 C 550 175, 55 182, 28 108 C 20 68, 110 35, 210 30" fill="none" stroke="#DC2626" stroke-width="13" stroke-linecap="round" stroke-dasharray="1500" stroke-dashoffset="1500"/></svg></span></div>`,
      'left:85px;top:135px;width:1100px;padding:42px 52px;background:#FAF6EB;box-shadow:14px 18px 0 rgba(20,18,16,0.85);border:4px solid #141210;z-index:25;clip-path:polygon(0 2%,3% 0,97% 1%,100% 0,99% 98%,96% 100%,2% 99%,0 97%);');
    showFrom(strip, { y: -220, rotation: -6 }, { y: 0, rotation: -1.5, duration: 0.48, ease: 'steps(6)' }, 0.25);
    tl.to(strip.querySelector('.mk'), { scaleX: 1, duration: 0.5, ease: 'steps(8)' }, 0.95);
    tl.to(strip.querySelector('.p'), { strokeDashoffset: 0, duration: 0.65, ease: 'steps(10)' }, 1.45);

    // Polaroid photo of Xiaoyuan taped onto the newspaper with masking tape!
    const pol = put(`
      <div style="position:absolute;top:-34px;left:155px;width:190px;height:62px;background:rgba(234,197,114,0.78);transform:rotate(-4deg);box-shadow:0 3px 8px rgba(0,0,0,0.2);"></div>
      <img src="assets/xiaoyuan.jpg" style="width:460px;height:440px;object-fit:cover;filter:contrast(1.12) sepia(0.14);display:block;border:2px solid #292524;">
      <div style="font-family:'HandWrite',sans-serif;font-size:42px;color:#1C1917;text-align:center;margin-top:18px;white-space:nowrap;">引体60下 → 圆肩内扣?!</div>`,
      'right:85px;top:170px;width:510px;padding:24px 24px 34px;background:#FFFDF8;box-shadow:16px 22px 32px rgba(0,0,0,0.38);border:2px solid #D6CFC2;z-index:40;');
    showFrom(pol, { x: 420, rotation: 16, scale: 1.15 }, { x: 0, rotation: 3.8, scale: 1, duration: 0.45, ease: 'steps(6)' }, 1.9);

    // Ransom-note / cutout punchline stamp at bottom
    const cut = put('「 缺的不是努力，是旁边有人调！ 」', 'left:85px;top:735px;padding:26px 40px;background:#DC2626;color:#FFFDF8;font-size:56px;font-weight:900;white-space:nowrap;box-shadow:12px 14px 0 #141210;transform:rotate(1.2deg);z-index:45;');
    showFrom(cut, { scale: 1.8, rotation: -8 }, { scale: 1, rotation: 1.2, duration: 0.35, ease: 'steps(5)' }, 2.55);
  },

  // W1_2: 牛皮纸档案袋抽纸证物对比（黑白旧案 vs 彩色新解）
  W1_2() {
    VP.style.background = '#D8C7A6';
    put('', 'inset:0;background:repeating-linear-gradient(45deg,rgba(80,60,30,0.03) 0 12px,transparent 12px 24px);z-index:2;');
    put('', 'inset:0;opacity:0.16;filter:url(#paperGrain);z-index:70;pointer-events:none;');

    const title = put('CASE FILE #08  ·  真实切片对照证物', 'left:110px;top:68px;padding:12px 32px;background:#1C1917;color:#F5EFE0;font-family:Georgia,serif;font-size:34px;letter-spacing:4px;z-index:20;');
    showFrom(title, { x: -120 }, { x: 0, duration: 0.35, ease: 'steps(5)' }, 0.1);

    // Evidence A: Grayscale old file stamped REJECTED
    const evA = put(`
      <div style="font-size:26px;color:#57534E;letter-spacing:3px;border-bottom:2px solid #A8A29E;padding-bottom:10px;">EXHIBIT A · 旧版3分钟长片</div>
      <div style="font-size:86px;font-weight:900;color:#292524;margin-top:26px;">370 播放</div>
      <div style="font-size:38px;color:#57534E;margin-top:16px;line-height:1.5;">• 前21秒在讲搬家铺垫<br>• 完播率低至 1%<br>• 无人转发评论</div>
      <div class="st" style="position:absolute;right:36px;bottom:48px;padding:10px 30px;border:8px solid #DC2626;color:#DC2626;font-size:66px;font-weight:900;transform:rotate(-14deg);opacity:0;">淘汰</div>`,
      'left:110px;top:180px;width:780px;height:660px;padding:48px;background:#F2ECE1;border:3px solid #78716C;box-shadow:14px 18px 0 rgba(28,25,23,0.32);filter:grayscale(0.4);z-index:25;');
    showFrom(evA, { y: 420, rotation: -8 }, { y: 0, rotation: -2, duration: 0.5, ease: 'steps(7)' }, 0.35);
    tl.fromTo(evA.querySelector('.st'), { opacity: 0, scale: 2.5 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'steps(4)', immediateRender: false }, 1.25);

    // Evidence B: Bright pinned card with sticky note
    const evB = put(`
      <div style="position:absolute;top:-26px;right:70px;width:44px;height:44px;border-radius:50%;background:#DC2626;box-shadow:4px 8px 12px rgba(0,0,0,0.4);border:4px solid #FFF;"></div>
      <div style="font-size:26px;color:#15803D;font-weight:900;letter-spacing:3px;border-bottom:3px solid #15803D;padding-bottom:10px;">EXHIBIT B · 60秒短刀改版</div>
      <div style="font-size:108px;font-weight:900;color:#14532D;margin-top:22px;">924+ 播放</div>
      <div style="font-size:40px;color:#1C1917;margin-top:14px;line-height:1.55;font-weight:700;">✓ 0秒直出炸场金句<br>✓ 节奏翻倍，播放 × 2.5倍</div>
      <div class="note" style="position:absolute;right:-30px;bottom:-30px;width:300px;padding:22px 26px;background:#FDE047;color:#1C1917;font-family:'HandWrite',sans-serif;font-size:42px;line-height:1.25;box-shadow:8px 12px 20px rgba(0,0,0,0.28);transform:rotate(-5deg);opacity:0;">记住：<br>只留干货！</div>`,
      'right:110px;top:210px;width:800px;height:660px;padding:48px;background:#FFFDF7;border:4px solid #1C1917;box-shadow:18px 22px 0 #1C1917;z-index:35;');
    showFrom(evB, { y: 460, rotation: 9 }, { y: 0, rotation: 1.8, duration: 0.5, ease: 'steps(7)' }, 1.7);
    tl.fromTo(evB.querySelector('.note'), { opacity: 0, scale: 1.6, rotation: 10 }, { opacity: 1, scale: 1, rotation: -5, duration: 0.35, ease: 'steps(5)', immediateRender: false }, 2.45);
  },

  // =========================================================================
  // 世界 2：✏️ iPad 学霸手绘白板 · 手抖涂鸦解说风（Tactile Whiteboard）
  // =========================================================================

  // W2_1: 真实纸网格白板 + 逐笔画火柴人/曲线箭头 + 荧光笔涂抹
  W2_1() {
    VP.style.background = '#FCFBF6';
    // Classic iPad GoodNotes dotted/grid notebook background
    put('', 'inset:0;background-image:linear-gradient(rgba(59,130,246,0.11) 2px,transparent 2px),linear-gradient(90deg,rgba(59,130,246,0.11) 2px,transparent 2px);background-size:56px 56px;z-index:2;');
    put('', 'left:120px;top:0;bottom:0;width:4px;background:rgba(244,63,94,0.28);z-index:3;');

    const wrap = put('', 'inset:0;z-index:20;filter:url(#wobble1);');
    // Subtle hand-drawn frame-by-frame boiling wobble!
    tl.call(() => { wrap.style.filter = 'url(#wobble2)'; }, [], 0.35);
    tl.call(() => { wrap.style.filter = 'url(#wobble1)'; }, [], 0.70);
    tl.call(() => { wrap.style.filter = 'url(#wobble2)'; }, [], 1.05);
    tl.call(() => { wrap.style.filter = 'url(#wobble1)'; }, [], 1.40);
    tl.call(() => { wrap.style.filter = 'url(#wobble2)'; }, [], 1.75);
    tl.call(() => { wrap.style.filter = 'url(#wobble1)'; }, [], 2.10);
    tl.call(() => { wrap.style.filter = 'url(#wobble2)'; }, [], 2.45);
    tl.call(() => { wrap.style.filter = 'url(#wobble1)'; }, [], 2.80);

    const h1 = document.createElement('div');
    h1.style.cssText = "position:absolute;left:170px;top:85px;font-family:'HandWrite',sans-serif;font-size:96px;color:#1E293B;";
    h1.innerHTML = '为什么你<span style="position:relative;display:inline-block;padding:0 16px;"><span class="hi" style="position:absolute;left:0;right:0;bottom:6px;height:56px;background:rgba(253,224,71,0.78);border-radius:14px;z-index:-1;transform:scaleX(0);transform-origin:0 50%;"></span>越努力越焦虑？</span>';
    wrap.appendChild(h1);
    showFrom(h1, { y: -30 }, { y: 0, duration: 0.45 }, 0.15);
    tl.to(h1.querySelector('.hi'), { scaleX: 1, duration: 0.65, ease: 'power2.out' }, 0.65);

    // Hand-drawn whiteboard SVG diagram (stick figure + curved messy arrow + lightbulb!)
    const svg = document.createElement('div');
    svg.style.cssText = 'position:absolute;left:150px;top:250px;width:1620px;height:720px;';
    svg.innerHTML = `<svg width="1620" height="720" viewBox="0 0 1620 720">
      <!-- Stick figure left: working hard in circles -->
      <g class="d1" stroke="#1E293B" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="240" cy="180" r="54" stroke-dasharray="360" stroke-dashoffset="360"/>
        <path d="M 240 234 L 236 400 M 160 300 L 238 275 L 320 310 M 236 400 L 175 510 M 236 400 L 295 510" stroke-dasharray="700" stroke-dashoffset="700"/>
      </g>
      <!-- Spinning confusion scribble above head -->
      <path class="sc" d="M 190 95 C 210 50, 290 60, 275 95 C 260 120, 215 110, 235 80 C 250 60, 310 75, 295 105" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="420"/>
      <text class="t1" x="120" y="595" font-family="HandWrite,sans-serif" font-size="60" fill="#334155" opacity="0">自己闷头死磕</text>

      <!-- Sweeping hand-drawn curved arrow across board -->
      <path class="arr" d="M 410 340 C 560 220, 740 220, 910 330 M 865 275 L 920 335 L 845 350" fill="none" stroke="#2563EB" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="900" stroke-dashoffset="900"/>
      <text class="t2" x="530" y="215" font-family="HandWrite,sans-serif" font-size="56" fill="#2563EB" opacity="0">+ 外部教练提醒</text>

      <!-- Right: Pink highlighter box + glowing hand-drawn lightbulb! -->
      <rect class="pbox" x="980" y="215" width="560" height="260" rx="28" fill="rgba(251,113,133,0.22)" stroke="#E11D48" stroke-width="8" stroke-dasharray="1700" stroke-dashoffset="1700"/>
      <text class="t3" x="1040" y="325" font-family="HandWrite,sans-serif" font-size="76" fill="#BE123C" opacity="0">瞬间看见盲区!</text>
      <text class="t3b" x="1040" y="420" font-family="HandWrite,sans-serif" font-size="54" fill="#1E293B" opacity="0">少走 3 年弯路 ✓</text>
    </svg>`;
    wrap.appendChild(svg);

    tl.to(svg.querySelectorAll('.d1 circle, .d1 path'), { strokeDashoffset: 0, duration: 0.9, stagger: 0.25, ease: 'power1.inOut' }, 0.85);
    tl.to(svg.querySelector('.sc'), { strokeDashoffset: 0, duration: 0.55 }, 1.45);
    tl.to(svg.querySelector('.t1'), { opacity: 1, duration: 0.3 }, 1.55);
    tl.to(svg.querySelector('.arr'), { strokeDashoffset: 0, duration: 0.85, ease: 'power2.inOut' }, 1.9);
    tl.to(svg.querySelector('.t2'), { opacity: 1, duration: 0.3 }, 2.3);
    tl.to(svg.querySelector('.pbox'), { strokeDashoffset: 0, duration: 0.75, ease: 'power2.out' }, 2.65);
    tl.to([svg.querySelector('.t3'), svg.querySelector('.t3b')], { opacity: 1, duration: 0.4, stagger: 0.2 }, 3.1);
  },

  // W2_2: 学霸笔记三色荧光笔划重点清单
  W2_2() {
    VP.style.background = '#FDFBF4';
    put('', 'inset:0;background-image:radial-gradient(rgba(30,41,59,0.22) 2px,transparent 2px);background-size:40px 40px;z-index:2;');

    const title = put('✎ 小源私房笔记 · 3 条反常识心法', "left:150px;top:95px;font-family:'HandWrite',sans-serif;font-size:88px;color:#0F172A;border-bottom:6px dashed #0F172A;padding-bottom:16px;z-index:20;");
    showFrom(title, { y: -30 }, { y: 0, duration: 0.4 }, 0.1);

    const notes = [
      ['01', '别等课程完美再卖，', '先收第一笔钱再打磨！', 'rgba(253,224,71,0.72)', '#B45309'],
      ['02', '有技术不等于能赚钱，', '必须补齐流量和转化。', 'rgba(134,239,172,0.72)', '#15803D'],
      ['03', '靠自律一定偷懒，', '找个外部教练逼自己。', 'rgba(253,164,175,0.72)', '#BE123C']
    ];
    notes.forEach(([no, a, b, bg, fg], i) => {
      const row = put(`
        <div style="display:flex;align-items:center;gap:28px;font-family:'HandWrite',sans-serif;font-size:74px;color:#1E293B;">
          <span style="display:inline-flex;align-items:center;justify-content:center;width:100px;height:100px;border-radius:50%;border:6px solid ${fg};color:${fg};font-size:56px;flex-shrink:0;">${no}</span>
          <span>${a}<span style="position:relative;display:inline-block;padding:0 16px;color:${fg};"><span class="hl" style="position:absolute;left:0;right:0;bottom:4px;height:52px;background:${bg};border-radius:12px;z-index:-1;transform:scaleX(0);transform-origin:0 50%;"></span>${b}</span></span>
        </div>`, `left:150px;top:${295 + i * 220}px;z-index:25;filter:url(#wobble1);`);
      showFrom(row, { x: -80 }, { x: 0, duration: 0.45, ease: 'power2.out' }, 0.45 + i * 0.9);
      tl.to(row.querySelector('.hl'), { scaleX: 1, duration: 0.55, ease: 'power2.out' }, 0.85 + i * 0.9);
    });
  },

  // =========================================================================
  // 世界 3：🧱 瑞士新粗野主义 · 杂志社论撞色风（Neo-Brutalist Swiss Zine）
  // =========================================================================

  // W3_1: 顶部/底部高速黑黄跑马灯 + 粗黑框网格硬切翻折（零渐变、零模糊！）
  W3_1() {
    VP.style.background = '#F4F4F0';
    // Top & bottom brutalist scrolling ticker tapes!
    const mkTicker = (y, txt, bg, fg) => {
      const wrap = put(`<div class="tk" style="display:inline-block;white-space:nowrap;font-size:40px;font-weight:900;letter-spacing:4px;line-height:74px;">${(txt + '   ///   ').repeat(8)}</div>`,
        `left:0;top:${y}px;width:1920px;height:74px;background:${bg};color:${fg};border-top:5px solid #000;border-bottom:5px solid #000;overflow:hidden;z-index:40;`);
      tl.fromTo(wrap.querySelector('.tk'), { x: y === 0 ? 0 : -600 }, { x: y === 0 ? -700 : 100, duration: 5.2, ease: 'none' }, 0);
    };
    mkTicker(0, 'STOP MAKING BORING VIDEOS · 别再做没人看的切片', '#000000', '#D9FF00');
    mkTicker(1006, 'SWISS EDITORIAL · XIAOYUAN STUDIO · 高密度短刀', '#D9FF00', '#000000');

    // Asymmetric 4-block Swiss Brutalist grid snapping in crisply!
    const b1 = put(`<div style="font-size:34px;font-weight:900;">ISSUE 042</div><div style="font-family:'HouDiHei',sans-serif;font-size:150px;line-height:1.05;margin-top:24px;">少即是多</div>`,
      'left:70px;top:125px;width:1080px;height:440px;padding:48px 54px;background:#D9FF00;color:#000;border:7px solid #000;box-shadow:16px 16px 0 #000;z-index:20;');
    const b2 = put(`<img src="assets/brand_face.jpg" style="width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.35);">`,
      'left:1190px;top:125px;width:660px;height:440px;background:#000;border:7px solid #000;box-shadow:16px 16px 0 #2563EB;overflow:hidden;z-index:20;');
    const b3 = put(`<div style="font-size:46px;font-weight:900;line-height:1.35;">3 分钟硬凑 = 完播 1%<br>60 秒短刀 = 播放 × 2.5 倍</div>`,
      'left:70px;top:605px;width:900px;height:345px;padding:48px;background:#FFFFFF;color:#000;border:7px solid #000;box-shadow:16px 16px 0 #000;display:flex;align-items:center;z-index:20;');
    const b4 = put(`<div style="font-family:'HouDiHei',sans-serif;font-size:108px;line-height:1.1;color:#FFF;">一刀见血<br>绝不废话</div>`,
      'left:1010px;top:605px;width:840px;height:345px;padding:44px 54px;background:#2563EB;color:#FFF;border:7px solid #000;box-shadow:16px 16px 0 #000;display:flex;align-items:center;z-index:20;');

    showFrom(b1, { x: -900 }, { x: 0, duration: 0.38, ease: 'power4.out' }, 0.15);
    showFrom(b2, { y: -600 }, { y: 0, duration: 0.38, ease: 'power4.out' }, 0.55);
    showFrom(b3, { y: 500 }, { y: 0, duration: 0.38, ease: 'power4.out' }, 0.95);
    showFrom(b4, { x: 900 }, { x: 0, duration: 0.38, ease: 'power4.out' }, 1.35);

    // Brutalist bold punch-stamp rotating 90->0!
    const st = put('→ DIRECT CUT', 'left:1040px;top:495px;padding:18px 42px;background:#FF3B00;color:#FFF;border:6px solid #000;font-size:52px;font-weight:900;box-shadow:10px 10px 0 #000;z-index:50;');
    showFrom(st, { rotation: -90, scale: 0.2 }, { rotation: -4, scale: 1, duration: 0.32, ease: 'back.out(2)' }, 1.9);
  },

  // W3_2: 纯黑白撞荧光橙 · 印刷机重压对比表
  W3_2() {
    VP.style.background = '#FFFFFF';
    const topBar = put('<span>SWISS COMPARISON // 01</span><span>2026 EDITION</span>', 'left:0;top:0;width:1920px;height:90px;background:#000;color:#FFF;padding:0 70px;display:flex;align-items:center;justify-content:space-between;font-size:32px;font-weight:900;letter-spacing:4px;z-index:30;');

    const left = put(`
      <div style="font-size:36px;font-weight:900;border-bottom:6px solid #000;padding-bottom:16px;">OLD WAY / 传统切片</div>
      <div style="font-family:'HouDiHei',sans-serif;font-size:116px;margin-top:34px;line-height:1.12;color:#3F3F46;">按顺序<br>硬凑时长</div>
      <div style="font-size:40px;font-weight:700;margin-top:96px;line-height:1.45;color:#52525B;">✗ 开头带“然后/所以”<br>✗ 观众 2 秒直接划走</div>
      <div class="bar" style="position:absolute;left:-40px;right:-40px;top:52%;height:48px;background:#000;color:#FF4D00;font-size:32px;font-weight:900;display:flex;align-items:center;justify-content:center;letter-spacing:10px;transform:rotate(-5deg) scaleX(0);">DEPRECATED // 已过时</div>`,
      'left:70px;top:145px;width:855px;height:860px;padding:56px;background:#F4F4F0;color:#000;border:8px solid #000;box-shadow:16px 16px 0 #000;position:absolute;overflow:hidden;z-index:20;');

    const right = put(`
      <div style="font-size:36px;font-weight:900;border-bottom:6px solid #000;padding-bottom:16px;">NEW WAY / 暴力短刀</div>
      <div style="font-family:'HouDiHei',sans-serif;font-size:120px;margin-top:46px;line-height:1.12;">倒叙炸场<br>句句有刺</div>
      <div style="font-size:40px;font-weight:700;margin-top:44px;">✓ 0.0 秒抛出核心冲突<br>✓ 完播与私聊转发翻倍</div>`,
      'right:70px;top:145px;width:855px;height:860px;padding:56px;background:#FF4D00;color:#000;border:8px solid #000;box-shadow:16px 16px 0 #000;z-index:20;');

    showFrom(left, { y: -800 }, { y: 0, duration: 0.42, ease: 'power4.out' }, 0.15);
    showFrom(right, { y: 800 }, { y: 0, duration: 0.42, ease: 'power4.out' }, 0.65);
    tl.to(left.querySelector('.bar'), { scaleX: 1, duration: 0.3, ease: 'power4.out' }, 1.45);
    tl.to(right, { scale: 1.03, duration: 0.2, yoyo: true, repeat: 1 }, 1.8);
  },

  // =========================================================================
  // 世界 4：🧪 Y2K 酸性液态金属 · 故障艺术风（Acid Graphics & Chrome）
  // =========================================================================

  // W4_1: 扭曲酸性绿棋盘网格 + 液态铬金属巨字 + Y2K 尖刺星芒
  W4_1() {
    VP.style.background = '#09090B';
    // Canvas Acid warped psychedelic lime/magenta wave grid!
    BG_FNS.push((t) => {
      BG_CTX.save();
      BG_CTX.strokeStyle = 'rgba(204,255,0,0.28)';
      BG_CTX.lineWidth = 2.5;
      for (let y = 0; y <= 1080; y += 64) {
        BG_CTX.beginPath();
        for (let x = 0; x <= 1920; x += 40) {
          const wy = y + Math.sin(x * 0.006 + t * 3.2) * 32 + Math.cos(y * 0.01 - t * 2) * 20;
          if (x === 0) BG_CTX.moveTo(x, wy); else BG_CTX.lineTo(x, wy);
        }
        BG_CTX.stroke();
      }
      BG_CTX.restore();
    });

    // Rotating Y2K sharp 8-point acid star!
    const star = put(`<svg width="920" height="920" viewBox="0 0 700 700"><polygon points="350,15 395,270 610,115 445,320 685,350 445,380 610,585 395,430 350,685 305,430 90,585 255,380 15,350 255,320 90,115 305,270" fill="none" stroke="rgba(204,255,0,0.72)" stroke-width="5"/><polygon points="350,70 385,295 560,175 425,335 630,350 425,365 560,525 385,405 350,630 315,405 140,525 275,365 70,350 275,335 140,175 315,295" fill="rgba(255,0,170,0.1)" stroke="rgba(255,0,170,0.72)" stroke-width="3.5"/></svg>`, 'left:500px;top:80px;width:920px;height:920px;z-index:12;');
    showFrom(star, { scale: 0.2 }, { scale: 1, duration: 0.65, ease: 'back.out(1.6)' }, 0.15);
    tl.to(star, { rotation: 180, duration: 4.8, ease: 'none' }, 0.15);

    // Liquid Chrome metallic text!
    const chrome = put(`
      <div style="font-family:Menlo,monospace;font-size:32px;color:#CCFF00;letter-spacing:10px;margin-bottom:18px;">★ ACID_MODE // 2026 ★</div>
      <div style="font-family:'HouDiHei',sans-serif;font-size:210px;line-height:1.05;background:linear-gradient(180deg,#FFFFFF 0%,#CBD5E1 24%,#1E293B 48%,#F8FAFC 55%,#94A3B8 78%,#FFFFFF 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 28px rgba(204,255,0,0.65)) drop-shadow(8px 12px 0 #FF00AA);">跳出同质化</div>`,
      'left:60px;right:60px;top:310px;text-align:center;z-index:30;');
    showFrom(chrome, { scale: 2.2, skewX: -18, filter: 'blur(18px)' }, { scale: 1, skewX: 0, filter: 'blur(0px)', duration: 0.55, ease: 'expo.out' }, 0.55);

    const pill = put('⚡ 拒绝模板味 · 做信息流里最扎眼的那一条', 'left:380px;top:700px;width:1160px;text-align:center;padding:22px 40px;background:#CCFF00;color:#09090B;font-size:44px;font-weight:900;transform:skewX(-12deg);box-shadow:12px 12px 0 #FF00AA;z-index:40;');
    showFrom(pill, { x: -1200 }, { x: 0, duration: 0.45, ease: 'back.out(1.5)' }, 1.25);
  },

  // W4_2: 复古 Windows 98 像素报错连环弹窗 + 酸性反杀接管
  W4_2() {
    VP.style.background = '#008080';
    // Retro CRT scanlines overlay
    put('', 'inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,0.18) 0 3px,transparent 3px 6px);z-index:75;pointer-events:none;');

    const msgs = [
      ['警告：传统模板已失效', '继续照搬旧套路将导致完播 < 2%'],
      ['警告：观众 2 秒内已划走', '检测到开头出现「然后、所以」'],
      ['严重错误：创意同质化 99%', '建议立即切换高辨识度风格']
    ];
    msgs.forEach(([h, b], i) => {
      const w = put(`
        <div style="background:linear-gradient(90deg,#000080,#1084D0);color:#FFF;padding:12px 20px;font-size:28px;font-weight:900;display:flex;justify-content:space-between;"><span>⚠ ${h}</span><span style="background:#C0C0C0;color:#000;padding:0 12px;">✕</span></div>
        <div style="padding:44px 36px;font-size:40px;font-weight:900;color:#000;display:flex;align-items:center;gap:26px;"><span style="font-size:66px;">⚠️</span><span>${b}</span></div>
        <div style="text-align:right;padding:0 36px 28px;"><span style="padding:10px 42px;background:#C0C0C0;border:4px outset #FFF;font-size:30px;font-weight:900;color:#000;">确定</span></div>`,
        `left:${210 + i * 170}px;top:${140 + i * 135}px;width:980px;background:#C0C0C0;border:6px outset #FFFFFF;box-shadow:14px 14px 0 rgba(0,0,0,0.55);z-index:${20 + i};`);
      showFrom(w, { scale: 0.6 }, { scale: 1, duration: 0.16, ease: 'steps(3)' }, 0.2 + i * 0.42);
    });

    // Acid neon takeover smashing over all retro dialogs!
    const takeover = put(`
      <div style="font-size:40px;color:#CCFF00;letter-spacing:8px;margin-bottom:18px;">[ OVERRIDE COMPLETE ]</div>
      <div style="font-family:'HouDiHei',sans-serif;font-size:150px;color:#FFF;line-height:1.12;text-shadow:10px 10px 0 #FF00AA;">审美升级，<br>才是最狠的流量密码</div>`,
      'inset:90px;background:#09090B;border:10px solid #CCFF00;box-shadow:24px 24px 0 #FF00AA;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:60;');
    showFrom(takeover, { scale: 2.2, rotation: -6 }, { scale: 1, rotation: 0, duration: 0.35, ease: 'back.out(1.6)' }, 2.05);
  },

  // =========================================================================
  // 世界 5：🫧 Apple 纯白发布会 · 极致留白与 Bento 便当盒（Apple Keynote）
  // =========================================================================

  // W5_1: 纯白苹果发布会级动态排版 + 神奇移动换词
  W5_1() {
    VP.style.background = '#F5F5F7';
    const l1 = put('好视频的秘密，不是做得更长', 'left:0;right:0;top:300px;text-align:center;font-size:80px;font-weight:900;color:#86868B;letter-spacing:2px;z-index:20;');
    showFrom(l1, { y: 40 }, { y: 0, duration: 0.7, ease: 'power3.out' }, 0.15);

    const wOld = put('而是堆满干货？', 'left:0;right:0;top:435px;text-align:center;font-size:150px;font-weight:900;color:#1D1D1F;z-index:25;');
    showFrom(wOld, { y: 60, scale: 0.92 }, { y: 0, scale: 1, duration: 0.7, ease: 'expo.out' }, 0.55);

    // Apple Keynote "Magic Move" smooth scale/blur morph into rainbow gradient word!
    tl.to(wOld, { y: -80, scale: 0.75, opacity: 0, filter: 'blur(16px)', duration: 0.6, ease: 'power3.inOut' }, 1.65);

    const wNew = put('而是做得更准。', 'left:0;right:0;top:415px;text-align:center;font-size:196px;font-weight:900;background:linear-gradient(90deg,#0071E3 0%,#AF52DE 50%,#FF2D55 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;z-index:30;');
    showFrom(wNew, { y: 110, scale: 0.78, filter: 'blur(18px)' }, { y: 0, scale: 1, filter: 'blur(0px)', duration: 0.85, ease: 'expo.out' }, 1.9);

    const sub = put('60 秒打透一个痛点 · 极简 · 克制 · 高级', 'left:0;right:0;top:745px;text-align:center;font-size:44px;font-weight:700;color:#1D1D1F;z-index:30;');
    showFrom(sub, { y: 30 }, { y: 0, duration: 0.7, ease: 'power3.out' }, 2.55);
  },

  // W5_2: 纯白柔影 Apple Bento 便当盒弹性重组
  W5_2() {
    VP.style.background = '#F2F2F7';
    const cardCss = 'background:#FFFFFF;border-radius:42px;box-shadow:0 24px 60px rgba(0,0,0,0.07),0 2px 6px rgba(0,0,0,0.04);padding:44px;overflow:hidden;';

    const c1 = put(`<div style="font-size:32px;color:#86868B;font-weight:700;">播放增幅</div><div style="font-size:170px;font-weight:900;background:linear-gradient(135deg,#0071E3,#5E5CE6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1.1;margin-top:16px;">2.5×</div><div style="font-size:34px;color:#1D1D1F;margin-top:14px;">60 秒短刀 vs 3 分钟长片</div>`,
      `left:90px;top:90px;width:620px;height:440px;${cardCss}`);
    const c2 = put(`<img src="assets/brand_face.jpg" style="width:160px;height:160px;border-radius:50%;object-fit:cover;display:block;margin-bottom:24px;"><div style="font-size:58px;font-weight:900;color:#1D1D1F;">小源说说</div><div style="font-size:32px;color:#86868B;margin-top:8px;">Apple 级纯白知识美学</div>`,
      `left:746px;top:90px;width:520px;height:440px;${cardCss}display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;`);
    const c3 = put(`<div style="font-size:32px;color:#86868B;font-weight:700;">前 2 秒留存</div><div style="font-size:132px;font-weight:900;color:#34C759;margin-top:26px;">58%</div><div style="font-size:32px;color:#1D1D1F;margin-top:18px;">✓ 远超 50% 破池红线</div>`,
      `left:1302px;top:90px;width:528px;height:440px;${cardCss}`);
    const c4 = put(`<div style="font-size:32px;color:#86868B;font-weight:700;">核心设计原则</div><div style="font-size:76px;font-weight:900;color:#1D1D1F;margin-top:22px;">零杂音 · 纯净通透 · 一眼高级</div>`,
      `left:90px;top:566px;width:1176px;height:424px;${cardCss}display:flex;flex-direction:column;justify-content:center;`);
    const c5 = put(`<div style="font-size:48px;font-weight:900;color:#FFF;line-height:1.35;">告别千篇一律的<br>暗黑模板</div>`,
      `left:1302px;top:566px;width:528px;height:424px;border-radius:42px;background:linear-gradient(145deg,#1D1D1F,#3A3A3C);padding:48px;display:flex;align-items:center;box-shadow:0 24px 60px rgba(0,0,0,0.16);`);

    [c1, c2, c3, c4, c5].forEach((c, i) => {
      showFrom(c, { scale: 0.78, y: 70 }, { scale: 1, y: 0, duration: 0.75, ease: 'elastic.out(0.75,0.65)' }, 0.15 + i * 0.18);
    });
    tl.to(c1, { scale: 1.04, boxShadow: '0 36px 90px rgba(0,113,227,0.22)', duration: 0.45, ease: 'power2.out' }, 1.8);
  },

  // =========================================================================
  // 世界 6：🏮 新中式水墨金箔 + 35mm 电影胶片风（Neo-Chinese & 35mm Film）
  // =========================================================================

  // W6_1: 宣纸水墨实时物理晕染 + 苍劲书法挥毫 + 朱红篆刻落印
  W6_1() {
    VP.style.background = '#F2EDE4';
    put('', 'inset:0;opacity:0.22;filter:url(#paperGrain);z-index:70;pointer-events:none;');

    // Canvas organic ink-wash bloom spreading on rice paper!
    const blobs = Array.from({ length: 18 }, (_, i) => ({
      x: 420 + (i % 6) * 210 + (rnd() - 0.5) * 120,
      y: 340 + Math.floor(i / 6) * 200 + (rnd() - 0.5) * 100,
      maxR: 130 + rnd() * 210,
      delay: rnd() * 0.85,
      alpha: 0.045 + rnd() * 0.055
    }));
    BG_FNS.push((t) => {
      BG_CTX.save();
      blobs.forEach(b => {
        const dt = Math.max(0, t - b.delay);
        const r = Math.min(b.maxR, Math.sqrt(dt) * b.maxR * 0.9);
        if (r <= 1) return;
        const g = BG_CTX.createRadialGradient(b.x, b.y, r * 0.1, b.x, b.y, r);
        g.addColorStop(0, `rgba(22,22,26,${b.alpha})`);
        g.addColorStop(0.7, `rgba(38,38,44,${b.alpha * 0.55})`);
        g.addColorStop(1, 'rgba(22,22,26,0)');
        BG_CTX.fillStyle = g;
        BG_CTX.beginPath(); BG_CTX.arc(b.x, b.y, r, 0, Math.PI * 2); BG_CTX.fill();
      });
      BG_CTX.restore();
    });

    // Subtle vertical red ruling lines like ancient Chinese woodblock books
    put('', 'left:120px;top:90px;bottom:90px;width:2px;background:rgba(153,27,27,0.28);z-index:10;');
    put('', 'right:120px;top:90px;bottom:90px;width:2px;background:rgba(153,27,27,0.28);z-index:10;');

    // Dramatic brush calligraphy headline!
    const calli = put('', "left:0;right:0;top:290px;text-align:center;font-family:'JianHao',serif;font-size:220px;color:#18181B;letter-spacing:18px;z-index:25;");
    [...'破局见真章'].forEach((ch, i) => {
      const s = document.createElement('span');
      s.textContent = ch;
      s.style.cssText = 'display:inline-block;';
      calli.appendChild(s);
      showFrom(s, { scale: 1.7, opacity: 0, filter: 'blur(16px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, 0.55 + i * 0.22);
    });

    const sub = put('顺势而为 · 借外力以见自身盲区', "left:0;right:0;top:630px;text-align:center;font-family:'JianHao',serif;font-size:66px;color:#52525B;letter-spacing:12px;z-index:25;");
    showFrom(sub, { y: 28 }, { y: 0, duration: 0.7, ease: 'power2.out' }, 1.85);

    // Vermilion red seal stamp dropping firmly!
    const seal = put('小源<br>印记', "right:260px;top:520px;width:130px;height:130px;border:6px solid #B91C1C;border-radius:10px;background:rgba(185,28,28,0.92);color:#FAF6EE;font-family:'JianHao',serif;font-size:48px;line-height:1.1;display:flex;align-items:center;justify-content:center;text-align:center;box-shadow:0 10px 24px rgba(185,28,28,0.35);z-index:35;");
    showFrom(seal, { scale: 2.8, rotation: -18 }, { scale: 1, rotation: -3, duration: 0.3, ease: 'power4.in' }, 2.35);
  },

  // W6_2: 35mm 电影宽银幕胶片独白（2.39:1 黑边 + 暖色漏光 + 胶片颗粒 + 电影字幕）
  W6_2() {
    VP.style.background = '#0A0908';
    const img = put('<img src="assets/xiaoyuan.jpg" style="width:100%;height:100%;object-fit:cover;filter:contrast(1.14) saturate(0.86) sepia(0.16) brightness(0.82);">', 'inset:0;z-index:5;');
    tl.fromTo(img, { scale: 1.12 }, { scale: 1.0, duration: 4.8, ease: 'power1.out' }, 0);

    // Warm 35mm film light leak sweeping smoothly across left edge
    const leak = put('', 'left:-300px;top:0;width:900px;height:1080px;background:radial-gradient(ellipse at 30% 50%,rgba(255,140,50,0.42),rgba(255,60,30,0.16) 45%,transparent 75%);mix-blend-mode:screen;z-index:15;');
    tl.fromTo(leak, { x: -200, opacity: 0 }, { x: 420, opacity: 0.9, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0.3);

    // Cinema 2.39:1 Anamorphic letterbox black bars closing in!
    const barT = put('', 'left:0;top:0;width:1920px;height:130px;background:#000;z-index:40;');
    const barB = put('', 'left:0;bottom:0;width:1920px;height:165px;background:#000;z-index:40;');
    tl.fromTo(barT, { y: -130 }, { y: 0, duration: 0.85, ease: 'power3.out' }, 0.1);
    tl.fromTo(barB, { y: 165 }, { y: 0, duration: 0.85, ease: 'power3.out' }, 0.1);

    // Subtle timecode & 35mm Kodachrome tag inside top bar
    const tc = put('KODAK 5219 · 35MM ANAMORPHIC · SCENE 08', 'left:80px;top:50px;font-family:Menlo,monospace;font-size:22px;letter-spacing:5px;color:rgba(255,235,205,0.55);z-index:45;');
    showFrom(tc, {}, { duration: 0.5 }, 0.7);

    // Poetic cinema subtitles cleanly seated inside bottom letterbox bar
    const zh = put('「 身边有个不同形式的教练，让你的人生走在喜欢的轨道上。 」', "left:0;right:0;bottom:76px;text-align:center;font-family:'JianHao','PingFang SC',serif;font-size:52px;color:#FFF7EB;letter-spacing:5px;z-index:45;");
    const en = put('A MENTOR KEEPS YOUR LIFE ON THE ORBIT YOU ACTUALLY LOVE.', 'left:0;right:0;bottom:28px;text-align:center;font-family:Georgia,serif;font-size:22px;letter-spacing:6px;color:rgba(255,215,150,0.75);z-index:45;');
    showFrom(zh, { y: 24, filter: 'blur(8px)' }, { y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' }, 1.0);
    showFrom(en, { y: 14 }, { y: 0, duration: 0.8, ease: 'power2.out' }, 1.45);

    // Subtle film dust grain
    put('', 'inset:0;opacity:0.14;filter:url(#paperGrain);z-index:60;pointer-events:none;');
  }
});
