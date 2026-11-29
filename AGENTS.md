# RedCarpG.github.io 维护指南

作品站 <https://redcarpg.github.io/> 的源码。合并到 `master` 后由 `.github/workflows/pages.yml` 自动构建并发布；PR 上只跑构建检查，不发布。仓库原名 `Website-Portfolio`，旧的构建产物仓库已退役。

## 结构

- Vite + React 17 + TypeScript + Tailwind。React 停在 17，因为 `react-gsap` 不支持 18。
- 首页 `src/pages/Home.tsx`：一段滚动驱动的 GSAP 时间线。驱动在 `src/lib/scrollScene.ts`：缓动追随滚动位置，直接调用 `timeline.progress()`，不经过 React 重渲染。
- 作品数据在 `src/data/works.ts`，首页展示和 Works 页共用。
- 首页作品的小动画在 `src/components/demos.tsx`。是否在播放由 `useStage()` 决定，不要轮询样式。

## 首页场景的图层

从远到近：

| 图层 | 文件 | 说明 |
| --- | --- | --- |
| 太阳、云、远山 | `Sun.svg`、`Cloud.svg`、`Mountain2-4.svg` | 作者手绘（Figma） |
| 前景山 | `Mountain1.svg` | 作者手绘，含湖面（y=482 起）和倒影 |
| 中景长卷 | `Journey.svg` | 由 `scripts/journey.py` 生成，4 屏宽 |
| 近景河岸 | `NearBank.svg` | 由 `scripts/nearbank.py` 生成，4 屏宽，带轻微模糊 |

生成的两个 SVG 不要手改，改脚本后重新生成：

```bash
python3 scripts/journey.py src/assets/svg/Journey.svg
python3 scripts/nearbank.py src/assets/svg/NearBank.svg
```

## 美术规则（作者的要求）

- **只用填充形状**：芦苇、柳条都画成两头收尖的填充叶片，不要线条描边。
- **用色**：地面渐变和 `Mountain1` 相同（黑到 `#8A8A8A`）。
- **松树**：从 `Mountain1` 的路径里用 clip 裁出来复用，不要自己仿画。
- **水面**：和 `Mountain1` 的湖同一高度、同一画法（白色湖面，地面翻转压扁 `y' = 802 - 0.6273y`，用同一个滤镜）。不同图层的水面高度必须一致。
- **景深**：近景要有，放在画面最底部，颜色更深、略带模糊；中景是湖对岸。
- **衔接**：图层之间不能有直边、缝隙或高度错位。长卷两端沿 `Mountain1` 的边缘多画 16 个单位，和它重叠。

## 改动画前必须知道的坑

- **平移单位**：前景各层用自身宽度的百分比（`xPercent`）平移，不要用 `vw`。`vw` 包含滚动条，元素宽度不包含，每屏会差一条滚动条宽，四屏累计出明显缝隙。
- **同一属性同时只能有一段动画**：同一元素的同一属性（比如 `mount1` 的 `y`），同一时间只能被一个 tween 控制。原有阶段的 tween 结束前就开始新的，会导致图层不同步。
- **时间线的创建顺序**：时间线里的 tween 是从后往前写的，最早的阶段最后创建，才能给出第一帧。
- **不要叠加 CSS transform**：被 GSAP 平移的元素不要再写 CSS `transform`，GSAP 会把它叠加上去。
- **不在展示期间的图层要隐藏**：停在屏幕外的图层，它伸出的重叠部分可能露在屏幕边缘，所以展示之外要用 `autoAlpha` 隐藏。
- **太阳的缩放原点**：太阳在长距离移动时要以中心缩放。以底边缩放会显得往下沉；周围大片景物在动时，静止的太阳也会显得在下沉（诱导运动）。
- **滤镜性能**：不要给动画中的元素加 CSS `filter`（比如 `drop-shadow`），每帧都会重算。光晕已经直接画进 `Sun.svg`。

## 验证方法

- **跑构建**：`npm run build`。
- **截图要覆盖三种情况**：
  - 带真实滚动条：Playwright 用 `chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] })`，否则测不出滚动条造成的缝隙。
  - 连续滚动：用鼠标滚轮来回滚。只跳到某个位置截图，测不出两段 tween 抢同一属性的问题。
  - 多种尺寸：1440×900、1920×1080、2560×1440，以及一个手机尺寸。
- **衔接处要逐帧比对**：比较前景各层的 `getBoundingClientRect()`，再在截图里找单像素竖线。

## 仍待处理

- **Experience 页和简历**：仍是 2022 年的内容，等作者更新简历后一起改。
- **设计作品的图注**：Works 页的设计作品还没有标题（题材、年份），需要作者提供。
- **星历的英文链接**：作品站里的星历链接都带 `?lang=en`，要等 ChroniQ 支持这个参数才生效（ChroniQ #208）。
