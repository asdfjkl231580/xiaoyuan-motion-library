// 维度 C（3D 空间数据 X11–X15）& 维度 D（产品解构与装置艺术 X16–X20）
(function () {
  const U = window.LAB3D_UTIL;

  // X11: 3D 玻璃圆柱液体注水仪（5 根透明玻璃柱 + 高亮液面咕嘟涨满）
  window.LAB3D.X11 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xFFFFFF, roughness: 0.08, transparent: true, opacity: 0.28 });
    const data = [
      { h: 2.2, col: 0x94A3B8 }, { h: 3.6, col: 0x64748B }, { h: 5.5, col: 0x38BDF8 },
      { h: 7.4, col: 0x10B981 }, { h: 9.2, col: 0xF97316 }
    ];
    const tubes = data.map((d, i) => {
      const x = -6.8 + i * 3.4;
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 10.2, 32, 1, true), glassMat);
      shell.position.set(x, 5.2, 0); scene.add(shell);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.3, 0.35, 32), new THREE.MeshStandardMaterial({ color: 0x1E293B }));
      base.position.set(x, 0.18, 0); base.castShadow = true; scene.add(base);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 1.0, 32), new THREE.MeshStandardMaterial({ color: d.col, roughness: 0.2, emissive: d.col, emissiveIntensity: 0.15 }));
      liq.position.set(x, 0.35, 0); liq.castShadow = true; scene.add(liq);
      return { liq, targetH: d.h, delay: 0.2 + i * 0.25 };
    });
    const sg = U.sign('3D 能量注水对比', '五档留存率直观注满 · 差距一眼拉爆', '#F97316');
    sg.position.set(0, 12.2, -3); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        tubes.forEach(tb => {
          const p = U.easeOut((t - tb.delay) / 1.1);
          const cur = Math.max(0.05, tb.targetH * p);
          tb.liq.scale.y = cur; tb.liq.position.y = 0.35 + cur / 2;
        });
        cam.position.set(-4 + U.easeInOut(t / 5.2) * 8, 6.8, 19.5);
        cam.lookAt(0, 5.4, 0);
      }
    };
  };

  // X12: 3D 立体地形山脉热力曲面（海拔渐变山峰拔起 + 流量破池峰顶插旗）
  window.LAB3D.X12 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 24); U.floor(scene, true, -0.5);
    const cam = new THREE.PerspectiveCamera(45, 16/9, 0.1, 100);
    const geo = new THREE.PlaneGeometry(18, 18, 36, 36);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const baseHeights = [];
    const cols = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = Math.exp(-((x - 1.5)**2 + (z + 1.0)**2) / 14) * 7.8 + Math.exp(-((x + 4.5)**2 + (z - 3.0)**2) / 10) * 4.2 + Math.sin(x * 0.7) * Math.cos(z * 0.7) * 0.7 + 0.6;
      baseHeights.push(h);
      const c = new THREE.Color().setHSL(0.58 - (h / 9.0) * 0.52, 0.9, 0.55);
      cols[i*3] = c.r; cols[i*3+1] = c.g; cols[i*3+2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, flatShading: true }));
    scene.add(mesh);
    const wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xFFFFFF, wireframe: true, transparent: true, opacity: 0.14 }));
    scene.add(wire);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 10), new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
    pole.position.set(1.5, 9.5, -1.0); scene.add(pole);
    const flag = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.0, 0.1), new THREE.MeshBasicMaterial({ color: 0xF97316 }));
    flag.position.set(2.6, 10.4, -1.0); scene.add(flag);
    const sg = U.sign('3D 流量热力峰峦', '精准定位红利最高峰 · 拒绝平地内卷', '#F97316', true);
    sg.position.set(0, 12.2, -6); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        const rise = U.easeOut(t / 1.8);
        for (let i = 0; i < pos.count; i++) pos.setY(i, baseHeights[i] * rise);
        pos.needsUpdate = true; geo.computeVertexNormals();
        pole.visible = flag.visible = rise > 0.85;
        const a = -0.5 + U.easeInOut(t / 5.4) * 1.1;
        cam.position.set(Math.sin(a) * 19, 11.5, Math.cos(a) * 19);
        cam.lookAt(0, 3.8, 0);
      }
    };
  };

  // X13: 3D 空间丝带指数飞升航道（立体管状指数曲线贴网格墙冲天）
  window.LAB3D.X13 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 24); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const grid = new THREE.GridHelper(22, 16, 0x94A3B8, 0xCBD5E1);
    grid.rotation.x = Math.PI / 2; grid.position.set(0, 6.5, -3); scene.add(grid);
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const k = i / 40;
      pts.push(new THREE.Vector3(-9 + k * 18, 0.8 + Math.pow(k, 2.8) * 10.2, Math.sin(k * 3.14) * 1.5));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = new THREE.TubeGeometry(curve, 80, 0.42, 16, false);
    const tube = new THREE.Mesh(tubeGeo, new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.25, metalness: 0.25 }));
    tube.castShadow = true; scene.add(tube);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.72, 20, 20), new THREE.MeshStandardMaterial({ color: 0x0F172A, emissive: 0xF97316, emissiveIntensity: 0.7 }));
    scene.add(head);
    const sg = U.sign('指数复利飞升曲线', '熬过前 30 天平缓期 · 迎来垂直爆发', '#F97316');
    sg.position.set(-2.5, 10.2, -2.5); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        const p = U.easeInOut(t / 3.4);
        tubeGeo.setDrawRange(0, Math.floor(p * 80 * 16 * 6));
        head.position.copy(curve.getPoint(Math.max(0.01, p)));
        cam.position.set(-6 + p * 12, 5.5 + p * 3.2, 18.5 - p * 2.5);
        cam.lookAt(0, 5.0, 0);
      }
    };
  };

  // X14: 3D 机械翻牌大屏矩阵墙（24 块机场机械翻牌波浪式翻转亮字）
  window.LAB3D.X14 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 24); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const chars = [...'爆款切片工厂日更变现十倍增长超级个体AI'];
    const tiles = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        const idx = r * 6 + c;
        const ch = chars[idx] || 'AI';
        const frontT = U.tex(256, 300, (ctx, w, h) => {
          ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#F97316'; ctx.fillRect(0, h/2 - 3, w, 6);
          ctx.fillStyle = '#FFFFFF'; ctx.font = '900 155px HouDiHei, AliHealth, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(ch, w/2, 205);
        });
        const backT = U.tex(256, 300, (ctx, w, h) => {
          ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#CBD5E1'; ctx.font = '900 80px Menlo, monospace'; ctx.textAlign = 'center'; ctx.fillText('0' + ((idx+1)%10), w/2, 178);
        });
        const darkM = new THREE.MeshStandardMaterial({ color: 0x334155 });
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(2.1, 2.5, 0.18),
          [darkM, darkM, darkM, darkM, new THREE.MeshStandardMaterial({ map: frontT }), new THREE.MeshStandardMaterial({ map: backT })]
        );
        mesh.position.set(-6.0 + c * 2.4, 8.6 - r * 2.8, 0);
        mesh.castShadow = true; scene.add(mesh);
        tiles.push({ mesh, delay: 0.25 + (c * 0.14 + r * 0.22) });
      }
    }
    return {
      scene, camera: cam,
      update(t) {
        tiles.forEach(tl => {
          const p = U.easeOut((t - tl.delay) / 0.75);
          tl.mesh.rotation.x = Math.PI * (1 - p);
        });
        cam.position.set(Math.sin(t * 0.6) * 3.5, 5.8, 17.5);
        cam.lookAt(0, 5.6, 0);
      }
    };
  };

  // X15: 3D 甜甜圈环形切片饼图爆裂（最大占比扇片沿半径轰然滑出悬浮发光）
  window.LAB3D.X15 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const slices = [
      { a0: 0, len: 2.9, col: 0xF97316, hero: true },
      { a0: 2.95, len: 1.5, col: 0x1E293B, hero: false },
      { a0: 4.5, len: 1.0, col: 0x38BDF8, hero: false },
      { a0: 5.55, len: 0.68, col: 0xCBD5E1, hero: false }
    ];
    const grp = new THREE.Group(); grp.position.y = 3.2; scene.add(grp);
    const meshes = slices.map(s => {
      const sh = new THREE.Shape();
      sh.absarc(0, 0, 4.6, s.a0, s.a0 + s.len, false);
      sh.absarc(0, 0, 2.2, s.a0 + s.len, s.a0, true);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: s.hero ? 1.8 : 1.1, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 3 });
      geo.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: s.col, roughness: 0.25, metalness: 0.15 }));
      m.castShadow = true; m.receiveShadow = true; grp.add(m);
      return { m, mid: s.a0 + s.len / 2, hero: s.hero };
    });
    const sg = U.sign('46% 流量核心占比', '抓住这最大一块 · 抵过其余全部动作', '#F97316');
    sg.position.set(0, 8.2, -3.5); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        const pop = U.easeBack(U.clamp01((t - 1.2) / 0.8));
        meshes.forEach(s => {
          if (s.hero) {
            s.m.position.set(Math.cos(s.mid) * 1.4 * pop, 0.9 * pop, -Math.sin(s.mid) * 1.4 * pop);
          }
        });
        grp.rotation.y = t * 0.45;
        cam.position.set(0, 11.5, 14.5); cam.lookAt(0, 3.6, 0);
      }
    };
  };

  // X16: 3D 魔方九宫格同步旋转重组（27 块白橙深灰方块空中拆散旋转再咔哒拼合）
  window.LAB3D.X16 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const r = U.rng(116);
    const mats = [0xFFFFFF, 0xF97316, 0x1E293B].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.25, metalness: 0.12 }));
    const root = new THREE.Group(); root.position.y = 5.4; scene.add(root);
    const cubes = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.42, 1.42), mats[(Math.abs(x+y+z)) % 3]);
      m.castShadow = true; m.receiveShadow = true; root.add(m);
      cubes.push({ m, x: x*1.58, y: y*1.58, z: z*1.58, rx: (r()-0.5)*4, ry: (r()-0.5)*4 });
    }
    const sg = U.sign('系统级模块化重构', '拆散旧习惯 · 咔哒咬合成超级系统', '#F97316');
    sg.position.set(0, 10.6, -4); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        // Explode out 0.5..2.0s -> snap back together 2.2..3.6s!
        const exp = t < 2.2 ? U.easeInOut((t - 0.3) / 1.4) : 1 - U.easeBack(U.clamp01((t - 2.3) / 1.1));
        const e = Math.max(0, exp);
        cubes.forEach(c => {
          c.m.position.set(c.x * (1 + e * 1.45), c.y * (1 + e * 1.45), c.z * (1 + e * 1.45));
          c.m.rotation.set(c.rx * e, c.ry * e, 0);
        });
        root.rotation.set(t * 0.45, t * 0.75, 0);
        cam.position.set(0, 6.2, 16.5); cam.lookAt(0, 5.2, 0);
      }
    };
  };

  // X17: 3D 全息玻璃魔镜多层折射（5 块悬浮磨砂棱镜 + 激光折射七彩光谱）
  window.LAB3D.X17 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 22); U.floor(scene, true);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const glassM = new THREE.MeshPhysicalMaterial({ color: 0xE0F2FE, roughness: 0.1, transparent: true, opacity: 0.32, metalness: 0.1 });
    const panes = Array.from({ length: 5 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6.2, 6.2), glassM);
      m.position.set(-5 + i * 2.5, 5.0, 0); m.rotation.y = 0.25; scene.add(m); return m;
    });
    const inBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 12, 12), new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
    inBeam.rotation.z = Math.PI/2; inBeam.position.set(-10, 5.0, 0); scene.add(inBeam);
    const specCols = [0xEF4444, 0xF97316, 0xFACC15, 0x4ADE80, 0x38BDF8, 0xA855F7];
    const rays = specCols.map((c, i) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 15, 12), new THREE.MeshBasicMaterial({ color: c }));
      m.rotation.z = Math.PI/2 - (i - 2.5) * 0.08;
      m.position.set(5.5, 5.0 + (i - 2.5) * 0.7, 0); scene.add(m); return m;
    });
    const sg = U.sign('一鱼多吃内容棱镜', '一条核心观点折射出 6 平台爆款', '#38BDF8', true);
    sg.position.set(0, 10.6, -4); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        panes.forEach((p, i) => { p.rotation.y = 0.2 + Math.sin(t * 1.4 + i * 0.5) * 0.18; });
        const p = U.easeOut((t - 0.8) / 1.2);
        rays.forEach(r => { r.scale.y = Math.max(0.01, p); });
        cam.position.set(Math.sin(t * 0.4) * 5, 6.4, 17.5); cam.lookAt(0, 5.0, 0);
      }
    };
  };

  // X18: 3D 书页立体翻折知识库（厚实 3D 精装书翻飞 8 页 + 飞出金色卡片）
  window.LAB3D.X18 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const coverMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.45 });
    const pageMat  = new THREE.MeshStandardMaterial({ color: 0xFFFDF8, roughness: 0.65 });
    const orangeM  = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.3 });
    // Book covers open flat on desk
    const leftC = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.35, 7.0), coverMat); leftC.position.set(-2.65, 0.18, 0); leftC.castShadow = true; scene.add(leftC);
    const rightC = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.35, 7.0), coverMat); rightC.position.set(2.65, 0.18, 0); rightC.castShadow = true; scene.add(rightC);
    const pages = Array.from({ length: 8 }, (_, i) => {
      const piv = new THREE.Group(); piv.position.set(0, 0.4 + i * 0.04, 0); scene.add(piv);
      const pg = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.04, 6.5), i % 3 === 0 ? orangeM : pageMat);
      pg.position.x = 2.4; pg.castShadow = true; piv.add(pg);
      return { piv, t0: 0.4 + i * 0.38 };
    });
    const sg = U.sign('Obsidian 3D 知识库', '把零散灵感沉淀成随时调取的复利资产', '#F97316');
    sg.position.set(0, 7.2, -4.5); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        pages.forEach(p => { p.piv.rotation.z = U.easeInOut((t - p.t0) / 0.85) * Math.PI * 0.94; });
        cam.position.set(Math.sin(t * 0.45) * 4, 8.5, 13.5); cam.lookAt(0, 2.5, 0);
      }
    };
  };

  // X19: 3D 手机实体模型悬浮旋转 + 3 层玻璃 UI 卡片 Z 轴弹出
  window.LAB3D.X19 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const phone = new THREE.Group(); phone.position.y = 5.4; scene.add(phone);
    const body = new THREE.Mesh(new THREE.BoxGeometry(4.2, 8.4, 0.42), new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.25, metalness: 0.6 }));
    body.castShadow = true; phone.add(body);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.85, 8.0), new THREE.MeshBasicMaterial({ color: 0x1E293B }));
    scr.position.z = 0.22; phone.add(scr);
    const cards = [
      ['播放 +250%', '#F97316', 2.2], ['完播率 58%', '#10B981', 0.0], ['私信转化 ×3', '#3B82F6', -2.2]
    ].map(([txt, col, y], i) => {
      const t = U.tex(560, 220, (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = col; ctx.fillRect(0, 0, 24, h);
        ctx.fillStyle = '#0F172A'; ctx.font = '900 72px AliHealth, sans-serif'; ctx.fillText(txt, 56, 136);
      });
      const m = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.8, 0.14), new THREE.MeshStandardMaterial({ map: t, roughness: 0.25 }));
      m.position.set(0, y, 0.3); m.castShadow = true; phone.add(m); return { m, i };
    });
    return {
      scene, camera: cam,
      update(t) {
        const pop = U.easeBack(U.clamp01((t - 0.8) / 0.9));
        cards.forEach(c => { c.m.position.z = 0.35 + pop * (1.2 + c.i * 0.7); c.m.position.x = pop * (c.i - 1) * 1.1; });
        phone.rotation.y = -0.55 + U.easeInOut(t / 5.0) * 1.15;
        cam.position.set(0, 5.8, 15.5); cam.lookAt(0, 5.4, 0);
      }
    };
  };

  // X20: 3D 保险箱金属转盘密码解锁（三段咔哒对齐 + 门缝金光炸出）
  window.LAB3D.X20 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 20); U.floor(scene, true);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const steelM = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.75 });
    const goldM  = new THREE.MeshStandardMaterial({ color: 0xFBBF24, roughness: 0.2, metalness: 0.85, emissive: 0xD97706, emissiveIntensity: 0.35 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(7.2, 7.2, 5.0), steelM);
    body.position.set(0, 4.0, -2.5); body.castShadow = true; scene.add(body);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), new THREE.MeshBasicMaterial({ color: 0xFDE047 }));
    glow.position.set(0, 4.0, 0.02); scene.add(glow);
    const doorPivot = new THREE.Group(); doorPivot.position.set(-3.6, 4.0, 0.15); scene.add(doorPivot);
    const door = new THREE.Mesh(new THREE.BoxGeometry(7.2, 7.2, 0.65), steelM); door.position.x = 3.6; door.castShadow = true; doorPivot.add(door);
    const dial = new THREE.Group(); dial.position.set(3.6, 0, 0.55); doorPivot.add(dial);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.22, 16, 36), goldM); dial.add(wheel);
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.22, 0.22), goldM); sp.rotation.z = (i * Math.PI) / 4; dial.add(sp);
    }
    const sg = U.sign('解锁底层变现密码', '三把钥匙对齐 · 打开高客单金库', '#FBBF24', true);
    sg.position.set(0, 9.6, -2); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        dial.rotation.z = t < 2.2 ? U.easeInOut(t / 2.2) * Math.PI * 3 : Math.PI * 3;
        const openP = U.easeInOut((t - 2.35) / 1.4);
        doorPivot.rotation.y = -openP * 1.35;
        cam.position.set(2.5 * openP, 4.8, 15.0 - openP * 2.5); cam.lookAt(0, 4.4, 0);
      }
    };
  };
})();
