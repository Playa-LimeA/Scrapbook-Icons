/**
 * Build pipeline for scrapbook-icons:
 * 1. Parse data/catalog.md & validate all SVG files under assets/
 * 2. Emit catalog.json
 * 3. Emit npm package bundles (dist/index.{mjs,cjs,d.ts} & dist/react.{mjs,cjs,d.ts})
 * 4. Emit blog-ready standalone preview page (site/index.html)
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CATALOG_MD = path.join(ROOT, 'data', 'catalog.md')
const ASSETS_DIR = path.join(ROOT, 'assets')
const DIST_DIR = path.join(ROOT, 'dist')
const SITE_TEMPLATE = path.join(ROOT, 'site', 'template.html')
const SITE_OUT = path.join(ROOT, 'site', 'index.html')

const ROW_RE = /^\| \[([^\]]+)\]\(\.\.\/(assets\/[a-z0-9/-]+\.svg)\) \| ([^|]+?) \| ([^|]+?) \|$/
const START_TAG = '<script id="catalog" type="application/json">'

const FORBIDDEN_TAG_RE = /<\s*(script|foreignObject)\b/i
const FORBIDDEN_EVENT_RE = /\bon[a-z]+\s*=/i
const EXTERNAL_REF_RE = /\b(?:href|src)\s*=\s*["'](?!#)/i

function walkSvgs(dir, base = ROOT) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkSvgs(full, base))
    else if (entry.name.endsWith('.svg')) {
      out.push(path.relative(base, full).replaceAll('\\', '/'))
    }
  }
  return out
}

function makeId(relPath) {
  const stem = path.posix.basename(relPath, '.svg')
  if (relPath.startsWith('assets/avatars/')) return `avatar-${stem}`
  if (relPath.startsWith('assets/brand/')) return `brand-${stem}`
  if (relPath.startsWith('assets/wordmarks/')) return `wordmark-${stem}`
  if (relPath.startsWith('assets/icons/tape/')) return `tape-${stem}`
  if (relPath.startsWith('assets/icons/stickers/')) return `sticker-${stem}`
  if (relPath.startsWith('assets/icons/sets/')) return `set-${stem}`
  if (relPath.startsWith('assets/icons/ornaments/')) return `ornament-${stem}`
  return stem
}

function toPascal(id) {
  return id
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('')
}

function detectMotion(svg) {
  const hasStyle = /<style[\s>]/.test(svg)
  const hasKeyframes = /@keyframes\b/.test(svg)
  const hasToggle = /class="switch\b/.test(svg)
  const hasUsage = /--usage\s*:/.test(svg)
  const hasProgress = /--progress\s*:/.test(svg)
  if (hasProgress) return 'progress'
  if (hasUsage) return 'usage'
  if (hasToggle) return 'toggle'
  if (hasKeyframes || hasStyle) return 'loop'
  return 'static'
}

function collectCatalog() {
  const lines = fs.readFileSync(CATALOG_MD, 'utf8').split(/\r?\n/)
  const catalog = []
  const seenPaths = new Set()
  const seenIds = new Set()
  const seenComponents = new Set()

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim()
    if (!line.startsWith('| [')) return
    const match = ROW_RE.exec(line)
    if (!match) throw new Error(`Catalog format error at line ${index + 1}: ${line}`)
    const [, name, relPath, group, terms] = match
    if (seenPaths.has(relPath)) throw new Error(`Duplicate path: ${relPath}`)
    seenPaths.add(relPath)

    const fullPath = path.join(ROOT, relPath)
    if (!fs.existsSync(fullPath)) throw new Error(`Missing SVG file: ${relPath}`)
    const svg = fs.readFileSync(fullPath, 'utf8')
    if (!/<svg\b[^>]*\bviewBox=/i.test(svg)) throw new Error(`Missing <svg viewBox>: ${relPath}`)
    if (FORBIDDEN_TAG_RE.test(svg)) throw new Error(`Forbidden tag in SVG: ${relPath}`)
    if (FORBIDDEN_EVENT_RE.test(svg)) throw new Error(`Forbidden event handler in SVG: ${relPath}`)
    if (EXTERNAL_REF_RE.test(svg)) throw new Error(`Forbidden external href/src in SVG: ${relPath}`)

    const id = makeId(relPath)
    if (seenIds.has(id)) throw new Error(`Duplicate generated icon id "${id}" for ${relPath}`)
    seenIds.add(id)

    const componentName = `${toPascal(id)}Icon`
    if (seenComponents.has(componentName)) {
      throw new Error(`Duplicate React component name "${componentName}" for ${relPath}`)
    }
    seenComponents.add(componentName)

    const viewBoxMatch = /\bviewBox=["']([^"']+)["']/.exec(svg)
    const viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 32 32'

    catalog.push({
      id,
      componentName,
      name,
      path: relPath,
      group,
      terms,
      viewBox,
      motion: detectMotion(svg),
      svg,
    })
  })

  const actualFiles = new Set(walkSvgs(ASSETS_DIR))
  const missingInIndex = [...actualFiles].filter((f) => !seenPaths.has(f))
  const missingOnDisk = [...seenPaths].filter((f) => !actualFiles.has(f))
  if (missingInIndex.length || missingOnDisk.length) {
    throw new Error(
      `Asset/index mismatch. Unindexed: ${JSON.stringify(missingInIndex)}, Missing: ${JSON.stringify(missingOnDisk)}`
    )
  }
  return catalog
}

function buildCoreDist(catalog) {
  fs.mkdirSync(DIST_DIR, { recursive: true })

  // 1. Write catalog.json (without redundant formatting overhead, easy to consume)
  fs.writeFileSync(
    path.join(ROOT, 'catalog.json'),
    JSON.stringify(catalog, null, 2) + '\n',
    'utf8'
  )

  const metaOnly = catalog.map(({ svg, ...meta }) => meta)
  const svgMap = Object.fromEntries(catalog.map((item) => [item.id, item.svg]))

  // 2. ESM dist/index.mjs
  const indexMjs = `// Auto-generated by scripts/build.mjs — do not edit manually.
export const icons = ${JSON.stringify(metaOnly)};
export const svgById = ${JSON.stringify(svgMap)};
export const iconNames = icons.map((icon) => icon.id);
export const iconGroups = [...new Set(icons.map((icon) => icon.group))];

export function getIcon(id) {
  return icons.find((icon) => icon.id === id);
}

export function getIconSvg(id) {
  return svgById[id];
}

export function searchIcons(query = '', group) {
  const keys = String(query).toLowerCase().trim().split(/\\s+/).filter(Boolean);
  return icons.filter((icon) => {
    if (group && group !== '全部' && icon.group !== group) return false;
    if (!keys.length) return true;
    const hay = [icon.id, icon.name, icon.group, icon.terms, icon.path].join(' ').toLowerCase();
    return keys.every((k) => hay.includes(k));
  });
}
`
  fs.writeFileSync(path.join(DIST_DIR, 'index.mjs'), indexMjs, 'utf8')

  // 3. CJS dist/index.cjs
  const indexCjs = `'use strict';
// Auto-generated by scripts/build.mjs — do not edit manually.
const icons = ${JSON.stringify(metaOnly)};
const svgById = ${JSON.stringify(svgMap)};
const iconNames = icons.map((icon) => icon.id);
const iconGroups = [...new Set(icons.map((icon) => icon.group))];

function getIcon(id) {
  return icons.find((icon) => icon.id === id);
}

function getIconSvg(id) {
  return svgById[id];
}

function searchIcons(query = '', group) {
  const keys = String(query).toLowerCase().trim().split(/\\s+/).filter(Boolean);
  return icons.filter((icon) => {
    if (group && group !== '全部' && icon.group !== group) return false;
    if (!keys.length) return true;
    const hay = [icon.id, icon.name, icon.group, icon.terms, icon.path].join(' ').toLowerCase();
    return keys.every((k) => hay.includes(k));
  });
}

module.exports = { icons, svgById, iconNames, iconGroups, getIcon, getIconSvg, searchIcons };
`
  fs.writeFileSync(path.join(DIST_DIR, 'index.cjs'), indexCjs, 'utf8')

  // 4. Types dist/index.d.ts
  const idUnion = catalog.map((i) => JSON.stringify(i.id)).join(' |\n  ')
  const groupUnion = [...new Set(catalog.map((i) => i.group))].map((g) => JSON.stringify(g)).join(' | ')
  const indexDts = `// Auto-generated by scripts/build.mjs — do not edit manually.
export type IconName =
  ${idUnion};

export type IconGroup = ${groupUnion};

export type IconMotion = 'static' | 'toggle' | 'loop' | 'progress' | 'usage';

export interface IconMeta {
  id: IconName;
  componentName: string;
  name: string;
  path: string;
  group: IconGroup;
  terms: string;
  viewBox: string;
  motion: IconMotion;
}

export declare const icons: readonly IconMeta[];
export declare const svgById: Readonly<Record<IconName, string>>;
export declare const iconNames: readonly IconName[];
export declare const iconGroups: readonly IconGroup[];

export declare function getIcon(id: IconName | string): IconMeta | undefined;
export declare function getIconSvg(id: IconName | string): string | undefined;
export declare function searchIcons(query?: string, group?: IconGroup | string): IconMeta[];
`
  fs.writeFileSync(path.join(DIST_DIR, 'index.d.ts'), indexDts, 'utf8')
}

function buildReactDist(catalog) {
  const renderHelper = `
function injectAttributes(rawSvg, { active, progress, usage, speed, color }) {
  let svg = rawSvg;
  const attrs = [];
  if (active === true) attrs.push('data-active="true"');
  else if (active === false) attrs.push('data-active="false"');

  const vars = ['width:100%', 'height:100%', 'display:block'];
  if (typeof progress === 'number' && Number.isFinite(progress)) {
    const v = Math.max(0, Math.min(100, progress));
    vars.push('--progress:' + v);
    svg = svg.replace(/--progress:[\\d.]+/, '--progress:' + v);
    svg = svg.replace(/stroke-dashoffset="[\\d.]+"/, 'stroke-dashoffset="' + ((1000 - Math.round(v * 10)) / 10) + '"');
  }
  if (typeof usage === 'number' && Number.isFinite(usage)) {
    const v = Math.max(0, Math.min(100, usage));
    vars.push('--usage:' + v);
    svg = svg.replace(/--usage:[\\d.]+/, '--usage:' + v);
  }
  if (speed) {
    vars.push('--speech-speed:' + speed, '--voice-speed:' + speed, '--retry-speed:' + speed, '--wait-speed:' + speed, '--spin-speed:' + speed, '--notify-speed:' + speed, '--send-speed:' + speed, '--alarm-speed:' + speed, '--ring-speed:' + speed, '--activity-speed:' + speed);
  }
  if (color) {
    vars.push('--ring-color:' + color, '--activity-color:' + color);
  }

  svg = svg.replace(/<svg\\b([^>]*)>/, (full, inner) => {
    let next = inner;
    if (attrs.length) next += ' ' + attrs.join(' ');
    if (/\\bstyle="[^"]*"/.test(next)) {
      next = next.replace(/\\bstyle="([^"]*)"/, (_, s) => 'style="' + vars.join(';') + ';' + s + '"');
    } else {
      next += ' style="' + vars.join(';') + '"';
    }
    return '<svg' + next + '>';
  });
  return svg;
}

function createScrapbookIcon(React, svgById, id, displayName) {
  const Comp = React.forwardRef(function ScrapbookIconComponent(props, ref) {
    const {
      size = 24,
      width,
      height,
      active,
      progress,
      usage,
      speed,
      color,
      title,
      style,
      className,
      ...rest
    } = props || {};

    const raw = svgById[id];
    if (!raw) return null;
    const html = injectAttributes(raw, { active, progress, usage, speed, color });
    const w = width ?? size;
    const h = height ?? size;

    return React.createElement('span', {
      ref,
      role: title ? 'img' : undefined,
      'aria-label': title || rest['aria-label'],
      'aria-hidden': title || rest['aria-label'] ? undefined : true,
      className: className ? 'scrapbook-icon ' + className : 'scrapbook-icon',
      style: Object.assign(
        {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: typeof w === 'number' ? w + 'px' : w,
          height: typeof h === 'number' ? h + 'px' : h,
          lineHeight: 0,
          flexShrink: 0,
        },
        style
      ),
      ...rest,
      dangerouslySetInnerHTML: { __html: html },
    });
  });
  Comp.displayName = displayName;
  return Comp;
}
`

  // ESM dist/react.mjs
  const esmExports = catalog
    .map(
      (i) =>
        `export const ${i.componentName} = /*#__PURE__*/ createScrapbookIcon(React, svgById, ${JSON.stringify(i.id)}, ${JSON.stringify(i.componentName)});`
    )
    .join('\n')

  const reactMjs = `// Auto-generated by scripts/build.mjs — do not edit manually.
