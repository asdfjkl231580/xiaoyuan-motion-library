#!/usr/bin/env python3
"""motion-kits：同一份文稿，换一个套组号，出一支画面完全不同的视频。

用法：
  python3 build.py examples/demo/script.json --kit K03            整支成片
  python3 build.py examples/demo/script.json --all                十套各出一支
  python3 build.py 我的文稿.json --kit K03 --mix hook=K10,flow=K07  以 K03 为底，开场用 K10、流程用 K07
  python3 build.py 我的文稿.json --kit K03 --snap                  不渲染，每段抽一帧先看看（.build/…/snaps/）
  python3 build.py 我的文稿.json --kit K03 --snap 3.2,10           指定秒数抽帧
  python3 build.py --list                                         列出十套

需要：Python 3.9+、Node.js 18+（会自动用 npx 调 HyperFrames）、ffmpeg。
文稿怎么写见 docs/使用说明.md。
"""
import json, re, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
HF = "hyperframes@0.9.71"
LEAD, TAIL, CHAP, PER_CHAR = 0.35, 0.45, 2.2, 0.21
TYPES = ["hook", "keyword", "point", "preview", "intro", "chapter", "flow", "shot", "mindmap", "number", "recap", "follow"]
SLOTS = TYPES + ["sub", "trans", "nav", "bg"]
PUNC = r"[，。；？！、,.;?!\s]"
FONTFACE = [("Noto Serif SC", "NotoSerifSC.ttf", "100 900", ["Songti SC", "SimSun"]), ("Noto Sans SC", "NotoSansSC.ttf", "100 900", ["PingFang SC", "Microsoft YaHei"]),
            ("ZCOOL XiaoWei", "ZCOOLXiaoWei.ttf", "400", ["Weibei SC", "SimSun"]), ("ZCOOL KuaiLe", "ZCOOLKuaiLe.ttf", "400", ["Wawati SC", "Microsoft YaHei"]),
            ("Ma Shan Zheng", "MaShanZheng.ttf", "400", ["Xingkai SC", "KaiTi"]), ("LXGW WenKai", "LXGWWenKai.ttf", "400", ["Kaiti SC", "KaiTi"]),
            ("Anton", "Anton.ttf", "400", ["Impact"]), ("Gochi Hand", "GochiHand.ttf", "400", ["Marker Felt", "Comic Sans MS"])]

def kits():
    out = {}
    for d in sorted((HERE / "kits").iterdir()):
        if (d / "kit.js").exists():
            css = (d / "kit.css").read_text(encoding="utf8")
            out[d.name] = dict(name=re.match(r"/\* \S+ (.+?) \*/", css).group(1), css=css, js=(d / "kit.js").read_text(encoding="utf8"))
    return out

def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)

def media_len(p):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]).stdout.strip())

def img_ratio(p):
    if p.suffix.lower() == ".svg":
        m = re.search(r'viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+) ([\d.]+)"', p.read_text(encoding="utf8"))
        return float(m.group(1)) / float(m.group(2)) if m else 1.6
    w, h = run(["ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", str(p)]).stdout.strip().split(",")[:2]
    return int(w) / int(h)

def clock(say, words, ad):
    """返回一个函数：文稿里第 p 个字大约在第几秒被念到。有逐字时间就用逐字时间，没有就按字数比例估。"""
    Q, H = len(re.sub(PUNC, "", say)), sum(len(w["w"]) for w in words)
    def at(p):
        q = len(re.sub(PUNC, "", say[:max(p, 0)]))
        if not words or not Q or not H: return ad * q / max(Q, 1)
        idx, c = q / Q * H, 0
        for w in words:
            n = len(w["w"])
            if c + n > idx: return w["s"] + (w["e"] - w["s"]) * (idx - c) / n
            c += n
        return words[-1]["e"]
    return at

def phrases(say):
    """字幕：按标点切句，超过 16 个字的在顿号处再切一刀。"""
    out = []
    for m in re.finditer(r"[^，。；？！,;?!]+", say):
        t, st = m.group(), m.start()
        if len(t) > 16 and "、" in t:
            cuts = [i for i, c in enumerate(t) if c == "、"]; k = min(cuts, key=lambda i: abs(i - len(t) / 2))
            out += [(t[:k], st, st + k), (t[k + 1:], st + k + 1, st + len(t))]
        else: out.append((t, st, st + len(t)))
    return [o for o in out if o[0].strip()]

