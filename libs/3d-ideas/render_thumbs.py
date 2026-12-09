#!/usr/bin/env python3
import concurrent.futures, sys
from pathlib import Path
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

DIR = Path(__file__).resolve().parent
THUMBS = DIR / "thumbs"
THUMBS.mkdir(exist_ok=True)

PEAKS = [
    ("X01", 3.6), ("X02", 3.2), ("X03", 2.6), ("X04", 1.5), ("X05", 3.4),
    ("X06", 2.8), ("X07", 2.6), ("X08", 3.2), ("X09", 2.4), ("X10", 2.5),
    ("X11", 2.8), ("X12", 2.6), ("X13", 3.4), ("X14", 2.6), ("X15", 2.8),
    ("X16", 1.7), ("X17", 2.5), ("X18", 2.8), ("X19", 2.5), ("X20", 3.6),
    ("X21", 2.8), ("X22", 2.4), ("X23", 2.4), ("X24", 2.4), ("X25", 2.2),
    ("X26", 2.6), ("X27", 2.6), ("X28", 2.5), ("X29", 2.4), ("X30", 2.8),
]


def run_chunk(chunk):
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
        pg = b.new_page(viewport={"width": 960, "height": 540})
        pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        pg.on("console", lambda m: errs.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
        for did, ts in chunk:
            pg.goto(f"file://{DIR}/stage3d.html?id={did}&t={ts}", wait_until="networkidle")
            pg.wait_for_function("() => window.__ready === true", timeout=12000)
            pg.wait_for_timeout(120)
            pg.screenshot(path=str(THUMBS / f"{did}.jpg"), type="jpeg", quality=90)
        b.close()
    return errs


if __name__ == "__main__":
    chunks = [PEAKS[i::5] for i in range(5)]
    all_errs = []
    with concurrent.futures.ProcessPoolExecutor(max_workers=5) as ex:
        for e in ex.map(run_chunk, chunks):
            all_errs.extend(e)

    tw, th = 480, 270
    sheet = Image.new("RGB", (tw * 6, th * 5), (10, 12, 18))
    draw = ImageDraw.Draw(sheet)
    for i, (did, ts) in enumerate(PEAKS):
        im = Image.open(THUMBS / f"{did}.jpg").convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        r, c = divmod(i, 6)
        sheet.paste(im, (c * tw, r * th))
        draw.rectangle([c*tw + 4, r*th + 4, c*tw + 112, r*th + 24], fill=(15, 23, 42))
        draw.text((c*tw + 8, r*th + 8), f"{did} @{ts}s", fill=(255, 210, 80))
    sheet.save(DIR / "qa_30_3d.jpg", "JPEG", quality=90)
    print(f"RENDERED_30_THUMBS_OK | JS_ERRORS: {len(all_errs)}")
    for e in all_errs:
        print("ERR:", e)
    sys.exit(1 if all_errs else 0)