import * as React from 'react';
import { svgById } from './index.mjs';
${renderHelper}
export const ScrapbookIcon = React.forwardRef(function ScrapbookIcon(props, ref) {
  const { name, ...rest } = props || {};
  const Comp = React.useMemo(
    () => createScrapbookIcon(React, svgById, name, 'ScrapbookIcon(' + name + ')'),
    [name]
  );
  return React.createElement(Comp, { ref, ...rest });
});
ScrapbookIcon.displayName = 'ScrapbookIcon';

${esmExports}
`
  fs.writeFileSync(path.join(DIST_DIR, 'react.mjs'), reactMjs, 'utf8')

  // CJS dist/react.cjs
  const cjsDecls = catalog
    .map(
      (i) =>
        `const ${i.componentName} = createScrapbookIcon(React, svgById, ${JSON.stringify(i.id)}, ${JSON.stringify(i.componentName)});`
    )
    .join('\n')
  const cjsList = ['ScrapbookIcon', ...catalog.map((i) => i.componentName)].join(', ')

  const reactCjs = `'use strict';
// Auto-generated by scripts/build.mjs — do not edit manually.
const React = require('react');
const { svgById } = require('./index.cjs');
${renderHelper}
const ScrapbookIcon = React.forwardRef(function ScrapbookIcon(props, ref) {
  const { name, ...rest } = props || {};
  const Comp = React.useMemo(
    () => createScrapbookIcon(React, svgById, name, 'ScrapbookIcon(' + name + ')'),
    [name]
  );
  return React.createElement(Comp, { ref, ...rest });
});
ScrapbookIcon.displayName = 'ScrapbookIcon';

