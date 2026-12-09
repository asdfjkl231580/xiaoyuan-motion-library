// 核准動效 v1（2026-11-30 主人在挑選頁核准）：把原本只寫在示範頁裡的 12 個動效整理成函數。
// 用法和規則見 动效库/动画效果规范_v1.md。要跟 fx.js 一起載入（先 fx.js，再這個檔）。
// 共同約定：t = 開始秒數（用 at()/T() 算），t1 = 結束秒數（不填就不自動收掉）；每個函數回傳它建立的元素陣列，可交給 off() 收掉。
// 只動 transform / opacity / clip-path / filter；所有元素開場前先隱藏。

function k_glass(h, st) { return put(h, st + ";border-radius:22px;background:rgba(13,17,28,.92);border:2px solid rgba(255,255,255,.14);box-shadow:0 30px 90px rgba(0,0,0,.65)", ""); }
function k_ft(el, a, b, t) { t = Math.max(t, 0.02); tl.set(el, { opacity: 0 }, 0); tl.fromTo(el, Object.assign({ opacity: 0 }, a), Object.assign({ opacity: 1, immediateRender: false }, b), t); return el; }
function k_chip(txt, x, y, t, bg) { const e = put(txt, "left:" + x + "px;top:" + y + "px;z-index:46;padding:10px 26px;border-radius:999px;font-size:34px;font-weight:900;color:#fff;background:" + (bg || CO), ""); pop(e, Math.max(t, 0.02)); return e; }
function k_end(els, t1) { if (t1 != null) off(els, t1); return els; }
function k_face(w, h, extra) { return '<img src="assets/img/brand_face.jpg" style="width:' + w + 'px;height:' + h + 'px;object-fit:cover;display:block;' + (extra || "") + '">'; }
// 兩段文字互換（不用改 textContent，倒著拖時間軸也不會錯）
function k_swap(box, a, b, t) { box.innerHTML = '<span class="k0" style="color:#8B95AD">' + a + '</span><span class="k1" style="position:absolute;left:0;top:0;color:#fff;opacity:0">' + b + '</span>'; box.style.position = "relative"; tl.set(box.querySelector(".k0"), { opacity: 0 }, t); tl.set(box.querySelector(".k1"), { opacity: 1 }, t); }
const K_SLOGAN = '这里只讲<span style="color:' + CO + '">普通人用得上</span>的 AI';

// ── A2 人後大字灌色：word ≤ 6 個字；tFill = 灌色開始（踩在主題詞上）──
function backFill(word, t, tFill, t1, o) { o = o || {}; const sz = o.size || Math.min(330, Math.floor(1700 / [...word].length)), top = o.top || 250;
  const base = "left:0;right:0;top:" + top + "px;text-align:center;font-size:" + sz + "px;font-weight:900;letter-spacing:-8px;";
  const bk = put(word, base + "color:transparent;-webkit-text-stroke:5px " + CO + ";z-index:8", "");
  const fill = put(word, base + "color:" + CO + ";text-shadow:0 0 80px rgba(255,107,74,.7);clip-path:inset(100% 0 0 0);z-index:9", "");
  rise(bk, t, 80); vis(fill, t, 0.05); tl.to(fill, { clipPath: "inset(0% 0 0 0)", duration: 1.1, ease: "power2.inOut" }, tFill == null ? t + 0.9 : tFill);
  const ph = put(k_face(440, 520, "border-radius:36px;border:5px solid rgba(255,255,255,.25);box-shadow:0 40px 120px rgba(0,0,0,.85)"), "left:740px;top:" + (top + 50) + "px;z-index:20", ""); pop(ph, t + 0.2);
  return k_end([bk, fill, ph], t1); }

