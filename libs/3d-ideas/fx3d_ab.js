// 3D 脑洞实验室公共工具 + 维度 A（物理机关 X01–X05）& 维度 B（微缩建筑 X06–X10）
window.LAB3D = {};
window.LAB3D_UTIL = (function () {
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);
  const easeInOut = (x) => { const t = clamp01(x); return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; };
  const easeBack = (x) => { const t = clamp01(x), c1 = 1.70158, c3 = c1 + 1; return 1 + c3*Math.pow(t-1,3) + c1*Math.pow(t-1,2); };
  function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function tex(w, h, fn) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    fn(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; t.needsUpdate = true; return t;
  }
  function studio(scene, dark = false, ext = 24) {
    const bg = dark ? 0x070B14 : 0xECEFF3;
    scene.background = new THREE.Color(bg);
    scene.fog = new THREE.Fog(bg, 36, 110);
    const hemi = new THREE.HemisphereLight(dark ? 0x93C5FD : 0xFFFFFF, dark ? 0x0F172A : 0xBCC7D6, dark ? 0.55 : 0.78);
    hemi.position.set(0, 30, 0); scene.add(hemi);
    const sun = new THREE.DirectionalLight(dark ? 0xE0F2FE : 0xFFF8EC, dark ? 1.1 : 1.25);
    sun.position.set(14, 26, 16); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2; sun.shadow.camera.far = 85;
    sun.shadow.camera.left = -ext; sun.shadow.camera.right = ext;
    sun.shadow.camera.top = ext; sun.shadow.camera.bottom = -ext;
    sun.shadow.bias = -0.0005; scene.add(sun);
    const rim = new THREE.DirectionalLight(dark ? 0xF97316 : 0xCFE0F8, dark ? 0.85 : 0.4);
    rim.position.set(-16, 12, -14); scene.add(rim);
    return { sun };
  }
  function floor(scene, dark = false, y = 0) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(110, 110),
      new THREE.MeshStandardMaterial({ color: dark ? 0x0D1320 : 0xE8ECEF, roughness: dark ? 0.35 : 0.28, metalness: dark ? 0.3 : 0.06 })
    );
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m;
  }
  function sign(title, sub, accent = '#F97316', dark = false) {
    const t = tex(960, 260, (ctx, w, h) => {
      ctx.fillStyle = dark ? '#0F172A' : '#FFFFFF'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = accent; ctx.fillRect(0, 0, 22, h);
      ctx.fillStyle = dark ? '#FFFFFF' : '#0F172A'; ctx.font = '900 76px HouDiHei, AliHealth, sans-serif'; ctx.fillText(title, 56, 128);
      ctx.fillStyle = dark ? '#94A3B8' : '#475569'; ctx.font = '800 38px PingFang SC, sans-serif'; ctx.fillText(sub, 56, 206);
    });
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(8.8, 2.4, 0.26),
      [
        new THREE.MeshStandardMaterial({ color: accent }), new THREE.MeshStandardMaterial({ color: accent }),
        new THREE.MeshStandardMaterial({ color: accent }), new THREE.MeshStandardMaterial({ color: accent }),
        new THREE.MeshStandardMaterial({ map: t, roughness: 0.3 }),
        new THREE.MeshStandardMaterial({ color: 0x1E293B })
      ]
    );
    m.castShadow = true; return m;
  }
  return { clamp01, easeOut, easeInOut, easeBack, rng, tex, studio, floor, sign };
})();

