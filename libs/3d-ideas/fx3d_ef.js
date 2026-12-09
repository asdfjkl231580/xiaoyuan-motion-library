// 维度 E（科幻粒子与宇宙动力学 X21–X25）& 维度 F（电影镜头与超现实空间 X26–X30）
(function () {
  const U = window.LAB3D_UTIL;

  // X21: 3D 星系旋臂粒子黑洞引力（2,400 颗粒子双旋臂螺旋星系高速公转）
  window.LAB3D.X21 = () => {
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x03050B);
    const cam = new THREE.PerspectiveCamera(50, 16/9, 0.1, 140);
    const r = U.rng(121);
    const N = 2400, pos = new Float32Array(N*3), col = new Float32Array(N*3);
    const c1 = new THREE.Color(0xF97316), c2 = new THREE.Color(0x38BDF8);
    for (let i = 0; i < N; i++) {
      const arm = i % 3;
      const rad = Math.pow(r(), 0.7) * 14 + 1.2;
      const ang = (arm / 3) * Math.PI * 2 + rad * 0.55 + (r() - 0.5) * 0.65;
      pos[i*3] = Math.cos(ang) * rad; pos[i*3+1] = (r() - 0.5) * (1.8 / (rad * 0.35 + 0.5)); pos[i*3+2] = Math.sin(ang) * rad;
      const c = c1.clone().lerp(c2, rad / 15);
      col[i*3] = c.r; col[i*3+1] = c.g; col[i*3+2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const gal = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.22, vertexColors: true, transparent: true, opacity: 0.92 }));
    scene.add(gal);
    const bh = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 24), new THREE.MeshBasicMaterial({ color: 0x000000 })); scene.add(bh);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.12, 16, 48), new THREE.MeshBasicMaterial({ color: 0xFBBF24 }));
    ring.rotation.x = Math.PI/2; scene.add(ring);
    return {
      scene, camera: cam,
      update(t) {
        gal.rotation.y = t * 0.45;
        const p = U.easeInOut(t / 5.4);
        cam.position.set(0, 12.5 - p * 8.5, 19 - p * 8.5); cam.lookAt(0, 0, 0);
      }
    };
  };

  // X22: 3D DNA 双螺旋信息链旋转（双股螺旋阶梯 + 28 对发光碱基横梁）
  window.LAB3D.X22 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 22);
    const cam = new THREE.PerspectiveCamera(46, 16/9, 0.1, 100);
    const dna = new THREE.Group(); scene.add(dna);
    const mA = new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x0284C7, emissiveIntensity: 0.6 });
    const mB = new THREE.MeshStandardMaterial({ color: 0xF97316, emissive: 0xEA580C, emissiveIntensity: 0.6 });
    const barM = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.3, metalness: 0.6 });
    for (let i = 0; i < 28; i++) {
      const y = -8 + i * 0.62, a = i * 0.45;
      const x1 = Math.cos(a) * 2.6, z1 = Math.sin(a) * 2.6;
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), mA); s1.position.set(x1, y, z1); dna.add(s1);
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), mB); s2.position.set(-x1, y, -z1); dna.add(s2);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 8), barM);
      bar.position.set(0, y, 0); bar.rotation.z = Math.PI/2; bar.rotation.y = -a; dna.add(bar);
    }
    const sg = U.sign('爆款底层双螺旋', '痛点基因 × 视觉基因 · 缺一不可', '#38BDF8', true);
    sg.position.set(6.5, 1.5, -2); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        dna.rotation.y = t * 1.1; dna.rotation.z = 0.25;
        cam.position.set(2.5, 1.0, 15.5); cam.lookAt(2.2, 0.5, 0);
      }
    };
  };

  // X23: 3D 神经网络脉冲脑核矩阵（64 悬浮节点 + 140 突触连线 + 高能脉冲）
  window.LAB3D.X23 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 24);
    const cam = new THREE.PerspectiveCamera(46, 16/9, 0.1, 100);
    const r = U.rng(123);
    const brain = new THREE.Group(); scene.add(brain);
    const nodes = Array.from({ length: 64 }, () => {
      const th = r() * 6.28, ph = Math.acos(2 * r() - 1), rad = 3.2 + r() * 2.8;
      return new THREE.Vector3(Math.sin(ph)*Math.cos(th)*rad, Math.cos(ph)*rad, Math.sin(ph)*Math.sin(th)*rad);
    });
    const nMat = new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x0EA5E9, emissiveIntensity: 0.7 });
    nodes.forEach(v => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), nMat); s.position.copy(v); brain.add(s); });
    const linePts = [];
    for (let i = 0; i < nodes.length; i++) for (let j = i+1; j < nodes.length; j++) {
      if (nodes[i].distanceTo(nodes[j]) < 3.1) linePts.push(nodes[i], nodes[j]);
    }
    const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(linePts), new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.28 }));
    brain.add(lines);
    const pulses = Array.from({ length: 14 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), new THREE.MeshBasicMaterial({ color: 0xF97316 }));
      brain.add(m); return { m, a: nodes[i % nodes.length], b: nodes[(i*7 + 5) % nodes.length], off: i * 0.2 };
    });
    return {
      scene, camera: cam,
      update(t) {
        brain.rotation.y = t * 0.4; brain.rotation.x = Math.sin(t * 0.5) * 0.2;
        pulses.forEach(p => { p.m.position.lerpVectors(p.a, p.b, (t * 0.9 + p.off) % 1); });
        cam.position.set(0, 1.5, 14.5); cam.lookAt(0, 0, 0);
      }
    };
  };

  // X24: 3D 粒子流体波浪矩阵（32×32 = 1,024 根发光立柱涌动成能量海洋）
  window.LAB3D.X24 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 26);
    const cam = new THREE.PerspectiveCamera(46, 16/9, 0.1, 120);
    const G = 26, N = G * G;
    const geo = new THREE.BoxGeometry(0.45, 1.0, 0.45);
    const mat = new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x0369A1, emissiveIntensity: 0.45, roughness: 0.2 });
    const inst = new THREE.InstancedMesh(geo, mat, N);
    scene.add(inst);
    const dummy = new THREE.Object3D();
    return {
      scene, camera: cam,
      update(t) {
        let idx = 0;
        for (let ix = 0; ix < G; ix++) for (let iz = 0; iz < G; iz++) {
          const x = (ix - G/2) * 0.85, z = (iz - G/2) * 0.85;
          const h = 2.6 + Math.sin(x * 0.45 + t * 2.6) * 1.4 + Math.cos(z * 0.45 - t * 2.0) * 1.2;
          dummy.position.set(x, h / 2, z);
          dummy.scale.set(1, Math.max(0.2, h), 1);
          dummy.updateMatrix();
          inst.setMatrixAt(idx++, dummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
        cam.position.set(Math.sin(t * 0.3) * 6, 10.5, 19.5); cam.lookAt(0, 2.2, 0);
      }
    };
  };

  // X25: 3D 空间虫洞光环超光速穿行（28 道发光六边形时空光环迎面飞掠）
  window.LAB3D.X25 = () => {
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x04060E);
    scene.fog = new THREE.Fog(0x04060E, 14, 72);
    const cam = new THREE.PerspectiveCamera(62, 16/9, 0.1, 100);
    const rings = Array.from({ length: 28 }, (_, i) => {
      const col = i % 3 === 0 ? 0xF97316 : (i % 2 === 0 ? 0x38BDF8 : 0xA855F7);
      const m = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.12, 8, 6), new THREE.MeshBasicMaterial({ color: col }));
      m.position.z = -i * 2.8; m.rotation.z = i * 0.18; scene.add(m); return m;
    });
    return {
      scene, camera: cam,
      update(t) {
        rings.forEach((r, i) => {
          let z = ((-i * 2.8 + t * 18) % 78.4);
          if (z > 6) z -= 78.4;
          r.position.z = z; r.rotation.z = i * 0.18 + t * 0.6;
        });
        cam.position.set(Math.sin(t * 1.4) * 0.6, Math.cos(t * 1.1) * 0.5, 5);
        cam.lookAt(0, 0, -20);
      }
    };
  };

  // X26: 3D 无限回廊镜面门中门穿行（10 道白橙巨型拱门排成无尽隧道）
  window.LAB3D.X26 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 30); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(52, 16/9, 0.1, 120);
    const whiteM = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.35 });
    const orangeM = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.3 });
    for (let i = 0; i < 12; i++) {
      const g = new THREE.Group(); g.position.set(0, 0, -i * 6.0);
      const mat = i % 2 === 0 ? whiteM : orangeM;
      [-4.2, 4.2].forEach(x => { const c = new THREE.Mesh(new THREE.BoxGeometry(1.1, 8.2, 0.9), mat); c.position.set(x, 4.1, 0); c.castShadow = true; g.add(c); });
      const top = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.2, 0.9), mat); top.position.set(0, 8.2, 0); top.castShadow = true; g.add(top);
      scene.add(g);
    }
    const endSign = U.sign('突破认知边界', '穿过 10 道旧门槛 · 看见新世界', '#F97316');
    endSign.position.set(0, 4.5, -69); scene.add(endSign);
    return {
      scene, camera: cam,
      update(t) {
        const p = U.easeInOut(t / 5.4);
        cam.position.set(0, 3.8, 7 - p * 60); cam.lookAt(0, 4.2, -70);
      }
    };
  };

  // X27: 3D 实体巨字石碑雕塑环绕（厚重 3D 雕塑方碑矗立浅色广场 + 移动太阳扫出动态长影）
  window.LAB3D.X27 = () => {
    const scene = new THREE.Scene(); const { sun } = U.studio(scene, false, 26); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const words = ['破', '局', '思', '维'];
    const orangeM = new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.25 });
    const darkM = new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.35 });
    words.forEach((ch, i) => {
      const t = U.tex(420, 520, (ctx, w, h) => {
        ctx.fillStyle = i === 0 ? '#F97316' : '#0F172A'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF'; ctx.font = '900 290px HouDiHei, AliHealth, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(ch, w/2, 365);
      });
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 4.8, 1.4),
        [darkM, darkM, orangeM, darkM, new THREE.MeshStandardMaterial({ map: t, roughness: 0.3 }), darkM]
      );
      m.position.set(-6.0 + i * 4.0, 2.4, 0); m.castShadow = true; m.receiveShadow = true; scene.add(m);
    });
    return {
      scene, camera: cam,
      update(t) {
        // Dynamic sweeping sunlight casting dramatic moving shadows across the floor!
        const sa = -0.9 + (t / 5.4) * 1.8;
        sun.position.set(Math.sin(sa) * 26, 18, Math.cos(sa) * 22);
        cam.position.set(-5 + U.easeInOut(t / 5.4) * 10, 6.2, 16.5); cam.lookAt(0, 2.6, 0);
      }
    };
  };

  // X28: 3D 雷达波纹地形扫描探测（立体网格盆地扩散发光扫描球波 + 点亮 5 个红点盲区）
  window.LAB3D.X28 = () => {
    const scene = new THREE.Scene(); U.studio(scene, true, 24);
    const cam = new THREE.PerspectiveCamera(46, 16/9, 0.1, 100);
    const grid = new THREE.GridHelper(28, 28, 0x0EA5E9, 0x1E293B); scene.add(grid);
    const wave = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.45, 48), new THREE.MeshBasicMaterial({ color: 0x38BDF8, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    wave.rotation.x = -Math.PI/2; wave.position.y = 0.08; scene.add(wave);
    const targets = [[-6,-4],[5,-5],[7,3],[-4,6],[2,1]].map(([x,z], i) => {
      const d = Math.hypot(x, z);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.2, 12), new THREE.MeshBasicMaterial({ color: 0xF43F5E }));
      pin.position.set(x, 1.6, z); scene.add(pin);
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 16), new THREE.MeshBasicMaterial({ color: 0xF43F5E }));
      top.position.set(x, 3.4, z); scene.add(top);
      return { pin, top, dist: d };
    });
    const sg = U.sign('3D 盲区声呐扫描', '精准锁定 5 处你看不见的流量卡点', '#38BDF8', true);
    sg.position.set(0, 8.2, -8); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        const rad = ((t * 5.2) % 14.5) + 0.5;
        wave.scale.setScalar(rad * 2.2);
        wave.material.opacity = Math.max(0.05, 1 - rad / 15);
        targets.forEach(tg => {
          const lit = rad >= tg.dist;
          tg.pin.scale.y = lit ? 1 : 0.05; tg.top.visible = lit;
        });
        cam.position.set(Math.sin(t * 0.35) * 14, 11.5, Math.cos(t * 0.35) * 14); cam.lookAt(0, 1.2, 0);
      }
    };
  };

  // X29: 3D 悬浮孤岛 + 粒子瀑布微缩景观（倒锥岩石空岛 + 顶端建筑 + 发光瀑布倾泻）
  window.LAB3D.X29 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 24);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const r = U.rng(129);
    const island = new THREE.Group(); island.position.y = 4.5; scene.add(island);
    const rock = new THREE.Mesh(new THREE.ConeGeometry(5.2, 6.2, 7), new THREE.MeshStandardMaterial({ color: 0x64748B, flatShading: true }));
    rock.rotation.x = Math.PI; rock.position.y = -3.1; rock.castShadow = true; island.add(rock);
    const grass = new THREE.Mesh(new THREE.CylinderGeometry(5.3, 5.2, 0.7, 7), new THREE.MeshStandardMaterial({ color: 0x84CC16, flatShading: true }));
    grass.position.y = 0.35; island.add(grass);
    const house = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 2.4), new THREE.MeshStandardMaterial({ color: 0xFFFFFF }));
    house.position.set(-0.8, 1.8, -0.5); house.castShadow = true; island.add(house);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.2, 1.4, 4), new THREE.MeshStandardMaterial({ color: 0xF97316 }));
    roof.rotation.y = Math.PI/4; roof.position.set(-0.8, 3.6, -0.5); island.add(roof);
    // Particle waterfall pouring off right cliff!
    const N = 320, pos = new Float32Array(N*3), ph = Array.from({length: N}, () => ({ x: (r()-0.5)*1.4, off: r() }));
    const wGeo = new THREE.BufferGeometry(); wGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const water = new THREE.Points(wGeo, new THREE.PointsMaterial({ color: 0x38BDF8, size: 0.24 }));
    island.add(water);
    return {
      scene, camera: cam,
      update(t) {
        island.position.y = 4.5 + Math.sin(t * 1.5) * 0.45;
        island.rotation.y = t * 0.28;
        const arr = wGeo.attributes.position.array;
        for (let i = 0; i < N; i++) {
          const p = (t * 0.65 + ph[i].off) % 1;
          arr[i*3] = 4.8 + p * 0.8; arr[i*3+1] = 0.2 - p * p * 10.5; arr[i*3+2] = ph[i].x;
        }
        wGeo.attributes.position.needsUpdate = true;
        cam.position.set(0, 7.2, 16.5); cam.lookAt(0, 4.2, 0);
      }
    };
  };

  // X30: 3D 巨型时钟表盘时间加速（金属立体表盘 + 飞转指针 + 漂浮日历片）
  window.LAB3D.X30 = () => {
    const scene = new THREE.Scene(); U.studio(scene, false, 20); U.floor(scene, false);
    const cam = new THREE.PerspectiveCamera(44, 16/9, 0.1, 100);
    const clk = new THREE.Group(); clk.position.y = 5.4; scene.add(clk);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.45, 20, 48), new THREE.MeshStandardMaterial({ color: 0x0F172A, metalness: 0.6, roughness: 0.25 }));
    rim.castShadow = true; clk.add(rim);
    const face = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.5, 0.35, 48), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.3 }));
    face.rotation.x = Math.PI/2; clk.add(face);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const tk = new THREE.Mesh(new THREE.BoxGeometry(0.18, i % 3 === 0 ? 0.7 : 0.4, 0.15), new THREE.MeshStandardMaterial({ color: i % 3 === 0 ? 0xF97316 : 0x334155 }));
      tk.position.set(Math.sin(a) * 3.7, Math.cos(a) * 3.7, 0.25); tk.rotation.z = -a; clk.add(tk);
    }
    const hHand = new THREE.Group(); hHand.position.z = 0.32; clk.add(hHand);
    const hm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.3, 0.16), new THREE.MeshStandardMaterial({ color: 0x0F172A })); hm.position.y = 1.0; hHand.add(hm);
    const mHand = new THREE.Group(); mHand.position.z = 0.44; clk.add(mHand);
    const mm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.14), new THREE.MeshStandardMaterial({ color: 0xF97316 })); mm.position.y = 1.5; mHand.add(mm);
    const sg = U.sign('10 倍压缩时间成本', '别人干 3 天 · AI 流水线 30 分钟出片', '#F97316');
    sg.position.set(0, 11.2, -3); scene.add(sg);
    return {
      scene, camera: cam,
      update(t) {
        const sp = Math.pow(t, 1.8) * 1.9;
        mHand.rotation.z = -sp; hHand.rotation.z = -sp / 12;
        clk.rotation.y = Math.sin(t * 0.7) * 0.28;
        cam.position.set(0, 6.2, 16.5); cam.lookAt(0, 5.8, 0);
      }
    };
  };
})();