def cues(items, hints, say, at, ad):
    """每一项什么时候出现：先看文稿给的提示词，再看这一项的前两个字有没有在口播里，都没有就平均分。"""
    out, last = [], LEAD
    for k, it in enumerate(items):
        key = hints[k] if k < len(hints) and hints[k] else it[:2]
        p = say.find(key)
        t = LEAD + at(p) if p >= 0 else LEAD + ad * (k + 0.6) / (len(items) + 0.4)
        t = max(t, last + 0.35 if k else 0.8); out.append(round(t, 2)); last = t
    return out

def width(s):  # 中文算 1，英文数字算 0.55
    return sum(1 if ord(c) > 0x2E80 else 0.55 for c in s)

def check(S):
    """文稿检查：超出套组版面能装的范围就提醒（不拦着，但画面可能挤或溢出）。"""
    warn, err = [], []
    if len(S.get("chapters", [])) > 3: err.append("chapters 最多 3 个（预告、回顾、角标的版面只排了 3 个位置）")
    for i, s in enumerate(S["segments"]):
        ty, n = s.get("type"), f"第 {i + 1} 段（{s.get('type')}）"
        if ty not in TYPES: err.append(f"{n}：type 只能是 {' / '.join(TYPES)}"); continue
        if ty != "chapter" and not s.get("say"): err.append(f"{n}：缺 say（口播原文，字幕和时间都靠它）")
        lim = {"point": ("points", 3, 12), "flow": ("steps", 3, 6), "mindmap": ("branches", 4, 8)}.get(ty)
        if lim:
            its = [x for x in s.get(lim[0], "").split("|") if x]
            if not its: err.append(f"{n}：缺 {lim[0]}（用 | 隔开）")
            if len(its) > lim[1]: err.append(f"{n}：{lim[0]} 最多 {lim[1]} 项，现在 {len(its)} 项，请拆成两段")
            warn += [f"{n}：「{x}」超过 {lim[2]} 个字，部分套组会挤" for x in its if width(x) > lim[2]]
        if ty == "keyword" and not re.search(r"\[(.+?)\]", s.get("text", "")): err.append(f"{n}：text 里要用 [方括号] 标出关键词")
        if ty == "hook" and width(s.get("title", "")) > 5: warn.append(f"{n}：title「{s.get('title')}」偏长（建议 5 个汉字或 9 个字母以内）")
        if ty == "shot" and not s.get("image"): err.append(f"{n}：缺 image")
        if ty == "chapter" and not (1 <= int(s.get("n", 0)) <= len(S.get("chapters", []))): err.append(f"{n}：n 要对应 chapters 里的第几个")
    warn += [f"chapters：「{c}」超过 5 个字，章节卡会挤" for c in S.get("chapters", []) if width(c) > 5]
    return warn, err

