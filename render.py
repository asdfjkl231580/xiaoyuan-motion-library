#!/usr/bin/env python3
"""小源动效库：按编号把动效渲染成视频。

  python3 render.py --pick 5,620,210                 三个动效依次接成一支 out/pick.mp4
  python3 render.py --pick 5 --text "认 知 差=定位"    换字（整段一样的字才会被换；只对「扩充库」的动效有效）
  python3 render.py --pick 5,620 --sec 3              每个只取 3 秒
  python3 render.py --pick 5 --shot                   不出视频，只截一张图看看（out/005.png）
  python3 render.py --list 开场爆点                    列出某个场景有哪些编号
  python3 render.py --find 印章                        按名字找编号

需要：Python 3.9+、ffmpeg、playwright（pip install playwright && playwright install chromium）。
"""
import json, shutil, subprocess, sys, urllib.parse
from pathlib import Path
H = Path(__file__).resolve().parent
CAT = json.loads((H / "catalog.json").read_text(encoding="utf8")); ITEMS = {i["no"]: i for i in CAT["items"]}
FPS = 30
SEEK = """(t)=>{ if(window.__seek){window.__seek(t);return 1} if(window.__seekTo){window.__seekTo(t);return 1}
 try{ if(typeof tl!=="undefined"&&tl&&tl.seek){tl.pause();tl.seek(t,false);return 1} }catch(e){}
 const T=window.__timelines&&Object.values(window.__timelines)[0]; if(T&&T.seek){T.pause();T.seek(t,false);return 1} return 0 }"""

def dur_of(it):
    """这个动效本身多长（秒）"""
    if it["lib"].startswith("扩充库"):
        c = json.loads((H / "libs/expand/catalog.json").read_text(encoding="utf8")); return float(c[it["id"]]["dur"])
    if it["lib"] == "统一母库":
        c = json.loads((H / "libs/mother/catalog.json").read_text(encoding="utf8")); return next((float(x["dur"]) for x in c["items"] if x["id"] == it["id"]), 5.0)
    return 5.0

def url_of(it, t=None, txt=None):
    u = "file://" + urllib.parse.quote(str(H / it["preview"].split("?")[0])) + ("?" + it["preview"].split("?")[1] if "?" in it["preview"] else "")
    if txt and it["lib"].startswith("扩充库"): u += "&txt=" + urllib.parse.quote(json.dumps(txt, ensure_ascii=False))
    if t is not None: u += ("&" if "?" in u else "?") + f"t={t:.3f}"
    return u

def browser(pw):
    return pw.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--allow-file-access-from-files", "--autoplay-policy=no-user-gesture-required"])

def capture(pg, it, t0, t1, out_dir, txt=None, fps=FPS):
    """把一个动效从 t0 到 t1 逐帧截下来，返回帧数。能跳帧的直接跳，不能的每帧重新打开。"""
    out_dir.mkdir(parents=True, exist_ok=True)
    pg.goto(url_of(it, t0, txt)); pg.wait_for_timeout(500)
    n = max(1, round((t1 - t0) * fps)); can = None
    for k in range(n):
        t = t0 + k / fps
        if can is None: can = bool(pg.evaluate(SEEK, t))
        elif can: pg.evaluate(SEEK, t)
        else: pg.goto(url_of(it, t, txt)); pg.wait_for_timeout(120)
        if can: pg.wait_for_timeout(34 if it["dim"] == "3D" else 12)
        pg.screenshot(path=str(out_dir / f"{k:05d}.jpg"), type="jpeg", quality=93)
    return n

def clip(pw_page, it, dst, sec=None, start=None, txt=None, fps=FPS):
    """出一段 mp4。示范是视频的（套组、零件）直接截取；其余逐帧截图再合成。"""
    D = dur_of(it); sec = min(sec or D, 30)
    vf = f"fps={fps},scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:black,format=yuv420p"
    if it["kind"] == "video":
        src = H / it["preview"]; full = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)], capture_output=True, text=True).stdout or 5)
        st = start if start is not None else max(0, min(full - sec, full * .35)); sec = min(sec, full - st)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{st:.2f}", "-t", f"{sec:.2f}", "-i", str(src), "-vf", vf, "-an", "-c:v", "libx264", "-crf", "17", "-preset", "fast", str(dst)], check=True)
        return sec
    if it["kind"] != "iframe": return 0
    st = start if start is not None else 0.0
    fr = H / ".frames" / f"{it['no']:03d}"; shutil.rmtree(fr, ignore_errors=True)
    capture(pw_page, it, st, st + sec, fr, txt, fps)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(fps), "-i", str(fr / "%05d.jpg"), "-vf", vf, "-c:v", "libx264", "-crf", "17", "-preset", "fast", str(dst)], check=True)
    shutil.rmtree(fr, ignore_errors=True)
    return sec

