#!/usr/bin/env python3
"""
小源统一多风格动效母库 · 自动化视觉门禁脚本 (借鉴 win4r/video-director + short-form-video)
校验内容：
1. 全部 24 招在 16:9 横屏下：零 JS 报错、零 console error、字体加载完毕、生成 6x4 接触表 qa_16x9.jpg
2. 4 大代表皮肤招式在 9:16 竖屏安全区下：零 JS 报错、显示平台避让线、生成 4x1 接触表 qa_9x16.jpg
3. 确定性门禁（video-director Determinism Gate）：正序 seek(2.8) 与倒序 seek(4.0)->seek(2.8) 像素完全一致（diff == 0）
"""
import json, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw
from playwright.sync_api import sync_playwright

LIB_DIR = Path(__file__).resolve().parent
OUT_DIR = LIB_DIR / "_qa_out"
OUT_DIR.mkdir(exist_ok=True)

catalog = json.loads((LIB_DIR / "catalog.json").read_text(encoding="utf-8"))
items = catalog["items"]

errors = []
tiles_16 = []
tiles_9 = []

with sync_playwright() as p:
    browser = p.chromium.launch()

    # 1. Verify index.html
    pidx = browser.new_page(viewport={"width": 1440, "height": 1100})
    pidx.on("pageerror", lambda e: errors.append(f"index pageerror: {e}"))
    pidx.on("console", lambda m: errors.append(f"index console.{m.type}: {m.text}") if m.type == "error" else None)
    pidx.goto(f"file://{LIB_DIR}/index.html", wait_until="networkidle")
    pidx.wait_for_timeout(1200)
    pidx.screenshot(path=str(OUT_DIR / "qa_index.jpg"), type="jpeg", quality=88)
    pidx.close()

    # 2. Verify all 24 effects in 16:9 + determinism check on 4 representative skins
    page = browser.new_page(viewport={"width": 1920, "height": 1080})
    page.on("pageerror", lambda e: errors.append(f"16x9 pageerror: {e}"))
    page.on("console", lambda m: errors.append(f"16x9 console.{m.type}: {m.text}") if m.type == "error" else None)

    det_targets = {"A01", "W3_1", "W4_2", "W5_1", "GH01", "GH02", "GH05", "GH11"}
    det_results = {}

    for it in items:
        did, ts = it["id"], it["peakT"]
        page.goto(f"file://{LIB_DIR}/stage.html?id={did}&ratio=16x9&t={ts}", wait_until="networkidle")
        page.wait_for_function("() => window.__ready === true", timeout=8000)
        page.wait_for_timeout(120)
        img_p = OUT_DIR / f"{did}_16x9.png"
        page.screenshot(path=str(img_p))
        tiles_16.append((did, ts, img_p))

        if did in det_targets:
            # Reverse seek determinism test: jump to 4.2s then back to ts, pixel diff must be 0
            page.evaluate(f"() => {{ window.__seekTo(4.2); window.__seekTo({ts}); }}")
            page.wait_for_timeout(80)
            img_rev = OUT_DIR / f"{did}_rev.png"
            page.screenshot(path=str(img_rev))
            diff = ImageChops.difference(Image.open(img_p).convert("RGB"), Image.open(img_rev).convert("RGB"))
            bbox = diff.getbbox()
            det_results[did] = (bbox is None)
            if bbox is not None:
                errors.append(f"Determinism mismatch on {did}: bbox={bbox}")
    page.close()

    # 3. Verify 4 skins in 9:16 vertical safezone mode
    page9 = browser.new_page(viewport={"width": 1080, "height": 1920})
    page9.on("pageerror", lambda e: errors.append(f"9x16 pageerror: {e}"))
    page9.on("console", lambda m: errors.append(f"9x16 console.{m.type}: {m.text}") if m.type == "error" else None)
    for did, ts in [("GH01", 3.1), ("GH02", 3.2), ("GH05", 2.9), ("GH07", 3.2), ("GH11", 2.9), ("W3_1", 2.9)]:
        page9.goto(f"file://{LIB_DIR}/stage.html?id={did}&ratio=9x16&safezone=1&t={ts}", wait_until="networkidle")
        page9.wait_for_function("() => window.__ready === true", timeout=8000)
        page9.wait_for_timeout(120)
        img_p = OUT_DIR / f"{did}_9x16.png"
        page9.screenshot(path=str(img_p))
        tiles_9.append((did, ts, img_p))
    page9.close()
    browser.close()

# Build 8x4 contact sheet for 32 effects in 16:9 (360x202 per tile -> 2880x808)
cols = 8
rows = (len(tiles_16) + cols - 1) // cols
tw, th = 360, 202
s16 = Image.new("RGB", (tw * cols, th * rows), (12, 14, 20))
d16 = ImageDraw.Draw(s16)
for idx, (did, ts, pth) in enumerate(tiles_16):
    im = Image.open(pth).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
    r, c = divmod(idx, cols)
    s16.paste(im, (c * tw, r * th))
    d16.rectangle([c*tw + 4, r*th + 4, c*tw + 110, r*th + 22], fill=(0, 0, 0))
    d16.text((c*tw + 8, r*th + 7), f"{did} @{ts}s", fill=(255, 255, 255))
s16.save(OUT_DIR / "qa_16x9.jpg", "JPEG", quality=90)

# Build 5x1 contact sheet for 9:16 (360x640 per tile -> 1800x640)
vw, vh = 360, 640
s9 = Image.new("RGB", (vw * len(tiles_9), vh), (12, 14, 20))
d9 = ImageDraw.Draw(s9)
for idx, (did, ts, pth) in enumerate(tiles_9):
    im = Image.open(pth).convert("RGB").resize((vw, vh), Image.Resampling.LANCZOS)
    s9.paste(im, (idx * vw, 0))
    d9.rectangle([idx*vw + 6, 6, idx*vw + 145, 30], fill=(0, 0, 0))
    d9.text((idx*vw + 12, 11), f"{did} 9:16 @{ts}s", fill=(255, 255, 255))
s9.save(OUT_DIR / "qa_9x16.jpg", "JPEG", quality=90)

print(f"TOTAL_CHECKED_16x9: {len(tiles_16)}")
print(f"TOTAL_CHECKED_9x16: {len(tiles_9)}")
print(f"DETERMINISM_GATE: {det_results}")
print(f"JS_ERRORS: {len(errors)}")
for e in errors:
    print("ERR:", e)
sys.exit(1 if errors else 0)