def segments(spath, base, mix, work):
    S = json.loads(spath.read_text(encoding="utf8"))
    warn, err = check(S)
    for w in warn: print("  提醒：", w)
    if err:
        print("文稿有问题，先改这些：", *err, sep="\n  ✗ "); sys.exit(1)
    chapters, host, sdir = S.get("chapters", []), S.get("host", {}), spath.parent
    title = next((s.get("title", "") for s in S["segments"] if s["type"] == "hook"), "")
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-") or "lesson"
    meta = dict(series="入门", topic=title, en=title, seal="入门之书", slug=slug, latin=(re.sub(r"[^A-Za-z0-9 ]", "", title).upper() or "HOC"))
    meta.update(S.get("meta", {}))
    out, t, ch = [], 0.0, 0
    (work / "assets").mkdir(parents=True, exist_ok=True)
    for i, s in enumerate(S["segments"]):
        ty = s["type"]
        g = dict(i=i, type=ty, kit=mix.get(ty, base), t0=round(t, 3), chapters=chapters, a0=LEAD)
        if ty == "chapter":
            ch = int(s["n"]); g.update(n=ch, name=chapters[ch - 1], dur=CHAP, ad=0)
        else:
            say, audio, words = s["say"], None, []
            if s.get("audio"):
                audio = (sdir / s["audio"]) if not Path(s["audio"]).is_absolute() else Path(s["audio"])
                wf = (sdir / s["words"]) if s.get("words") else audio.with_suffix(".json")
                if wf.exists(): words = json.loads(wf.read_text(encoding="utf8")).get("words", [])
            ad = media_len(audio) if audio else max(1.6, len(re.sub(PUNC, "", say)) * PER_CHAR)
            at = clock(say, words, ad)
            T = lambda k, last=False, dft=0.5: round(LEAD + (at(say.rfind(k) if last else say.find(k)) if k and k in say else ad * dft), 2)
            dur = LEAD + ad + TAIL
            g.update(ad=round(ad, 3))
            if audio: g["audio"] = str(audio)
            g["subs"] = [dict(text=x, s=round(LEAD + at(a), 2), e=round(LEAD + at(b) + 0.12, 2)) for x, a, b in phrases(say)]
            hints = [h.strip() for h in s.get("at", "").split("|")] if s.get("at") else []
            if ty == "hook": g.update(title=s["title"], subtitle=s.get("subtitle", ""))
            if ty == "keyword":
                key = re.search(r"\[(.+?)\]", s["text"]).group(1)
                g.update(html=re.sub(r"\[(.+?)\]", r"<b>\1</b>", s["text"]), key=key, kt=T(hints[0] if hints else key, True, 0.62)); dur = max(dur, g["kt"] + 1.5)
            if ty == "point": its = s["points"].split("|"); g.update(heading=s.get("heading", ""), items=its, cues=cues(its, hints, say, at, ad))
            if ty == "preview": g.update(title=s.get("title", ""))
            if ty == "intro": g.update(name=host.get("name", ""), greeting=host.get("greeting", "你们好，我是"), slogan=host.get("slogan", ""), st=T(hints[0] if hints else host.get("slogan", "")[:2], dft=0.45))
            if ty == "flow": its = s["steps"].split("|"); g.update(title=s.get("title", ""), items=its, cues=cues(its, hints, say, at, ad))
            if ty == "shot":
                im = (sdir / s["image"]) if not Path(s["image"]).is_absolute() else Path(s["image"])
                dst = work / "assets" / f"shot{i}{im.suffix}"; shutil.copy(im, dst)
                rect = [float(x) for x in str(s.get("rect", "30,30,40,20")).split(",")]
                g.update(img="assets/" + dst.name, rect=rect, ratio=round(float(s.get("ratio") or img_ratio(im)), 4), label=s.get("label", ""), zt=max(1.0, T(hints[0] if hints else "", dft=0.3)))
            if ty == "mindmap": its = s["branches"].split("|"); g.update(center=s.get("center", ""), items=its, cues=cues(its, hints, say, at, ad))
            if ty == "number": g.update(label=s.get("label", ""), prefix=s.get("prefix", ""), value=int(s["value"]), suffix=s.get("suffix", ""))
            if ty == "recap": g.update(done=s.get("done", "你学会了！"))
            if ty == "follow": g.update(line=s.get("line", ""), button=s.get("button", "＋ 关注"), done=s.get("done", "✓ 已关注"), ft=T(hints[0] if hints else s.get("line", "")[:3], dft=0.55))
            g["dur"] = round(dur, 3)
        g["ch"] = ch
        out.append(g); t += g["dur"]
    return out, round(t, 2), meta

