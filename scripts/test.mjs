import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)

// 1. Verify ESM core
const esm = await import('../dist/index.mjs')
assert.equal(esm.icons.length, 234, 'Expected 234 icons in ESM bundle')
assert.equal(esm.iconGroups.length, 15, 'Expected 15 groups')
assert.ok(esm.getIconSvg('copy-message')?.includes('sb-copy'), 'copy-message SVG missing')
assert.ok(esm.getIconSvg('logo-gitcode')?.includes('#ff6b7c'), 'logo-gitcode SVG missing')
assert.ok(esm.getIconSvg('activity-grid')?.includes('sb-activity-grid'), 'activity-grid SVG missing')
assert.ok(esm.searchIcons('复制').some((i) => i.id === 'copy-message'), 'searchIcons failed')

const npmSvg = fs.readFileSync(path.join(ROOT, 'assets/icons/coding/logo-npm.svg'), 'utf8')
assert.equal(esm.getIconSvg('logo-npm'), npmSvg)
assert.equal(esm.getIcon('logo-npm').componentName, 'LogoNpmIcon')
assert.ok(esm.searchIcons('包管理器').some((i) => i.id === 'logo-npm'))

// 2. Verify CJS core
const cjs = require('../dist/index.cjs')
assert.equal(cjs.icons.length, 234, 'Expected 234 icons in CJS bundle')
assert.equal(cjs.getIconSvg('logo-npm'), npmSvg)
assert.equal(cjs.getIcon('speech-synthesis')?.componentName, 'SpeechSynthesisIcon')

// 3. Verify React bundle exports and rendering with a lightweight React mock (no React install required)
const mockReact = {
  forwardRef(fn) {
    return { $$typeof: 'forward_ref', render: fn }
  },
  useMemo(fn) {
    return fn()
  },
  createElement(type, props) {
    return { type, props }
  },
}
const Module = require('node:module')
const origLoad = Module._load
Module._load = function (request, parent, isMain) {
  if (request === 'react') return mockReact
  return origLoad.apply(this, arguments)
}
try {
  const reactCjs = require('../dist/react.cjs')
  assert.ok(reactCjs.ScrapbookIcon, 'ScrapbookIcon export missing')
  assert.ok(reactCjs.CopyMessageIcon, 'CopyMessageIcon export missing')
  assert.ok(reactCjs.SpeechSynthesisIcon, 'SpeechSynthesisIcon export missing')
  assert.ok(reactCjs.ContextWindowIcon, 'ContextWindowIcon export missing')
  assert.ok(reactCjs.LogoGitcodeIcon, 'LogoGitcodeIcon export missing')
  assert.ok(reactCjs.StickerClapperboardIcon, 'StickerClapperboardIcon export missing')

  const npm = reactCjs.LogoNpmIcon.render({ size: 32, title: 'npm' }, null)
  assert.equal(npm.props.style.width, '32px')
  assert.ok(npm.props.dangerouslySetInnerHTML.__html.includes('fill-rule="evenodd"'))

  const rendered = reactCjs.SpeechSynthesisIcon.render({ size: 28, active: true, speed: '0.8s' }, null)
  assert.equal(rendered.type, 'span')
  assert.equal(rendered.props.style.width, '28px')
  assert.ok(rendered.props.dangerouslySetInnerHTML.__html.includes('data-active="true"'))
  assert.ok(rendered.props.dangerouslySetInnerHTML.__html.includes('--speech-speed:0.8s'))

  const ctxRendered = reactCjs.ContextWindowIcon.render({ usage: 92 }, null)
  assert.ok(ctxRendered.props.dangerouslySetInnerHTML.__html.includes('--usage:92'))
} finally {
  Module._load = origLoad
}

// 4. Verify standalone site HTML & declaration files
const siteHtml = fs.readFileSync(path.join(ROOT, 'site', 'index.html'), 'utf8')
assert.ok(siteHtml.includes('"id":"copy-message"'), 'site/index.html missing catalog payload')
assert.ok(siteHtml.includes('Scrapbook Icons'), 'site/index.html missing title')
assert.ok(fs.existsSync(path.join(ROOT, 'dist', 'index.d.ts')), 'dist/index.d.ts missing')
assert.ok(fs.existsSync(path.join(ROOT, 'dist', 'react.d.ts')), 'dist/react.d.ts missing')

assert.ok(siteHtml.includes('"id":"logo-npm"'))
assert.ok(siteHtml.includes('https://www.npmjs.com/package/scrapbook-icons'))
assert.match(fs.readFileSync(path.join(ROOT, 'dist', 'react.d.ts'), 'utf8'), /export declare const LogoNpmIcon: ScrapbookIconComponent;/)

console.log('All tests passed: 234 icons verified across ESM, CJS, React, Types, and standalone site.')