// ── C2 贈品清單 + 評論卡打暗號：gifts 2–4 條；tCode = 評論框打出暗號的時間（踩在口播的暗號上）──
function giftAndCode(gifts, code, t, tCode, t1, step) { step = step || 0.6; const els = [];
  gifts.forEach((g, i) => { const e = k_glass('<span style="color:' + CO + '">✦</span> ' + g, "left:170px;top:" + (250 + i * 150 - (gifts.length - 3) * 40) + "px;padding:22px 40px;font-size:56px;font-weight:900;z-index:40"); rise(e, t + i * step, 40); els.push(e); });
  const cb = k_glass('<div style="font-size:30px;font-weight:900;color:#8B95AD;margin-bottom:18px">评论区</div><div style="display:flex;align-items:center;gap:18px;padding:18px 26px;border-radius:999px;background:#1A1F2E;border:3px solid #333C55"><span class="tx" style="flex:1;font-size:52px;font-weight:900"></span><span style="padding:12px 34px;border-radius:999px;background:' + CO + ';font-size:34px;font-weight:900;color:#fff">发送</span></div>', "left:1060px;top:360px;width:720px;padding:34px;z-index:40;white-space:normal");
  rise(cb, Math.max(t + 0.3, tCode - 1.0)); k_swap(cb.querySelector(".tx"), "说点什么…", code, tCode); burst(1300, 520, tCode + 0.05, 36, CO, 300); els.push(cb);
  return k_end(els, t1); }

// ── D2 品牌卡：聲波流進頭像 ──
function brandWave(t, t1) { const ph = put(k_face(380, 380, "border-radius:50%;border:6px solid " + CO + ";box-shadow:0 0 80px rgba(255,107,74,.6)"), "left:330px;top:330px;z-index:30", ""); pop(ph, t);
  waveInto(900, 520, 520, 520, t + 0.3);
  const nm = put('<div style="font-size:150px;font-weight:900;line-height:1.1">根源</div><div style="font-size:44px;font-weight:900;color:#B8C4DC">' + K_SLOGAN + '</div>', "left:860px;top:400px;z-index:30", ""); rise(nm, t + 1.9);
  return k_end([ph, nm], t1); }