${cjsDecls}

module.exports = { ${cjsList} };
`
  fs.writeFileSync(path.join(DIST_DIR, 'react.cjs'), reactCjs, 'utf8')

  // Types dist/react.d.ts
  const compDecls = catalog
    .map((i) => `export declare const ${i.componentName}: ScrapbookIconComponent;`)
    .join('\n')

  const reactDts = `// Auto-generated by scripts/build.mjs — do not edit manually.
import type * as React from 'react';
import type { IconName } from './index.js';

export interface ScrapbookIconProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'> {
  /** Pixel or CSS size applied to both width and height (default: 24). */
  size?: number | string;
  width?: number | string;
  height?: number | string;
  /** Toggle state or active animation state (maps to data-active). */
  active?: boolean;
  /** Percentage (0-100) for progress-ring icon. */
  progress?: number;
  /** Percentage (0-100) for context-window icon (>=85 highlights warning). */
  usage?: number;
  /** Animation speed override, e.g. "0.8s". */
  speed?: string;
  /** Accent color override for monochrome activity / ring icons. */
  color?: string;
  /** Accessible label; when omitted, icon is aria-hidden. */
  title?: string;
}

export type ScrapbookIconComponent = React.ForwardRefExoticComponent<
  ScrapbookIconProps & React.RefAttributes<HTMLSpanElement>
