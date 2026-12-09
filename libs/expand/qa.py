#!/usr/bin/env python3
"""检查扩充库：每个动效开三个时间点，看有没有报错，拼成接触表，并把清单写进 catalog.json。
用法：python3 qa.py A B     只查 A、B 两组；不带参数查全部"""
import sys, subprocess, json
from pathlib import Path
from playwright.sync_api import sync_playwright
H = Path(__file__).resolve().parent; OUT = H / "_qa"; OUT.mkdir(exist_ok=True)
fam = sys.argv[1:] or [p.stem[-1].upper() for p in sorted(H.glob("fx_*.js"))]
CAT = H / "catalog.json"; cat = json.loads(CAT.read_text(encoding="utf8")) if CAT.exists() else {}
bad = []
with sync_playwright() as pw:
    b = pw.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--allow-file-access-from-files"]); pg = b.new_page(viewport={"width": 640, "height": 360})
    for f in fam:
        pg.goto(f"file://{H}/stage.html?id=N{f}01&t=0"); pg.wait_for_timeout(150)
        items = pg.evaluate("Object.values(FXS).map(x=>({id:x.id,name:x.n,cat:x.cat,style:x.st,desc:x.d,dur:x.dur,dim:x.dim}))")
        if not items: bad.append((f, "这一组读不出来", pg.evaluate("window.__err"))); continue
        for k in [k for k in cat if k[1] == f]: del cat[k]
        shots = []
        for it in items:
            cat[it["id"]] = it
            for k in (0.3, 0.62, 0.95):
                pg.goto(f"file://{H}/stage.html?id={it['id']}&t={it['dur'] * k:.2f}"); pg.wait_for_timeout(110)
                err = pg.evaluate("window.__err")
                if err: bad.append((it["id"], it["name"], err[:2])); break
                if k != 0.3: p = OUT / f"{it['id']}_{k}.png"; pg.screenshot(path=str(p)); shots.append(str(p))
        if shots:
            n = len(shots); cols = 8
            ins = sum((["-i", s] for s in shots), [])
            fc = "".join(f"[{i}:v]scale=320:180[a{i}];" for i in range(n)) + "".join(f"[a{i}]" for i in range(n)) + f"xstack=inputs={n}:layout=" + "|".join(f"{(i % cols) * 320}_{(i // cols) * 180}" for i in range(n)) + ":fill=black[v]"
            subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", fc, "-map", "[v]", "-frames:v", "1", "-q:v", "4", str(OUT / f"sheet_{f}.jpg")])
        print(f, len(items), "个")
    b.close()
CAT.write_text(json.dumps(dict(sorted(cat.items())), ensure_ascii=False, indent=1), encoding="utf8")
print("目录里共", len(cat), "个。报错：", json.dumps(bad, ensure_ascii=False, indent=1) if bad else "没有")
