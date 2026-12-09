# 给 AI 的说明（Codex、Claude Code、Gemini、WorkBuddy 通用）

这个仓库是「小源动效库」：832 个视频动效，每个有编号。

**用户把这个仓库的链接丢给你时，照下面做：**

1. 把仓库拿到本地（已经在本地就跳过）：
   ```bash
   git clone https://github.com/asdfjkl231580/xiaoyuan-motion-library
   ```
2. 读 `SKILL.md`，里面是完整用法。
3. 如果用户想以后一直能用，把整个文件夹放进你自己的技能目录（放一次就行）：

   | 你是 | 放到 |
   |---|---|
   | Claude Code | `~/.claude/skills/xiaoyuan-motion-library/` |
   | Codex | `~/.codex/skills/xiaoyuan-motion-library/` |
   | Gemini（Antigravity） | `~/.gemini/antigravity/skills/xiaoyuan-motion-library/` |
   | WorkBuddy | `~/.workbuddy/skills/xiaoyuan-motion-library/` |

4. 用户说了编号（「用 5 号、7 号」）就直接做；没说就把在线选片页 https://asdfjkl231580.github.io/xiaoyuan-motion-library/ 给他（你能开浏览器就直接帮他打开；打不开就打开本地的 `index.html`），让他挑完点右下角「复制选择」贴回来，或者按他的内容替他挑好再问他。

最常用的三条命令：

```bash
python3 render.py --find 印章
```
```bash
python3 render.py --pick 5 --shot
```
```bash
python3 render.py --pick 5,620,210 -o out/我的片.mp4
```
