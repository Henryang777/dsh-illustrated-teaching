/**
 * T3: 网格知识卡片模板 v3
 * 编号 + 标题 + 一句话注解
 * 参考图「AI时代最紧缺的8种硬件」风格：2列网格、黄圈编号横排标题、
 * 粗黑标题+灰副标题、底部荧光笔一句话注解
 */

import type { TemplateContext } from '../types.js'
import { getThemeCSS } from '../theme/index.js'

export interface GridCardData {
  title: string
  subtitle?: string
  cards: Array<{
    number: number
    title: string
    caption: string
    icon?: string
    color?: string
  }>
  /** 底部荧光笔注解条（可选） */
  note?: string
}

export function renderGridCard(context: TemplateContext): string {
  const data = context.data as unknown as GridCardData
  const { title, subtitle, cards, note } = data
  const themeCSS = getThemeCSS(context.theme, context.width)
  const cols = cards.length <= 6 ? 2 : 3

  const cardColors = ['var(--stage1)', 'var(--stage2)', 'var(--stage3)', 'var(--stage4)', 'var(--stage5)', 'var(--stage6)']

  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .gc-wrap { padding: 40px 36px; }
  .gc-title {
    font-size: 44px; font-weight: 900; text-align: center;
    margin-bottom: 6px; color: var(--text); letter-spacing: 1px;
    line-height: 1.25; word-break: break-all;
  }
  .gc-subtitle {
    font-size: 17px; color: var(--text-sec); text-align: center; margin-bottom: 30px;
  }
  .gc-title { margin-bottom: ${subtitle ? '6px' : '30px'}; }
  .gc-grid {
    display: grid;
    grid-template-columns: repeat(${cols}, 1fr);
    gap: 20px;
  }
  .gc-card {
    background: var(--card-bg);
    border-radius: 18px;
    padding: 24px 22px;
    box-shadow: var(--card-shadow);
    border: 1.5px solid var(--card-border);
    position: relative;
  }
  .gc-head {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 12px;
  }
  .gc-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: var(--marker);
    color: var(--marker-text);
    font-weight: 900;
    font-size: 22px;
    flex-shrink: 0;
    box-shadow: 0 2px 8px rgba(0,0,0,0.10);
  }
  .gc-headtext { min-width: 0; }
  .gc-label {
    font-size: 22px; font-weight: 800; color: var(--text);
    line-height: 1.3; word-break: break-all;
  }
  .gc-icon { font-size: 22px; }
  .gc-caption {
    font-size: 14px; color: var(--text-sec); line-height: 1.6;
    padding-left: 60px;
    word-break: break-all;
  }
  .gc-note {
    margin-top: 26px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 17px;
    font-weight: 700;
    color: var(--marker-text);
  }
  .gc-note .dsh-marker { font-size: 17px; }
</style>
</head>
<body>
<div class="gc-wrap">
  <div class="gc-title">${escapeHtml(title)}</div>
  ${subtitle ? `<div class="gc-subtitle">${escapeHtml(subtitle)}</div>` : ''}
  <div class="gc-grid">
`

  for (const card of cards) {
    const ci = (card.number - 1) % cardColors.length
    const icon = card.icon || ''

    html += `    <div class="gc-card">
      <div class="gc-head">
        <span class="gc-num">${card.number}</span>
        <div class="gc-headtext">
          <div class="gc-label">${icon ? `<span class="gc-icon">${icon}</span> ` : ''}${escapeHtml(card.title)}</div>
        </div>
      </div>
      <div class="gc-caption">${escapeHtml(card.caption)}</div>
    </div>
`
  }

  html += `  </div>
`
  if (note) {
    html += `  <div class="gc-note">📌 <span class="dsh-marker">${escapeHtml(note)}</span></div>
`
  }
  html += `</div>
</body>
</html>`

  return html
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