HEAD = """<!doctype html>
<html lang="zh"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1920, height=1080" />
<title>__ID__ __NAME__</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script></head>
<body>
<style>
__FONTS__
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { overflow: hidden; background: #000; }
#root { position: relative; width: 1920px; height: 1080px; overflow: hidden; }
.sc { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
.abs { position: absolute; }
.sc svg { position: absolute; left: 0; top: 0; overflow: visible; }
.sub { position: absolute; left: 0; width: 1920px; bottom: 54px; text-align: center; font-size: 60px; white-space: nowrap; z-index: 50; }
.ov { position: absolute; z-index: 900; }
__CSS__
</style>
<div id="root" data-composition-id="__ID__" data-start="0" data-width="1920" data-height="1080" data-duration="__DUR__">
</div>
<script>
(function () {
  // ── 公共工具：套组里的每个位置函数都可以直接用 ──
  const R = document.getElementById("root"), NS = "http://www.w3.org/2000/svg", SEGS = __SEGS__, META = __META__;
  const S = (tag, at, par) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (par) par.appendChild(e); return e; };  // 建 SVG 元素
  const D = (cls, par, html) => { const e = document.createElement("div"); if (cls) e.className = cls; if (html != null) e.innerHTML = html; (par || R).appendChild(e); return e; };  // 建 div
  const SV = (par) => S("svg", { width: 1920, height: 1080, viewBox: "0 0 1920 1080" }, par);  // 整屏 SVG 画布
  const T = (par, cls, html, x, y, css) => { const e = D("abs " + cls, par, html); e.style.cssText = "left:" + x + "px;top:" + y + "px;" + (css || ""); return e; };  // 放一段绝对定位的文字
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };  // 固定的伪随机（每次渲染结果一样）
  const split = (el) => { const t = el.textContent; el.textContent = ""; return Array.from(t).map((c) => { const s = document.createElement("span"); s.textContent = c; s.style.display = "inline-block"; s.style.whiteSpace = "pre"; el.appendChild(s); return s; }); };  // 拆成一个字一个 span
  const M = gsap.timeline({ paused: true });
  let tl = M;  // 当前这一段的时间轴，0 秒 = 这一段开始
  const draw = (el, t, d, ease) => { const L = el.getTotalLength(); el.style.strokeDasharray = L + " " + L; el.style.strokeDashoffset = L; tl.to(el, { strokeDashoffset: 0, duration: d, ease: ease || "power2.inOut" }, t); };  // 一笔画出一条线
  const type = (el, t, per) => { const cs = split(el); cs.forEach((c, i) => { c.style.opacity = 0; tl.set(c, { opacity: 1 }, t + i * per); }); return t + cs.length * per; };  // 打字
  const count = (el, to, t, d, fmt) => { const o = { v: 0 }; el.textContent = fmt(0); tl.to(o, { v: to, duration: d, ease: "power2.out", onUpdate: () => { el.textContent = fmt(o.v); } }, t); };  // 数字滚动
  // 截图：盒子宽 w，图太高就只露上半截；返回标注框在盒子里的像素位置；标注加到 o.inn 里，放大时一起动
  const shot = (par, g, w, x, y) => { const hi = w / g.ratio, h = Math.min(w / 1.7, hi), b = D("shotbox abs", par), inn = D("abs", b), im = document.createElement("img"), r = g.rect;
    b.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;overflow:hidden"; inn.style.cssText = "left:0;top:0;width:" + w + "px;height:" + hi + "px";
    im.src = g.img; im.style.cssText = "position:absolute;left:0;top:0;width:" + w + "px;height:" + hi + "px"; inn.appendChild(im);
    const o = { box: b, inn: inn, img: im, w: w, h: h, x: r[0] / 100 * w, y: r[1] / 100 * hi, rw: r[2] / 100 * w, rh: r[3] / 100 * hi }; o.cx = o.x + o.rw / 2; o.cy = o.y + o.rh / 2; o.k = Math.min(2.8, Math.max(1.4, 0.4 * w / o.rw)); return o; };
  const zoom = (o, t, d, ease) => { tl.to(o.inn, { scale: o.k, transformOrigin: o.cx + "px " + o.cy + "px", duration: d, ease: ease }, t).to(o.inn, { scale: o.k * 1.1, duration: 6, ease: "none" }, t + d); };  // 推近到标注框，然后慢慢继续推
  const fz = (text, size, maxW, latin) => { let u = 0; Array.from(String(text)).forEach((c) => { u += c.charCodeAt(0) > 0x2e80 ? 1 : (latin || 0.6); }); return Math.min(size, Math.floor(maxW / Math.max(u, 0.1))); };  // 字太长就自动缩小：返回不超过 maxW 的字号
  const K = {};
__KITJS__
  // ── 把每一段交给它的套组去画 ──
  SEGS.forEach((g, i) => {
    const kit = K[g.kit], sc = D("sc " + g.kit.toLowerCase(), R);
    sc.style.visibility = "hidden"; sc.style.zIndex = (i + 1) * 10;
    M.set(sc, { visibility: "visible" }, g.t0);
    if (i < SEGS.length - 1) M.set(sc, { visibility: "hidden" }, g.t0 + g.dur + 1.2);
    tl = gsap.timeline(); M.add(tl, g.t0);
    kit.bg(sc, g);
    if (!g.only) kit[g.type](sc, g);
    if (g.ch && g.type !== "chapter") kit.nav(sc, g);
    (g.subs || []).forEach((u) => { const el = D("sub", sc, u.text); gsap.set(el, { autoAlpha: 0 }); kit.sub(el, u.s, u.e); });
    if (i > 0) { tl = M; kit.trans(sc, g.t0, g); }
  });
  M.to({}, { duration: 0.01 }, __DUR__ - 0.01);
  window.__timelines = window.__timelines || {}; window.__timelines["__ID__"] = M;
})();
</script>
</body></html>
"""

