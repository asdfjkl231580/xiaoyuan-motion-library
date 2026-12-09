// 動效菜單：每個動效一段現場演示（暗場光效），按影片結構的 10 個位置分組。內容都是示範用的假口播。
const IMG = s => '<img src="assets/img/' + s + '" style="width:100%;height:100%;object-fit:cover;object-position:top;display:block">';
function glass(h, st) { return put(h, st + ";border-radius:22px;background:rgba(13,17,28,.92);border:2px solid rgba(255,255,255,.14);box-shadow:0 30px 90px rgba(0,0,0,.65)", ""); }
function chipAt(txt, x, y, t, bg) { const e = put(txt, "left:" + x + "px;top:" + y + "px;z-index:46;padding:10px 26px;border-radius:999px;font-size:34px;font-weight:900;color:#fff;background:" + (bg || CO), ""); pop(e, t); return e; }
function flowLine(x1, y1, x2, y2, t, col) { const ln = put('<svg width="1920" height="1080"><path d="M' + x1 + ' ' + y1 + ' C ' + (x1 + x2) / 2 + ' ' + (y1 - 120) + ', ' + (x1 + x2) / 2 + ' ' + (y2 + 120) + ', ' + x2 + ' ' + y2 + '" stroke="' + (col || CO) + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="1400" stroke-dashoffset="1400" fill="none" style="filter:drop-shadow(0 0 12px ' + (col || CO) + ')"/></svg>', "left:0;top:0;z-index:28", "");
  vis(ln, t, 0.05); tl.to(ln.querySelector("path"), { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, t);
  const dot = put("", "left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#fff;box-shadow:0 0 24px #fff,0 0 40px " + (col || CO) + ";z-index:29", ""); tl.set(dot, { opacity: 0 }, 0);
  tl.fromTo(dot, { opacity: 1, x: x1, y: y1 }, { x: x2, y: y2, duration: 0.7, ease: "power1.inOut", immediateRender: false }, t + 0.35); tl.to(dot, { opacity: 0, duration: 0.15 }, t + 1.05); }

// 補充用：從 a 狀態進到 b 狀態（開場前隱藏）
function ft(el, a, b, t) { tl.set(el, { opacity: 0 }, 0); tl.fromTo(el, Object.assign({ opacity: 0 }, a), Object.assign({ opacity: 1, immediateRender: false }, b), t); return el; }
function chars(txt, st, t, step, col) { const box = put([...txt].map(c => '<span style="display:inline-block;opacity:0">' + (c == " " ? "&nbsp;" : c) + '</span>').join(""), st, ""); [...box.children].forEach((c, i) => tl.fromTo(c, { opacity: 0, y: 40, scale: 1.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: false }, t + i * (step || 0.07))); return box; }
const FACE = (w, bd) => '<img src="assets/img/brand_face.jpg" style="width:' + w + 'px;height:' + w + 'px;border-radius:' + (bd == null ? "50%" : bd) + ';object-fit:cover;display:block">';
const SLOGAN = '这里只讲<span style="color:' + CO + '">普通人用得上</span>的 AI';

const AV = st => '<video src="assets/av/av.mp4" poster="assets/av/av.jpg" muted loop autoplay playsinline style="position:absolute;object-fit:cover;' + st + '"></video>';
function mkAV() { const w = put('<video src="assets/av/av.mp4" poster="assets/av/av.jpg" muted loop autoplay playsinline style="position:absolute;object-fit:cover"></video>', "overflow:hidden;opacity:0", ""); w.id = "avw0"; w.dataset.keep = 1; return w; }
const DEMOS = {
// ───── A 開場爆點 ─────
A1() { ghostSlam("挖空GitHub", 0.4, 380, 220); },
A2() { backFill("0代码挖宝", 0.2, 1.1); },
A3() { const end = flashCut([IMG("tsinghua.png"), bigWord("免", CO), IMG("llmcourse.png"), bigWord("费", "#fff", "#111"), IMG("howtocook.png"), IMG("clawd.png"), bigWord("挖", BL), IMG("trending.png")], 0.3, 0.3);
  const w = put("全是免费的", "left:0;right:0;top:380px;text-align:center;font-size:240px;font-weight:900;z-index:80;text-shadow:0 0 70px rgba(255,107,74,.8)", ""); pop(w, end); shake(end + 0.3, 1.2); burst(960, 520, end + 0.3, 50); },
A4() { put("这个仓库的星星数", "left:0;right:0;top:250px;text-align:center;font-size:64px;font-weight:900;color:#B8C4DC;z-index:40", ""); countUp(430, 360, 544495, 0.5, 1.6, 280); },
A5() { const t = put("学 AI 一定要会写代码？", "left:0;right:0;top:330px;text-align:center;font-size:130px;font-weight:900;z-index:30", ""); rise(t, 0.3); stamp("不用", 700, 520, 1.6, null, -8, "#FF4A4A"); tl.to(t, { opacity: 0.35, duration: 0.3 }, 1.8); burst(900, 620, 1.8, 40); },
// ───── B 說清楚 ─────
B1() { [["tsinghua.png", 90, 190, "清北名校课"], ["llmcourse.png", 680, 150, "AI 效率神器"], ["howtocook.png", 1270, 190, "做饭指南"]].forEach(([im, x, y, lb], i) => { const t = 0.3 + i * 1.1; const f = win(im, x, y, 560, 428, t); tl.to(f, { rotation: x < 600 ? -3 : x > 1200 ? 3 : 0, duration: 0.4 }, t + 0.5); chipAt(lb, x + 20, y + 450, t + 0.3, "rgba(61,139,255,.9)"); chipAt("免费开源", x + 330, y - 30, t + 0.45); }); stamp("全免费", 700, 660, 4.0, null, -6); },
B2() { fanToGrid(["tsinghua.png", "llmcourse.png", "howtocook.png", "clawd.png", "trending.png", "search_pet.png", "awesome.png", "ayangweb.png"].map(IMG), 0.3, 1.8, null, 400, 250); const c = put('<span class="cnum">0</span> 个项目', "left:120px;top:80px;font-size:70px;font-weight:900;z-index:60", ""); rise(c, 0.3); const o = { v: 0 }; tl.to(o, { v: 233, duration: 2.4, onUpdate: () => c.querySelector(".cnum").textContent = Math.round(o.v) }, 0.4); },
B3() { const l = '<div style="position:relative;width:1200px;height:675px">' + IMG("old38_70.jpg") + '<div style="position:absolute;left:20px;top:16px;padding:6px 18px;border-radius:10px;background:#FF4A4A;font-size:30px;font-weight:900">以前</div></div>';
  const r = '<div style="position:relative;width:1200px;height:675px">' + IMG("new38_70.jpg") + '<div style="position:absolute;right:20px;top:16px;padding:6px 18px;border-radius:10px;background:#2E9E5B;font-size:30px;font-weight:900">现在</div></div>'; slider(l, r, 360, 170, 1200, 675, 0.3, 1.6); },
B4() { const b = glass('<div style="font-size:54px;font-weight:900;line-height:1.4">“我收藏了十几个教程，<br>一个项目都没跑起来。”</div>', "left:260px;top:240px;padding:50px;white-space:normal;z-index:30;transform-origin:0 100%"); pop(b, 0.3, -2);
  const c = glass('<div style="font-size:54px;font-weight:900;line-height:1.4;color:' + CO + '">“不知道该搜什么词。”</div>', "left:900px;top:560px;padding:50px;white-space:normal;z-index:31"); pop(c, 1.5, 2); kwChip("你也是这样吗？", 660, 820, 2.8, null, 80); },
// ───── C 預告 ─────
C1() { dealAndDock(["找AI", "关键词", "热榜", "百宝箱", "挖作者"], 0.3, 0.2); capOn(0, 4.4); capOn(1, 5.4); capOn(2, 6.4); },
C2() { giftAndCode(["寻宝小抄", "高级搜索命令", "54 万星总目录"], "寻宝", 0.3, 3.2); },
C3() { const b = put('评论区打「<b style="color:' + CO + '">寻宝</b>」领小抄', "left:1420px;top:40px;padding:12px 28px;border-radius:999px;background:rgba(13,17,28,.88);border:2px solid " + CO + ";font-size:32px;font-weight:900;color:#fff;box-shadow:0 0 30px rgba(255,107,74,.45);z-index:85", ""); rise(b, 0.6, -20);
  put("（画面右上角常驻的暗号角标，开场 1 秒就出现）", "left:0;right:0;top:500px;text-align:center;font-size:44px;color:#8B95AD;z-index:10", ""); tl.fromTo(b, { scale: 1 }, { scale: 1.12, duration: 0.2, yoyo: true, repeat: 3, immediateRender: false }, 2); },
// ───── D 品牌卡 ─────
D1() { brandI3(0.3, 6.5); },
D2() { brandWave(0.3); },
D3() { const cd = put('<div style="display:flex;align-items:center;gap:60px;padding:56px 80px;border-radius:40px;background:linear-gradient(150deg,#1B2236,#0C101B);border:3px solid rgba(255,255,255,.16);box-shadow:0 40px 120px rgba(0,0,0,.7),0 0 90px rgba(61,139,255,.25);overflow:hidden;position:relative">' + FACE(300, "36px") + '<div><div style="font-size:34px;font-weight:900;color:' + BL + ';letter-spacing:8px">小源说说 AI</div><div style="font-size:170px;font-weight:900;line-height:1.1">根源</div><div style="font-size:46px;font-weight:900;color:#B8C4DC">' + SLOGAN + '</div></div><div class="sw" style="position:absolute;left:-300px;top:-50px;width:220px;height:600px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg)"></div></div>', "left:300px;top:300px;z-index:30", "");
  ft(cd, { rotationY: -95, x: -400, scale: 0.8, transformPerspective: 1400 }, { rotationY: 0, x: 0, scale: 1, duration: 0.8, ease: "back.out(1.4)" }, 0.3);
  tl.fromTo(cd.querySelector(".sw"), { x: 0 }, { x: 1900, duration: 0.9, ease: "power2.inOut", immediateRender: false }, 1.2); tl.to(cd, { y: -10, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, 1.4); },
D4() { const ph = put(FACE(170) , "left:330px;top:250px;z-index:30;border-radius:50%;box-shadow:0 0 0 6px " + CO + ",0 0 60px rgba(255,107,74,.6)", ""); pop(ph, 0.2);
  const hi = put("你们好，我是", "left:540px;top:290px;font-size:80px;font-weight:900;color:#B8C4DC;z-index:30", ""); rise(hi, 0.5, 30);
  chars("根源", "left:330px;top:440px;font-size:330px;font-weight:900;line-height:1;z-index:30;letter-spacing:20px", 0.9, 0.22);
  const bar = put("", "left:330px;top:800px;width:1000px;height:14px;border-radius:7px;background:linear-gradient(90deg," + CO + "," + BL + ");transform-origin:0 50%;z-index:30", ""); ft(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power3.out" }, 1.6);
  chars("这里只讲普通人用得上的 AI", "left:330px;top:840px;font-size:64px;font-weight:900;z-index:30", 1.9, 0.06); burst(700, 600, 1.15, 26, CO, 360); },
D5() { const cx = 960, cy = 400; const ring = put('<svg width="460" height="460"><circle cx="230" cy="230" r="215" fill="none" stroke="' + CO + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="1352" stroke-dashoffset="1352" transform="rotate(-90 230 230)" style="filter:drop-shadow(0 0 18px ' + CO + ')"/></svg>', "left:" + (cx - 230) + "px;top:" + (cy - 230) + "px;z-index:31", "");
  tl.to(ring.querySelector("circle"), { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 0.2);
  const ph = put(FACE(400), "left:" + (cx - 200) + "px;top:" + (cy - 200) + "px;z-index:30", ""); ft(ph, { clipPath: "circle(0% at 50% 50%)", scale: 1.3 }, { clipPath: "circle(50% at 50% 50%)", scale: 1, duration: 0.6, ease: "power3.out" }, 0.8);
  tl.to(ring, { scale: 1.08, duration: 0.15, yoyo: true, repeat: 1 }, 1.4); burst(cx, cy, 1.4, 40, "#fff", 480);
  chars("我是根源", "left:0;right:0;top:680px;text-align:center;font-size:150px;font-weight:900;line-height:1;z-index:30;letter-spacing:10px", 1.5, 0.1);
  const sl = put(SLOGAN, "left:0;right:0;top:870px;text-align:center;font-size:54px;font-weight:900;color:#B8C4DC;z-index:30", ""); rise(sl, 2.2, 30); },
D6() { brandSplit(0.2); },
// ───── E 章節轉場 ─────
E1() { t2(2, "第二招 · 关键词搜索", 0.3); },
E2() { dealAndDock(["找AI", "关键词", "热榜", "百宝箱", "挖作者"], -6, 0.2); const tt = put('<span style="color:' + CO + ';font-size:60px">03</span><br>逛科技热榜', "left:0;right:0;top:360px;text-align:center;font-size:130px;font-weight:900;line-height:1.2;z-index:40", ""); capOn(1, 0.2); capOn(2, 1.4); rise(tt, 1.4); burst(960, 500, 1.5, 30); },
E3() { bandWipe("第 2 招", "关键词搜索", "目标明确，直接搜", 0.3); },
E4() { progressStep(5, 2, "关键词搜索", 0.15); },
E5() { const flap = (txt, t, show) => { const e = put(txt, "left:330px;top:300px;width:460px;height:480px;border-radius:40px;background:linear-gradient(180deg,#1E2740 49.6%,#07090F 49.6%,#07090F 50.4%,#161D30 50.4%);border:3px solid rgba(255,255,255,.14);box-shadow:0 30px 80px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;font-size:330px;font-weight:900;line-height:1;z-index:30;transform-origin:50% 50%", ""); return e; };
  const a = flap("01"), b = flap("02"); rise(a, 0.2, 30); tl.to(a, { rotationX: 90, transformPerspective: 1200, opacity: 0, duration: 0.3, ease: "power2.in" }, 1.0);
  ft(b, { rotationX: -90, transformPerspective: 1200 }, { rotationX: 0, duration: 0.4, ease: "back.out(2.4)" }, 1.3); tl.to(b, { borderColor: CO, boxShadow: "0 30px 80px rgba(0,0,0,.6),0 0 80px rgba(255,107,74,.55)", duration: 0.2 }, 1.7);
  const lab = put("第二招", "left:880px;top:340px;font-size:60px;font-weight:900;color:" + CO + ";letter-spacing:10px;z-index:30", ""); rise(lab, 1.5, 30);
  chars("关键词搜索", "left:872px;top:430px;font-size:170px;font-weight:900;line-height:1.1;z-index:30", 1.7, 0.07);
  const sub = put("目标明确，直接搜", "left:880px;top:660px;font-size:52px;font-weight:900;color:#B8C4DC;z-index:30", ""); rise(sub, 2.3, 30); },
E6() { tuckAway("trending.png", "✓ 第一招", "02", "关键词搜索", 0.1); },
// ───── F 頁面講解 ─────
F1() { const f = win("clawd.png", 160, 130, 1000, 760, 0.3); popOut(f, 1440, [1050, 300, 290, 92], 1.6, 4.2, 1180, 200, 600, "跟着 AI 干活状态切动作"); popOut(f, 1440, [1225, 188, 100, 30], 4.6, 7.5, 1300, 560, 380, "6.8k 星"); },
F2() { const f = win("search_pet.png", 310, 120, 1300, 760, 0.3); lens(f, 1440, 400, 114, 1.6, 6.5, 1380, 300, 360, 3.0); chipAt("9.8k 个仓库", 1410, 690, 2.2); },
F3() { chatSend("去 GitHub 帮我挑几个好用的桌宠，顺便介绍怎么用", "帮你挑好了 5 个：<br>① BongoCat　② clawd-on-desk<br>③ VPet ……每个都附了地址和安装步骤", 550, 200, 0.8, 2.4, null, "豆包 / Claude Code"); },
F4() { terminal("zsh", ['<span style="color:#6FCF97">$</span> git clone https://github.com/ayangweb/BongoCat', "Cloning into 'BongoCat'...", "Receiving objects: 100% (4821/4821)", '<span style="color:#6FCF97">$</span> cd BongoCat && pnpm install', '<span style="color:' + CO + '">✔ 安装完成</span>'], 360, 220, 1200, 0.5, null, 0.7); },
F5() { win("awesome.png", 360, 100, 1200, 800, 0.3, null, [4, 100]); chipAt("往下拉，看 README", 1180, 60, 1.2, "rgba(61,139,255,.9)"); },
F6() { const g = win("awesome_cc_find.png", 140, 130, 1100, 764, 0.3); chipAt("Ctrl + F 页内查找", 1290, 200, 1.0, "rgba(61,139,255,.9)"); popOut(g, 1440, [160, 560, 840, 95], 2.0, 7, 1000, 400, 860, "浏览器自己反白选中的结果"); },
F7() { const f = win("ayangweb.png", 160, 130, 1100, 760, 0.3); popOut(f, 1440, [560, 102, 150, 30], 1.4, 3.6, 1290, 220, 460, "① 先点这里"); popOut(f, 1440, [935, 102, 115, 30], 4.0, 7, 1290, 520, 420, "② 再点这里"); },
// ───── G 重點標注 ─────
G1() { put("想从几千个里挑出好用的，记住", "left:0;right:0;top:300px;text-align:center;font-size:64px;font-weight:900;color:#B8C4DC;z-index:30", ""); kwChip("三道避坑筛子", 560, 430, 1.2, null, 130); },
G2() { put("Awesome 总目录", "left:0;right:0;top:250px;text-align:center;font-size:64px;font-weight:900;color:#B8C4DC;z-index:30", ""); countUp(560, 380, 544495, 0.6, 1.4, 200, " 星"); },
G3() { put("加上 stars:>1000 之后只剩", "left:0;right:0;top:250px;text-align:center;font-size:64px;font-weight:900;color:#B8C4DC;z-index:30", ""); slot("12个", 720, 400, 0.8, 240); shake(2.2, 0.8); burst(960, 560, 2.2, 40); },
G4() { const old = put('9,800 <span style="font-size:60px;color:#8B95AD">个</span>', "left:360px;top:400px;font-size:200px;font-weight:900;z-index:40", ""); rise(old, 0.3, 30);
  const cut = put("", "left:340px;top:510px;width:740px;height:16px;border-radius:8px;background:#FF4A4A;box-shadow:0 0 30px #FF4A4A;transform-origin:0 50%;z-index:41", ""); tl.set(cut, { opacity: 0 }, 0); tl.fromTo(cut, { opacity: 1, scaleX: 0, rotation: -8 }, { scaleX: 1, duration: 0.25, ease: "power3.out", immediateRender: false }, 1.6); tl.to(old, { opacity: 0.3, duration: 0.3 }, 1.8);
  const nw = put("12 个", "left:1180px;top:390px;font-size:220px;font-weight:900;color:" + CO + ";text-shadow:0 0 60px rgba(255,107,74,.8);z-index:42", ""); pop(nw, 2.2); shake(2.5, 0.8); },
G5() { const f = win("search_pet.png", 360, 140, 1200, 720, 0.3); stamp("别瞎搜", 660, 380, 1.6, null, -8); },
G6() { ["Today 今天", "This week 本周", "This month 本月"].forEach((s, i) => { const e = put(s, "left:" + (130 + i * 590) + "px;top:470px;padding:22px 46px;border-radius:999px;border:3px solid rgba(255,255,255,.3);font-size:52px;font-weight:900;color:rgba(255,255,255,.55);z-index:44", ""); rise(e, 0.3 + i * 0.1, 20); tl.to(e, { backgroundColor: CO, borderColor: CO, color: "#fff", boxShadow: "0 0 34px rgba(255,107,74,.8)", scale: 1.08, duration: 0.2 }, 1.4 + i * 0.9); }); },
G7() { const key = (txt, x, t, w) => { const k = put(txt, "left:" + x + "px;top:400px;width:" + (w || 240) + "px;height:220px;border-radius:30px;background:linear-gradient(160deg,#20283C,#0D111C);border:4px solid " + BL + ";box-shadow:0 14px 0 #0A0D16,0 0 60px rgba(61,139,255,.6);display:flex;align-items:center;justify-content:center;font-size:90px;font-weight:900;color:#fff;z-index:40", "");
    tl.set(k, { opacity: 0 }, 0); tl.fromTo(k, { opacity: 0, y: -200, scale: 1.3 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "power4.in", immediateRender: false }, t); tl.to(k, { y: 12, boxShadow: "0 2px 0 #0A0D16,0 0 90px rgba(255,107,74,.9)", borderColor: CO, duration: 0.08, yoyo: true, repeat: 1 }, t + 0.32); };
  key("Ctrl", 540, 0.5, 340); key("+", 910, 0.6, 130); key("F", 1070, 0.7); },
G8() { const sw = put('<span class="a" style="color:#fff">按事找</span><span style="display:inline-block;position:relative;width:200px;height:96px;margin:0 36px;border-radius:999px;background:#1A2236;border:3px solid rgba(255,255,255,.25);vertical-align:middle"><i class="k" style="position:absolute;left:8px;top:8px;width:74px;height:74px;border-radius:50%;background:' + BL + ';box-shadow:0 0 30px ' + BL + '"></i></span><span class="b" style="color:rgba(255,255,255,.4)">按人找</span>', "left:0;right:0;top:460px;text-align:center;font-size:100px;font-weight:900;z-index:40", ""); rise(sw, 0.3);
  tl.to(sw.querySelector(".k"), { x: 104, backgroundColor: CO, boxShadow: "0 0 40px " + CO, duration: 0.3, ease: "back.out(2)" }, 1.8); tl.to(sw.querySelector(".a"), { color: "rgba(255,255,255,.4)", duration: 0.2 }, 1.8); tl.to(sw.querySelector(".b"), { color: "#FF8466", textShadow: "0 0 40px rgba(255,107,74,.9)", duration: 0.2 }, 1.8); burst(1230, 520, 1.8, 26, CO, 260); },
G9() { pinCard("三道避坑筛子", [["看 Stars 星星数", 1.4], ["看最后更新时间", 3.0], ["看 Issues 讨论区", 4.6]], 0.3); win("search_pet.png", 700, 130, 1140, 740, 0.5); put("（左上的卡跨好几镜常驻，念到哪条勾哪条；右边照常放画面）", "left:700px;top:890px;font-size:30px;color:#8B95AD;z-index:10", ""); },
// ───── H 流程與關係 ─────
H1() { const a = glass('<div style="font-size:44px;font-weight:900;color:#8B95AD;text-align:center">github.com<br>打不开</div>', "left:200px;top:340px;width:520px;padding:70px 40px;white-space:normal;z-index:30"); rise(a, 0.3);
  const b = glass('<div style="font-size:44px;font-weight:900;line-height:1.6">豆包 · 已帮你挑好<br><span style="color:' + CO + '">附地址 + 安装步骤</span></div>', "left:1150px;top:340px;width:600px;padding:50px 40px;white-space:normal;z-index:30;border-color:rgba(255,107,74,.6)"); flowLine(730, 470, 1140, 470, 1.4); rise(b, 2.2, 40); },
H2() { waveInto(300, 520, 1400, 520, 0.4); const m = put('<img src="assets/img/brand_face.jpg" style="width:300px;height:300px;border-radius:50%;object-fit:cover;border:6px solid ' + CO + ';display:block">', "left:1250px;top:370px;z-index:30", ""); pop(m, 0.3); tl.fromTo(m, { scale: 1 }, { scale: 1.1, duration: 0.15, yoyo: true, repeat: 3, immediateRender: false }, 1.7); },
H3() { codeRain(0.2, 6.5, ["tl.to(el,{x:120})", "at('S04','乐谱')", "put(html,css)", "burst(960,540)", "render -q delivery", "fps=30", "ffmpeg -i"]); countUp(520, 380, 3600, 0.6, 1.8, 220, " 行"); },
H4() { const circ = (txt, x, col, t) => { const c = put(txt, "left:" + x + "px;top:320px;width:400px;height:400px;border-radius:50%;border:6px solid " + col + ";box-shadow:0 0 60px " + col + "88;display:flex;align-items:center;justify-content:center;text-align:center;font-size:60px;font-weight:900;white-space:normal;background:rgba(13,17,28,.9);z-index:40", ""); pop(c, t); };
  circ("宝藏<br>作者", 300, BL, 0.3); circ("你的<br>痛点", 1220, CO, 1.2); flowLine(700, 520, 1220, 520, 2.0); chipAt("同频", 890, 380, 2.6); },
H5() { [["brand_face.jpg", "Claude Code"], ["brand_face.jpg", "HyperFrames"], ["brand_face.jpg", "我的声音"]].forEach(([im, n], i) => iconCard(im, n, 300 + i * 500, 360, 0.4 + i * 0.5)); },
// ───── I 收束 ─────
I1() { checklist([["找 AI 跑腿", 0.8], ["关键词 + 看星星", 1.6], ["逛热榜", 2.4], ["翻百宝箱", 3.2], ["挖作者", 4.0]], 560, 200); },
I2() { cheatSheet("GitHub 五招寻宝小抄", [["需求模糊", "派 AI 跑腿", 1], ["目标明确", "搜关键词 + 看 Stars", 2], ["脑子空空", "去 Explore 刷 Trending", 3], ["找压箱底经典", "翻 Awesome 百宝箱", 4], ["遇上神仙作者", "翻主页 Repositories + Stars", 5]], 0.2); },
I3() { fling("脑子里冒出奇怪点子", "早有人替你做好了", 0.3, 1.8, null, "做好了"); burst(960, 520, 2.6, 40); },
I4() { callbackSlam("开场说的那句", "0 剪辑", 0.3, 1.0); },
// ───── J 內容鉤子 ─────
J1() { const ph = put('<img src="assets/img/brand_face.jpg" style="width:240px;height:240px;border-radius:50%;object-fit:cover;display:block;border:6px solid ' + CO + ';box-shadow:0 0 60px rgba(255,107,74,.6)">', "left:500px;top:420px;z-index:40", ""); pop(ph, 0.3); followBtn(1.8, 820, 480); },
J2() { packUp(["GitHub 五招<br>寻宝小抄", "高级搜索<br>命令", "Awesome<br>总目录"], "寻宝百宝箱", "寻宝", 0.3, 2.2); },
J3() { commentSend("这份清单我整理好了", "寻宝", 0.2, 1.9, 2.9); },
// ───── K 數字人版式（示範片段是現有的「根源 -- 1」分身，靜音循環）─────
K1() { mkAV(); avShow(0, "K1", 0.02); avTitle("一行代码看不懂", '也能把 <span style="color:' + CO + '">GitHub 挖空</span>', 0.4, 1.3); burst(900, 860, 1.6, 30); chipAt("评论区打「寻宝」领小抄", 1420, 50, 2.2); },
K2() { mkAV(); avShow(0, "K2", 0.1); const f = win("search_pet.png", 720, 150, 1120, 720, 0.6); lens(f, 1440, 400, 114, 1.8, 6.5, 1400, 330, 320, 3.0); chipAt("9.8k 个仓库", 1380, 690, 2.6); },
K3() { const c = put(AV("left:-472px;top:-40px;width:1600px;height:900px"), "left:120px;top:150px;width:560px;height:700px;border-radius:32px;overflow:hidden;border:5px solid rgba(255,255,255,.22);box-shadow:0 40px 110px rgba(0,0,0,.6);z-index:20", ""); pop(c, 0.2);
  const tg = put("根源", "left:150px;top:770px;padding:8px 28px;border-radius:14px;background:" + CO + ";font-size:38px;font-weight:900;color:#fff;z-index:24", ""); pop(tg, 0.7);
  put("挑开源项目，看三样", "left:790px;top:190px;font-size:76px;font-weight:900;z-index:30", ""); 
  ["看 Stars 星星数", "看最后更新时间", "看 Issues 讨论区"].forEach((x, i) => { const e = glass('<b style="color:' + CO + ';margin-right:24px">0' + (i + 1) + '</b>' + x, "left:790px;top:" + (340 + i * 150) + "px;padding:26px 44px;font-size:58px;font-weight:900;z-index:30"); rise(e, 1.0 + i * 0.9, 40); }); },
K4() { mkAV(); const f = win("search_pet.png", 200, 110, 1280, 780, 0.3); lens(f, 1440, 400, 114, 1.6, 6.5, 1150, 240, 340, 3.0); chipAt("9.8k 个仓库", 1130, 620, 2.4); avShow(0, "K4", 0.5); },
K5() { mkAV(); avShow(0, "K5", 0.02); avCards("为什么我只推荐这三个", [["免费", "不用付一分钱", 0.8], ["有人维护", "上周还在更新", 2.1], ["看得懂", "说明书有中文", 3.4]], 0.3); },
};
