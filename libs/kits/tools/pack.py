#!/usr/bin/env python3
"""打包：从这个文件夹生成两份可以直接发出去的东西，放在 ../dist/。

  motion-kits/           免费版：直接上传到 GitHub 的仓库文件夹（默认带 3 套，画廊里能看到全部十套的预览）
  motion-kits-pro.zip    完整版：十套全带，解压到 ~/.claude/skills/ 就是一个技能，也可以单独用命令行跑

用法：python3 tools/pack.py                       免费版带 K03、K04、K07
      python3 tools/pack.py --free K01,K06,K08    换成别的三套
      python3 tools/pack.py --free all            免费版也带全部十套（这样就没有完整版可卖了）

字体、成片、中间文件都不打进去（字体用 tools/fetch_fonts.py 下载）。
"""
import shutil, sys, zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
DIST = HERE.parent / "dist"
SKIP = {".build", "out", "fonts", "__pycache__", ".DS_Store", ".git"}
ALL = sorted(p.name for p in (HERE / "kits").iterdir() if (p / "kit.js").exists())

MIT = """MIT License

Copyright (c) 2026 motion-kits

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
"""

PRO = """# 授权说明（完整版）

你买到的是这份文件的使用权，不是转卖权。

可以做的：
- 用它做任意数量的视频，发在任何平台，包括商业用途、接单给客户做。
- 自己改套组、加新套组。
- 装在你自己的多台电脑上。

不可以做的：
- 把这个包（或改过的版本）转发、转卖、上传到公开的网盘或仓库。
- 把里面的套组源码拿去做成另一个要卖的模板包。

用它做出来的视频归你，不需要署名。

字体是各自作者以 SIL OFL 许可发布的开源字体，不属于本包，由 tools/fetch_fonts.py 从官方仓库下载。
"""

def copy(dst, keep):
    if dst.exists(): shutil.rmtree(dst)
    def ignore(d, names):
        out = [n for n in names if n in SKIP]
        if Path(d) == HERE / "kits": out += [n for n in names if n in ALL and n not in keep]
        return out
    shutil.copytree(HERE, dst, ignore=ignore)

def edition(dst, text):
    p = dst / "README.md"; p.write_text(p.read_text(encoding="utf8").replace("__EDITION__", text.strip()), encoding="utf8")

def main():
    a = sys.argv[1:]
    free = ALL if "--free" in a and a[a.index("--free") + 1] == "all" else (a[a.index("--free") + 1].split(",") if "--free" in a else ["K03", "K04", "K07"])
    bad = [k for k in free if k not in ALL]
    if bad: print("没有这几套：", bad); sys.exit(1)
    DIST.mkdir(exist_ok=True)
    # 免费版
    f = DIST / "motion-kits"
    copy(f, set(free)); (f / "LICENSE").write_text(MIT, encoding="utf8")
    rest = [k for k in ALL if k not in free]
    edition(f, f"""## 免费版和完整版

这个仓库是免费版，带 {len(free)} 套：{"、".join(free)}，MIT 许可，随便用。

{"其余 " + str(len(rest)) + " 套（" + "、".join(rest) + "）在完整版里。预览都在 `gallery/index.html`，可以先看再决定。完整版的获取方式：【在这里填购买方式】" if rest else "十套都在这里了。"}""")
    # 完整版
    p = DIST / "_pro" / "motion-kits"
    copy(p, set(ALL)); (p / "授权说明.md").write_text(PRO, encoding="utf8")
    edition(p, "## 授权\n\n这是完整版，十套全带。使用范围见 [授权说明.md](授权说明.md)：可以商用、可以接单，不可以转发或转卖这个包。")
    z = DIST / "motion-kits-pro.zip"
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
        for x in sorted(p.rglob("*")):
            if x.is_file(): zf.write(x, x.relative_to(p.parent))
    shutil.rmtree(DIST / "_pro")
    size = lambda d: sum(x.stat().st_size for x in d.rglob("*") if x.is_file()) / 1e6
    print(f"免费版：{f}（{len(free)} 套，{size(f):.0f}MB）")
    print(f"完整版：{z}（{len(ALL)} 套，{z.stat().st_size / 1e6:.0f}MB）")

if __name__ == "__main__":
    main()