def fontface():
    out = []
    for fam, f, wt, local in FONTFACE:
        src = ([f'url("fonts/{f}")'] if (HERE / "fonts" / f).exists() else []) + [f'local("{x}")' for x in local]
        out.append(f'@font-face {{ font-family: "{fam}"; src: {", ".join(src)}; font-weight: {wt}; }}')
    return "\n".join(out)

def build(spath, base, mix, KITS, bgonly=False):
    tag = base + ("".join("+" + k + v for k, v in sorted(mix.items())) if mix else "") + ("_bg" if bgonly else "")
    work = HERE / ".build" / spath.parent.name / tag
    work.mkdir(parents=True, exist_ok=True)
    segs, total, meta = segments(spath, base, mix, work)
    if bgonly: segs, total = [dict(segs[0], dur=4.0, subs=[], only="bg")], 4.0
    used = sorted({g["kit"] for g in segs})
    name = KITS[base]["name"] + ("-混搭" if mix else "")
    out = HEAD
    for a, b in (("__FONTS__", fontface()), ("__CSS__", "\n".join(KITS[k]["css"] for k in used)), ("__KITJS__", "\n".join(KITS[k]["js"] for k in used)),
                 ("__SEGS__", json.dumps(segs, ensure_ascii=False)), ("__META__", json.dumps(meta, ensure_ascii=False)), ("__ID__", base), ("__NAME__", name), ("__DUR__", str(total))):
        out = out.replace(a, b)
    (work / "index.html").write_text(out, encoding="utf8")
    (work / "hyperframes.json").write_text(json.dumps({"paths": {"assets": "assets"}}), encoding="utf8")
    (work / "package.json").write_text(json.dumps({"name": "film", "private": True, "type": "module"}), encoding="utf8")
    if (HERE / "fonts").exists() and not (work / "fonts").exists():
        try: (work / "fonts").symlink_to(HERE / "fonts", target_is_directory=True)
        except OSError: shutil.copytree(HERE / "fonts", work / "fonts")
    (work / "timeline.json").write_text(json.dumps([dict(i=g["i"], type=g["type"], t0=g["t0"], dur=g["dur"]) for g in segs], ensure_ascii=False, indent=1), encoding="utf8")
    return work, segs, total, tag, name

def voice(segs, total, out):
    """按时间表把每段配音摆到位，合成一条音轨；没有配音就返回 False。"""
    au = [g for g in segs if g.get("audio")]
    if not au: return False
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for g in au: cmd += ["-i", g["audio"]]
    fc = "".join(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int((g['t0'] + g['a0']) * 1000)}:all=1[a{k}];" for k, g in enumerate(au))
    fc += "".join(f"[a{k}]" for k in range(len(au))) + f"amix=inputs={len(au)}:normalize=0,apad=whole_dur={total}[a]"
    subprocess.run(cmd + ["-filter_complex", fc, "-map", "[a]", "-t", str(total), "-c:a", "aac", "-b:a", "192k", str(out)], check=True)
    return True

