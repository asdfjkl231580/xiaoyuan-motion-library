#!/usr/bin/env python3
"""下载十套套组用到的开源字体到 fonts/（只需要跑一次，约 110MB）。

全部是 SIL OFL 许可的字体，可以免费商用：
思源宋体、思源黑体、站酷小薇、站酷快乐体、马善政毛笔楷书、霞鹜文楷、Anton、Gochi Hand。
其余英文字体（Inter、Playfair Display、JetBrains Mono、Nunito 等）HyperFrames 自带，不用下载。

用法：python3 tools/fetch_fonts.py
下载不动（GitHub 连不上）时会自动换镜像；还是不行，就手动把同名文件放进 fonts/。
没有这些字体也能渲染：会退回你电脑里的系统字体，只是样子和预览不完全一样。
"""
import sys, urllib.request
from pathlib import Path

FONTS = Path(__file__).resolve().parent.parent / "fonts"
G = "google/fonts/main/"
LIST = [
    ("NotoSerifSC.ttf", G + "ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf"),
    ("NotoSansSC.ttf", G + "ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf"),
    ("ZCOOLXiaoWei.ttf", G + "ofl/zcoolxiaowei/ZCOOLXiaoWei-Regular.ttf"),
    ("ZCOOLKuaiLe.ttf", G + "ofl/zcoolkuaile/ZCOOLKuaiLe-Regular.ttf"),
    ("MaShanZheng.ttf", G + "ofl/mashanzheng/MaShanZheng-Regular.ttf"),
    ("Anton.ttf", G + "ofl/anton/Anton-Regular.ttf"),
    ("GochiHand.ttf", G + "ofl/gochihand/GochiHand-Regular.ttf"),
    ("LXGWWenKai.ttf", "lxgw/LxgwWenKai/main/fonts/TTF/LXGWWenKai-Regular.ttf"),
]
MIRRORS = ["https://raw.githubusercontent.com/{}", "https://cdn.jsdelivr.net/gh/{}"]

def get(name, path):
    dst = FONTS / name
    if dst.exists() and dst.stat().st_size > 20000:
        print("已有", name); return True
    for m in MIRRORS:
        url = m.format(path)
        if "jsdelivr" in m:  # jsdelivr 的写法是 用户/仓库@分支/路径
            a = path.split("/"); url = m.format(a[0] + "/" + a[1] + "@" + a[2] + "/" + "/".join(a[3:]))
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "motion-kits"}), timeout=180) as r:
                data = r.read()
            if len(data) > 20000 and data[:4] in (b"\x00\x01\x00\x00", b"OTTO", b"true"):
                dst.write_bytes(data); print("下载好了", name, f"{len(data) / 1e6:.1f}MB"); return True
        except Exception as e:
            print("  这个地址不行：", url.split("/")[2], type(e).__name__)
    print("没下到", name, "——可以手动放进 fonts/")
    return False

if __name__ == "__main__":
    FONTS.mkdir(exist_ok=True)
    ok = [get(n, p) for n, p in LIST]
    print(f"{sum(ok)}/{len(LIST)} 个字体就绪")
    sys.exit(0 if all(ok) else 1)
