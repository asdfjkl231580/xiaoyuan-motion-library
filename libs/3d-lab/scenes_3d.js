// 小源真 3D 立体实验场 · Three.js 浅色摄影棚工业美学 3 大王炸样板
// 核心法则：浅色统一光影 + PCFSoftShadowMap 真实软阴影 + 物理实体化数据 + 3D 摄像机空间穿梭 + 确定性时间驱动
window.SCENES_3D = {};

(function () {
  // Deterministic seeded RNG
  function makeRng(seed) {
    let s = seed;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (x) => 1 - Math.pow(1 - clamp01(x), 3);
  const easeInOutCubic = (x) => {
    const t = clamp01(x);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  const easeOutBack = (x) => {
    const t = clamp01(x);
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  // High-DPI Crisp Canvas Texture helper for Chinese typography on 3D physical objects
  function makeCardTex(w, h, drawFn) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }

  // Shared bright industrial studio lighting & clean white/orange palette
  const PAL = {
    bg: 0xECEFF3,
    wall: 0xF7F9FC,
    floor: 0xE6EAEF,
    orange: 0xF97316,
    orangeDark: 0xEA580C,
    amber: 0xF59E0B,
    charcoal: 0x1E293B,
    slate: 0x475569,
    metal: 0xCBD5E1,
    green: 0x10B981
  };

  function setupStudioLights(scene, shadowExtent = 26) {
    scene.background = new THREE.Color(PAL.bg);
    scene.fog = new THREE.Fog(PAL.bg, 38, 105);

    const hemi = new THREE.HemisphereLight(0xFFFFFF, 0xBCC7D6, 0.72);
    hemi.position.set(0, 30, 0);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xFFF8EC, 1.28);
    sun.position.set(14, 26, 16);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 85;
    sun.shadow.camera.left = -shadowExtent;
    sun.shadow.camera.right = shadowExtent;
    sun.shadow.camera.top = shadowExtent;
    sun.shadow.camera.bottom = -shadowExtent;
    sun.shadow.bias = -0.0004;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0xCFE0F8, 0.38);
    rim.position.set(-16, 12, -14);
    scene.add(rim);
    return { sun };
  }

  // =========================================================================
  // 样板 1 (T3D_1): 3D 浅色工业展厅走廊一镜到底穿梭（对标黄叔 031.5s & 060.2s）
  // =========================================================================
  window.SCENES_3D.T3D_1 = function () {
    const scene = new THREE.Scene();
    setupStudioLights(scene, 34);
    const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 120);

    // Reflective-feel light concrete floor with dual orange factory corridor lines
    const floorTex = makeCardTex(1024, 1024, (ctx, w, h) => {
      ctx.fillStyle = '#E8EDF2';
      ctx.fillRect(0, 0, w, h);
      // Subtle floor tile grid
      ctx.strokeStyle = 'rgba(148,163,184,0.22)';
      ctx.lineWidth = 3;
      for (let i = 0; i <= 8; i++) {
        ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(w, i * 128); ctx.stroke();
      }
      // Dual safety orange corridor guide lines!
      ctx.fillStyle = '#F97316';
      ctx.fillRect(320, 0, 14, h);
      ctx.fillRect(690, 0, 14, h);
    });
    floorTex.wrapS = THREE.RepeatWrapping;
    floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(2, 12);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 95),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.25, metalness: 0.08 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -24);
    floor.receiveShadow = true;
    scene.add(floor);

    // Architectural corridor walls + pillars + overhead steel trusses + pendant lights!
    const wallMat = new THREE.MeshStandardMaterial({ color: PAL.wall, roughness: 0.85 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94A3B8, roughness: 0.45, metalness: 0.5 });
    const darkMat = new THREE.MeshStandardMaterial({ color: PAL.charcoal, roughness: 0.4, metalness: 0.3 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: PAL.orange, roughness: 0.32, metalness: 0.1 });
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xFFFDF5 });

    // Side walls
    [-11.5, 11.5].forEach((wx) => {
      const wMesh = new THREE.Mesh(new THREE.BoxGeometry(0.6, 11, 95), wallMat);
      wMesh.position.set(wx, 5.5, -24);
      wMesh.receiveShadow = true;
      scene.add(wMesh);
    });
    // Ceiling
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(24, 95), wallMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, 10.5, -24);
    scene.add(ceil);

    // Repeating architectural bays along Z (-56 to +12)
    for (let z = 10; z >= -54; z -= 6.5) {
      // Side pillars + tall factory windows
      [-10.8, 10.8].forEach((px) => {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.9, 10.5, 0.9), wallMat);
        pil.position.set(px, 5.25, z);
        pil.castShadow = true; pil.receiveShadow = true;
        scene.add(pil);

        const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.4, 3.8), darkMat);
        winFrame.position.set(px > 0 ? 11.1 : -11.1, 6.2, z - 3.25);
        scene.add(winFrame);
        const glass = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.0, 3.4), new THREE.MeshBasicMaterial({ color: 0xF1F7FF }));
        glass.position.set(px > 0 ? 11.08 : -11.08, 6.2, z - 3.25);
        scene.add(glass);
      });
      // Overhead steel beam + pendant lamps
      const beam = new THREE.Mesh(new THREE.BoxGeometry(22, 0.45, 0.45), steelMat);
      beam.position.set(0, 9.6, z);
      scene.add(beam);
      [-4.2, 4.2].forEach((lx) => {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.3, 8), darkMat);
        rod.position.set(lx, 8.9, z);
        scene.add(rod);
        const shade = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.4, 16), darkMat);
        shade.position.set(lx, 8.2, z);
        scene.add(shade);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), lampMat);
        bulb.position.set(lx, 8.02, z);
        scene.add(bulb);
      });
    }

    // 6 Physical 3D Exhibition Boards staggered left & right down the corridor!
    const boards = [
      { z: 0,   side: -1, no: '01', title: '0.0秒爆点钩子', sub: '截停前2秒划走 · 留存破55%', accent: '#F97316', dark: false },
      { z: -7,  side:  1, no: '02', title: '60秒短刀精剪', sub: '砍掉70%铺垫废话 · 播放×2.5', accent: '#1E293B', dark: true  },
      { z: -14, side: -1, no: '03', title: '32招多风格母库', sub: '深色科幻 × 瑞士黑黄 × Dan Koe', accent: '#F97316', dark: false },
      { z: -21, side:  1, no: '04', title: '浅色真3D实体化', sub: '用投影与空间感彻底告别PPT', accent: '#2563EB', dark: false },
      { z: -28, side: -1, no: '05', title: '9:16平台安全区', sub: '避开顶120 / 底320 / 右120红线', accent: '#10B981', dark: true  },
      { z: -35, side:  1, no: '06', title: '三端AI协同工厂', sub: 'Claude · Codex · Antigravity', accent: '#F97316', dark: false }
    ];

    boards.forEach((b) => {
      const grp = new THREE.Group();
      grp.position.set(b.side * 4.45, 0, b.z);
      grp.rotation.y = -b.side * 0.24; // Angled slightly toward camera for strong 3D depth!

      // Solid thick orange pedestal + metal leg
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 0.7), orangeMat);
      base.position.set(0, 0.75, 0);
      base.castShadow = true; base.receiveShadow = true;
      grp.add(base);

      // Thick 3D board body with beveled-feel dark frame + crisp front canvas texture
      const tex = makeCardTex(900, 560, (ctx, w, h) => {
        ctx.fillStyle = b.dark ? '#111827' : '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        // Orange top/left accent bar
        ctx.fillStyle = b.accent;
        ctx.fillRect(0, 0, 26, h);
        // Step badge
        ctx.fillStyle = b.accent;
        ctx.font = '900 72px Menlo, monospace';
        ctx.fillText(b.no, 72, 130);
        // Divider
        ctx.fillStyle = b.dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.1)';
        ctx.fillRect(72, 165, w - 130, 4);
        // Main Title
        ctx.fillStyle = b.dark ? '#FFFFFF' : '#0F172A';
        ctx.font = '900 84px AliHealth, PingFang SC, sans-serif';
        ctx.fillText(b.title, 72, 295);
        // Sub note
        ctx.fillStyle = b.dark ? '#94A3B8' : '#475569';
        ctx.font = '700 40px PingFang SC, sans-serif';
        ctx.fillText(b.sub, 72, 390);
        // Bottom tag
        ctx.fillStyle = b.dark ? 'rgba(255,255,255,0.08)' : '#F1F5F9';
        ctx.fillRect(72, 445, 340, 62);
        ctx.fillStyle = b.dark ? '#E2E8F0' : '#334155';
        ctx.font = '800 30px Menlo, monospace';
        ctx.fillText('LINE // ACTIVE', 98, 487);
      });

      const mats = [
        orangeMat, orangeMat, orangeMat, orangeMat,
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35 }),
        darkMat
      ];
      const panel = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.5, 0.28), mats);
      panel.position.set(0, 3.25, 0);
      panel.castShadow = true; panel.receiveShadow = true;
      grp.add(panel);

      // Subtle floor reflection duplicate underneath (faking polished concrete bounce!)
      const refl = new THREE.Mesh(
        new THREE.PlaneGeometry(5.6, 3.5),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.14, depthWrite: false })
      );
      refl.scale.y = -1;
      refl.position.set(0, -1.75, 0.15);
      grp.add(refl);

      scene.add(grp);
    });

    // Hero Destination Monument Wall at z = -47!
    const heroTex = makeCardTex(1400, 760, (ctx, w, h) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#F97316';
      ctx.fillRect(0, 0, w, 28);
      ctx.fillStyle = '#F97316';
      ctx.font = '900 46px Menlo, monospace';
      ctx.fillText('XIAOYUAN SLICE FACTORY · v4.0', 95, 130);
      ctx.fillStyle = '#0F172A';
      ctx.font = '900 132px HouDiHei, AliHealth, sans-serif';
      ctx.fillText('真 3D 立体产线', 90, 320);
      ctx.fillStyle = '#EA580C';
      ctx.font = '900 96px AliHealth, sans-serif';
      ctx.fillText('告别平面 PPT · 视觉直接升维', 95, 470);
      // 3 clean metric boxes at bottom
      const pills = [['32 招', '多风格母库'], ['× 2.5 倍', '短刀播放增幅'], ['100%', '代码直出可控']];
      pills.forEach(([big, sm], idx) => {
        const px = 95 + idx * 410;
        ctx.fillStyle = '#F1F5F9';
        ctx.fillRect(px, 535, 370, 155);
        ctx.fillStyle = '#0F172A';
        ctx.font = '900 62px AliHealth, sans-serif';
        ctx.fillText(big, px + 30, 615);
        ctx.fillStyle = '#64748B';
        ctx.font = '700 32px PingFang SC, sans-serif';
        ctx.fillText(sm, px + 30, 665);
      });
    });

    const heroWall = new THREE.Mesh(
      new THREE.BoxGeometry(13.2, 7.2, 0.7),
      [orangeMat, orangeMat, orangeMat, orangeMat, new THREE.MeshStandardMaterial({ map: heroTex, roughness: 0.3 }), darkMat]
    );
    heroWall.position.set(0, 4.1, -46.5);
    heroWall.castShadow = true; heroWall.receiveShadow = true;
    scene.add(heroWall);

    // Dark plinth under hero wall
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.6, 2.2), darkMat);
    plinth.position.set(0, 0.3, -46.5);
    plinth.castShadow = true; plinth.receiveShadow = true;
    scene.add(plinth);

    return {
      scene, camera,
      update(t) {
        // Smooth camera flight down the corridor (z: +11.5 -> -31.8) with gentle cinematic sway!
        const p = easeInOutCubic(t / 5.4);
        const cz = 11.5 - p * 43.3;
        const cx = Math.sin(p * Math.PI * 3.0) * 1.15 * (1 - p * 0.85);
        const cy = 3.25 + Math.sin(p * Math.PI) * 0.55;
        camera.position.set(cx, cy, cz);
        camera.lookAt(cx * 0.35, 3.6, cz - 14);
      },
      getCaption(t) {
        if (t < 2.2) return '真 3D 工业展厅走廊 · 镜头穿过实体立牌产生真实多平面视差';
        if (t < 4.5) return '浅色摄影棚光影 + 真实投影 + 地板倒影，彻底消灭平面 PPT 感';
        return '小源切片工厂 v4 · 真 3D 代码渲染直出，100% 确定性可控';
      }
    };
  };

  // =========================================================================
  // 样板 2 (T3D_2): 3D 实体硬币柱阵数据森林（对标黄叔 117.6s 的 635 版本硬币堆）
  // =========================================================================
  window.SCENES_3D.T3D_2 = function () {
    const scene = new THREE.Scene();
    setupStudioLights(scene, 24);
    const camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.1, 100);
    const rnd = makeRng(20261203);

    // Light polished factory floor + back windowed industrial wall
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({ color: 0xE8ECEF, roughness: 0.32, metalness: 0.06 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xF4F7FA, roughness: 0.9 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(60, 22, 1), wallMat);
    backWall.position.set(0, 11, -18);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Industrial back wall window grid for deep background scale
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.5 });
    const glassMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
    for (let i = -5; i <= 5; i++) {
      const wf = new THREE.Mesh(new THREE.BoxGeometry(3.4, 5.2, 0.2), frameMat);
      wf.position.set(i * 4.4, 11.5, -17.4);
      scene.add(wf);
      const gl = new THREE.Mesh(new THREE.BoxGeometry(3.0, 4.8, 0.24), glassMat);
      gl.position.set(i * 4.4, 11.5, -17.38);
      scene.add(gl);
    }

    // Build 48 stacks totaling ~420 thick 3D two-tone vivid industrial orange/charcoal coins!
    const coinGeo = new THREE.CylinderGeometry(0.72, 0.72, 0.26, 28);
    const orangeTopMat = new THREE.MeshStandardMaterial({ color: 0xEA580C, roughness: 0.36, metalness: 0.06 });
    const darkSideMat  = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.48, metalness: 0.35 });
    const goldTopMat   = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.28, metalness: 0.12 });
    const coinMats = [darkSideMat, orangeTopMat, darkSideMat];
    const heroCoinMats = [darkSideMat, goldTopMat, darkSideMat];

    const stacks = [];
    // 8 x 6 grid of coin stacks with organic jitter, 3 hero towers rising dramatically!
    for (let gx = -4; gx <= 4; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        const isHero = (gx === 1 && gz === 0) || (gx === 2 && gz === -1) || (gx === -1 && gz === -1);
        const count = isHero
          ? (gx === 1 && gz === 0 ? 28 : 19)
          : Math.floor(2 + rnd() * 7);
        const x = gx * 2.1 + (rnd() - 0.5) * 0.42;
        const z = gz * 2.1 + (rnd() - 0.5) * 0.42;
        const delay = isHero ? 0.85 + Math.abs(gx) * 0.15 : rnd() * 1.1;
        const coins = [];
        for (let k = 0; k < count; k++) {
          const m = new THREE.Mesh(coinGeo, isHero ? heroCoinMats : coinMats);
          m.castShadow = true;
          m.receiveShadow = true;
          const targetY = 0.13 + k * 0.255;
          m.position.set(x + (rnd() - 0.5) * 0.04, targetY, z + (rnd() - 0.5) * 0.04);
          scene.add(m);
          coins.push({ mesh: m, targetY, k });
        }
        stacks.push({ x, z, count, delay, isHero, coins });
      }
    }

    // Floating 3D Architectural Stat Signboard hovering with shadow above the coin forest!
    const signTex = makeCardTex(1200, 340, (ctx, w, h) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#F97316';
      ctx.fillRect(0, 0, 22, h);
      ctx.fillStyle = '#EA580C';
      ctx.font = '900 96px AliHealth, sans-serif';
      ctx.fillText('18,420 播放 · 破池爆发', 64, 155);
      ctx.fillStyle = '#334155';
      ctx.font = '800 44px PingFang SC, sans-serif';
      ctx.fillText('3D 实体硬币柱阵 · 每一枚都是真实迭代复利', 66, 255);
    });
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(11.4, 3.2, 0.36),
      [orangeTopMat, orangeTopMat, orangeTopMat, orangeTopMat, new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.3 }), darkSideMat]
    );
    signBoard.position.set(0, 10.6, -4.2);
    signBoard.castShadow = true;
    scene.add(signBoard);

    return {
      scene, camera,
      update(t) {
        // Animate coins dropping & stacking crisply one by one!
        for (const st of stacks) {
          for (const c of st.coins) {
            const ct = t - (st.delay + c.k * 0.055);
            if (ct <= 0) {
              c.mesh.visible = false;
            } else {
              c.mesh.visible = true;
              const p = easeOutCubic(ct / 0.28);
              c.mesh.position.y = c.targetY + (1 - p) * 6.5;
              const sc = 0.6 + 0.4 * easeOutBack(Math.min(1, ct / 0.25));
              c.mesh.scale.set(sc, 1, sc);
            }
          }
        }

        // Signboard glides down cleanly after hero towers peak
        const sp = easeOutBack(clamp01((t - 2.3) / 0.75));
        signBoard.visible = t > 2.3;
        signBoard.position.y = 13.5 - sp * 2.9;
        signBoard.scale.setScalar(Math.max(0.01, sp));

        // Dramatic 3D camera sweep: low angle rising into a sweeping architectural orbit!
        const cp = easeInOutCubic(t / 5.5);
        const angle = -0.35 + cp * 0.68;
        const rad = 16.5 + cp * 4.5;
        camera.position.set(Math.sin(angle) * rad, 3.2 + cp * 6.8, Math.cos(angle) * rad);
        camera.lookAt(0.6, 3.6 + cp * 1.4, -1.0);
      },
      getCaption(t) {
        if (t < 2.2) return '3D 实体硬币物理堆叠 · 每一枚都带独立接触阴影与高光厚度';
        return '对比旧版长片：高密短刀 + 持续复利迭代，直接拉出 10 倍断层高度';
      }
    };
  };

  // =========================================================================
  // 样板 3 (T3D_3): 3D 自动化流水线传送带 + 机械臂 + AI 质检龙门架（对标黄叔 069.8s & 098.5s）
  // =========================================================================
  window.SCENES_3D.T3D_3 = function () {
    const scene = new THREE.Scene();
    setupStudioLights(scene, 28);
    const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 100);

    // Clean bright industrial floor & factory backdrop
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({ color: 0xE7ECF0, roughness: 0.3, metalness: 0.05 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xF5F8FA, roughness: 0.88 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.4, metalness: 0.45 });
    const beltMat = new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.65, metalness: 0.2 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.28, metalness: 0.15 });
    const amberMat = new THREE.MeshStandardMaterial({ color: 0xF59E0B, roughness: 0.3 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94A3B8, roughness: 0.35, metalness: 0.6 });
    const boxMat = new THREE.MeshStandardMaterial({ color: 0xD97706, roughness: 0.65 });

    // Back wall + tall factory windows
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(70, 20, 1), wallMat);
    backWall.position.set(0, 10, -14);
    backWall.receiveShadow = true;
    scene.add(backWall);
    for (let i = -5; i <= 5; i++) {
      const wf = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4.8, 0.2), steelMat);
      wf.position.set(i * 4.6, 10.2, -13.4);
      scene.add(wf);
      const gl = new THREE.Mesh(new THREE.BoxGeometry(2.8, 4.4, 0.24), new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
      gl.position.set(i * 4.6, 10.2, -13.38);
      scene.add(gl);
    }

    // Conveyor Belt along X axis (-18 to +18)
    const beltBed = new THREE.Mesh(new THREE.BoxGeometry(38, 0.45, 3.6), beltMat);
    beltBed.position.set(0, 1.5, 0);
    beltBed.castShadow = true; beltBed.receiveShadow = true;
    scene.add(beltBed);
    // Side orange safety rails + steel legs
    [-1.92, 1.92].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(38, 0.28, 0.22), orangeMat);
      rail.position.set(0, 1.72, rz);
      rail.castShadow = true;
      scene.add(rail);
    });
    for (let lx = -16; lx <= 16; lx += 4) {
      [-1.5, 1.5].forEach((lz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.5, 0.28), darkMat);
        leg.position.set(lx, 0.75, lz);
        leg.castShadow = true;
        scene.add(leg);
      });
    }

    // Two Animated Articulated Orange Robotic Arms (foreground & midground depth!)
    function makeRoboticArm(x, z, rotY) {
      const root = new THREE.Group();
      root.position.set(x, 0, z);
      root.rotation.y = rotY;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 1.4, 16), darkMat);
      ped.position.y = 0.7; ped.castShadow = true; root.add(ped);
      const j1 = new THREE.Group(); j1.position.y = 1.4; root.add(j1);
      const seg1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.5, 0.42), orangeMat);
      seg1.position.y = 1.25; seg1.castShadow = true; j1.add(seg1);
      const j2 = new THREE.Group(); j2.position.y = 2.4; j1.add(j2);
      const joint = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 14), darkMat);
      j2.add(joint);
      const seg2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 2.2, 0.34), orangeMat);
      seg2.position.y = 1.1; seg2.castShadow = true; j2.add(seg2);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, 0.6), darkMat);
      head.position.y = 2.25; j2.add(head);
      scene.add(root);
      return { root, j1, j2 };
    }
    const arm1 = makeRoboticArm(-5.5, 3.6, 0.4);   // Foreground left arm for strong parallax!
    const arm2 = makeRoboticArm(-1.2, -3.5, -0.3); // Background arm

    // AI Quality Gate Canopy straddling the conveyor along X (facing camera crisply like 098.5s!)
    const gantry = new THREE.Group();
    gantry.position.set(1.2, 0, 0);
    [[-3.2, -2.5], [3.2, -2.5], [-3.2, 2.5], [3.2, 2.5]].forEach(([gx, gz]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.6, 0.42), orangeMat);
      col.position.set(gx, 2.8, gz); col.castShadow = true; gantry.add(col);
    });
    const gateTex = makeCardTex(1280, 240, (ctx, w, h) => {
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#F97316'; ctx.fillRect(0, 0, w, 20);
      ctx.fillStyle = '#0F172A'; ctx.font = '900 54px AliHealth, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('静帧 · 闪帧 · 安全区 · 0 报错 · 音画同步', w / 2, 148);
    });
    const frontMat = new THREE.MeshStandardMaterial({ map: gateTex, roughness: 0.32 });
    const topBox = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 1.35, 5.5),
      [orangeMat, orangeMat, wallMat, wallMat, frontMat, frontMat]
    );
    topBox.position.set(0, 5.45, 0); topBox.castShadow = true; gantry.add(topBox);

    // 5 Status Indicator Bulbs lined up along X facing the camera, turning emerald green one by one!
    const bulbs = [];
    for (let b = 0; b < 5; b++) {
      const bm = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, emissive: 0x000000, roughness: 0.25 });
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), bm);
      sp.position.set(-2.4 + b * 1.2, 6.52, 2.45);
      gantry.add(sp);
      bulbs.push(bm);
    }
    scene.add(gantry);

    // Iconic Bright Orange "出厂" Exit Portal at x = +11.5!
    const exitGrp = new THREE.Group();
    exitGrp.position.set(11.5, 0, 0);
    const archLeft = new THREE.Mesh(new THREE.BoxGeometry(1.0, 7.2, 1.2), wallMat);
    archLeft.position.set(0, 3.6, -3.4); archLeft.castShadow = true; exitGrp.add(archLeft);
    const archRight = new THREE.Mesh(new THREE.BoxGeometry(1.0, 7.2, 1.2), wallMat);
    archRight.position.set(0, 3.6, 3.4); archRight.castShadow = true; exitGrp.add(archRight);
    const exitDoor = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5.6, 5.6), amberMat);
    exitDoor.position.set(0.2, 2.8, 0); exitDoor.castShadow = true; exitGrp.add(exitDoor);
    const exitTex = makeCardTex(600, 220, (ctx, w, h) => {
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#F97316'; ctx.font = '900 120px HouDiHei, AliHealth, sans-serif';
      ctx.textAlign = 'center'; ctx.fillText('出  厂', w / 2, 152);
    });
    const exitSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 1.7, 5.2),
      [
        new THREE.MeshStandardMaterial({ map: exitTex, roughness: 0.3 }),
        new THREE.MeshStandardMaterial({ map: exitTex, roughness: 0.3 }),
        wallMat, wallMat, wallMat, wallMat
      ]
    );
    exitSign.position.set(0, 6.45, 0); exitSign.castShadow = true; exitGrp.add(exitSign);
    scene.add(exitGrp);

    // 6 Physical Labeled 3D Production Crates gliding along the conveyor!
    const crateLabels = [
      ['01 爆点钩子', '00:00 直出冲突'],
      ['02 口播精剪', '砍掉21秒废话'],
      ['03 3D 动效', '32招母库直出'],
      ['04 9:16安全', '100% 避让UI'],
      ['05 真人封面', '3:4 零换脸'],
      ['06 发布包', '全绿过审出厂']
    ];
    const crates = crateLabels.map(([title, sub], i) => {
      const cTex = makeCardTex(512, 360, (ctx, w, h) => {
        ctx.fillStyle = '#FFFDF9'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F97316'; ctx.fillRect(0, 0, w, 24);
        ctx.fillStyle = '#0F172A'; ctx.font = '900 66px AliHealth, sans-serif';
        ctx.fillText(title, 36, 155);
        ctx.fillStyle = '#64748B'; ctx.font = '700 38px PingFang SC, sans-serif';
        ctx.fillText(sub, 36, 245);
        ctx.fillStyle = '#10B981'; ctx.fillRect(36, 285, 190, 40);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '900 24px Menlo, monospace';
        ctx.fillText('V4 READY', 58, 313);
      });
      const lblMat = new THREE.MeshStandardMaterial({ map: cTex, roughness: 0.4 });
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 1.85, 2.2),
        [boxMat, boxMat, boxMat, boxMat, lblMat, lblMat]
      );
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.position.set(-14 + i * 3.6, 2.68, 0);
      scene.add(mesh);
      return { mesh, startX: -14 + i * 3.6 };
    });

    return {
      scene, camera,
      update(t) {
        // Move crates smoothly along conveyor toward the "出厂" exit!
        const speed = 2.65;
        for (const c of crates) {
          c.mesh.position.x = c.startX + t * speed;
          // Hide once inside exit gate
          c.mesh.visible = c.mesh.position.x < 11.2;
        }
        // Robotic arms smoothly articulating over the line
        arm1.j1.rotation.z = -0.35 + Math.sin(t * 2.2) * 0.22;
        arm1.j2.rotation.z = 0.85 + Math.cos(t * 2.2) * 0.25;
        arm2.j1.rotation.z = 0.3 + Math.cos(t * 1.9) * 0.2;
        arm2.j2.rotation.z = -0.75 + Math.sin(t * 1.9) * 0.22;

        // Quality gate indicator lights turning green progressively!
        bulbs.forEach((bm, idx) => {
          const on = t > (0.8 + idx * 0.72);
          bm.color.setHex(on ? 0x10B981 : 0xCBD5E1);
          bm.emissive.setHex(on ? 0x059669 : 0x000000);
        });

        // Cinematic 3D tracking camera: starts low/close behind foreground arm1, sweeps to show Gantry + Exit!
        const p = easeInOutCubic(t / 5.4);
        camera.position.set(-8.8 + p * 10.5, 4.4 + p * 1.6, 11.2 - p * 1.4);
        camera.lookAt(-1.2 + p * 7.8, 3.2, -0.5);
      },
      getCaption(t) {
        if (t < 2.2) return '3D 自动化流水线 · 前景机械臂 + 传送带实体货箱拉出强烈空间纵深';
        if (t < 4.4) return '货箱实时穿过 AI 视觉质检门，5 项门禁指示灯逐颗变绿';
        return '全绿过审直达「出厂」大门 · 小源切片工厂 v4 也能拥有这种立体质感';
      }
    };
  };

  // =========================================================================
  // 样板 4 (T3D_4): 小源 3D 巨型爆款视频照片墙 + 镜头扎进计数台 + Z 轴 20 层立体版本叠牌
  // 完整复刻黄叔开场 0–16s 四连神技（100% 使用小源本机 64 张真实作品拼成 128 格凹槽墙！）
  // =========================================================================
  window.SCENES_3D.T3D_4 = function () {
    const scene = new THREE.Scene();
    setupStudioLights(scene, 36);
    scene.fog = new THREE.Fog(0xECEFF3, 46, 120);
    const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 140);
    const rnd = makeRng(202604);

    // Light polished industrial floor & architectural backdrop
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(110, 110),
      new THREE.MeshStandardMaterial({ color: 0xEAEFF3, roughness: 0.22, metalness: 0.08 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const wallBgMat = new THREE.MeshStandardMaterial({ color: 0xF5F7FA, roughness: 0.9 });
    const whiteFrameMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.38, metalness: 0.06 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.3, metalness: 0.12 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.45, metalness: 0.3 });

    // Subtle hall side walls + orange trim strip (just like 003.2s!)
    const hallBack = new THREE.Mesh(new THREE.BoxGeometry(90, 32, 0.8), wallBgMat);
    hallBack.position.set(0, 16, -2.5); hallBack.receiveShadow = true; scene.add(hallBack);
    const trimLine = new THREE.Mesh(new THREE.BoxGeometry(90, 0.18, 0.2), orangeMat);
    trimLine.position.set(0, 5.2, -2.0); scene.add(trimLine);

    // Load pre-bundled real 8x8 Texture Atlas (zero CORS!)
    const atlasImg = new Image();
    atlasImg.src = window.WALL_ATLAS_URI;
    const atlasTex = new THREE.Texture(atlasImg);
    atlasTex.encoding = THREE.sRGBEncoding;
    atlasTex.minFilter = THREE.LinearFilter;
    atlasTex.anisotropy = 8;
    atlasImg.onload = () => { atlasTex.needsUpdate = true; };

    const heroImg = new Image();
    heroImg.src = window.HERO_VIDEO_URI;
    const heroTex = new THREE.Texture(heroImg);
    heroTex.encoding = THREE.sRGBEncoding;
    heroTex.anisotropy = 8;
    heroImg.onload = () => { heroTex.needsUpdate = true; };

    // ---- 1. Giant 16x8 = 128-tile 3D Recessed Architectural Video Wall! ----
    const COLS = 16, ROWS = 8;
    const cellW = 1.92, cellH = 1.08, gap = 0.14;
    const stepX = cellW + gap, stepY = cellH + gap;
    const totalW = COLS * stepX + 0.6;
    const totalH = ROWS * stepY + 0.6;
    const wallY0 = 1.55;

    // Thick white outer monument slab holding all 128 recessed slots
    const wallBacking = new THREE.Mesh(new THREE.BoxGeometry(totalW, totalH, 0.9), whiteFrameMat);
    wallBacking.position.set(0, wallY0 + totalH / 2, -0.5);
    wallBacking.castShadow = true; wallBacking.receiveShadow = true;
    scene.add(wallBacking);

    // Physical 3D white mullion dividers creating real recessed depth on low-angle tilt!
    const vBarGeo = new THREE.BoxGeometry(gap * 0.92, totalH, 0.34);
    for (let c = 0; c <= COLS; c++) {
      const bx = -((COLS - 1) * stepX) / 2 - stepX / 2 + c * stepX;
      const bar = new THREE.Mesh(vBarGeo, whiteFrameMat);
      bar.position.set(bx, wallY0 + totalH / 2, 0.08);
      bar.castShadow = true;
      scene.add(bar);
    }
    const hBarGeo = new THREE.BoxGeometry(totalW, gap * 0.92, 0.34);
    for (let r = 0; r <= ROWS; r++) {
      const by = wallY0 + 0.3 + r * stepY;
      const bar = new THREE.Mesh(hBarGeo, whiteFrameMat);
      bar.position.set(0, by, 0.08);
      bar.castShadow = true;
      scene.add(bar);
    }

    // 128 individual real video tiles with UV mapped to the 8x8 real Xiaoyuan atlas!
    const tiles = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const ac = idx % 8, ar = Math.floor((idx % 64) / 8);
        const geo = new THREE.PlaneGeometry(cellW, cellH);
        const uv = geo.attributes.uv;
        const u0 = ac / 8, u1 = (ac + 1) / 8;
        const v0 = 1 - (ar + 1) / 8, v1 = 1 - ar / 8;
        uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0);

        const mat = new THREE.MeshBasicMaterial({ map: atlasTex, color: new THREE.Color(0x1E2530) });
        const mesh = new THREE.Mesh(geo, mat);
        const px = -((COLS - 1) * stepX) / 2 + c * stepX;
        const py = wallY0 + 0.3 + (r + 0.5) * stepY;
        mesh.position.set(px, py, -0.02);
        scene.add(mesh);

        // Staggered wave + slight randomness so tiles illuminate organically 0.1s..2.5s!
        const litAt = 0.08 + (r / ROWS) * 1.15 + rnd() * 1.1;
        tiles.push({ mesh, mat, litAt, c, r });
      }
    }

    // ---- 2. Front Pure-White 3D Counter Plinth (that camera dives INTO at t=2.8..4.5s!) ----
    const counterCanvas = document.createElement('canvas');
    counterCanvas.width = 1400; counterCanvas.height = 560;
    const cCtx = counterCanvas.getContext('2d');
    const counterTex = new THREE.CanvasTexture(counterCanvas);
    counterTex.encoding = THREE.sRGBEncoding;
    counterTex.anisotropy = 8;

    let lastCounterKey = '';
    function drawCounter(mode, val) {
      const key = mode + ':' + val;
      if (key === lastCounterKey) return;
      lastCounterKey = key;
      cCtx.fillStyle = '#FFFFFF';
      cCtx.fillRect(0, 0, 1400, 560);
      cCtx.fillStyle = '#F97316';
      cCtx.fillRect(0, 0, 1400, 22);
      cCtx.textAlign = 'center';
      if (mode === 'count') {
        cCtx.fillStyle = '#EA580C';
        cCtx.font = '900 220px AliHealth, Helvetica, sans-serif';
        cCtx.fillText(String(val), 700, 315);
        cCtx.fillStyle = '#475569';
        cCtx.font = '800 54px PingFang SC, sans-serif';
        cCtx.fillText('小源真实作品与动效母库 · 全量点亮', 700, 440);
      } else {
        cCtx.fillStyle = '#EA580C';
        cCtx.font = '900 218px AliHealth, Helvetica, sans-serif';
        cCtx.fillText(val, 700, 310);
        cCtx.fillStyle = '#334155';
        cCtx.font = '800 52px PingFang SC, sans-serif';
        cCtx.fillText('短刀改版 · 35 招多风格 + 真 3D 实体视觉', 700, 445);
      }
      counterTex.needsUpdate = true;
    }
    drawCounter('count', 0);

    const counterPlinth = new THREE.Mesh(
      new THREE.BoxGeometry(9.6, 3.8, 1.3),
      [whiteFrameMat, whiteFrameMat, orangeMat, whiteFrameMat, new THREE.MeshStandardMaterial({ map: counterTex, roughness: 0.25 }), whiteFrameMat]
    );
    counterPlinth.position.set(0, 1.9, 3.4);
    counterPlinth.castShadow = true; counterPlinth.receiveShadow = true;
    scene.add(counterPlinth);

    // ---- 3. Signature Z-Axis 20-Layer Stacked Version Deck (v1 .. v20) pulled out of the wall! ----
    const deckGrp = new THREE.Group();
    deckGrp.position.set(-4.1, 6.2, 0.2);
    const DECK_N = 20;
    const deckCards = [];
    for (let i = 0; i < DECK_N; i++) {
      const isFront = i === DECK_N - 1;
      const cardTex = makeCardTex(640, 380, (ctx, w, h) => {
        ctx.fillStyle = isFront ? '#FFFFFF' : '#F8FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = isFront ? '#F97316' : '#CBD5E1';
        ctx.lineWidth = isFront ? 14 : 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = isFront ? '#EA580C' : '#64748B';
        ctx.font = '900 44px Menlo, monospace';
        ctx.fillText(`v${i + 1}`, 26, 56);
        if (isFront) {
          ctx.fillStyle = '#0F172A';
          ctx.font = '900 66px AliHealth, sans-serif';
          ctx.fillText('传统 3 分钟长片', 34, 178);
          ctx.fillStyle = '#64748B';
          ctx.font = '800 38px PingFang SC, sans-serif';
          ctx.fillText('反复硬改 20 版 · 节奏依然平', 34, 255);
          ctx.fillStyle = '#FEE2E2';
          ctx.fillRect(34, 290, 270, 56);
          ctx.fillStyle = '#DC2626';
          ctx.font = '900 34px PingFang SC, sans-serif';
          ctx.fillText('完播率仅 1%', 64, 330);
        }
      });
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(5.2, 3.1, 0.08),
        [whiteFrameMat, whiteFrameMat, whiteFrameMat, whiteFrameMat, new THREE.MeshStandardMaterial({ map: cardTex, roughness: 0.35 }), whiteFrameMat]
      );
      m.castShadow = true; m.receiveShadow = true;
      deckGrp.add(m);
      deckCards.push(m);
    }
    scene.add(deckGrp);

    // Left bottom stat card under the 20-layer deck ("370 播放")
    const leftStatTex = makeCardTex(720, 320, (ctx, w, h) => {
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#94A3B8'; ctx.fillRect(0, 0, w, 16);
      ctx.fillStyle = '#475569'; ctx.font = '900 132px AliHealth, sans-serif'; ctx.fillText('370', 48, 185);
      ctx.fillStyle = '#64748B'; ctx.font = '800 48px PingFang SC, sans-serif'; ctx.fillText('播放', 325, 185);
      ctx.fillStyle = '#64748B'; ctx.font = '700 34px PingFang SC, sans-serif'; ctx.fillText('旧版长片 · 改 20 版依然死水池', 48, 268);
    });
    const leftStat = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 2.55, 0.26),
      [whiteFrameMat, whiteFrameMat, whiteFrameMat, whiteFrameMat, new THREE.MeshStandardMaterial({ map: leftStatTex, roughness: 0.3 }), whiteFrameMat]
    );
    leftStat.position.set(-4.3, 2.8, 6.2); leftStat.castShadow = true; scene.add(leftStat);

    // ---- 4. Right Pop-out Hero Video Tile + Giant Orange "18,420 播放" Winner Board! ----
    const heroPanel = new THREE.Mesh(
      new THREE.BoxGeometry(6.0, 3.38, 0.24),
      [orangeMat, orangeMat, orangeMat, orangeMat, new THREE.MeshStandardMaterial({ map: heroTex, roughness: 0.25 }), darkMat]
    );
    heroPanel.position.set(4.1, 6.3, 0.2); heroPanel.castShadow = true; scene.add(heroPanel);

    const rightStatTex = makeCardTex(780, 340, (ctx, w, h) => {
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#F97316'; ctx.fillRect(0, 0, w, 20);
      ctx.fillStyle = '#EA580C'; ctx.font = '900 128px AliHealth, sans-serif'; ctx.fillText('18,420', 44, 190);
      ctx.fillStyle = '#0F172A'; ctx.font = '900 46px PingFang SC, sans-serif'; ctx.fillText('播放', 515, 190);
      ctx.fillStyle = '#EA580C'; ctx.font = '800 36px PingFang SC, sans-serif'; ctx.fillText('60 秒短刀 + 真 3D 视觉 · 直接破池', 44, 278);
    });
    const rightStat = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 2.7, 0.28),
      [orangeMat, orangeMat, orangeMat, orangeMat, new THREE.MeshStandardMaterial({ map: rightStatTex, roughness: 0.28 }), whiteFrameMat]
    );
    rightStat.position.set(4.1, 2.8, 6.2); rightStat.castShadow = true; scene.add(rightStat);

    return {
      scene, camera,
      duration: 8.6,
      readyCheck: () => atlasImg.complete && heroImg.complete,
      update(t) {
        // 1. Illuminate the 128 wall tiles progressively 0..2.6s!
        let litCount = 0;
        for (const tl of tiles) {
          const lp = clamp01((t - tl.litAt) / 0.32);
          if (lp > 0.5) litCount++;
          const b = 0.14 + 0.86 * lp;
          tl.mat.color.setRGB(b, b, b);
        }

        // 2. Counter Plinth content & rise (visible 0.5..4.6s, lowers smoothly when deck takes over)
        if (t < 2.95) {
          drawCounter('count', Math.min(128, Math.round((litCount / 128) * 128)));
        } else {
          const bigNum = Math.round(128 + easeOutCubic((t - 2.95) / 1.15) * 18292);
          drawCounter('big', bigNum.toLocaleString('en-US') + '+');
        }
        const plinthIn = easeOutCubic((t - 0.55) / 0.7);
        const plinthOut = easeInOutCubic((t - 4.45) / 0.55);
        counterPlinth.position.y = -2.2 + plinthIn * 4.1 - plinthOut * 4.8;
        counterPlinth.visible = counterPlinth.position.y > -2.0;

        // 3. Z-Axis 20-layer Version Deck pulling out of the wall at t = 4.65..6.1s!
        const deckPull = easeOutCubic((t - 4.65) / 1.15);
        deckGrp.visible = t > 4.6;
        for (let i = 0; i < DECK_N; i++) {
          const k = i / (DECK_N - 1);
          const fan = easeOutCubic((t - 4.85) / 1.15);
          deckCards[i].position.set(
            -2.15 * (1 - k) * fan,
            2.45 * (1 - k) * fan,
            deckPull * (0.4 + k * 5.8 * fan)
          );
        }
        const lsP = easeOutBack(clamp01((t - 5.95) / 0.5));
        leftStat.visible = t > 5.9;
        leftStat.scale.setScalar(Math.max(0.01, lsP));

        // 4. Right Hero Video + 18,420 Winner Board popping out at t = 6.35..7.4s!
        const hpP = easeOutCubic((t - 6.3) / 0.75);
        heroPanel.visible = t > 6.25;
        heroPanel.position.z = 0.2 + hpP * 5.6;
        const rsP = easeOutBack(clamp01((t - 6.8) / 0.55));
        rightStat.visible = t > 6.75;
        rightStat.scale.setScalar(Math.max(0.01, rsP));

        // 5. Four-Act Continuous One-Take 3D Camera Choreography!
        if (t < 2.8) {
          // Act 1: Dramatic low-angle side tilt looking UP the 3-story wall -> pulling back straight!
          const p = easeInOutCubic(t / 2.75);
          camera.position.set(-11.5 * (1 - p), 1.6 + p * 4.5, 9.5 + p * 12.2);
          camera.lookAt(-2.0 * (1 - p), 6.2 - p * 0.4, 0);
        } else if (t < 4.55) {
          // Act 2: Seamless dive straight INTO the white 3D counter plinth!
          const p = easeInOutCubic((t - 2.8) / 0.95);
          camera.position.set(0, 6.1 - p * 3.85, 21.7 - p * 12.1);
          camera.lookAt(0, 5.8 - p * 3.65, 3.4);
        } else if (t < 6.25) {
          // Act 3: Pull out to dramatic oblique left view watching the 20-layer Z-axis deck fan out!
          const p = easeInOutCubic((t - 4.55) / 1.0);
          camera.position.set(-4.2 * p, 2.25 + p * 4.2, 9.6 + p * 7.8);
          camera.lookAt(-2.6 * p, 2.15 + p * 3.4, 3.0);
        } else {
          // Act 4: Smoothly center on Left 20-version deck vs Right 18,420 breakthrough winner!
          const p = easeInOutCubic((t - 6.25) / 1.0);
          camera.position.set(-4.2 * (1 - p), 6.45 - p * 1.1, 17.4 + p * 1.8);
          camera.lookAt(-2.6 * (1 - p), 5.55 - p * 0.65, 4.0);
        }
      },
      getCaption(t) {
        if (t < 2.8) return '128 格真实作品 3D 凹槽墙 · 贴地仰拍拉远逐格点亮，瞬间拉出巨物压迫感';
        if (t < 4.55) return '无黑屏硬切 · 摄像机沿 Z 轴直接扎进 3D 白色计数台飙出核心数据';
        if (t < 6.35) return '从照片墙物理拔出一格 · 沿 Z 轴展开 20 层立体版本叠牌（v1 → v20）';
        return '左 20 版旧长片 370 播放 vs 右 60 秒短刀 18,420 播放 · 一镜到底对比封神';
      }
    };
  };
})();