def snap(work, segs, times):
    if not times: times = [round(g["t0"] + g["dur"] * 0.78, 2) for g in segs]
    shutil.rmtree(work / "snaps", ignore_errors=True)
    r = run(["npx", "--yes", HF, "snapshot", "--no-end", "--at", ",".join(str(t) for t in times), "-o", "snaps"], cwd=work)
    print("抽帧在", work / "snaps" if (work / "snaps").exists() else (r.stdout + r.stderr)[-600:])

def render(work, segs, total, tag, name, outdir):
    r = run(["npx", "--yes", HF, "render", "-o", "silent.mp4"], cwd=work)
    if not (work / "silent.mp4").exists():
        print(tag, "渲染失败\n", (r.stdout + r.stderr)[-1500:]); return None
    outdir.mkdir(parents=True, exist_ok=True)
    final = outdir / f"{tag}-{name}.mp4"
    if final.exists():
        _n = 2
        while final.with_name(f"{final.stem}_{_n}{final.suffix}").exists():
            _n += 1
        final = final.with_name(f"{final.stem}_{_n}{final.suffix}")
    if voice(segs, total, work / "voice.m4a"):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(work / "silent.mp4"), "-i", str(work / "voice.m4a"), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "copy", "-movflags", "+faststart", str(final)], check=True)
    else: shutil.copy(work / "silent.mp4", final)
    if final.stat().st_size > 60e6:  # 整屏都在动的套组码率很高，压到正常大小
        tmp = final.with_suffix(".tmp.mp4"); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(final), "-c:v", "libx264", "-crf", "23", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", str(tmp)], check=True); tmp.replace(final)
    print(tag, "好了 →", final)
    return final

def main():
    a, KITS = sys.argv[1:], kits()
    if "--list" in a or not a:
        print(__doc__); print("手上有的套组："); [print(" ", k, v["name"]) for k, v in KITS.items()]; return
    for tool in ("ffmpeg", "ffprobe", "npx"):
        if not shutil.which(tool): print(f"没找到 {tool}，先装好再跑（见 docs/使用说明.md 的「准备环境」）"); sys.exit(1)
    if not any((HERE / "fonts" / f[1]).exists() for f in FONTFACE): print("提醒：fonts/ 里还没有字体，先跑一次 python3 tools/fetch_fonts.py；现在会退回系统字体，样子和预览不完全一样。")
    opt = lambda k: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else None
    spath = Path(a[0]).resolve()
    mix = dict(x.split("=") for x in opt("--mix").split(",")) if opt("--mix") else {}
    bad = [k for k in list(mix) if k not in SLOTS[:12]] + [v for v in mix.values() if v not in KITS]
    if bad: print("--mix 写法：位置=套组号，例如 hook=K10,flow=K07。认不出：", bad); sys.exit(1)
    ids = sorted(KITS) if "--all" in a else [opt("--kit") or "K03"]
    out_base = (HERE / "out").resolve()
    if opt("--out"):
        _raw = Path(opt("--out"))
        if _raw.is_absolute() or ".." in _raw.parts:
            raise SystemExit(f"为防止越界写入，--out 只允许写在本文件夹的 out/ 内：{opt('--out')}")
        outdir = (HERE / _raw).resolve() if _raw.parts and _raw.parts[0] == "out" else (out_base / _raw).resolve()
        if outdir != out_base and out_base not in outdir.parents:
            raise SystemExit(f"为防止越界写入，--out 只允许写在本文件夹的 out/ 内：{opt('--out')}")
    else:
        outdir = out_base / spath.parent.name
    times = None
    if "--snap" in a:
        v = opt("--snap"); times = [float(x) for x in v.split(",")] if v and re.match(r"^[\d.,]+$", v) else []
    for id in ids:
        if id not in KITS: print("没有这一套：", id, "（请用 --list 查看可用的套组编号 K01–K10）"); sys.exit(1)
        if "--bg" in a:
            work, *_ = build(spath, id, {}, KITS, True); run(["npx", "--yes", HF, "render", "-o", "bg.mp4"], cwd=work); print(id, "背景好了"); continue
        work, segs, total, tag, name = build(spath, id, mix, KITS)
        if times is not None: snap(work, segs, times)
        elif "--no-render" not in a: render(work, segs, total, tag, name, outdir)
        else: print("工程在", work)

if __name__ == "__main__":
    main()
