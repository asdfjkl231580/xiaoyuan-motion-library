// GitHub 顶流开源动效 Skills · 12 大全新实战流派（0% 重复旧作）
Object.assign(window.GH_DEMOS, {

  // =========================================================================
  // 组 1：artemnovitckii/claude-animation-skills (★1,869)
  // =========================================================================

  // GH01: /dan-koe 极简黑白复利分形树（1 个白点 → 9 层 256 枝极细白线树 + 末梢光点 + 脉冲环）
  GH01() {
    VP.style.background = '#000000';
    // Generate deterministic 8-level binary fractal tree (128+ glowing tips)
    const segs = [];
    const tips = [];
    function grow(x, y, ang, len, depth) {
      if (depth > 8) { tips.push({ x, y, phase: rnd() * 6.28 }); return; }
      const x2 = x + Math.cos(ang) * len;
      const y2 = y + Math.sin(ang) * len;
      segs.push({ x1: x, y1: y, x2, y2, depth });
      const spread = 0.34 - depth * 0.022 + (rnd() - 0.5) * 0.08;
      const shrink = 0.78 + (rnd() - 0.5) * 0.06;
      grow(x2, y2, ang - spread, len * shrink, depth + 1);
      grow(x2, y2, ang + spread, len * shrink, depth + 1);
    }
    grow(960, 860, -Math.PI / 2, 165, 1);

    BG_FNS.push((t) => {
      BG_CTX.save();
      // Root minimal hairline circle
      const cr = Math.min(1, t / 0.45);
      BG_CTX.strokeStyle = 'rgba(255,255,255,0.42)';
      BG_CTX.lineWidth = 1.6;
      BG_CTX.beginPath();
      BG_CTX.arc(960, 860, 108 * cr, 0, Math.PI * 2);
      BG_CTX.stroke();

      // Root solid dot
      BG_CTX.fillStyle = '#FFFFFF';
      BG_CTX.beginPath();
      BG_CTX.arc(960, 860, 6.5, 0, Math.PI * 2);
      BG_CTX.fill();

      // Progressive hairline branching by depth
      for (const s of segs) {
        const startT = 0.25 + (s.depth - 1) * 0.27;
        const p = Math.max(0, Math.min(1, (t - startT) / 0.28));
        if (p <= 0) continue;
        const ex = s.x1 + (s.x2 - s.x1) * p;
        const ey = s.y1 + (s.y2 - s.y1) * p;
        BG_CTX.strokeStyle = `rgba(255,255,255,${Math.max(0.28, 0.92 - s.depth * 0.07)})`;
        BG_CTX.lineWidth = Math.max(0.9, 2.5 - s.depth * 0.2);
        BG_CTX.beginPath();
        BG_CTX.moveTo(s.x1, s.y1);
        BG_CTX.lineTo(ex, ey);
        BG_CTX.stroke();
      }

      // Lit crown tips + drifting sparks after depth 8 lands (~2.45s)
      if (t > 2.4) {
        const k = Math.min(1, (t - 2.4) / 0.55);
        for (const tp of tips) {
          const glow = 0.55 + 0.45 * Math.sin(t * 4.5 + tp.phase);
          BG_CTX.fillStyle = `rgba(255,255,255,${k * glow})`;
          BG_CTX.beginPath();
          BG_CTX.arc(tp.x, tp.y - (t - 2.4) * 4 * (tp.phase % 1), 2.6, 0, Math.PI * 2);
          BG_CTX.fill();
        }
        // Subtle expanding pulse ring from root
        const pk = Math.min(1, (t - 2.55) / 1.4);
        if (pk > 0 && pk < 1) {
          BG_CTX.strokeStyle = `rgba(255,255,255,${(1 - pk) * 0.55})`;
          BG_CTX.lineWidth = 1.8;
          BG_CTX.beginPath();
          BG_CTX.arc(960, 860, 108 + pk * 340, 0, Math.PI * 2);
          BG_CTX.stroke();
        }
      }
      BG_CTX.restore();
    });

    // Quiet lowercase/minimal two-beat philosophy copy (Dan Koe signature!)
    const line1 = put('一个微小的选择。', 'left:0;right:0;top:92px;text-align:center;font-family:"PingFang SC",sans-serif;font-weight:300;font-size:48px;letter-spacing:8px;color:rgba(255,255,255,0.88);z-index:20;');
    const line2 = put('决定三年后的全部复利。', 'left:0;right:0;top:92px;text-align:center;font-family:"PingFang SC",sans-serif;font-weight:400;font-size:52px;letter-spacing:8px;color:#FFFFFF;z-index:20;');
    showFrom(line1, { y: 12 }, { y: 0, duration: 0.7, ease: 'power2.out' }, 0.25);
    tl.to(line1, { opacity: 0, y: -12, duration: 0.45 }, 2.35);
    showFrom(line2, { y: 14 }, { y: 0, duration: 0.7, ease: 'power2.out' }, 2.6);
  },

  // GH02: /breakdown 3D 等轴测立体分层爆炸结构拆解（如拆 iPhone 般把爆款切片拆成 5 层并拉出纤细引线）
  GH02() {
    VP.style.background = 'radial-gradient(circle at 38% 52%, #181C26 0%, #0A0C12 68%, #050608 100%)';
    const hdr = put('<span style="color:#F08A5D;font-weight:900;">VIRAL SLICE</span>  /  EXPLODED VIEW', 'left:95px;top:68px;font-family:Menlo,monospace;font-size:28px;letter-spacing:6px;color:rgba(255,255,255,0.72);z-index:30;');
    showFrom(hdr, { y: -20 }, { y: 0, duration: 0.5 }, 0.1);

    const layers = [
      { no: '01', name: '0.0 秒钩子层', note: '反常识痛点直出 · 截停划走', bg: 'linear-gradient(135deg,rgba(255,255,255,0.22),rgba(255,255,255,0.06))', border: '#FFFFFF', accent: '#F08A5D', y0: 470, y1: 195 },
      { no: '02', name: '口播精剪干货层', note: '砍掉废话铺垫 · 信息密度 3×', bg: 'linear-gradient(135deg,#1E3A8A,#0F172A)', border: '#60A5FA', accent: '#60A5FA', y0: 486, y1: 350 },
      { no: '03', name: '4 秒视觉打断层', note: '多风格 B-Roll + 镜头推拉', bg: 'linear-gradient(135deg,#312E81,#1E1B4B)', border: '#A78BFA', accent: '#A78BFA', y0: 502, y1: 505 },
      { no: '04', name: '商业数据实证层', note: '真实案例与对比数字锚定信任', bg: 'linear-gradient(135deg,#064E3B,#022C22)', border: '#34D399', accent: '#34D399', y0: 518, y1: 660 },
      { no: '05', name: '评论暗号转化层', note: '一句精准动作撬动转发与私信', bg: 'linear-gradient(135deg,#3F1D18,#180A08)', border: '#F08A5D', accent: '#F08A5D', y0: 534, y1: 815 }
    ];

    const svgLines = put('<svg id="bdSvg" width="1920" height="1080" viewBox="0 0 1920 1080"></svg>', 'inset:0;z-index:22;pointer-events:none;');
    const svgEl = svgLines.querySelector('#bdSvg');

    layers.forEach((L, idx) => {
      // Isometric 3D slab on the left
      const slab = put(`
        <div style="width:460px;height:250px;background:${L.bg};border:3px solid ${L.border};border-radius:26px;box-shadow:0 18px 40px rgba(0,0,0,0.6),inset 0 2px 0 rgba(255,255,255,0.28);transform:rotateX(58deg) rotateZ(-36deg);display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);">
          <span style="font-family:Menlo,monospace;font-size:30px;font-weight:900;color:#FFF;letter-spacing:4px;opacity:0.9;">LAYER ${L.no}</span>
        </div>`,
        `left:255px;top:${L.y0}px;perspective:1100px;z-index:${20 - idx};`);

      // Explode upward/downward smoothly!
      tl.to(slab, { top: L.y1, duration: 1.05, ease: 'power3.inOut' }, 0.65 + idx * 0.08);

      // Leader line + dot + right-side engineering spec label
      const ly = L.y1 + 125;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      line.setAttribute('d', `M 690 ${ly} L 1060 ${ly}`);
      line.setAttribute('stroke', 'rgba(255,255,255,0.45)');
      line.setAttribute('stroke-width', '2');
      line.setAttribute('stroke-dasharray', '400');
      line.setAttribute('stroke-dashoffset', '400');
      svgEl.appendChild(line);

      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('cx', '690'); dot.setAttribute('cy', String(ly)); dot.setAttribute('r', '6');
      dot.setAttribute('fill', L.accent); dot.setAttribute('opacity', '0');
      svgEl.appendChild(dot);

      tl.to(dot, { opacity: 1, duration: 0.2 }, 1.55 + idx * 0.14);
      tl.to(line, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 1.58 + idx * 0.14);

      const lbl = put(`
        <div style="display:flex;align-items:baseline;gap:18px;">
          <span style="font-family:Menlo,monospace;font-size:28px;font-weight:900;color:${L.accent};">${L.no}</span>
          <div>
            <div style="font-size:40px;font-weight:900;color:#FFF;line-height:1.1;">${L.name}</div>
            <div style="font-size:24px;color:#94A3B8;margin-top:6px;">${L.note}</div>
          </div>
        </div>`, `left:1085px;top:${ly - 34}px;z-index:25;`);
      showFrom(lbl, { x: 40 }, { x: 0, duration: 0.45, ease: 'power2.out' }, 1.75 + idx * 0.14);
    });
  },

  // GH03: /kurzgesagt 扁平矢量科普星球比例尺（深紫星海 + 明暗二分面光晕星球对比体量 + 亮色胶囊标签）
  GH03() {
    VP.style.background = 'linear-gradient(180deg,#1A0F4E 0%,#100A38 55%,#090624 100%)';
    // Deterministic starfield + 4-point twinkling sparkles
    const stars = Array.from({ length: 85 }, () => ({ x: rnd() * 1920, y: rnd() * 1080, r: 1 + rnd() * 2.4, ph: rnd() * 6.28, big: rnd() > 0.86 }));
    BG_FNS.push((t) => {
      BG_CTX.save();
      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2 + s.ph));
        BG_CTX.fillStyle = `rgba(230,220,255,${a})`;
        if (s.big) {
          BG_CTX.beginPath();
          BG_CTX.moveTo(s.x, s.y - 9); BG_CTX.lineTo(s.x + 2.5, s.y - 2.5); BG_CTX.lineTo(s.x + 9, s.y);
          BG_CTX.lineTo(s.x + 2.5, s.y + 2.5); BG_CTX.lineTo(s.x, s.y + 9); BG_CTX.lineTo(s.x - 2.5, s.y + 2.5);
          BG_CTX.lineTo(s.x - 9, s.y); BG_CTX.lineTo(s.x - 2.5, s.y - 2.5); BG_CTX.closePath(); BG_CTX.fill();
        } else {
          BG_CTX.beginPath(); BG_CTX.arc(s.x, s.y, s.r, 0, Math.PI * 2); BG_CTX.fill();
        }
      }
      BG_CTX.restore();
    });

    const planets = [
      { cx: 400, cy: 520, r: 72,  c1: '#60A5FA', c2: '#1D4ED8', pill: '旧版3分钟长片 · 370 播放', pcol: '#3B82F6', t0: 0.35, ring: false },
      { cx: 830, cy: 520, r: 128, c1: '#FBBF24', c2: '#D97706', pill: '60秒短刀切片 · 924+ 播放', pcol: '#F59E0B', t0: 1.05, ring: true },
      { cx: 1410, cy: 500, r: 220, c1: '#FB7185', c2: '#BE123C', pill: '破池爆款切片 · 18,420 播放', pcol: '#F43F5E', t0: 1.80, ring: false }
    ];

    planets.forEach((P) => {
      const box = put(`
        <svg width="${P.r*2+180}" height="${P.r*2+140}" viewBox="${-P.r-90} ${-P.r-70} ${P.r*2+180} ${P.r*2+140}" style="overflow:visible;">
          <defs>
            <clipPath id="cp_${P.cx}"><circle cx="0" cy="0" r="${P.r}"/></clipPath>
          </defs>
          <!-- Soft Kurzgesagt outer halo -->
          <circle cx="0" cy="0" r="${P.r+26}" fill="${P.c1}" opacity="0.16"/>
          <!-- Planet flat lit base -->
          <circle cx="0" cy="0" r="${P.r}" fill="${P.c1}"/>
          <!-- Flat cloud bands clipped -->
          <g clip-path="url(#cp_${P.cx})">
            <rect x="${-P.r}" y="${-P.r*0.42}" width="${P.r*2}" height="${P.r*0.24}" rx="12" fill="rgba(255,255,255,0.22)"/>
            <rect x="${-P.r}" y="${P.r*0.18}" width="${P.r*2}" height="${P.r*0.20}" rx="12" fill="${P.c2}" opacity="0.45"/>
            <!-- Flat crescent shadow on left (signature Kurzgesagt single-side lighting!) -->
            <circle cx="${-P.r*0.36}" cy="0" r="${P.r*1.05}" fill="#090624" opacity="0.42"/>
          </g>
          ${P.ring ? `<ellipse cx="0" cy="10" rx="${P.r*1.58}" ry="${P.r*0.32}" fill="none" stroke="#FDE68A" stroke-width="18" transform="rotate(-14)" opacity="0.9"/>` : ''}
        </svg>`,
        `left:${P.cx - P.r - 90}px;top:${P.cy - P.r - 70}px;z-index:20;`);
      showFrom(box, { y: -320, scale: 0.65 }, { y: 0, scale: 1, duration: 0.75, ease: 'back.out(1.6)' }, P.t0);

      const pill = put(P.pill, `left:${P.cx - 210}px;top:${P.cy + P.r + 36}px;width:420px;text-align:center;padding:12px 22px;border-radius:999px;background:${P.pcol};color:#FFF;font-size:28px;font-weight:900;box-shadow:0 12px 28px rgba(0,0,0,0.45);z-index:30;`);
      showFrom(pill, { y: 24, scale: 0.85 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.7)' }, P.t0 + 0.35);
    });

    const heroTag = put('✓ 流量体量相差 50 倍', 'left:710px;top:90px;width:500px;text-align:center;padding:16px 34px;border-radius:999px;background:#10B981;color:#052E16;font-size:38px;font-weight:900;box-shadow:0 0 40px rgba(16,185,129,0.55);z-index:40;');
    showFrom(heroTag, { scale: 0.4, y: -30 }, { scale: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, 2.55);

    const cap = put('同样是你的原声内容，决定上限的是结构密度，不是视频时长。', 'left:0;right:0;bottom:62px;text-align:center;font-size:40px;color:#F8FAFC;letter-spacing:2px;z-index:35;');
    showFrom(cap, { y: 20 }, { y: 0, duration: 0.55 }, 2.75);
  },

  // GH04: /map-route 3D 俯视地形航线追踪地图（等高线矢量地图 + 相机追踪飞行 + 沿途里程碑图钉）
  GH04() {
    VP.style.background = '#0E1722';
    // Oversized tilted map canvas that camera smoothly pans across!
    const world = put(`
      <svg width="2400" height="1400" viewBox="0 0 2400 1400">
        <!-- Topographic contour lines -->
        <g fill="none" stroke="rgba(56,189,248,0.14)" stroke-width="2">
          <path d="M 80 1100 Q 450 860 900 940 T 1750 680 T 2350 420"/>
          <path d="M 40 960 Q 520 700 980 820 T 1820 520 T 2380 280"/>
          <path d="M 120 1240 Q 600 980 1100 1050 T 1920 820 T 2360 580"/>
          <circle cx="520" cy="890" r="190"/><circle cx="520" cy="890" r="280"/>
          <circle cx="1780" cy="430" r="210"/><circle cx="1780" cy="430" r="320"/>
        </g>
        <!-- Grid coordinates -->
        <g stroke="rgba(255,255,255,0.05)" stroke-width="1.5">
          ${Array.from({length: 14}, (_, i) => `<line x1="${i*180}" y1="0" x2="${i*180}" y2="1400"/>`).join('')}
          ${Array.from({length: 9},  (_, i) => `<line x1="0" y1="${i*170}" x2="2400" y2="${i*170}"/>`).join('')}
        </g>
        <!-- Glowing flight route curve -->
        <path class="routeBg" d="M 380 960 C 660 880, 780 650, 1080 620 C 1380 590, 1520 420, 1820 360" fill="none" stroke="rgba(251,191,36,0.22)" stroke-width="14" stroke-linecap="round"/>
        <path class="route" d="M 380 960 C 660 880, 780 650, 1080 620 C 1380 590, 1520 420, 1820 360" fill="none" stroke="#FBBF24" stroke-width="8" stroke-linecap="round" stroke-dasharray="1800" stroke-dashoffset="1800"/>
        <!-- Waypoint pins -->
        <g class="p1"><circle cx="380" cy="960" r="16" fill="#94A3B8" stroke="#FFF" stroke-width="4"/></g>
        <g class="p2" opacity="0"><circle cx="1080" cy="620" r="18" fill="#38BDF8" stroke="#FFF" stroke-width="4"/></g>
        <g class="p3" opacity="0"><circle cx="1820" cy="360" r="24" fill="#F59E0B" stroke="#FFF" stroke-width="5"/><circle cx="1820" cy="360" r="46" fill="none" stroke="#FBBF24" stroke-width="3" opacity="0.65"/></g>
      </svg>
      <div class="tag1" style="position:absolute;left:280px;top:855px;padding:12px 24px;background:#1E293B;border:2px solid #94A3B8;border-radius:12px;color:#E2E8F0;font-size:32px;font-weight:900;">起点 · 单打独斗手搓</div>
      <div class="tag2" style="position:absolute;left:935px;top:505px;padding:12px 24px;background:#0C4A6E;border:2px solid #38BDF8;border-radius:12px;color:#E0F2FE;font-size:34px;font-weight:900;opacity:0;">拐点 · 多AI协同流水线</div>
      <div class="tag3" style="position:absolute;left:1560px;top:230px;padding:16px 32px;background:#F59E0B;border:3px solid #FFF;border-radius:16px;color:#09090B;font-size:42px;font-weight:900;box-shadow:0 14px 40px rgba(245,158,11,0.5);opacity:0;">终点 · 一人超级商业体</div>`,
      'left:-120px;top:-120px;width:2400px;height:1400px;transform-origin:center;z-index:15;');

    // Camera glides along the flight route!
    tl.fromTo(world, { x: 180, y: -120, scale: 1.15 }, { x: -180, y: 40, scale: 0.92, duration: 3.1, ease: 'power2.inOut' }, 0.15);
    tl.to(world.querySelector('.route'), { strokeDashoffset: 0, duration: 2.5, ease: 'power1.inOut' }, 0.35);
    tl.to([world.querySelector('.p2'), world.querySelector('.tag2')], { opacity: 1, duration: 0.4 }, 1.45);
    tl.to([world.querySelector('.p3'), world.querySelector('.tag3')], { opacity: 1, duration: 0.45 }, 2.65);

    const hud = put('ROUTE TRACKING // 3 YEAR LEAP', 'left:70px;top:56px;padding:10px 24px;background:rgba(15,23,42,0.85);border:2px solid rgba(251,191,36,0.5);border-radius:10px;font-family:Menlo,monospace;font-size:26px;color:#FBBF24;letter-spacing:4px;z-index:40;');
    showFrom(hud, { y: -20 }, { y: 0, duration: 0.4 }, 0.1);
  },

  // GH05: /minimalistic-graphics 极简几何点阵磁力对齐（100 个乱窜灰点瞬间对齐成金色箭头）
  GH05() {
    VP.style.background = '#FAFAFA';
    const N = 96;
    const dots = Array.from({ length: N }, (_, i) => {
      // Chaos start position
      const sx = 220 + rnd() * 1480;
      const sy = 250 + rnd() * 580;
      const vx = (rnd() - 0.5) * 160;
      const vy = (rnd() - 0.5) * 160;
      // Aligned arrow target position (shaft + crisp arrowhead!)
      let tx, ty;
      if (i < 66) {
        const col = i % 22;
        const row = Math.floor(i / 22) - 1;
        tx = 320 + col * 48;
        ty = 540 + row * 34;
      } else {
        const k = i - 66; // 30 dots forming arrowhead
        const layer = Math.floor(k / 6);
        const pos = (k % 6) - 2.5;
        tx = 1360 + layer * 44;
        ty = 540 + pos * (5 - layer) * 18;
      }
      return { sx, sy, vx, vy, tx, ty };
    });

    BG_FNS.push((t) => {
      BG_CTX.save();
      // Phase 0..1.4s: chaotic wandering; Phase 1.4..2.35s: smooth magnetic snap into arrow!
      const snap = Math.max(0, Math.min(1, (t - 1.35) / 0.95));
      const e = snap < 0.5 ? 4 * snap * snap * snap : 1 - Math.pow(-2 * snap + 2, 3) / 2;

      for (const d of dots) {
        const cx = d.sx + Math.sin(t * 2.4 + d.sx) * 38;
        const cy = d.sy + Math.cos(t * 2.1 + d.sy) * 38;
        const x = cx + (d.tx - cx) * e;
        const y = cy + (d.ty - cy) * e;
        BG_CTX.fillStyle = e > 0.65 ? '#111827' : '#9CA3AF';
        BG_CTX.beginPath();
        BG_CTX.arc(x, y, 7.5 + e * 3.5, 0, Math.PI * 2);
        BG_CTX.fill();
      }
      // Subtle accent pulse line through aligned arrow
      if (e > 0.85) {
        BG_CTX.strokeStyle = `rgba(239,68,68,${(e - 0.85) * 5.5})`;
        BG_CTX.lineWidth = 4;
        BG_CTX.beginPath();
        BG_CTX.moveTo(290, 540); BG_CTX.lineTo(1610, 540);
        BG_CTX.stroke();
      }
      BG_CTX.restore();
    });

    const t1 = put('没有系统，100 分努力互相内耗', 'left:0;right:0;top:92px;text-align:center;font-size:66px;font-weight:900;color:#6B7280;z-index:20;');
    const t2 = put('一旦对齐方向，合力瞬间提速 10 倍', 'left:0;right:0;top:92px;text-align:center;font-size:74px;font-weight:900;color:#111827;z-index:20;');
    showFrom(t1, { y: 20 }, { y: 0, duration: 0.5 }, 0.15);
    tl.to(t1, { opacity: 0, y: -20, duration: 0.35 }, 1.75);
    showFrom(t2, { y: 24 }, { y: 0, duration: 0.55, ease: 'power3.out' }, 2.0);

    const sub = put('ALIGNMENT > EFFORT', 'left:0;right:0;bottom:92px;text-align:center;font-family:Menlo,monospace;font-size:30px;letter-spacing:10px;color:#EF4444;font-weight:900;z-index:20;');
    showFrom(sub, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 2.4);
  },

  // GH06: /zach-3d-films 暗银金属核心 + 红色等高冲击声波（直击痛点物理穿透感）
  GH06() {
    VP.style.background = 'radial-gradient(circle at 50% 50%, #1F242D 0%, #0D0F14 68%, #050608 100%)';
    BG_FNS.push((t) => {
      BG_CTX.save();
      // Metallic 3D shaded core sphere (Canvas radial specular shading)
      const cx = 960, cy = 540, R = 370;
      const g = BG_CTX.createRadialGradient(cx - 110, cy - 120, 30, cx, cy, R);
      g.addColorStop(0, '#9CA3AF');
      g.addColorStop(0.35, '#4B5563');
      g.addColorStop(0.75, '#1F2937');
      g.addColorStop(1, '#090B10');
      BG_CTX.fillStyle = g;
      BG_CTX.beginPath(); BG_CTX.arc(cx, cy, R, 0, Math.PI * 2); BG_CTX.fill();

      // Clip expanding crimson contour shockwaves onto the 3D sphere + radiating outward!
      const impactX = 1090, impactY = 470;
      const dt = Math.max(0, t - 0.55);
      for (let i = 0; i < 14; i++) {
        const r = ((dt * 320 + i * 56) % 760);
        const alpha = Math.max(0, 1 - r / 760) * Math.min(1, dt * 3);
        BG_CTX.strokeStyle = `rgba(239,68,68,${alpha * 0.92})`;
        BG_CTX.lineWidth = Math.max(2, 9 - (r / 760) * 6);
        BG_CTX.beginPath();
        BG_CTX.ellipse(impactX, impactY, r, r * 0.86, -0.25, 0, Math.PI * 2);
        BG_CTX.stroke();
      }
      // Bright impact core
      if (dt > 0) {
        const cg = BG_CTX.createRadialGradient(impactX, impactY, 2, impactX, impactY, 64);
        cg.addColorStop(0, 'rgba(255,255,255,0.95)');
        cg.addColorStop(0.35, 'rgba(239,68,68,0.85)');
        cg.addColorStop(1, 'rgba(239,68,68,0)');
        BG_CTX.fillStyle = cg;
        BG_CTX.beginPath(); BG_CTX.arc(impactX, impactY, 64, 0, Math.PI * 2); BG_CTX.fill();
      }
      BG_CTX.restore();
    });

    const w1 = put('一针见血', 'left:0;right:0;top:410px;text-align:center;font-family:"HouDiHei",sans-serif;font-size:178px;color:#FFFFFF;letter-spacing:14px;text-shadow:0 16px 50px rgba(0,0,0,0.85);z-index:30;');
    showFrom(w1, { scale: 2.1, filter: 'blur(16px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.45, ease: 'expo.out' }, 0.6);

    const w2 = put('前 2 秒直接击穿观众最隐秘的痛点', 'left:0;right:0;top:650px;text-align:center;font-size:46px;font-weight:900;color:#FCA5A5;letter-spacing:4px;z-index:30;');
    showFrom(w2, { y: 30 }, { y: 0, duration: 0.45 }, 1.25);
  },

  // =========================================================================
  // 组 2：heygen-com/hyperframes (★95,113 · 178 条顶级发布会金奖蓝图)
  // =========================================================================

  // GH07: prompt-type-submit-generate AI 对话框实时输入 → 点击发送 → 流式生成结果卡
  GH07() {
    VP.style.background = 'linear-gradient(145deg,#F8FAFC 0%,#E2E8F0 100%)';
    // Floating Apple-grade AI Prompt Command Bar
    const bar = put(`
      <div style="display:flex;align-items:center;gap:22px;padding:24px 32px;">
        <div style="width:52px;height:52px;border-radius:16px;background:linear-gradient(135deg,#2563EB,#7C3AED);color:#FFF;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;flex-shrink:0;">✦</div>
        <div style="flex:1;font-size:40px;font-weight:700;color:#0F172A;white-space:nowrap;overflow:hidden;"><span class="typed"></span><span class="caret" style="display:inline-block;width:4px;height:42px;background:#2563EB;vertical-align:middle;margin-left:4px;"></span></div>
        <div class="sendBtn" style="padding:14px 30px;border-radius:16px;background:#0F172A;color:#FFF;font-size:28px;font-weight:900;">生成切片 ↵</div>
      </div>`,
      'left:240px;top:410px;width:1440px;background:#FFFFFF;border-radius:30px;border:2px solid rgba(15,23,42,0.08);box-shadow:0 30px 90px rgba(15,23,42,0.14);z-index:30;');

    showFrom(bar, { y: 40, scale: 0.94 }, { y: 0, scale: 1, duration: 0.45, ease: 'power3.out' }, 0.1);

    // Deterministic character-by-character typing
    const promptTxt = '把 3 小时录播切成 60 秒高留存爆款，自动配多风格动效';
    const typedEl = bar.querySelector('.typed');
    const o = { n: 0 };
    tl.to(o, {
      n: promptTxt.length, duration: 1.35, ease: 'none',
      onUpdate: () => { typedEl.textContent = promptTxt.slice(0, Math.round(o.n)); }
    }, 0.45);

    // Submit press + bar glides upward to reveal streaming AI output cards!
    tl.to(bar.querySelector('.sendBtn'), { scale: 0.9, background: '#2563EB', duration: 0.14 }, 1.9);
    tl.to(bar.querySelector('.sendBtn'), { scale: 1, duration: 0.16 }, 2.04);
    tl.to(bar, { top: 130, duration: 0.65, ease: 'power3.inOut' }, 2.15);

    // 3 Streaming Result Cards unfolding underneath
    const cards = [
      ['01 · 黄金钩子提取', '锁定 00:00 冲突金句', '前2秒留存预估 58%', '#2563EB'],
      ['02 · 跨端动效匹配', '自动调用瑞士黑黄 + 科幻数据卡', '零人工手调关键帧', '#7C3AED'],
      ['03 · 门禁质检交付', 'JS 0 报错 · 安全区 100% 合规', '直接导出 MP4 + 封面', '#059669']
    ];
    cards.forEach(([h, m, b, col], i) => {
      const c = put(`
        <div style="font-size:26px;font-weight:900;color:${col};letter-spacing:1px;">${h}</div>
        <div style="font-size:40px;font-weight:900;color:#0F172A;margin-top:20px;line-height:1.25;">${m}</div>
        <div style="margin-top:34px;padding:12px 18px;border-radius:12px;background:#F1F5F9;font-size:26px;font-weight:700;color:#334155;">✓ ${b}</div>`,
        `left:${240 + i * 490}px;top:330px;width:460px;height:390px;padding:40px;background:#FFFFFF;border-radius:28px;border:2px solid rgba(15,23,42,0.06);box-shadow:0 24px 60px rgba(15,23,42,0.09);z-index:25;`);
      showFrom(c, { y: 70, scale: 0.92 }, { y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.4)' }, 2.45 + i * 0.22);
    });
  },

  // GH08: agent-progress-theater AI 特工后台自动化逐项执行打勾剧场
  GH08() {
    VP.style.background = '#0B0E14';
    const term = put(`
      <div style="display:flex;align-items:center;justify-content:space-between;padding:22px 34px;background:#151B26;border-bottom:1px solid rgba(255,255,255,0.08);">
        <div style="display:flex;gap:12px;"><span style="width:18px;height:18px;border-radius:50%;background:#EF4444;"></span><span style="width:18px;height:18px;border-radius:50%;background:#F59E0B;"></span><span style="width:18px;height:18px;border-radius:50%;background:#10B981;"></span></div>
        <div style="font-family:Menlo,monospace;font-size:26px;color:#94A3B8;">AGENT PIPELINE · XIAOYUAN STUDIO v4</div>
        <div class="stat" style="padding:6px 18px;border-radius:999px;background:rgba(59,130,246,0.2);color:#60A5FA;font-family:Menlo,monospace;font-size:22px;font-weight:900;">RUNNING...</div>
      </div>
      <div class="rows" style="padding:40px 48px;display:flex;flex-direction:column;gap:26px;"></div>`,
      'left:250px;top:120px;width:1420px;height:790px;background:#0F141E;border-radius:28px;border:2px solid rgba(255,255,255,0.1);box-shadow:0 36px 110px rgba(0,0,0,0.75);overflow:hidden;z-index:20;');
    showFrom(term, { y: 50, scale: 0.95 }, { y: 0, scale: 1, duration: 0.45 }, 0.1);

    const tasks = [
      ['转录原声并切掉 21 秒开场废话', 'SAVED 21.4s'],
      ['识别 3 个情绪爆点并匹配多风格 B-Roll', '3 SCENES'],
      ['渲染 1080×1920 竖屏安全区并校验零遮挡', 'QA PASSED'],
      ['生成 3:4 真人高对比封面 + 发布文案包', 'READY']
    ];
    const rowsEl = term.querySelector('.rows');
    tasks.forEach(([txt, tag], i) => {
      const r = document.createElement('div');
      r.style.cssText = 'display:flex;align-items:center;gap:24px;padding:24px 30px;border-radius:18px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);';
      r.innerHTML = `
        <div class="ico" style="width:48px;height:48px;border-radius:50%;border:4px solid #3B82F6;color:#60A5FA;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;flex-shrink:0;">•</div>
        <div style="flex:1;font-size:38px;font-weight:800;color:#E2E8F0;">${txt}</div>
        <div class="badge" style="padding:8px 20px;border-radius:10px;background:rgba(16,185,129,0.16);color:#34D399;font-family:Menlo,monospace;font-size:24px;font-weight:900;opacity:0;">${tag}</div>`;
      rowsEl.appendChild(r);
      showFrom(r, { x: -40 }, { x: 0, duration: 0.35 }, 0.4 + i * 0.48);
      const tDone = 0.72 + i * 0.48;
      tl.to(r, { backgroundColor: 'rgba(16,185,129,0.09)', borderColor: 'rgba(16,185,129,0.38)', duration: 0.25 }, tDone);
      tl.to(r.querySelector('.ico'), { backgroundColor: '#10B981', borderColor: '#10B981', color: '#052E16', duration: 0.2, onStart: () => { r.querySelector('.ico').textContent = '✓'; } }, tDone);
      tl.to(r.querySelector('.badge'), { opacity: 1, scale: 1, duration: 0.25 }, tDone);
    });

    tl.to(term.querySelector('.stat'), { backgroundColor: 'rgba(16,185,129,0.22)', color: '#34D399', duration: 0.25, onStart: () => { term.querySelector('.stat').textContent = 'ALL 4 DONE ✓'; } }, 2.45);
    const toast = put('✓ 成片已交付 · 全程耗时 38 秒', 'left:620px;bottom:68px;width:680px;text-align:center;padding:20px 36px;border-radius:999px;background:#10B981;color:#052E16;font-size:40px;font-weight:900;box-shadow:0 16px 50px rgba(16,185,129,0.45);z-index:40;');
    showFrom(toast, { y: 40, scale: 0.85 }, { y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 2.65);
  },

  // GH09: spatial-pan-stations 超大无限画布一镜到底虚拟摄影机穿梭站点
  GH09() {
    VP.style.background = '#F8FAFC';
    // Giant 3800px wide spatial canvas with 3 stations connected by bold curved tracks!
    const canvas = put(`
      <div style="position:absolute;inset:0;background-image:radial-gradient(#CBD5E1 2.5px,transparent 2.5px);background-size:48px 48px;"></div>
      <svg width="4200" height="1080" style="position:absolute;inset:0;">
        <path class="trk" d="M 650 540 C 1020 540, 1180 340, 1650 380 C 2150 420, 2320 680, 2850 540" fill="none" stroke="#0F172A" stroke-width="10" stroke-dasharray="22 14"/>
      </svg>
      <!-- Station 1 -->
      <div style="position:absolute;left:260px;top:310px;width:640px;padding:48px;background:#FFFFFF;border:5px solid #0F172A;border-radius:32px;box-shadow:18px 18px 0 #0F172A;">
        <div style="font-family:Menlo,monospace;font-size:28px;color:#2563EB;font-weight:900;">STATION 01</div>
        <div style="font-size:66px;font-weight:900;color:#0F172A;margin-top:12px;">3 小时原声素材</div>
        <div style="font-size:32px;color:#475569;margin-top:14px;">无需重新摆拍，直接扔进工厂</div>
      </div>
      <!-- Station 2 -->
      <div style="position:absolute;left:1340px;top:170px;width:680px;padding:48px;background:#FEF08A;border:5px solid #0F172A;border-radius:32px;box-shadow:18px 18px 0 #0F172A;">
        <div style="font-family:Menlo,monospace;font-size:28px;color:#0F172A;font-weight:900;">STATION 02</div>
        <div style="font-size:66px;font-weight:900;color:#0F172A;margin-top:12px;">60 秒短刀精剪</div>
        <div style="font-size:32px;color:#1E293B;margin-top:14px;">0 秒直出爆点 + 多风格视觉打断</div>
      </div>
      <!-- Station 3 -->
      <div style="position:absolute;left:2480px;top:310px;width:720px;padding:48px;background:#0F172A;border:5px solid #0F172A;border-radius:32px;box-shadow:18px 18px 0 #2563EB;">
        <div style="font-family:Menlo,monospace;font-size:28px;color:#38BDF8;font-weight:900;">STATION 03 · PAYOFF</div>
        <div style="font-size:70px;font-weight:900;color:#FFFFFF;margin-top:12px;">跨平台自动破池</div>
        <div style="font-size:34px;color:#94A3B8;margin-top:14px;">视频号 / 小红书 / 抖音同步放量</div>
      </div>`,
      'left:0;top:0;width:4200px;height:1080px;transform-origin:0 0;z-index:15;');

    // One-take virtual camera gliding Station 1 -> Station 2 -> Station 3!
    tl.set(canvas, { x: 380, y: 0, scale: 1.02 }, 0);
    tl.to(canvas, { x: -720, y: 120, scale: 1.0, duration: 1.05, ease: 'power3.inOut' }, 0.85);
    tl.to(canvas, { x: -1880, y: 0, scale: 1.0, duration: 1.15, ease: 'power3.inOut' }, 2.05);
  },

  // GH10: panel-edit-live-sync 左侧参数滑块实时驱动右侧数据图表突变（控制台联动）
  GH10() {
    VP.style.background = '#0F1117';
    // Left Inspector Panel
    const left = put(`
      <div style="font-family:Menlo,monospace;font-size:24px;color:#64748B;letter-spacing:3px;margin-bottom:36px;">INSPECTOR // LIVE EDIT</div>
      <div style="margin-bottom:48px;">
        <div style="display:flex;justify-content:space-between;font-size:32px;font-weight:800;color:#E2E8F0;margin-bottom:18px;"><span>开场废话时长</span><span class="v1" style="color:#F43F5E;font-family:Menlo,monospace;">21.0s</span></div>
        <div style="height:18px;border-radius:999px;background:#1E293B;position:relative;"><div class="f1" style="height:100%;width:85%;border-radius:999px;background:#F43F5E;"></div><div class="k1" style="position:absolute;top:-11px;left:85%;width:40px;height:40px;margin-left:-20px;border-radius:50%;background:#FFF;box-shadow:0 4px 16px rgba(0,0,0,0.6);"></div></div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;font-size:32px;font-weight:800;color:#E2E8F0;margin-bottom:18px;"><span>视觉节奏密度</span><span class="v2" style="color:#38BDF8;font-family:Menlo,monospace;">1.0×</span></div>
        <div style="height:18px;border-radius:999px;background:#1E293B;position:relative;"><div class="f2" style="height:100%;width:22%;border-radius:999px;background:#38BDF8;"></div><div class="k2" style="position:absolute;top:-11px;left:22%;width:40px;height:40px;margin-left:-20px;border-radius:50%;background:#FFF;box-shadow:0 4px 16px rgba(0,0,0,0.6);"></div></div>
      </div>`,
      'left:90px;top:160px;width:640px;height:760px;padding:52px;background:#161A24;border-radius:30px;border:2px solid rgba(255,255,255,0.09);z-index:20;');

    // Right Coupled Live Chart Surface
    const right = put(`
      <div style="font-family:Menlo,monospace;font-size:24px;color:#64748B;letter-spacing:3px;">LIVE OUTPUT // REAL-TIME SYNC</div>
      <div style="display:flex;align-items:baseline;gap:20px;margin-top:26px;">
        <span style="font-size:34px;color:#94A3B8;font-weight:700;">完播率预测</span>
        <span class="rate" style="font-size:138px;font-weight:900;color:#F43F5E;line-height:1;">1.2%</span>
      </div>
      <div style="display:flex;align-items:flex-end;gap:34px;height:360px;margin-top:52px;padding:0 24px;border-bottom:3px solid rgba(255,255,255,0.12);">
        <div class="b0" style="flex:1;height:18%;background:#334155;border-radius:14px 14px 0 0;"></div>
        <div class="b1" style="flex:1;height:14%;background:#334155;border-radius:14px 14px 0 0;"></div>
        <div class="b2" style="flex:1;height:12%;background:#334155;border-radius:14px 14px 0 0;"></div>
        <div class="b3" style="flex:1;height:10%;background:#F43F5E;border-radius:14px 14px 0 0;"></div>
      </div>`,
      'left:770px;top:160px;width:1060px;height:760px;padding:52px;background:#161A24;border-radius:30px;border:2px solid rgba(255,255,255,0.09);z-index:20;');

    // Scrub slider 1 (21s -> 0s) & slider 2 (1.0x -> 3.0x) while live chart surges simultaneously!
    const st = { waste: 21.0, pace: 1.0, rate: 1.2 };
    const v1 = left.querySelector('.v1'), v2 = left.querySelector('.v2'), rateEl = right.querySelector('.rate');
    tl.to(left.querySelector('.f1'), { width: '0%', duration: 1.05, ease: 'power2.inOut' }, 0.55);
    tl.to(left.querySelector('.k1'), { left: '0%', duration: 1.05, ease: 'power2.inOut' }, 0.55);
    tl.to(st, { waste: 0, rate: 18.6, duration: 1.05, ease: 'power2.inOut', onUpdate: () => { v1.textContent = st.waste.toFixed(1) + 's'; rateEl.textContent = st.rate.toFixed(1) + '%'; } }, 0.55);

    tl.to(left.querySelector('.f2'), { width: '92%', duration: 1.05, ease: 'power2.inOut' }, 1.75);
    tl.to(left.querySelector('.k2'), { left: '92%', duration: 1.05, ease: 'power2.inOut' }, 1.75);
    tl.to(st, { pace: 3.0, rate: 42.8, duration: 1.05, ease: 'power2.inOut', onUpdate: () => { v2.textContent = st.pace.toFixed(1) + '×'; rateEl.textContent = st.rate.toFixed(1) + '%'; } }, 1.75);

    tl.to(rateEl, { color: '#34D399', duration: 0.5 }, 1.9);
    tl.to(right.querySelector('.b0'), { height: '42%', backgroundColor: '#38BDF8', duration: 1.0 }, 0.6);
    tl.to(right.querySelector('.b1'), { height: '58%', backgroundColor: '#38BDF8', duration: 1.0 }, 0.8);
    tl.to(right.querySelector('.b2'), { height: '76%', backgroundColor: '#10B981', duration: 1.0 }, 1.75);
    tl.to(right.querySelector('.b3'), { height: '96%', backgroundColor: '#34D399', duration: 1.0 }, 1.85);
  },

  // =========================================================================
  // 组 3：iart-ai/motion-skills (★2,573) & greensock/gsap-skills (★19,478)
  // =========================================================================

  // GH11: kinetic-typography 零发光商业大片级遮罩上推 + SVG 弧形路径流动字 + 瞬间黑白反色
  GH11() {
    VP.style.background = '#FFFFFF';
    // Curved SVG running ticker tape across top
    const curve = put(`
      <svg width="1920" height="280" viewBox="0 0 1920 280">
        <path id="ktCurve" d="M -120 210 Q 960 20 2040 210" fill="none"/>
        <text font-family="Menlo,monospace" font-size="30" font-weight="900" letter-spacing="8" fill="#94A3B8">
          <textPath class="tp" href="#ktCurve" startOffset="0%">KINETIC TYPOGRAPHY · ZERO CLICHÉ · HIGH CONTRAST · XIAOYUAN STUDIO · KINETIC TYPOGRAPHY · </textPath>
        </text>
      </svg>`, 'left:0;top:40px;z-index:15;');
    tl.fromTo(curve.querySelector('.tp'), { attr: { startOffset: '0%' } }, { attr: { startOffset: '-24%' }, duration: 5.0, ease: 'none' }, 0);

    // Three crisp baseline-masked headlines (overflow:hidden + translateY(115%) -> 0)
    const lines = [
      ['好内容不靠特效堆砌', '#09090B'],
      ['靠的是每一秒', '#09090B'],
      ['精准的视觉呼吸', '#FF3B00']
    ];
    const wraps = lines.map(([txt, col], i) => {
      const w = put(`<div class="in" style="font-family:'HouDiHei',sans-serif;font-size:150px;line-height:1.12;color:${col};transform:translateY(115%);">${txt}</div>`,
        `left:120px;right:120px;top:${295 + i * 175}px;overflow:hidden;text-align:center;z-index:25;`);
      tl.to(w.querySelector('.in'), { y: '0%', duration: 0.62, ease: 'expo.out' }, 0.25 + i * 0.14);
      return w;
    });

    // Dramatic instant monochrome inversion beat at t=2.05s (pure editorial swagger!)
    const inv = put('', 'inset:0;background:#09090B;z-index:5;clip-path:inset(0 100% 0 0);');
    tl.to(inv, { clipPath: 'inset(0 0% 0 0)', duration: 0.45, ease: 'expo.inOut' }, 2.05);
    tl.to(wraps[0].querySelector('.in'), { color: '#FFFFFF', duration: 0.25 }, 2.2);
    tl.to(wraps[1].querySelector('.in'), { color: '#FFFFFF', duration: 0.25 }, 2.2);
    tl.to(wraps[2].querySelector('.in'), { color: '#D9FF00', scale: 1.07, duration: 0.35, ease: 'back.out(1.8)' }, 2.22);
  },

  // GH12: greensock-morph SVG 几何形态物理变形 + 弹性高对比色卡扇形展开
  GH12() {
    VP.style.background = '#111318';
    // Canvas deterministic SVG-like polygon morphing: jagged chaotic star -> sleek crisp target ring!
    BG_FNS.push((t) => {
      BG_CTX.save();
      const cx = 480, cy = 540, pts = 24;
      const m = Math.max(0, Math.min(1, (t - 0.55) / 1.15));
      const e = 1 - Math.pow(1 - m, 4);
      BG_CTX.translate(cx, cy);
      BG_CTX.rotate(t * 0.45);
      BG_CTX.beginPath();
      for (let i = 0; i <= pts; i++) {
        const a = (i / pts) * Math.PI * 2;
        const jagged = (i % 2 === 0 ? 290 : 120);
        const smooth = 230;
        const r = jagged + (smooth - jagged) * e;
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        if (i === 0) BG_CTX.moveTo(x, y); else BG_CTX.lineTo(x, y);
      }
      BG_CTX.closePath();
      BG_CTX.fillStyle = `rgba(${Math.round(244 - 228 * e)},${Math.round(63 + 122 * e)},${Math.round(94 + 35 * e)},0.22)`;
      BG_CTX.strokeStyle = e > 0.6 ? '#34D399' : '#F43F5E';
      BG_CTX.lineWidth = 8;
      BG_CTX.fill();
      BG_CTX.stroke();

      // Inner crosshair locking on as shape becomes circular
      if (e > 0.5) {
        BG_CTX.globalAlpha = (e - 0.5) * 2;
        BG_CTX.strokeStyle = '#FFFFFF';
        BG_CTX.lineWidth = 3;
        BG_CTX.beginPath();
        BG_CTX.arc(0, 0, 88, 0, Math.PI * 2);
        BG_CTX.moveTo(-120, 0); BG_CTX.lineTo(120, 0);
        BG_CTX.moveTo(0, -120); BG_CTX.lineTo(0, 120);
        BG_CTX.stroke();
      }
      BG_CTX.restore();
    });

    const leftLbl = put('从混乱试错 → 精准命中', 'left:150px;top:855px;width:660px;text-align:center;font-size:44px;font-weight:900;color:#E2E8F0;z-index:25;');
    showFrom(leftLbl, { y: 20 }, { y: 0, duration: 0.5 }, 1.2);

    // 4 GSAP Elastic Physics Deck Cards fanning out crisply on the right!
    const deck = [
      ['01 / HOOK', '0 秒直出反差', '#D9FF00', '#09090B'],
      ['02 / PROOF', '真实数据钉死信任', '#38BDF8', '#09090B'],
      ['03 / CRAFT', '多风格代码动效', '#F472B6', '#09090B'],
      ['04 / SCALE', '三端 AI 批量生产', '#FFFFFF', '#09090B']
    ];
    deck.forEach(([k, v, bg, fg], i) => {
      const card = put(`
        <div style="font-family:Menlo,monospace;font-size:24px;font-weight:900;opacity:0.7;">${k}</div>
        <div style="font-size:58px;font-weight:900;margin-top:8px;">${v}</div>`,
        `left:910px;top:${145 + i * 205}px;width:890px;padding:30px 44px;border-radius:24px;background:${bg};color:${fg};box-shadow:0 20px 50px rgba(0,0,0,0.45);z-index:${20 + i};`);
      showFrom(card, { x: 420, rotation: 8, scale: 0.82 }, { x: 0, rotation: 0, scale: 1, duration: 0.85, ease: 'elastic.out(0.85, 0.55)' }, 0.95 + i * 0.24);
    });
  }
});