def concat(files, dst):
    lst = dst.with_suffix(".txt"); lst.write_text("".join(f"file '{f}'\n" for f in files), encoding="utf8")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", "-movflags", "+faststart", str(dst)], check=True); lst.unlink()

def safe_out_path(raw, out_dir):
    """把输出路径严格限制在本文件夹的 out/ 内，拒绝绝对路径和 .. 跳出目录。"""
    base = out_dir.resolve()
    if not raw:
        return base / "pick.mp4"
    p = Path(raw)
    if p.is_absolute() or ".." in p.parts:
        raise SystemExit(f"为防止越界写入，-o 只允许写在本文件夹的 out/ 内（不支持绝对路径或 ..）：{raw}")
    cand = (H / p).resolve() if p.parts and p.parts[0] == "out" else (base / p).resolve()
    if base not in cand.parents:
        raise SystemExit(f"为防止越界写入，-o 只允许写在本文件夹的 out/ 内：{raw}")
    cand.parent.mkdir(parents=True, exist_ok=True)
    return cand

def unique_path(dst):
    """同名文件已存在时自动加序号另存（如 foo_2.mp4），避免静默覆盖。"""
    if not dst.exists():
        return dst
    n = 2
    while True:
        cand = dst.with_name(f"{dst.stem}_{n}{dst.suffix}")
        if not cand.exists():
            return cand
        n += 1

def main():
    a = sys.argv[1:]; opt = lambda k: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else None
    if "--list" in a:
        for i in CAT["items"]:
            if i["scene"] == opt("--list"): print(f"#{i['no']:03d} {i['name']}（{i['style']}）")
        return
    if "--find" in a:
        q = opt("--find")
        for i in CAT["items"]:
            if q in i["name"] + i["desc"] + i["style"]: print(f"#{i['no']:03d} {i['name']}（{i['scene']} · {i['style']}）")
        return
    if not opt("--pick"): print(__doc__); return
    picks = [int(x.strip().lstrip("#")) for x in opt("--pick").split(",") if x.strip()]
    bad = [n for n in picks if n not in ITEMS]
    if bad: print("没有这些编号：", bad, "（编号是 1 到", len(ITEMS), "）"); sys.exit(1)
    txt = None
    if opt("--text"):
        pairs = [x for x in opt("--text").split("|") if x.strip()]
        if any("=" not in x for x in pairs):
            raise SystemExit('--text 格式为 "旧字=新字|旧字2=新字2"，缺少 = 号')
        txt = dict(x.split("=", 1) for x in pairs)
    out = H / "out"; out.mkdir(exist_ok=True)
    final_dst = None if "--shot" in a else unique_path(safe_out_path(opt("-o"), out))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = browser(pw); pg = b.new_page(viewport={"width": 1920, "height": 1080})
        if "--shot" in a:
            for n in picks:
                it = ITEMS[n]
                if it["kind"] == "none": print(f"#{n:03d} {it['name']} 仅保留源码、暂无示范，跳过"); continue
                if it["kind"] != "iframe": print(f"#{n:03d} 的示范是视频，直接看 {it['preview']}"); continue
                shot_dst = unique_path(out / f"{n:03d}.png")
                pg.goto(url_of(it, dur_of(it) * .7, txt)); pg.wait_for_timeout(700); pg.screenshot(path=str(shot_dst)); print("截图在", shot_dst)
            b.close(); return
        tmp_clips = H / ".frames" / "_clips"; shutil.rmtree(tmp_clips, ignore_errors=True); tmp_clips.mkdir(parents=True, exist_ok=True)
        files = []
        for idx, n in enumerate(picks, 1):
            it = ITEMS[n]; dst = tmp_clips / f"{idx:03d}_{n:03d}.mp4"
            if it["kind"] == "none": print(f"#{n:03d} {it['name']} 没有示范可以渲染，跳过"); continue
            s = clip(pg, it, dst, float(opt("--sec")) if opt("--sec") else None, txt=txt); files.append(dst); print(f"#{n:03d} {it['name']}  {s:.1f} 秒")
        b.close()
    if files:
        concat(files, final_dst); print("好了 →", final_dst)
    shutil.rmtree(tmp_clips, ignore_errors=True)

if __name__ == "__main__":
    main()
