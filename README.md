# Untitled — Figma 设计稿网页导出

- 来源文件：Untitled（file key `yHa8tZqYrYWsYYBpGzmUhi`）
- 链接：https://www.figma.com/design/yHa8tZqYrYWsYYBpGzmUhi/Untitled?node-id=0-1
- 导出内容：15 张桌面画板（1440×900）还原为纯静态 HTML + CSS 页面，图片与字体全部本地化，可离线打开。

## 目录结构

```
figma_export/
├── index.html          # 页面入口，15 个画板按顺序纵向排列，顶部有锚点导航
├── script.js           # 等比缩放：按窗口宽度对每块画板做 scale，保持 1440:900 比例
├── css/
│   ├── base.css        # @font-face（19 个本地字体）+ 变量 + 页头/画板/页脚样式
│   └── boards.css      # 逐元素定位样式（.b1 .e1 … .b15 .emm），由设计稿节点数据生成
├── images/
│   ├── *.png *.jpg     # 18 张原始图片素材，按设计稿中的图层名命名
│   ├── _manifest.json  # 素材清单：源文件名、SHA1、尺寸、所在画板、引用次数
│   └── vector/         # 35 张矢量图形裁切（图标、装饰线、波形等无法用 CSS 复刻的路径）
├── fonts/              # 19 个 woff2，均为 latin 子集，随目录一起分发
├── frames/             # 15 张画板整图 PNG（1440×900），可作视觉对照参考
│   └── _manifest.json
├── thumbnail.png       # 封面缩略图
└── README.md
```

## 使用方式

- 直接双击 `index.html`，用浏览器打开即可（已实测 `file://` 下字体、背景图、内联图形均正常加载）。
- 若想避免个别浏览器对 `file://` 的限制，可在本目录执行：

  ```bash
  python3 -m http.server 8765
  ```

  然后访问 http://127.0.0.1:8765/index.html
- 页面按画板原始比例 1440 × 900 排版，窗口变窄时整块等比缩放，不会错版；设计稿本身不含移动端栅格，故未另做响应式断点。

## 还原方式说明

- 每个画板是一个 `1440×900` 的定位容器，内部元素使用绝对定位（`left / top / width / height`）、字体（家族、字号、字重、行高、字距、颜色）、圆角、描边、旋转、`z-index` 逐条还原；文字保持可选中、可复制，不是图片贴图。
- Figma 的 `line-height: 100%` 按字体自然行高处理（`normal`），与设计稿一致。
- 倾斜贴纸、按钮等旋转图形，为避免旋转后二次变形，按设计稿导出的整图裁切成小块 1:1 定位；其内部文字由该裁切块承载。
- 图标与装饰线条等矢量节点无法转换为等价 CSS 路径，同样以裁切图形式 1:1 还原（`images/vector/`）。
- 字体：设计稿使用 12 种字体，其中 `Idiqlat` 无公开字体文件，相关三张画板（MacBook Pro 2 / 3 / 4）以系统西文字体近似，字形与断行与原稿略有差异；其余画板与导出图的像素平均差异约 6.6/255。

## 画板清单

| 文件 | 画板 | 尺寸 |
|---|---|---|
| 01_MacBook_Pro_-_1.png | MacBook Pro - 1 | 1440×900 |
| 02_MacBook_Pro_-_2.png | MacBook Pro - 2 | 1440×900 |
| 03_MacBook_Pro_-_3.png | MacBook Pro - 3 | 1440×900 |
| 04_MacBook_Pro_-_4.png | MacBook Pro - 4 | 1440×900 |
| 05_MacBook_Pro_-_5.png | MacBook Pro - 5 | 1440×900 |
| 06_MacBook_Pro_-_6.png | MacBook Pro - 6 | 1440×900 |
| 07_MacBook_Pro_-_7.png | MacBook Pro - 7 | 1440×900 |
| 08_MacBook_Pro_-_8.png | MacBook Pro - 8 | 1440×900 |
| 09_Hero_Section.png | Hero Section | 1440×900 |
| 10_SCROLL_01_·_More_About_Me_·_1440×900.png | SCROLL 01 · More About Me · 1440×900 | 1440×900 |
| 11_SCROLL_02_·_My_Projects_·_1440×900.png | SCROLL 02 · My Projects · 1440×900 | 1440×900 |
| 12_SCROLL_03_·_Contact_·_1440×900.png | SCROLL 03 · Contact · 1440×900 | 1440×900 |
| 13_MacBook_Pro_-_9.png | MacBook Pro - 9 | 1440×900 |
| 14_MacBook_Pro_-_10.png | MacBook Pro - 10 | 1440×900 |
| 15_MacBook_Pro_-_11.png | MacBook Pro - 11 | 1440×900 |

## 素材清单摘要

| 项 | 数量 |
|---|---|
| 画板 | 15 |
| 位图素材 | 18 |
| 矢量裁切 | 35 |
| 字体文件 | 19 |