// ── D6 品牌卡：左右分屏；tags = 三個定位標籤 ──
function brandSplit(t, t1, tags) { tags = tags || ["GitHub", "AI 工具", "保姆教程"];
  const L = put(k_face(860, 1080), "left:0;top:0;z-index:20;overflow:hidden", ""); k_ft(L, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.inOut" }, t);
  const sh = put("", "left:560px;top:0;width:300px;height:1080px;background:linear-gradient(90deg,transparent,#07090F);z-index:21", ""); vis(sh, t, 0.3);
  const bar = put("", "left:856px;top:0;width:10px;height:1080px;background:" + CO + ";box-shadow:0 0 40px " + CO + ";transform-origin:50% 0;z-index:22", ""); k_ft(bar, { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "power3.out" }, t + 0.3);
  const nm = put("根源", "left:960px;top:230px;font-size:260px;font-weight:900;line-height:1;z-index:30", ""); k_ft(nm, { x: 300 }, { x: 0, duration: 0.5, ease: "expo.out" }, t + 0.7);
  const sl = put(K_SLOGAN, "left:966px;top:530px;font-size:50px;font-weight:900;color:#B8C4DC;z-index:30", ""); rise(sl, t + 1.1, 30);
  const cs = tags.map((k, i) => k_chip(k, 966 + i * 250, 680, t + 1.6 + i * 0.18, i == 1 ? BL : (i == 2 ? "#2A3350" : CO)));
  return k_end([L, sh, bar, nm, sl].concat(cs), t1); }

// ── E3 章節轉場：斜色帶掃過；no 例「第 2 招」，title ≤ 8 個字 ──
function bandWipe(no, title, sub, t, t1) { const band = (col, tt, z) => { const b = put("", "left:-900px;top:-300px;width:900px;height:1700px;background:" + col + ";transform:skewX(-18deg);z-index:" + z, ""); tl.set(b, { opacity: 0 }, 0); tl.fromTo(b, { opacity: 1, x: 0, skewX: -18 }, { x: 3400, skewX: -18, duration: 0.75, ease: "power3.inOut", immediateRender: false }, tt); tl.set(b, { opacity: 0 }, tt + 0.76); };
  t = Math.max(t, 0.02); band(CO, t, 60); band(BL, t + 0.12, 59);
  const a = put(no, "left:0;right:0;top:300px;text-align:center;font-size:70px;font-weight:900;color:" + CO + ";letter-spacing:14px;z-index:40", ""); vis(a, t + 0.45, 0.05);
  const b = put(title, "left:0;right:0;top:400px;text-align:center;font-size:" + Math.min(210, Math.floor(1700 / [...title].length)) + "px;font-weight:900;line-height:1.1;z-index:40", ""); k_ft(b, { x: -160 }, { x: 0, duration: 0.5, ease: "expo.out" }, t + 0.45);
  const els = [a, b]; if (sub) { const c = put(sub, "left:0;right:0;top:680px;text-align:center;font-size:56px;font-weight:900;color:#B8C4DC;z-index:40", ""); rise(c, t + 1.0, 30); els.push(c); }
  return k_end(els, t1); }

// ── E4 章節轉場：進度條走一格；n = 總章數（3–7），cur = 這一章是第幾章（從 1 算）──
function progressStep(n, cur, title, t, t1) { const G = 24, W = Math.min(300, Math.floor((1700 - (n - 1) * G) / n)), X0 = (1920 - (n * W + (n - 1) * G)) / 2, els = [], k = cur - 1;
  for (let i = 0; i < n; i++) { const bg = put("", "left:" + (X0 + i * (W + G)) + "px;top:200px;width:" + W + "px;height:18px;border-radius:9px;background:" + (i < k ? CO : "rgba(255,255,255,.14)") + ";z-index:30", ""); rise(bg, t + i * 0.05, 20); els.push(bg);
    if (i == k) { const f = put("", "left:" + (X0 + i * (W + G)) + "px;top:200px;width:" + W + "px;height:18px;border-radius:9px;background:" + CO + ";box-shadow:0 0 30px " + CO + ";transform-origin:0 50%;z-index:31", ""); k_ft(f, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, t + 0.5); els.push(f); } }
  const big = put('<span style="color:' + CO + '">' + cur + '</span><span style="font-size:120px;color:#5A6580"> / ' + n + '</span>', "left:0;right:0;top:300px;text-align:center;font-size:280px;font-weight:900;line-height:1;z-index:30", ""); k_ft(big, { scale: 0.5 }, { scale: 1, duration: 0.45, ease: "back.out(2)" }, t + 0.7);
  const tt = put(title, "left:0;right:0;top:640px;text-align:center;font-size:" + Math.min(150, Math.floor(1700 / [...title].length)) + "px;font-weight:900;z-index:30", ""); rise(tt, t + 1.15); burst(X0 + k * (W + G) + W, 209, t + 1.2, 22, CO, 260);
  return k_end(els.concat([big, tt]), t1); }

// ── E6 章節轉場：上一章收進角落；prevImg = 上一章最後那張截圖檔名，prevLabel 例「✓ 第一招」──
function tuckAway(prevImg, prevLabel, no, title, t, t1) { t = Math.max(t, 0.02);
  const old = k_glass('<div style="width:1500px;height:800px;overflow:hidden;border-radius:20px"><img src="assets/img/' + prevImg + '" style="width:100%;height:100%;object-fit:cover;object-position:top;display:block"></div>', "left:210px;top:140px;z-index:25;transform-origin:0 0"); vis(old, t, 0.01);
  tl.to(old, { scale: 0.16, x: -150, y: 700, duration: 0.6, ease: "power3.inOut" }, t + 0.5);
  const ck = put(prevLabel, "left:330px;top:880px;font-size:38px;font-weight:900;color:#6EE7A0;z-index:30", ""); rise(ck, t + 1.1, 20);
  const a = put(no, "left:0;right:0;top:170px;text-align:center;font-size:150px;font-weight:900;color:transparent;-webkit-text-stroke:5px " + BL + ";z-index:28", ""); k_ft(a, { scale: 2.4 }, { scale: 1, duration: 0.5, ease: "expo.out" }, t + 0.9);
  const b = put(title, "left:0;right:0;top:380px;text-align:center;font-size:" + Math.min(220, Math.floor(1700 / [...title].length)) + "px;font-weight:900;line-height:1.1;z-index:30", ""); k_ft(b, { scale: 3, filter: "blur(24px)" }, { scale: 1, filter: "blur(0px)", duration: 0.55, ease: "expo.out" }, t + 1.05); burst(960, 500, t + 1.5, 36);
  return k_end([old, ck, a, b], t1); }

// ── G9 常駐打勾卡：items = [[文字, 打勾秒數], …] 2–4 條；卡在 t 出現、t1 收掉，中間跨幾鏡都留著 ──
function pinCard(title, items, t, t1, x, y) { x = x == null ? 70 : x; y = y == null ? 150 : y;
  const card = k_glass('<div style="font-size:32px;font-weight:900;color:#8B95AD;margin-bottom:18px">' + title + '</div>' + items.map(([s], i) => '<div class="sv" style="display:flex;align-items:center;gap:18px;font-size:40px;font-weight:900;color:rgba(255,255,255,.45);margin-top:14px"><b class="bx" style="position:relative;width:50px;height:50px;border-radius:12px;border:4px solid ' + BL + ';display:inline-flex;align-items:center;justify-content:center;font-size:34px;color:#fff"><i class="n" style="font-style:normal">' + (i + 1) + '</i><i class="c" style="font-style:normal;position:absolute;opacity:0">✓</i></b>' + s + '</div>').join(""), "left:" + x + "px;top:" + y + "px;width:560px;padding:34px;white-space:normal;z-index:60"); rise(card, t, 40);
  [...card.querySelectorAll(".sv")].forEach((r, i) => { const tk = items[i][1], b = r.querySelector(".bx"); tl.to(r, { color: "#fff", duration: 0.2 }, tk); tl.set(b.querySelector(".n"), { opacity: 0 }, tk); tl.set(b.querySelector(".c"), { opacity: 1 }, tk); tl.to(b, { backgroundColor: CO, borderColor: CO, boxShadow: "0 0 30px " + CO, duration: 0.15 }, tk); burst(x + 70, y + 170 + i * 64, tk, 14, CO, 160); });
  return k_end([card], t1); }

// ── I2 整屏截圖小抄：rows = [[左, 右, 點亮秒數], …] 3–6 行；念完要靜止 ≥ 2 秒（script.py 的 GAP_AFTER 加 2.2）──
function cheatSheet(title, rows, t, t1) { const n = rows.length, fs = n > 5 ? 44 : 52, gap = n > 5 ? 18 : 26;
  const sheet = k_glass('<div style="display:flex;align-items:center;justify-content:space-between"><div style="font-size:64px;font-weight:900">' + title + '</div><div style="padding:10px 26px;border-radius:999px;background:' + CO + ';font-size:34px;font-weight:900">建议截图保存</div></div>' + rows.map(([a, b], i) => '<div class="rw" style="display:flex;align-items:center;margin-top:' + gap + 'px;padding:20px 30px;border-radius:18px;background:rgba(255,255,255,.04);border:2px solid rgba(255,255,255,.1);position:relative;overflow:hidden"><b class="bx" style="position:relative;width:64px;height:64px;border-radius:14px;border:4px solid ' + BL + ';display:inline-flex;align-items:center;justify-content:center;font-size:40px;color:#fff;margin-right:30px"><i class="n" style="font-style:normal">' + (i + 1) + '</i><i class="c" style="font-style:normal;position:absolute;opacity:0">✓</i></b><span class="ka" style="width:420px;font-size:' + fs + 'px;font-weight:900;color:rgba(255,255,255,.55)">' + a + '</span><span style="font-size:46px;color:#8B95AD;margin:0 30px">→</span><span class="kb" style="font-size:' + fs + 'px;font-weight:900;color:rgba(255,255,255,.55)">' + b + '</span><i class="sw" style="position:absolute;left:-300px;top:0;width:260px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent)"></i></div>').join(""), "left:170px;top:" + (n > 5 ? 40 : 70) + "px;width:1580px;padding:48px 60px;white-space:normal;z-index:96"); rise(sheet, t, 40);
  [...sheet.querySelectorAll(".rw")].forEach((r, i) => { const tk = rows[i][2], b = r.querySelector(".bx"); tl.to([r.querySelector(".ka"), r.querySelector(".kb")], { color: "#fff", duration: 0.2 }, tk); tl.to(r.querySelector(".kb"), { color: "#FF8466", duration: 0.2 }, tk + 0.4); tl.set(b.querySelector(".n"), { opacity: 0 }, tk); tl.set(b.querySelector(".c"), { opacity: 1 }, tk); tl.to(b, { backgroundColor: CO, borderColor: CO, duration: 0.15 }, tk); tl.fromTo(r.querySelector(".sw"), { x: 0 }, { x: 1900, duration: 0.6, immediateRender: false }, tk + 0.05); });
  return k_end([sheet], t1); }

// ── I4 回扣開場大字：word = 開場 0A 砸的那個詞，一字不改 ──
function callbackSlam(lead, word, t, tSlam, t1) { const a = put(lead || "开场说的那句", "left:0;right:0;top:260px;text-align:center;font-size:56px;color:#8B95AD;font-weight:900;z-index:30", ""); rise(a, t);
  const b = ghostSlam(word, tSlam == null ? t + 0.7 : tSlam, 360, Math.min(300, Math.floor(1700 / [...word].length)), CO);
  return k_end([a, b], t1); }

// ── J2 收納打包：cards 2–3 張贈品卡（可用 <br> 換行），tPack = 飛進文件夾的時間 ──
function packUp(cards, folderTitle, code, t, tPack, t1) { tPack = tPack == null ? t + 1.9 : tPack; const n = cards.length, X = i => (1920 - (n * 420 + (n - 1) * 140)) / 2 + i * 560;
  const fd = put('<div style="width:440px;height:300px;border-radius:30px;background:linear-gradient(160deg,#FF8466,#D9482B);box-shadow:0 0 90px rgba(255,107,74,.7);display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-size:30px;font-weight:900;opacity:.85">评论区打「' + code + '」</div><div style="font-size:60px;font-weight:900;margin-top:8px">' + folderTitle + '</div></div>', "left:740px;top:400px;z-index:35", "");
  const cs = cards.map((h, i) => { const e = k_glass(h, "left:" + X(i) + "px;top:120px;width:420px;padding:30px;text-align:center;font-size:44px;font-weight:900;line-height:1.35;white-space:normal;z-index:40"); rise(e, t + i * 0.25, 40); tl.to(e, { x: 750 - X(i), y: 360, scale: 0.3, rotation: (i - 1) * 15, opacity: 0, duration: 0.5, ease: "power3.in" }, tPack + i * 0.08); return e; });
  pop(fd, Math.max(t + 0.3, tPack - 0.4)); tl.to(fd, { scale: 1.08, duration: 0.12, yoyo: true, repeat: 1 }, tPack + 0.6); burst(960, 550, tPack + 0.7, 50, CO, 400);
  return k_end(cs.concat([fd]), t1); }

// ── J3 留言框打暗號送出：tType = 打出暗號（踩在口播的暗號上），tSend = 點發送 ──
function commentSend(title, code, t, tType, tSend, t1) { tType = tType == null ? t + 1.7 : tType; tSend = tSend == null ? tType + 1.0 : tSend;
  const ti = put(title, "left:0;right:0;top:230px;text-align:center;font-size:" + Math.min(100, Math.floor(1700 / [...title].length)) + "px;font-weight:900;z-index:30", ""); rise(ti, t);
  const bx = put('<span class="tx" style="flex:1"></span><span style="padding:16px 44px;border-radius:999px;background:' + CO + ';font-size:40px;font-weight:900;color:#fff">发送</span>', "left:460px;top:520px;width:1000px;height:110px;border-radius:999px;background:#1A1F2E;border:3px solid #333C55;display:flex;align-items:center;padding:0 18px 0 46px;font-size:48px;font-weight:900;z-index:30", ""); rise(bx, t + 0.6);
  k_swap(bx.querySelector(".tx"), "说点什么…", code, tType); const cur = cursorAt(1360, 575, tSend, 1500, 900); burst(1360, 575, tSend + 0.05, 50, CO, 420);
  return k_end([ti, bx].concat(cur && cur.nodeType ? [cur] : []), t1); }

// ══ 數字人版式（2026-11-30 主人核准：K1 開場全屏、K2 左右分屏〔只在白底用〕、K4 右下大圓頭〔只在白底用〕、K5 全程露臉加字卡）══
// 影片本體由 lean.py 依 shots.py 的 AVATAR 清單寫進 HTML（id = avw0、avw1…），這裡只負責擺位置和進出場。
// face = 臉在原片裡的位置比例 [橫, 直]；「根源 -- 1」分身是 [0.47, 0.33]。
function avShow(i, form, t, t1, face) { face = face || [0.47, 0.33]; t = Math.max(t, 0.02);
  const w = document.getElementById("avw" + i), v = w.querySelector("video"), els = [w], px = n => Math.round(n) + "px";
  const box = (l, tp, ww, hh, z, extra) => { w.style.cssText += ";left:" + px(l) + ";top:" + px(tp) + ";width:" + px(ww) + ";height:" + px(hh) + ";z-index:" + z + ";" + (extra || ""); };
  const vid = (l, tp, ww, hh) => { v.style.cssText += ";left:" + px(l) + ";top:" + px(tp) + ";width:" + px(ww) + ";height:" + px(hh); };
  tl.set(w, { opacity: 0 }, 0);
  if (form === "K1") { box(0, 0, 1920, 1080, 5); vid(0, 0, 1920, 1080); tl.to(w, { opacity: 1, duration: 0.3 }, t);
    const sh = put("", "left:0;top:560px;width:1920px;height:520px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.82));z-index:6", ""); sh.dataset.keep = 1; vis(sh, t, 0.3); els.push(sh); }
  else if (form === "K2") { box(0, 0, 640, 1080, 20); vid(-(face[0] * 1920 - 320), 0, 1920, 1080); k_ft(w, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power3.inOut" }, t);
    const bar = put("", "left:636px;top:0;width:8px;height:1080px;background:" + CO + ";box-shadow:0 0 30px " + CO + ";z-index:22", ""); vis(bar, t + 0.3);
    const nt = put('<b style="color:' + CO + '">根源</b>　只讲普通人用得上的 AI', "left:36px;top:850px;padding:12px 26px;border-radius:999px;background:rgba(0,0,0,.6);font-size:30px;font-weight:900;color:#fff;z-index:24", ""); nt.dataset.keep = 1; rise(nt, t + 0.7, 20); els.push(bar, nt); }
  else if (form === "K4") { box(1500, 570, 340, 340, 60, "border-radius:50%;border:7px solid " + CO + ";box-shadow:0 0 60px rgba(255,107,74,.5),0 30px 80px rgba(0,0,0,.35)"); vid(-(face[0] * 1351 - 170), -(face[1] * 760 - 170), 1351, 760); pop(w, t); }
  else if (form === "K5") { box(420, 0, 1500, 1080, 5); vid(0, 0, 1920, 1080); tl.to(w, { opacity: 1, duration: 0.4 }, t);
    const m = put("", "left:0;top:0;width:1100px;height:1080px;background:linear-gradient(90deg,#07090F 62%,transparent);z-index:6", ""); vis(m, 0.02, 0.01); els.push(m); }
  else throw new Error("沒有這個數字人版式：" + form);
  return k_end(els, t1); }
// K1 用：壓在全屏數字人下方的兩行大字（第二行可用 <span style="color:CO"> 標重點）
function avTitle(l1, l2, t, t2, t1) { const mk = (h, y, tt) => { const e = put(h, "left:110px;top:" + y + "px;font-size:120px;font-weight:900;color:#fff;text-shadow:0 6px 40px rgba(0,0,0,.6);z-index:30", ""); e.dataset.keep = 1; k_ft(e, { y: 60 }, { y: 0, duration: 0.4, ease: "expo.out" }, tt); return e; };
  const a = mk(l1, 640, t), b = mk(l2, 790, t2 == null ? t + 0.9 : t2); return k_end([a, b], t1); }
// K5 用：左邊一張張出的字卡；cards = [[大字, 小字, 出現秒數], …] 2–3 張
function avCards(title, cards, t, t1) { const els = [put(title, "left:110px;top:170px;font-size:72px;font-weight:900;z-index:30", "")]; rise(els[0], t);
  cards.forEach(([a, b, tk], i) => { const e = k_glass('<div style="font-size:60px;font-weight:900;color:' + (i == 1 ? BL : CO) + '">' + a + '</div><div style="font-size:36px;font-weight:900;color:#B8C4DC;margin-top:6px">' + b + '</div>', "left:110px;top:" + (320 + i * 200) + "px;width:560px;padding:26px 40px;z-index:30"); k_ft(e, { x: -80 }, { x: 0, duration: 0.45, ease: "expo.out" }, tk); els.push(e); });
  return k_end(els, t1); }
