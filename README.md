# 小源动效库

**832 个视频动效，41 种风格，把链接丢给你的 AI 就能用。**

做讲解视频、口播切片、教程、产品介绍时，开场怎么炸、数字怎么出、两件事怎么对比、章节怎么换、结尾怎么求关注——这里每一种都有几十个现成的做法，有平面的，也有真 3D 的。

## 最简单的用法：一句话

把下面这句话贴给你的 AI（Codex、Claude Code、Gemini、WorkBuddy 都可以）：

```text
请读这个仓库的 AGENTS.md，然后帮我用里面的动效做动画：https://github.com/asdfjkl231580/xiaoyuan-motion-library
```

它会自己把动效库拿下来、读懂怎么用，然后问你要做什么。

## 两种选动效的办法

**一、直接报编号**

每个动效有一个编号。你可以直接说：

```text
开场用 5 号，转场用 620 号，讲数字那段用 210 号。我要讲的是：……
```

**二、打开选片页，边看边勾**

在线打开：https://asdfjkl231580.github.io/xiaoyuan-motion-library/ （不用下载；打不开就下载仓库后双击 `index.html`）

1. 左边按「这句话在讲什么」筛（开场、数据、对比、流程……），每一格都是会动的。
2. 喜欢的点右上角「选它」。
3. 选完点右下角「复制选择」。
4. 把复制的内容贴给你的 AI，它就照着做。

## 里面有什么

17 个场景，每个场景几十个：

| 你要讲的 | 场景 |
|---|---|
| 第一句话，前三秒 | 开场爆点 |
| 一句要让人记住的话 | 标题金句 |
| 一句话里要突出的那个词 | 关键词强调 |
| 列两三条要点 | 要点清单 |
| 一个数字、一组数据 | 数据数字 |
| 以前和现在、错的和对的 | 对比反转 |
| 先做什么再做什么 | 流程步骤 |
| 谁和谁有关系、整体怎么组成 | 结构关系 |
| 讲一张截图、演示一个操作 | 截图界面 |
| 人出镜时画面怎么排 | 真人版式 |
| 讲到第几章 | 章节进度 |
| 段和段之间 | 转场 |
| 跟着口播出的字 | 字幕 |
| 垫在字后面的底 | 背景氛围 |
| 讲完了回头总结 | 收束回顾 |
| 结尾求关注、求评论 | 关注转化 |
| 自我介绍、落款 | 品牌卡 |

风格有电影片头、真 3D、游戏、科幻仪表、国风、水墨、手绘笔记、纸张拼贴、瑞士大字、终端机、毛玻璃、漫画波普、像素复古、悬疑纪实、音乐节奏、商业金钱、教育课堂、社交平台等 41 种。

## 装成技能（以后一直能用）

把整个文件夹放进你那个 AI 的技能目录，放一次就行：

| 你用的 AI | 放到这里 |
|---|---|
| Claude Code | `~/.claude/skills/xiaoyuan-motion-library/` |
| Codex | `~/.codex/skills/xiaoyuan-motion-library/` |
| Gemini（Antigravity） | `~/.gemini/antigravity/skills/xiaoyuan-motion-library/` |
| WorkBuddy | `~/.workbuddy/skills/xiaoyuan-motion-library/` |

不会放？直接对你的 AI 说「把这个仓库装成技能」，它知道怎么做（`AGENTS.md` 里写了）。

## 自己动手渲染

需要 Python 3.9 以上、ffmpeg、playwright。

```bash
pip install playwright
```
```bash
playwright install chromium
```

按编号出片：

```bash
python3 render.py --pick 5,620,210 -o out/我的片.mp4
```

只截一张图先看看：

```bash
python3 render.py --pick 5 --shot
```

按名字找编号：

```bash
python3 render.py --find 印章
```

## 文件夹里有什么

```
index.html      选片页（双击打开）
catalog.json    全部动效的目录（给 AI 读的）
render.py       按编号渲染成视频
SKILL.md        技能说明（四家 AI 通用）
AGENTS.md       AI 拿到链接后先读这个
libs/           十一个动效库的源码和示范
```

## 说明与许可

- 所有动效都是 1920×1080 横版；`libs/mother` 里的另外支持竖版。
- 目录共收录 832 个动效，其中 **827 个可直接通过 `render.py` 渲染**；另有 5 个编号（`#055`、`#083`、`#186`、`#340`、`#477`）目前仅保留源码、暂无独立示范网页，渲染时会自动跳过。
- `render.py` 输出严格限制在本仓库 `out/` 目录内，同名文件自动追加序号另存，不会覆盖已有文件。
- 示范画面里的字是演示用的，实际用时换成你自己的。扩充库 396 个动效可直接用 `--text "旧字=新字"` 换字（支持自动忽略空格匹配），其余需要让 AI 改源码里的文字。
- 若使用 `libs/kits/build.py` 整片套组渲染，额外需要 **Node.js 18+**（会通过 `npx --yes hyperframes@0.9.71` 下载运行 HyperFrames 渲染器，页面从 `cdn.jsdelivr.net` 加载 `gsap@3.14.2`；可选运行 `libs/kits/tools/fetch_fonts.py` 下载 SIL OFL 开源字体）。
- 有些示范里带着作者的头像和名字，用到自己的片里记得换掉。
- **许可**：本动效库允许免费商用（含全部 10 套 `libs/kits` 套组 K01–K10），可用于个人与商业视频制作、接单交付，成片归使用者所有；内置或加载的第三方开源组件（Three.js、libs/parts MIT 零件、GSAP、HyperFrames 及 SIL OFL 字体）遵循各自原有开源许可。

## 作者

小源（林根源）。这是我自己做视频用的动效库，整理出来给大家用。
