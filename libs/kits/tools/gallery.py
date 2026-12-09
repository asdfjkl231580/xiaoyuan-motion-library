#!/usr/bin/env python3
"""从十支示范成片里切出每套 16 个动画的预览小片，生成画廊页、并排对照和总览图。

先跑：python3 build.py examples/demo/script.json --all
再跑：python3 tools/gallery.py            （加 --no-bg 就不重新渲染 16 号背景）
"""
import json, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))
from kits.catalog import KITS, SLOTS, FIT

OUT, FILM, IMG = HERE / "gallery", HERE / "out" / "demo", HERE / "docs" / "img"
ORDER = ["hook", "keyword", "point", "preview", "intro", "chapter", "flow", "shot", "mindmap", "number", "recap", "follow"]

def ff(*a):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)

def cut(src, t, d, dst, vf="scale=960:540"):
    ff("-ss", f"{t:.3f}", "-t", f"{d:.3f}", "-i", str(src), "-vf", vf, "-c:v", "libx264", "-crf", "27", "-pix_fmt", "yuv420p", "-an", "-movflags", "+faststart", str(dst))

def main():
    T = json.loads((HERE / ".build" / "demo" / "K01" / "timeline.json").read_text(encoding="utf8"))
    first = lambda ty: next(g for g in T if g["type"] == ty)
    IMG.mkdir(parents=True, exist_ok=True)
    for k, (name, _, _) in KITS.items():
        src, d = FILM / f"{k}-{name}.mp4", OUT / "clips" / k
        d.mkdir(parents=True, exist_ok=True)
        for n, ty in enumerate(ORDER): g = first(ty); cut(src, g["t0"], g["dur"], d / f"{n + 1:02d}.mp4")
        p, pv, fl = first("point"), first("preview"), first("flow")
        cut(src, p["t0"] + 0.3, p["dur"] - 0.6, d / "13.mp4", "crop=1920:270:0:800,scale=960:134")
        cut(src, pv["t0"] - 0.7, 1.8, d / "14.mp4")
        cut(src, fl["t0"] + 0.2, 3.0, d / "15.mp4", "crop=880:200:1040:0")
        if "--no-bg" not in sys.argv:
            subprocess.run([sys.executable, str(HERE / "build.py"), str(HERE / "examples/demo/script.json"), "--kit", k, "--bg"], check=True)
            ff("-i", str(HERE / ".build" / "demo" / f"{k}_bg" / "bg.mp4"), "-vf", "scale=960:540", "-c:v", "libx264", "-crf", "27", "-pix_fmt", "yuv420p", "-an", str(d / "16.mp4"))
        print(k, "切好了")
    films = [str(FILM / f"{k}-{v[0]}.mp4") for k, v in KITS.items()]
    # 十支并排（上排 01–05，下排 06–10）
    ins, fc = [], ""
    for i, f in enumerate(films): ins += ["-i", f]; fc += f"[{i}:v]scale=640:360,drawbox=x=0:y=0:w=640:h=360:color=black:t=3[v{i}];"
    grid = fc + "".join(f"[v{i}]" for i in range(10)) + "xstack=inputs=10:layout=" + "|".join(f"{(i % 5) * 640}_{(i // 5) * 360}" for i in range(10))
    ff(*ins, "-filter_complex", grid + "[v]", "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(OUT / "side-by-side.mp4"))
    fl = first("flow")
    ff("-ss", f"{fl['t0'] - 2.4:.2f}", "-t", "7", "-i", str(OUT / "side-by-side.mp4"), "-vf", "fps=10,scale=1280:-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4", str(IMG / "side-by-side.gif"))
    # 总览图：每套一行，取 8 个位置各一帧
    pick, ins, fc, n = ["hook", "point", "preview", "chapter", "flow", "shot", "mindmap", "number"], [], "", 0
    for f in films:
        for ty in pick:
            g = first(ty); ins += ["-ss", f"{g['t0'] + g['dur'] * 0.8:.2f}", "-i", f]; fc += f"[{n}:v]scale=480:270[f{n}];"; n += 1
    fc += "".join(f"[f{i}]" for i in range(n)) + f"xstack=inputs={n}:layout=" + "|".join(f"{(i % 8) * 480}_{(i // 8) * 270}" for i in range(n)) + "[v]"
    ff(*ins, "-filter_complex", fc, "-map", "[v]", "-frames:v", "1", "-q:v", "4", str(IMG / "overview.jpg"))
    for i, (k, f) in enumerate(zip(KITS, films)):  # 每套一张封面
        g = first("hook"); ff("-ss", f"{g['t0'] + g['dur'] * 0.85:.2f}", "-i", f, "-vf", "scale=960:540", "-frames:v", "1", "-q:v", "4", str(IMG / f"{k}.jpg"))
    page()
    print("画廊、并排对照、总览图都好了")

def page():
    data = {k: dict(name=v[0], desc=v[1], items=v[2], fit=FIT[k][0], unfit=FIT[k][1]) for k, v in KITS.items()}
    html = """<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>motion-kits · 十个套组</title>
<style>
body{margin:0;background:#15161a;color:#e8e8ea;font-family:"PingFang SC","Microsoft YaHei",sans-serif}
header{position:sticky;top:0;background:#15161af2;padding:18px 28px 12px;z-index:5;border-bottom:1px solid #2a2c33}
h1{font-size:22px;margin:0 0 4px} header p{margin:0 0 12px;color:#9a9ca6;font-size:14px}
nav button{background:#23252c;color:#cfd0d6;border:1px solid #33363f;border-radius:8px;padding:8px 14px;margin:0 6px 6px 0;font-size:14px;cursor:pointer}
nav button.on{background:#e8e8ea;color:#15161a}
main{padding:22px 28px 60px} .desc{color:#9a9ca6;margin:0 0 6px} code{background:#23252c;padding:2px 8px;border-radius:5px;color:#ffd24a}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:16px}
.card{background:#1d1f25;border:1px solid #2a2c33;border-radius:10px;overflow:hidden}
.card video{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#000}
.card div{padding:9px 12px;font-size:14px} .card b{color:#ffd24a;margin-right:8px;font-family:Menlo,Consolas,monospace}
@media(max-width:1200px){.grid{grid-template-columns:repeat(2,1fr)}}
</style></head><body>
<header><h1>motion-kits · 十个套组，每套 16 个动画</h1><p>同一份文稿，换套组号，画面完全不同。鼠标移到小片上会播放。编号可以直接点名混搭。</p><nav id="nav"></nav></header>
<main id="main"></main>
<script>
const KITS = __DATA__, SLOTS = __SLOTS__;
const nav = document.getElementById("nav"), main = document.getElementById("main");
function show(k) {
  const d = KITS[k]; Array.from(nav.children).forEach((b) => b.classList.toggle("on", b.dataset.k === k));
  main.innerHTML = '<p class="desc">' + d.desc + '</p><p class="desc">适合：' + d.fit + '　｜　不适合：' + d.unfit + '</p><p class="desc">整支用这一套：<code>python3 build.py 你的文稿.json --kit ' + k + '</code></p><div class="grid">' + d.items.map((n, i) => { const no = String(i + 1).padStart(2, "0");
    return '<div class="card"><video src="clips/' + k + "/" + no + '.mp4#t=1.2" muted loop playsinline preload="metadata" onmouseenter="this.play()" onmouseleave="this.pause()"></video><div><b>' + k + "-" + no + "</b>" + SLOTS[i] + " · " + n + "</div></div>"; }).join("") + "</div>";
}
Object.keys(KITS).forEach((k) => { const b = document.createElement("button"); b.dataset.k = k; b.textContent = k.slice(1) + " " + KITS[k].name; b.onclick = () => show(k); nav.appendChild(b); });
show("K01");
</script></body></html>"""
    OUT.mkdir(exist_ok=True)
    (OUT / "index.html").write_text(html.replace("__DATA__", json.dumps(data, ensure_ascii=False)).replace("__SLOTS__", json.dumps(SLOTS, ensure_ascii=False)), encoding="utf8")

if __name__ == "__main__":
    main()
