# Scrapbook Icons · 可爱手账图标库

一套手绘圆头描边风格的可爱手账拼贴风 SVG 图标库，收录 **233 枚**矢量图形，覆盖 **AI 助手 / 智能体、大模型厂商、AI 编程工具、手账贴纸、纸胶带、装饰点缀、导航图标与通用线标**，内置 **20+ 枚纯 CSS 微动效与数值驱动图标**。

> 在线预览页为单文件自包含 HTML（[site/index.html](./site/index.html)），可直接放进个人博客的任意子路径（如 `/icons/`）或通过 `<iframe>` 嵌入（支持 `?embed=1` 极简嵌入模式），无需独立域名与后端服务。

## 特性

- **233 枚统一手账画风**：`32 × 32` 透明画布、深靛 `#393359` 圆头描边、大面暖白浅色 + 局部明亮色块，明暗背景与 `16 / 20 / 24 / 32px` 均清晰可辨。
- **纯 CSS 动效与数值驱动**：
  - **状态切换（`⇄`）**：明暗主题、折叠侧栏、复制消息、播放/暂停、显示/隐藏、开关电源、置顶会话、点赞/点踩、收藏心跳、场记板打板。
  - **进行中状态**：语音合成声波、语音输入收音、重新生成、沙漏等待审批、风车旋转、铃铛通知、纸飞机发送、闹钟响铃。
  - **过程活动指示器**：思考过程三点跳动、加载圆环、进度圆环（`--progress`）、上下文容量水位（`--usage`）、活动九宫格、活动莫比乌斯环、活动四叶星、活动彩珠波。
  - 全部动效均零脚本、遵守 `prefers-reduced-motion`。
- **多形态开箱即用**：同时提供 **npm 包（ESM / CJS / React / TypeScript 类型）**、**原始 SVG 资源**与**独立单文件在线预览站**。

## 安装

```bash
npm install scrapbook-icons
# 或
pnpm add scrapbook-icons
```

## 使用方式

### 1. React 组件

```tsx
import {
  CopyMessageIcon,
  SpeechSynthesisIcon,
  ContextWindowIcon,
  ProgressRingIcon,
  ScrapbookIcon,
} from 'scrapbook-icons/react'

export function Example({ copied, speaking, usage }: { copied: boolean; speaking: boolean; usage: number }) {
  return (
    <>
      {/* 交互切换 / 进行中动效：传 active 即可 */}
      <CopyMessageIcon size={24} active={copied} />
      <SpeechSynthesisIcon size={24} active={speaking} speed="0.9s" />

      {/* 数值驱动图标 */}
      <ContextWindowIcon size={24} usage={usage} />
      <ProgressRingIcon size={24} progress={72.5} />

      {/* 按名称动态渲染（带完整 TypeScript 自动补全） */}
      <ScrapbookIcon name="logo-claude" size={24} />
    </>
  )
}
```

### 2. 纯 HTML / CSS / 任意框架

直接复制源码或通过 `scrapbook-icons/svg/...` 引用静态 SVG：

```html
<!-- 静态图标 -->
<img src="./assets/icons/agent/chat/branch-chat.svg" width="24" height="24" alt="分支对话">

<!-- 外部 img 也能直接触发动效或切换第二状态 -->
<img src="./assets/icons/agent/display/speech-synthesis.svg#sb-playing" width="24" height="24" alt="正在播放">
<img src="./assets/icons/agent/chat/copy-message.svg#sb-copied" width="24" height="24" alt="已复制">
```

内联 `<svg>` 时，可通过以下任意方式控制状态：
- 外层按钮 `<button aria-pressed="true">`
- 内联属性 `<svg data-active="true">`（或各图标专属属性如 `data-playing`、`data-recording`、`data-pinned`）
- CSS 变量 `--progress`（进度圆环）、`--usage`（上下文容量）、`--speech-speed` / `--activity-speed`（调速）

### 3. 读取元数据与检索

```ts
import { icons, getIconSvg, searchIcons } from 'scrapbook-icons'

const results = searchIcons('复制')
const rawSvg = getIconSvg('copy-message')
```

## 嵌入个人博客

运行构建后，[site/index.html](./site/index.html) 是完全自包含的单文件网页（内嵌全部 233 枚 SVG，零外链依赖）：

- **方式 A（独立板块子目录）**：将 `site/index.html` 复制到博客静态目录（如 `public/icons/index.html`），访问 `https://你的域名/icons/` 即可。
- **方式 B（页面内嵌 iframe）**：

```html
<iframe
  src="/icons/index.html?embed=1"
  style="width:100%;height:820px;border:0;border-radius:16px"
  loading="lazy"
  title="手账图标库"
></iframe>
```

## 本地开发与构建

```bash
# 从 assets/ 与 data/catalog.md 构建 dist/ 与 site/index.html
npm run build

# 校验 ESM / CJS / React / Types / 预览站完整性
npm test

# 启动本地预览服务（http://127.0.0.1:4173）
npm run preview
```

## 许可与第三方声明

- 本项目原创图标、动效、构建脚本与展示页面采用 **MIT License**（见 [LICENSE](./LICENSE)）。
- 第三方许可、角色参考来源及非官方品牌标志免责声明详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
