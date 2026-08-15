/**
 * T4: 对比/分类卡片模板 v2
 * 分栏配色区分
 * 参考图4风格：多列对比、彩色标签、图标
 */

import type { TemplateContext } from '../types.js'
import { getThemeCSS } from '../theme/index.js'

export interface CompareData {
  title: string
  subtitle?: string
  categories: Array<{
    name: string
    items: string[]
    color?: string
    icon?: string
    /** 典型例子（可选），渲染在栏目底部「例：」行，参考科普分类图 */
    example?: string
  }>
}

export function renderCompare(context: TemplateContext): string {
  const data = context.data as unknown as CompareData
  const { title, subtitle, categories } = data
  const themeCSS = getThemeCSS(context.theme, context.width)

  const defaultColors = ['var(--stage1)', 'var(--stage2)', 'var(--stage3)', 'var(--stage4)', 'var(--stage5)']
  const defaultBgs = ['var(--primary-light)', 'var(--secondary-light)', 'var(--accent-light)', '#E8F5E9', '#F3E5F5']

  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .cmp-wrap { padding: 40px 36px; }
  .cmp-title {
    font-size: 42px; font-weight: 900; text-align: center;
    color: var(--text); letter-spacing: 1px; line-height: 1.25;
    margin-bottom: ${subtitle ? '8px' : '32px'}; word-break: break-all;
  }
  .cmp-subtitle {
    font-size: 17px; color: var(--text-sec); text-align: center; margin-bottom: 30px;
  }
  .cmp-cols { display: flex; gap: 18px; }
  .cmp-col {
    flex: 1;
    background: var(--card-bg);
    border-radius: 20px;
    padding: 24px 20px;
    box-shadow: var(--card-shadow);
    border: 1px solid var(--card-border);
    position: relative;
    overflow: hidden;
  }
  .cmp-col-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    padding-bottom: 14px;
    border-bottom: 2px solid var(--border);
  }
  .cmp-col-icon { font-size: 28px; }
  .cmp-col-name { font-size: 20px; font-weight: 800; }
  .cmp-items { list-style: none; padding: 0; margin: 0; }
  .cmp-items li {
    font-size: 14px;
    color: var(--text-sec);
    padding: 10px 0;
    border-bottom: 1px dashed var(--border);
    display: flex;
    align-items: flex-start;
    gap: 10px;
    line-height: 1.5;
  }
  .cmp-items li:last-child { border-bottom: none; }
  .cmp-check {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: white;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .cmp-vs {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    flex-shrink: 0;
    font-size: 20px;
    font-weight: 800;
    color: var(--text-sec);
  }
  .cmp-example {
    margin-top: 16px;
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-sec);
    line-height: 1.55;
  }
</style>
</head>
<body>
<div class="cmp-wrap">
  <div class="cmp-title">${escapeHtml(title)}</div>
  ${subtitle ? `<div class="cmp-subtitle">${escapeHtml(subtitle)}</div>` : ''}
  <div class="cmp-cols">
`

  categories.forEach((cat, i) => {
    const color = cat.color || defaultColors[i % defaultColors.length]
    const bg = defaultBgs[i % defaultBgs.length]
    html += `    <div class="cmp-col">
      <div class="cmp-col-header" style="border-bottom-color:${color}">
        ${cat.icon ? `<span class="cmp-col-icon">${cat.icon}</span>` : ''}
        <span class="cmp-col-name" style="color:${color}">${escapeHtml(cat.name)}</span>
      </div>
      <ul class="cmp-items">
`
    cat.items.forEach(item => {
      html += `        <li><span class="cmp-check" style="background:${color}">✓</span><span>${escapeHtml(item)}</span></li>\n`
    })
    html += `      </ul>
`
    if (cat.example) {
      html += `      <div class="cmp-example" style="background:${bg}">例：${escapeHtml(cat.example)}</div>\n`
    }
    html += `    </div>
`
    if (i < categories.length - 1) {
      html += `    <div class="cmp-vs">VS</div>
`
    }
  })

  html += `  </div>
</div>
</body>
</html>`

  return html
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