>;

export interface DynamicScrapbookIconProps extends ScrapbookIconProps {
  name: IconName;
}

export declare const ScrapbookIcon: React.ForwardRefExoticComponent<
  DynamicScrapbookIconProps & React.RefAttributes<HTMLSpanElement>
>;

${compDecls}
`
  fs.writeFileSync(path.join(DIST_DIR, 'react.d.ts'), reactDts, 'utf8')
}

function buildSite(catalog) {
  const template = fs.readFileSync(SITE_TEMPLATE, 'utf8')
  const startIdx = template.indexOf(START_TAG)
  if (startIdx === -1) throw new Error('Missing catalog placeholder in site/template.html')
  const endIdx = template.indexOf('</script>', startIdx)
  if (endIdx === -1) throw new Error('Missing closing </script> for catalog in site/template.html')

  const payload = JSON.stringify(catalog).replaceAll('<', '\\u003c')
  const html = template.slice(0, startIdx + START_TAG.length) + payload + template.slice(endIdx)
  fs.writeFileSync(SITE_OUT, html, 'utf8')
}

const catalog = collectCatalog()
buildCoreDist(catalog)
buildReactDist(catalog)
buildSite(catalog)

const groups = new Set(catalog.map((i) => i.group))
console.log(
  `Built scrapbook-icons: ${catalog.length} icons, ${groups.size} groups -> dist/ & site/index.html`
)