(function () {
  const U = window.LAB3D_UTIL;

  // X01: 3D 高尔顿弹珠概率机（金属钉柱阵 + 110 颗 3D 弹珠物理弹跳分桶）
  window.LAB3D.X01 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const r = U.rng(101);
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.4 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.25, metalness: 0.15 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.4 });

    // Board frame + 5 bottom buckets
    const back = new THREE.Mesh(new THREE.BoxGeometry(13.6, 12.6, 0.4), whiteMat);
    back.position.set(0, 6.4, -0.4); back.receiveShadow = true; back.castShadow = true; scene.add(back);
    [-6.6, 6.6].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.4, 12.6, 1.3), orangeMat); s.position.set(x, 6.4, 0.1); s.castShadow = true; scene.add(s); });
    const funnel = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.5, 4), orangeMat);
    funnel.rotation.z = Math.PI; funnel.rotation.y = Math.PI/4; funnel.position.set(0, 11.4, 0.25); scene.add(funnel);

    // 7 rows of metal pegs
    const pegGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.7, 14);
    for (let row = 0; row < 7; row++) {
      const cnt = row + 3;
      for (let i = 0; i < cnt; i++) {
        const peg = new THREE.Mesh(pegGeo, orangeMat);
        peg.rotation.x = Math.PI/2;
        peg.position.set((i - (cnt - 1)/2) * 1.15, 9.8 - row * 0.95, 0.1);
        peg.castShadow = true; scene.add(peg);
      }
    }
    // 6 dividers for 5 bins
    for (let i = 0; i <= 5; i++) {
      const div = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.2, 1.1), orangeMat);
      div.position.set(-6.0 + i * 2.4, 1.7, 0.2); div.castShadow = true; scene.add(div);
    }
    const binCounts = [0, 0, 0, 0, 0];
    const ballGeo = new THREE.SphereGeometry(0.24, 14, 14);
    const balls = Array.from({ length: 105 }, (_, i) => {
      // Binomial distribution leaning right for "爆款" climax
      let bin = 0; for (let k = 0; k < 4; k++) if (r() < 0.56) bin++;
      const slot = binCounts[bin]++;
      const bx = -4.8 + bin * 2.4 + ((slot % 4) - 1.5) * 0.46;
      const by = 0.42 + Math.floor(slot / 4) * 0.44;
      const m = new THREE.Mesh(ballGeo, bin >= 3 ? orangeMat : new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.3 }));
      m.castShadow = true; scene.add(m);
      return { m, delay: (i / 105) * 2.9, pathSeed: r() * 10, bx, by };
    });
    const sg = U.sign('高尔顿概率机', '100 次内容测试 → 流量自然正态破池', '#F97316');
    sg.position.set(0, 14.1, 0); scene.add(sg);

    return {
      scene, camera: cam,
      update(t) {
        for (const b of balls) {
          const dt = t - b.delay;
          if (dt <= 0) { b.m.visible = false; continue; }
          b.m.visible = true;
          const p = U.clamp01(dt / 1.35);
          if (p < 1) {
            const x = b.bx * p + Math.sin(p * 18 + b.pathSeed) * 0.55 * (1 - p);
            const y = 11.2 - p * (11.2 - b.by) + Math.abs(Math.sin(p * 14)) * 0.35 * (1 - p);
            b.m.position.set(x, y, 0.25);
          } else {
            b.m.position.set(b.bx, b.by, 0.25);
          }
        }
        const cp = U.easeInOut(t / 5.2);
        cam.position.set(-4.5 + cp * 7.5, 6.8 + cp * 1.2, 22.0 - cp * 1.5);
        cam.lookAt(0, 7.2, 0);
      }
    };
  };

  // X02: 3D 多米诺骨牌连锁引爆（从 1 个微小选题推倒 4 米高千万爆款巨牌）
  window.LAB3D.X02 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 24); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(45, 16/9, 0.1, 120);
    const N = 26;
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.3 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.28 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.35 });
    const tiles = [];
    for (let i = 0; i < N; i++) {
      const k = i / (N - 1);
      const h = 1.6 + Math.pow(k, 2.2) * 5.8;
      const w = 0.8 + k * 2.4;
      const d = 0.24 + k * 0.45;
      const grp = new THREE.Group();
      const x = -14 + i * 1.12;
      const z = Math.sin(k * Math.PI * 1.6) * 3.8;
      grp.position.set(x, 0, z);
      const mat = i === N - 1 ? orangeMat : (i % 4 === 0 ? darkMat : whiteMat);
      const box = new THREE.Mesh(new THREE.BoxGeometry(d, h, w), mat);
      box.position.y = h / 2; box.castShadow = true; box.receiveShadow = true;
      grp.add(box);
      scene.add(grp);
      tiles.push({ grp, triggerT: 0.35 + k * 3.6, isLast: i === N - 1 });
    }
    const sg = U.sign('多米诺复利引爆', '推倒第 1 块好选题 · 连锁引爆千万势能', '#F97316');
    sg.position.set(4, 9.2, -3); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        tiles.forEach((d, i) => {
          const p = U.easeOut((t - d.triggerT) / 0.42);
          const maxAng = d.isLast ? -Math.PI * 0.46 : -1.12;
          d.grp.rotation.z = p * maxAng;
        });
        const cp = U.easeInOut(t / 5.0);
        cam.position.set(-14 + cp * 26, 4.5 + cp * 4.5, 13.5 + cp * 4.5);
        cam.lookAt(-6 + cp * 18, 2.8, 0);
      }
    };
  };

  // X03: 3D 精密齿轮咬合复利引擎（10 枚真实齿牙 3D 金属/橙色齿轮严丝合缝咬合）
  window.LAB3D.X03 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.25, metalness: 0.3 });
    const steelMat  = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.25, metalness: 0.7 });
    const darkMat   = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.35, metalness: 0.5 });

    function makeGear(r, teeth, thick, mat) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, thick, 32), mat);
      body.castShadow = true; body.receiveShadow = true; g.add(body);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.35, r * 0.35, thick + 0.35, 20), darkMat);
      hub.castShadow = true; g.add(hub);
      for (let i = 0; i < teeth; i++) {
        const a = (i / teeth) * Math.PI * 2;
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.42, thick * 0.92, 0.32), mat);
        tooth.position.set(Math.cos(a) * (r + 0.18), 0, Math.sin(a) * (r + 0.18));
        tooth.rotation.y = -a; tooth.castShadow = true; g.add(tooth);
      }
      return g;
    }
    const specs = [
      [0, 3.2, 0, 2.8, 18, 0.9, orangeMat, 1],
      [4.55, 3.2, 0, 1.65, 11, 0.9, steelMat, -1.63],
      [-4.6, 3.2, 0.6, 1.75, 12, 0.9, darkMat, -1.5],
      [0, 3.2, 4.7, 1.85, 12, 0.9, steelMat, -1.5],
      [4.4, 3.2, 4.2, 1.4, 10, 0.9, orangeMat, 1.8],
      [-4.2, 3.2, -3.5, 2.2, 14, 0.9, orangeMat, 1.28],
      [3.2, 3.2, -4.4, 2.1, 14, 0.9, darkMat, -1.28]
    ];
    const gears = specs.map(([x, y, z, r, te, th, mat, spd]) => {
      const m = makeGear(r, te, th, mat);
      m.position.set(x, y, z); scene.add(m);
      return { m, spd };
    });
    const sg = U.sign('精密系统咬合引擎', '选题 × 剪辑 × 动效 × 分发 · 四轮驱动', '#F97316');
    sg.position.set(0, 7.6, -4.5); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        gears.forEach(g => { g.m.rotation.y = t * g.spd * 1.1; });
        const cp = U.easeInOut(t / 5.4);
        cam.position.set(Math.sin(-0.4 + cp * 0.9) * 15.5, 9.5 - cp * 2.5, Math.cos(-0.4 + cp * 0.9) * 15.5);
        cam.lookAt(0, 3.6, 0);
      }
    };
  };

  // X04: 3D 巨型物理杠杆翘起巨石（AI 小杠杆瞬间弹飞 10 倍重巨石）
  window.LAB3D.X04 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.25 });
    const darkMat   = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.4 });
    const stoneMat  = new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.78 });

    // Fulcrum triangle
    const fulcrum = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.5, 3), darkMat);
    fulcrum.position.set(-2.2, 1.25, 0); fulcrum.castShadow = true; scene.add(fulcrum);
    // Seesaw beam pivoting around fulcrum (-2.2, 2.5)
    const pivot = new THREE.Group(); pivot.position.set(-2.2, 2.55, 0); scene.add(pivot);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(16, 0.45, 2.0), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.3 }));
    beam.position.set(2.5, 0, 0); beam.castShadow = true; beam.receiveShadow = true; pivot.add(beam);

    // Heavy boulder on short left side
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1, 0), stoneMat);
    rock.castShadow = true; scene.add(rock);
    // Bright orange AI Lever cube dropping onto long right end!
    const aiCube = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.7, 1.7), orangeMat);
    aiCube.castShadow = true; scene.add(aiCube);

    const sg = U.sign('超级个体杠杆', '选对 AI 支点 · 一人撬动 10 倍产出', '#F97316');
    sg.position.set(1.5, 9.2, -3.5); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        const drop = U.easeOut((t - 0.5) / 0.55);
        const hit = U.easeOut((t - 1.05) / 0.45);
        const ang = 0.24 - hit * 0.52;
        pivot.rotation.z = ang;
        aiCube.position.set(6.8, 12.0 - drop * (12.0 - (2.55 + Math.sin(ang) * 9.0 + 1.05)), 0);
        if (t < 1.05) {
          rock.position.set(-6.0, 2.55 - Math.sin(ang) * 3.8 + 1.9, 0);
        } else {
          const ft = t - 1.05;
          rock.position.set(-6.0 - ft * 1.4, 3.6 + ft * 11.5 - 4.2 * ft * ft, 0);
          rock.rotation.set(ft * 2.2, ft * 1.8, 0);
        }
        cam.position.set(1.5 + Math.sin(t * 0.5) * 1.8, 6.2, 18.5);
        cam.lookAt(0.5, 4.2, 0);
      }
    };
  };

  // X05: 3D 沙漏时间粒子流逝漏斗（800 颗发光金色粒子穿颈成丘）
  window.LAB3D.X05 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 20); U.floor(scene, true);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const r = U.rng(105);
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xE0F2FE, roughness: 0.08, transmission: 0.65, transparent: true, opacity: 0.32 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xF59E0B, roughness: 0.25, metalness: 0.7 });
    [0.4, 10.6].forEach(y => { const c = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 0.5, 32), capMat); c.position.y = y; c.castShadow = true; scene.add(c); });
    const topCone = new THREE.Mesh(new THREE.ConeGeometry(3.1, 4.8, 32, 1, true), glassMat);
    topCone.rotation.z = Math.PI; topCone.position.y = 7.9; scene.add(topCone);
    const botCone = new THREE.Mesh(new THREE.ConeGeometry(3.1, 4.8, 32, 1, true), glassMat);
    botCone.position.y = 3.1; scene.add(botCone);

    const N = 800;
    const pos = new Float32Array(N * 3);
    const meta = Array.from({ length: N }, (_, i) => ({ ang: r() * 6.28, rad: r(), dropT: (i / N) * 4.5 }));
    const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xFBBF24, size: 0.2, transparent: true, opacity: 0.95 }));
    scene.add(pts);

    const sg = U.sign('时间复利沙漏', '把重复劳动交给 AI · 留出时间做决策', '#F59E0B', true);
    sg.position.set(5.8, 6.2, -2); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        const arr = pGeo.attributes.position.array;
        for (let i = 0; i < N; i++) {
          const m = meta[i];
          if (t < m.dropT) {
            const h = 5.7 + m.rad * 4.0 * Math.max(0.15, 1 - t / 5.2);
            const rr = ((h - 5.5) / 4.8) * 2.6 * Math.sqrt(m.rad);
            arr[i*3] = Math.cos(m.ang) * rr; arr[i*3+1] = h; arr[i*3+2] = Math.sin(m.ang) * rr;
          } else {
            const dt = t - m.dropT;
            if (dt < 0.65) {
              arr[i*3] = (Math.sin(i) * 0.12); arr[i*3+1] = 5.5 - (dt / 0.65) * 4.4; arr[i*3+2] = (Math.cos(i) * 0.12);
            } else {
              const pile = Math.min(2.8, (t / 5.2) * 2.8);
              const rr = (1 - m.rad * 0.85) * 2.6;
              arr[i*3] = Math.cos(m.ang) * rr; arr[i*3+1] = 0.8 + (1 - rr / 2.8) * pile; arr[i*3+2] = Math.sin(m.ang) * rr;
            }
          }
        }
        pGeo.attributes.position.needsUpdate = true;
        cam.position.set(Math.sin(t * 0.4) * 5 + 2.5, 6.2, 16.5);
        cam.lookAt(2.2, 5.4, 0);
      }
    };
  };

  // X06: 3D 微缩商业园区航拍生长（黄叔 022.0s 同款升级：绿底微缩厂房 + 悬浮数据牌投下真实斜影！）
  window.LAB3D.X06 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 24);
    const cam = new THREE.PerspectiveCamera(42, 16/9, 0.1, 100);
    const base = new THREE.Mesh(new THREE.BoxGeometry(20, 0.8, 16), new THREE.MeshStandardMaterial({ color: 0xA3E635, roughness: 0.75 }));
    base.position.y = -0.4; base.receiveShadow = true; scene.add(base);
    // Road cross
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 });
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(20.1, 0.06, 2.2), roadMat); r1.position.y = 0.03; r1.receiveShadow = true; scene.add(r1);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 16.1), roadMat); r2.position.y = 0.03; r2.receiveShadow = true; scene.add(r2);

    const blds = [
      { x: -5, z: -3.8, w: 5.2, h: 3.4, d: 3.6, col: 0xFFFFFF, roof: 0xF97316, t: 0.25, lbl: '小红书主力号', num: '374 万' },
      { x: 5.2, z: -3.5, w: 4.4, h: 4.6, d: 3.8, col: 0x1E293B, roof: 0x38BDF8, t: 0.85, lbl: '视频号矩阵', num: '126 万' },
      { x: -4.8, z: 4.0, w: 4.6, h: 2.8, d: 3.4, col: 0xFFFFFF, roof: 0x10B981, t: 1.45, lbl: 'AI 自动切片厂', num: '91 万' }
    ];
    const objs = blds.map(b => {
      const g = new THREE.Group(); g.position.set(b.x, 0, b.z);
      const body = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), new THREE.MeshStandardMaterial({ color: b.col, roughness: 0.4 }));
      body.position.y = b.h/2; body.castShadow = true; body.receiveShadow = true; g.add(body);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.3, 0.45, b.d + 0.3), new THREE.MeshStandardMaterial({ color: b.roof, roughness: 0.3 }));
      roof.position.y = b.h + 0.22; roof.castShadow = true; g.add(roof);
      const cTex = U.tex(460, 220, (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#475569'; ctx.font = '800 36px PingFang SC, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(b.lbl, w/2, 76);
        ctx.fillStyle = '#EA580C'; ctx.font = '900 92px AliHealth, sans-serif'; ctx.fillText(b.num, w/2, 180);
      });
      const card = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.1, 0.16), new THREE.MeshStandardMaterial({ map: cTex, roughness: 0.3 }));
      card.position.y = b.h + 2.4; card.castShadow = true; g.add(card);
      scene.add(g);
      return { g, t0: b.t };
    });
    // Tiny cute low-poly trees
    const trunkM = new THREE.MeshStandardMaterial({ color: 0x78350F });
    const leafM = new THREE.MeshStandardMaterial({ color: 0x16A34A });
    [[-8.5,-6],[8.5,-6],[8.2,4.5],[3.5,5.2],[-8.2,5.8]].forEach(([tx, tz]) => {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.8, 8), trunkM); tr.position.set(tx, 0.4, tz); tr.castShadow = true; scene.add(tr);
      const lf = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.8, 7), leafM); lf.position.set(tx, 1.5, tz); lf.castShadow = true; scene.add(lf);
    });
    return {
      scene, camera: cam,
      update(t) {
        objs.forEach(o => { const p = U.easeBack(U.clamp01((t - o.t0) / 0.65)); o.g.scale.set(1, Math.max(0.01, p), 1); });
        const cp = U.easeInOut(t / 5.4);
        cam.position.set(-10 + cp * 16, 13.5 - cp * 2.0, 17.5);
        cam.lookAt(0, 2.5, 0);
      }
    };
  };

  // X07: 3D 玻璃摩天楼集群数据城市（49 座发光内核半透明摩天楼拔地冲天）
  window.LAB3D.X07 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 26); U.floor(scene, true);
    const cam = new THREE.PerspectiveCamera(46, 16/9, 0.1, 120);
    const r = U.rng(107);
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x38BDF8, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.42 });
    const coreMat  = new THREE.MeshStandardMaterial({ color: 0xF97316, emissive: 0xEA580C, emissiveIntensity: 0.8 });
    const towers = [];
    for (let gx = -3; gx <= 3; gx++) {
      for (let gz = -3; gz <= 3; gz++) {
        const dist = Math.hypot(gx, gz);
        const h = Math.max(1.4, (4.5 - dist) * 2.5 + r() * 3.8);
        const grp = new THREE.Group(); grp.position.set(gx * 2.6, 0, gz * 2.6);
        const shell = new THREE.Mesh(new THREE.BoxGeometry(1.75, h, 1.75), glassMat);
        shell.position.y = h/2; grp.add(shell);
        const core = new THREE.Mesh(new THREE.BoxGeometry(0.65, h * 0.92, 0.65), dist < 1.5 ? coreMat : new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x0284C7, emissiveIntensity: 0.5 }));
        core.position.y = h * 0.46; grp.add(core);
        scene.add(grp);
        towers.push({ grp, d: dist * 0.22 + r() * 0.35 });
      }
    }
    const sg = U.sign('数据摩天楼城市', '一眼看穿头部赛道的流量高地', '#38BDF8', true);
    sg.position.set(0, 11.4, -4); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        towers.forEach(tw => { tw.grp.scale.y = Math.max(0.01, U.easeOut((t - tw.d) / 0.85)); });
        const a = -0.6 + U.easeInOut(t / 5.5) * 1.2;
        cam.position.set(Math.sin(a) * 20, 10 + Math.sin(t * 0.5) * 2, Math.cos(a) * 20);
        cam.lookAt(0, 5.2, 0);
      }
    };
  };

  // X08: 3D 立体阶梯金字塔晋升路径（5 级大理石台阶 + 发光能量球逐级跃升）
  window.LAB3D.X08 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 24); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const labels = ['01 选工具', '02 建知识库', '03 装 Skill', '04 多 AI 协同', '05 超级个体'];
    const steps = labels.map((lb, i) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 1.4 + i * 1.4, 4.4),
        new THREE.MeshStandardMaterial({ color: i === 4 ? 0xF97316 : 0xFFFFFF, roughness: 0.3 })
      );
      m.position.set(-7.2 + i * 3.6, (1.4 + i * 1.4)/2, 0); m.castShadow = true; m.receiveShadow = true; scene.add(m);
      return { x: -7.2 + i * 3.6, topY: 1.4 + i * 1.4, m };
    });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.7, 24, 24), new THREE.MeshStandardMaterial({ color: 0x0F172A, emissive: 0xF97316, emissiveIntensity: 0.6 }));
    orb.castShadow = true; scene.add(orb);
    const sg = U.sign('五阶跃迁路径', '普通人 → 超级个体的清晰晋级路线', '#F97316');
    sg.position.set(0, 11.2, -3.5); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        const seg = Math.min(3.999, (t / 4.2) * 4);
        const idx = Math.floor(seg), f = seg - idx;
        const a = steps[idx], b = steps[Math.min(4, idx + 1)];
        orb.position.set(a.x + (b.x - a.x) * f, a.topY + (b.topY - a.topY) * f + Math.sin(f * Math.PI) * 2.4 + 0.72, 0);
        cam.position.set(-4 + U.easeInOut(t / 5.2) * 10, 7.5 + U.easeInOut(t / 5.2) * 2.5, 19.5);
        cam.lookAt(0, 4.8, 0);
      }
    };
  };

  // X09: 3D 环形体育场聚光灯舞台（360° 环形看台 + 4 束体积光柱汇集王冠台座）
  window.LAB3D.X09 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 26); U.floor(scene, true);
    const cam = new THREE.PerspectiveCamera(46, 16/9, 0.1, 120);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.4, metalness: 0.4 });
    for (let i = 0; i < 4; i++) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(6.5 + i * 2.4, 0.55, 12, 48), ringMat);
      r.rotation.x = Math.PI/2; r.position.y = 0.8 + i * 1.4; scene.add(r);
    }
    const stage = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.4, 1.2, 36), new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.25 }));
    stage.position.y = 0.6; scene.add(stage);
    const crown = new THREE.Mesh(new THREE.OctahedronGeometry(1.8, 0), new THREE.MeshStandardMaterial({ color: 0xFBBF24, emissive: 0xD97706, emissiveIntensity: 0.6, metalness: 0.8, roughness: 0.15 }));
    crown.position.y = 4.2; scene.add(crown);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.16, depthWrite: false });
    const beams = [0, 1, 2, 3].map(i => {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const bm = new THREE.Mesh(new THREE.ConeGeometry(2.6, 18, 24, 1, true), beamMat);
      bm.position.set(Math.cos(a) * 5.5, 7.5, Math.sin(a) * 5.5);
      bm.lookAt(0, 2.5, 0); bm.rotateX(Math.PI / 2); scene.add(bm); return bm;
    });
    const sg = U.sign('核心王牌登场', '四束聚光灯锁死全场唯一主角', '#FBBF24', true);
    sg.position.set(0, 9.6, -5); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        crown.rotation.y = t * 1.5; crown.position.y = 4.2 + Math.sin(t * 2.5) * 0.4;
        const a = t * 0.35;
        cam.position.set(Math.sin(a) * 18, 8.5, Math.cos(a) * 18);
        cam.lookAt(0, 4.2, 0);
      }
    };
  };

  // X10: 3D 跨海大桥悬索通车隐喻（橙色斜拉桥塔 + 钢缆阵列 + 发光流光车队飞驰跨海）
  window.LAB3D.X10 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 30);
    const cam = new THREE.PerspectiveCamera(46, 16/9, 0.1, 140);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ color: 0xBAE6FD, roughness: 0.2, metalness: 0.1 }));
    sea.rotation.x = -Math.PI/2; scene.add(sea);
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.3 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(44, 0.6, 3.6), new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.5 }));
    deck.position.y = 3.2; deck.castShadow = true; scene.add(deck);
    [-10, 10].forEach(tx => {
      [-1.7, 1.7].forEach(tz => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.7, 11.5, 0.7), orangeMat); p.position.set(tx, 5.75, tz); p.castShadow = true; scene.add(p); });
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.7, 4.2), orangeMat); top.position.set(tx, 10.6, 0); scene.add(top);
      // Fanning stay cables
      for (let c = -4; c <= 4; c++) {
        if (c === 0) continue;
        const pts = [new THREE.Vector3(tx, 10.4, 1.7), new THREE.Vector3(tx + c * 2.1, 3.5, 1.7)];
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x64748B }));
        scene.add(line);
      }
    });
    // Glowing stream cars crossing the bridge!
    const cars = Array.from({ length: 10 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 0.8), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xF97316 : 0x38BDF8, emissive: i % 2 ? 0xEA580C : 0x0284C7, emissiveIntensity: 0.6 }));
      m.position.set(-20 + i * 4.5, 3.8, (i % 2 ? 0.75 : -0.75)); scene.add(m); return m;
    });
    const sg = U.sign('跨过鸿沟大桥', '从传统苦干直通 AI 自动化变现', '#F97316');
    sg.position.set(0, 13.5, -5); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        cars.forEach((c, i) => { c.position.x = ((-22 + i * 4.5 + t * 8.5) % 44) - 22; });
        const cp = U.easeInOut(t / 5.4);
        cam.position.set(-14 + cp * 24, 7.5 + Math.sin(cp * 3.14) * 2.5, 18.5);
        cam.lookAt(0, 5.5, 0);
      }
    };
  };
})();
