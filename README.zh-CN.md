# Scrapbook Icons · 可爱手账图标库

[![npm version](https://img.shields.io/npm/v/scrapbook-icons?color=5752d4&label=npm)](https://www.npmjs.com/package/scrapbook-icons)
[![license](https://img.shields.io/badge/license-MIT-83e8c5)](./LICENSE)
[![icons](https://img.shields.io/badge/icons-234%20SVGs-ff947d)](#精选预览32--234)

[English](./README.md) | **简体中文**

一套手绘圆头描边风格的可爱手账拼贴风 SVG 图标库，收录 **234 枚**矢量图形，覆盖 **AI 助手 / 智能体、大模型厂商、AI 编程工具、手账贴纸、纸胶带、装饰点缀、导航图标与通用线标**，内置 **20+ 枚纯 CSS 微动效与数值驱动图标**。

> 在线预览页为单文件自包含 HTML（[site/index.html](./site/index.html)），可直接放进个人博客的任意子路径（如 `/icons/`）或通过 `<iframe>` 嵌入（支持 `?embed=1` 极简嵌入模式），无需独立域名与后端服务。

## 精选预览（32 / 234）

带 `⇄` 标记的图标支持纯 CSS 交互切换或进行中动效。

| <img src="./assets/icons/agent/chat/new-chat.svg" width="36" height="36" alt="新建会话"><br>新建会话 | <img src="./assets/icons/agent/chat/copy-message.svg" width="36" height="36" alt="复制消息"><br>复制消息 ⇄ | <img src="./assets/icons/agent/chat/branch-chat.svg" width="36" height="36" alt="分支对话"><br>分支对话 | <img src="./assets/icons/agent/chat/compact-context.svg" width="36" height="36" alt="压缩上下文"><br>压缩上下文 | <img src="./assets/icons/agent/chat/share-chat.svg" width="36" height="36" alt="分享对话"><br>分享对话 | <img src="./assets/icons/agent/chat/like-message.svg" width="36" height="36" alt="点赞消息"><br>点赞消息 ⇄ | <img src="./assets/icons/agent/chat/voice-input.svg" width="36" height="36" alt="语音输入"><br>语音输入 ⇄ | <img src="./assets/icons/agent/chat/send-message.svg" width="36" height="36" alt="发送消息"><br>发送消息 ⇄ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="./assets/icons/agent/run/reasoning.svg" width="36" height="36" alt="思考过程"><br>思考过程 | <img src="./assets/icons/agent/run/activity-grid.svg" width="36" height="36" alt="活动九宫格"><br>活动九宫格 | <img src="./assets/icons/agent/run/activity-mobius.svg" width="36" height="36" alt="活动莫比乌斯环"><br>莫比乌斯环 | <img src="./assets/icons/agent/run/activity-clover.svg" width="36" height="36" alt="活动四叶星"><br>活动四叶星 | <img src="./assets/icons/agent/run/debug.svg" width="36" height="36" alt="调试排错"><br>调试排错 | <img src="./assets/icons/agent/run/context-window.svg" width="36" height="36" alt="上下文容量"><br>上下文容量 ⇄ | <img src="./assets/icons/agent/run/approval.svg" width="36" height="36" alt="等待审批"><br>等待审批 ⇄ | <img src="./assets/icons/agent/run/generate-image.svg" width="36" height="36" alt="生成图片"><br>生成图片 |
| <img src="./assets/icons/agent/display/speech-synthesis.svg" width="36" height="36" alt="语音合成"><br>语音合成 ⇄ | <img src="./assets/icons/agent/display/light-dark.svg" width="36" height="36" alt="明暗主题"><br>明暗主题 ⇄ | <img src="./assets/icons/agent/display/shortcuts.svg" width="36" height="36" alt="快捷键"><br>快捷键 | <img src="./assets/icons/agent/display/notifications.svg" width="36" height="36" alt="通知提醒"><br>通知提醒 ⇄ | <img src="./assets/icons/agent/display/activity-animation.svg" width="36" height="36" alt="活动动画"><br>活动动画 ⇄ | <img src="./assets/icons/agent/display/visibility.svg" width="36" height="36" alt="显示隐藏"><br>显示隐藏 ⇄ | <img src="./assets/icons/agent/setup/api-key.svg" width="36" height="36" alt="API 密钥"><br>API 密钥 | <img src="./assets/icons/agent/setup/mcp.svg" width="36" height="36" alt="MCP"><br>MCP |
| <img src="./assets/icons/providers/logo-claude.svg" width="36" height="36" alt="Claude"><br>Claude | <img src="./assets/icons/providers/logo-gemini.svg" width="36" height="36" alt="Gemini"><br>Gemini | <img src="./assets/icons/providers/logo-ollama.svg" width="36" height="36" alt="Ollama"><br>Ollama | <img src="./assets/icons/providers/logo-gitcode.svg" width="36" height="36" alt="GitCode"><br>GitCode | <img src="./assets/icons/coding/logo-claude-code.svg" width="36" height="36" alt="Claude Code"><br>Claude Code | <img src="./assets/icons/calendar.svg" width="36" height="36" alt="活动日历"><br>活动日历 | <img src="./assets/icons/stickers/iced-coffee.svg" width="36" height="38" alt="冰美式咖啡"><br>冰美式咖啡 | <img src="./assets/icons/stickers/polaroid.svg" width="36" height="38" alt="拍立得相机"><br>拍立得相机 |

## 特性

- **234 枚统一手账画风**：`32 × 32` 透明画布、深靛 `#393359` 圆头描边、大面暖白浅色 + 局部明亮色块，明暗背景与 `16 / 20 / 24 / 32px` 均清晰可辨。
- **纯 CSS 动效与数值驱动**：
  - **状态切换（`⇄`）**：明暗主题、折叠侧栏、复制消息、播放/暂停、显示/隐藏、开关电源、置顶会话、点赞/点踩、收藏心跳、场记板打板。
  - **进行中状态**：语音合成声波、语音输入收音、重新生成、沙漏等待审批、风车旋转、铃铛通知、纸飞机发送、闹钟响铃。
  - **过程活动指示器**：思考过程三点跳动、加载圆环、进度圆环（`--progress`）、上下文容量水位（`--usage`，超过 `85%` 自动点亮珊瑚红预警）、活动九宫格、活动莫比乌斯环、活动四叶星、活动彩珠波。
  - 全部动效均零脚本、遵守 `prefers-reduced-motion`。
- **多形态开箱即用**：同时提供 **npm 包（ESM / CJS / React / TypeScript 类型）**、**原始 SVG 资源**与**独立单文件在线预览站**。

## 安装

```bash
npm install scrapbook-icons
# 或
pnpm add scrapbook-icons
```

## 使用方式

<img src="./assets/icons/coding/logo-npm.svg" width="32" height="32" alt="npm"> 非官方手账版 npm 图标支持 React 组件 `LogoNpmIcon`、图标 ID `logo-npm` 和 SVG 路径 `scrapbook-icons/svg/icons/coding/logo-npm.svg`。

### 1. React 组件

```tsx
import {
  LogoNpmIcon,
  CopyMessageIcon,
  SpeechSynthesisIcon,
  ContextWindowIcon,
  ProgressRingIcon,
  ScrapbookIcon,
} from 'scrapbook-icons/react'

export function Example({ copied, speaking, usage }: { copied: boolean; speaking: boolean; usage: number }) {
  return (
    <>
      <LogoNpmIcon size={24} title="npm" />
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
const npmLogo = getIconSvg('logo-npm')
```

## 嵌入个人博客

运行构建后，[site/index.html](./site/index.html) 是完全自包含的单文件网页（内嵌全部 234 枚 SVG，零外链依赖）：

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
