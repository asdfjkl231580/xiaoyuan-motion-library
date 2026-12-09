// 小源统一多风格动效母库 · 3 大破圈视觉皮肤（瑞士黑黄粗野 / Y2K弹窗反杀 / Apple纯白极简）
Object.assign(window.ALL_DEMOS, {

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
  }

});
