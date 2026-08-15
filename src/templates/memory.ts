/**
 * T5: 记忆卡片模板 v2
 * 正面概念 / 背面详解，供复习
 * 双面对比布局，适合知识记忆
 */

import type { TemplateContext } from '../types.js'
import { getThemeCSS } from '../theme/index.js'

export interface MemoryData {
  title: string
  cards: Array<{
    front: string
    back: {
      definition: string
      points: string[]
    }
    color?: string
  }>
}

export function renderMemory(context: TemplateContext): string {
  const data = context.data as unknown as MemoryData
  const { title, cards } = data
  const themeCSS = getThemeCSS(context.theme, context.width)

  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .mem-wrap { padding: 40px 36px; }
  .mem-title {
    font-size: 42px; font-weight: 900; text-align: center;
    color: var(--text); letter-spacing: 1px; line-height: 1.25;
    margin-bottom: 30px; word-break: break-all;
  }
  .mem-card {
    background: var(--card-bg);
    border-radius: 20px;
    padding: 0;
    box-shadow: var(--card-shadow);
    border: 1px solid var(--card-border);
    margin-bottom: 20px;
    overflow: hidden;
  }
  .mem-front {
    background: var(--primary);
    color: white;
    padding: 22px 28px;
    font-size: 20px;
    font-weight: 700;
    text-align: center;
    letter-spacing: 0.5px;
  }
  .mem-back {
    padding: 22px 28px;
  }
  .mem-def {
    font-size: 15px;
    color: var(--text);
    line-height: 1.7;
    margin-bottom: 16px;
    padding-bottom: 14px;
    border-bottom: 1px dashed var(--border);
  }
  .mem-points { list-style: none; padding: 0; margin: 0; }
  .mem-points li {
    font-size: 14px;
    color: var(--text-sec);
    padding: 8px 0;
    display: flex;
    align-items: flex-start;
    gap: 10px;
    line-height: 1.5;
  }
  .mem-points li::before {
    content: "▸";
    color: var(--accent);
    font-weight: bold;
    font-size: 16px;
    flex-shrink: 0;
  }
  .mem-label {
    display: inline-block;
    padding: 3px 12px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 700;
    color: white;
    margin-bottom: 10px;
  }
</style>
</head>
<body>
<div class="mem-wrap">
  <div class="mem-title">${escapeHtml(title)}</div>
`

  cards.forEach((card, i) => {
    const colors = ['var(--primary)', 'var(--secondary)', 'var(--stage3)', 'var(--stage4)']
    const color = card.color || colors[i % colors.length]
    html += `  <div class="mem-card">
    <div class="mem-front" style="background:${color}">${escapeHtml(card.front)}</div>
    <div class="mem-back">
      <div class="mem-label" style="background:${color}">定义</div>
      <div class="mem-def">${escapeHtml(card.back.definition)}</div>
      <div class="mem-label" style="background:var(--accent)">要点</div>
      <ul class="mem-points">
`
    card.back.points.forEach(pt => {
      html += `        <li>${escapeHtml(pt)}</li>\n`
    })
    html += `      </ul>
    </div>
  </div>
`
  })

  html += `</div>
</body>
</html>`

  return html
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
