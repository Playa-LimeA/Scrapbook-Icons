# Scrapbook Icons

[![npm version](https://img.shields.io/npm/v/scrapbook-icons?color=5752d4&label=npm)](https://www.npmjs.com/package/scrapbook-icons)
[![license](https://img.shields.io/badge/license-MIT-83e8c5)](./LICENSE)
[![icons](https://img.shields.io/badge/icons-234%20SVGs-ff947d)](#showcase-32-of-234)

**English** | [简体中文](./README.zh-CN.md)

A kawaii hand-drawn scrapbook-style SVG icon library with **234 vector assets** — covering AI agents, chat & developer workflows, unofficial scrapbook model/IDE logos, stickers, washi tapes, ornaments, navigation icons, and general line icons — complete with **20+ pure-CSS micro-animations and value-driven indicators**.

> Includes a zero-dependency, self-contained HTML icon picker ([`site/index.html`](./site/index.html)) that you can drop straight into any sub-path of your personal blog (e.g. `/icons/`) or embed via `<iframe>` (`?embed=1`) without needing a second domain or backend server.

## Showcase (32 of 234)

Icons marked with `⇄` support pure-CSS interactive toggle or active animations.

| <img src="./assets/icons/agent/chat/new-chat.svg" width="36" height="36" alt="new-chat"><br>`new-chat` | <img src="./assets/icons/agent/chat/copy-message.svg" width="36" height="36" alt="copy-message"><br>`copy-message` ⇄ | <img src="./assets/icons/agent/chat/branch-chat.svg" width="36" height="36" alt="branch-chat"><br>`branch-chat` | <img src="./assets/icons/agent/chat/compact-context.svg" width="36" height="36" alt="compact-context"><br>`compact-context` | <img src="./assets/icons/agent/chat/share-chat.svg" width="36" height="36" alt="share-chat"><br>`share-chat` | <img src="./assets/icons/agent/chat/like-message.svg" width="36" height="36" alt="like-message"><br>`like-message` ⇄ | <img src="./assets/icons/agent/chat/voice-input.svg" width="36" height="36" alt="voice-input"><br>`voice-input` ⇄ | <img src="./assets/icons/agent/chat/send-message.svg" width="36" height="36" alt="send-message"><br>`send-message` ⇄ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="./assets/icons/agent/run/reasoning.svg" width="36" height="36" alt="reasoning"><br>`reasoning` | <img src="./assets/icons/agent/run/activity-grid.svg" width="36" height="36" alt="activity-grid"><br>`activity-grid` | <img src="./assets/icons/agent/run/activity-mobius.svg" width="36" height="36" alt="activity-mobius"><br>`activity-mobius` | <img src="./assets/icons/agent/run/activity-clover.svg" width="36" height="36" alt="activity-clover"><br>`activity-clover` | <img src="./assets/icons/agent/run/debug.svg" width="36" height="36" alt="debug"><br>`debug` | <img src="./assets/icons/agent/run/context-window.svg" width="36" height="36" alt="context-window"><br>`context-window` ⇄ | <img src="./assets/icons/agent/run/approval.svg" width="36" height="36" alt="approval"><br>`approval` ⇄ | <img src="./assets/icons/agent/run/generate-image.svg" width="36" height="36" alt="generate-image"><br>`generate-image` |
| <img src="./assets/icons/agent/display/speech-synthesis.svg" width="36" height="36" alt="speech-synthesis"><br>`speech-synthesis` ⇄ | <img src="./assets/icons/agent/display/light-dark.svg" width="36" height="36" alt="light-dark"><br>`light-dark` ⇄ | <img src="./assets/icons/agent/display/shortcuts.svg" width="36" height="36" alt="shortcuts"><br>`shortcuts` | <img src="./assets/icons/agent/display/notifications.svg" width="36" height="36" alt="notifications"><br>`notifications` ⇄ | <img src="./assets/icons/agent/display/activity-animation.svg" width="36" height="36" alt="activity-animation"><br>`activity-animation` ⇄ | <img src="./assets/icons/agent/display/visibility.svg" width="36" height="36" alt="visibility"><br>`visibility` ⇄ | <img src="./assets/icons/agent/setup/api-key.svg" width="36" height="36" alt="api-key"><br>`api-key` | <img src="./assets/icons/agent/setup/mcp.svg" width="36" height="36" alt="mcp"><br>`mcp` |
| <img src="./assets/icons/providers/logo-claude.svg" width="36" height="36" alt="logo-claude"><br>`logo-claude` | <img src="./assets/icons/providers/logo-gemini.svg" width="36" height="36" alt="logo-gemini"><br>`logo-gemini` | <img src="./assets/icons/providers/logo-ollama.svg" width="36" height="36" alt="logo-ollama"><br>`logo-ollama` | <img src="./assets/icons/providers/logo-gitcode.svg" width="36" height="36" alt="logo-gitcode"><br>`logo-gitcode` | <img src="./assets/icons/coding/logo-claude-code.svg" width="36" height="36" alt="logo-claude-code"><br>`logo-claude-code` | <img src="./assets/icons/calendar.svg" width="36" height="36" alt="calendar"><br>`calendar` | <img src="./assets/icons/stickers/iced-coffee.svg" width="36" height="38" alt="iced-coffee"><br>`iced-coffee` | <img src="./assets/icons/stickers/polaroid.svg" width="36" height="38" alt="polaroid"><br>`polaroid` |

## Highlights

- **Consistent Kawaii Scrapbook System**: `32 × 32` transparent artboards, deep indigo `#393359` rounded strokes, warm paper bases with bright accents, visually verified on both light and dark surfaces from `16px` to `32px`.
- **Zero-JS Pure CSS Animations**:
  - **Interactive Toggles (`⇄`)**: theme switch, sidebar toggle, copy-to-checkmark, play/pause, show/hide, power on/off, pin chat, like/dislike, favorite heartbeat, clapperboard clap.
  - **Live Activity States**: speech synthesis waves, voice recording pulse, retry spinner, hourglass flip, spinning pinwheel, ringing bell, flying paper plane, vibrating alarm clock.
  - **Process & Meter Indicators**: hopping thinking dots, loading ring, percentage `progress-ring` (`--progress`), `context-window` capacity meter (`--usage`, auto coral-red alert at `>= 85%`), 3×3 snake `activity-grid`, `activity-mobius`, `activity-clover`, and `activity-beads`.
  - All animations respect `prefers-reduced-motion`.
- **Flexible Distribution**: Ship as an npm package (**ESM / CJS / React / TypeScript**), import raw SVGs directly, or host the single-file interactive catalog.

## Installation

```bash
npm install scrapbook-icons
# or
pnpm add scrapbook-icons
```

## Usage

<img src="./assets/icons/coding/logo-npm.svg" width="32" height="32" alt="npm"> Use the unofficial npm illustration as `LogoNpmIcon` in React, look up `logo-npm` in JavaScript, or import `scrapbook-icons/svg/icons/coding/logo-npm.svg`.

### 1. React Components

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
      {/* Interactive toggle or active state via `active` */}
      <CopyMessageIcon size={24} active={copied} />
      <SpeechSynthesisIcon size={24} active={speaking} speed="0.9s" />

      {/* Value-driven meters */}
      <ContextWindowIcon size={24} usage={usage} />
      <ProgressRingIcon size={24} progress={72.5} />

      {/* Dynamic lookup with full TypeScript autocomplete */}
      <ScrapbookIcon name="logo-claude" size={24} />
    </>
  )
}
```

### 2. Plain HTML / CSS / Any Framework

Use static `<img>` tags (even fragment hashes trigger animations or alternate states) or inline the raw SVGs:

```html
<!-- Static icon -->
<img src="./assets/icons/agent/chat/branch-chat.svg" width="24" height="24" alt="Branch chat">

<!-- Trigger animation or alternate state directly via fragment hash -->
<img src="./assets/icons/agent/display/speech-synthesis.svg#sb-playing" width="24" height="24" alt="Speaking">
<img src="./assets/icons/agent/chat/copy-message.svg#sb-copied" width="24" height="24" alt="Copied">
```

When inlining `<svg>`, control states via any of:
- Parent button `<button aria-pressed="true">`
- Inline attribute `<svg data-active="true">` (or icon-specific attributes like `data-playing`, `data-recording`, `data-pinned`)
- CSS custom properties: `--progress` (`0–100`), `--usage` (`0–100`), `--speech-speed` / `--activity-speed`, `--activity-color`

### 3. Metadata & Search API

```ts
import { icons, getIconSvg, searchIcons } from 'scrapbook-icons'

const results = searchIcons('copy')
const rawSvg = getIconSvg('copy-message')
const npmLogo = getIconSvg('logo-npm')
```

## Embedding in Your Blog

[`site/index.html`](./site/index.html) is a completely self-contained HTML file with all 234 SVGs embedded:

- **Sub-path hosting**: Copy `site/index.html` into your blog's static folder (e.g. `public/icons/index.html`) and visit `https://your-blog.com/icons/`.
- **Inline iframe embed** (`?embed=1` hides the outer hero header & footer with a transparent background):

```html
<iframe
  src="/icons/index.html?embed=1"
  style="width:100%;height:820px;border:0;border-radius:16px"
  loading="lazy"
  title="Scrapbook Icons"
></iframe>
```

## Development

```bash
# Rebuild dist/ and site/index.html from assets/ and data/catalog.md
npm run build

# Verify ESM, CJS, React components, TypeScript declarations, and site bundle
npm test

# Start local preview server at http://127.0.0.1:4173
npm run preview
```

## License & Third-Party Notices

- Original scrapbook icons, animations, build scripts, and preview site are released under the **MIT License** ([LICENSE](./LICENSE)).
- Third-party attributions (Lucide ISC license, character inspiration credit, and unofficial brand/model logo disclaimers) are documented in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
