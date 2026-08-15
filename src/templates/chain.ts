/**
 * T2: 产业链/分层流程模板 v2
 * 上游→中游→下游 / 阶段流
 * 参考图2、9风格：箭头连接、彩色阶段卡片、底部注释
 */

import type { TemplateContext } from '../types.js'
import { getThemeCSS } from '../theme/index.js'

export interface ChainData {
  title: string
  subtitle?: string
  stages: Array<{
    name: string
    items: string[]
    note?: string
  }>
  direction?: 'horizontal' | 'vertical'
  footerNote?: string
  /** 底部总结公式条（可选）：A → B → C = 结论，参考产业链全景图 */
  summary?: { steps: string[]; result: string }
}

export function renderChain(context: TemplateContext): string {
  const data = context.data as unknown as ChainData
  const { title, subtitle, stages, direction = 'horizontal', footerNote, summary } = data
  const themeCSS = getThemeCSS(context.theme, context.width)
  const isH = direction === 'horizontal'

  const stageColors = ['var(--stage1)', 'var(--stage2)', 'var(--stage3)', 'var(--stage4)', 'var(--stage5)', 'var(--stage6)']
  const stageBgs = ['var(--primary-light)', 'var(--secondary-light)', 'var(--accent-light)', '#E8F5E9', '#F3E5F5', '#E0F7FA']

  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .chain-wrap { padding: 40px 36px; }
  .chain-title {
    font-size: 42px; font-weight: 900; text-align: center;
    color: var(--text); letter-spacing: 1px; line-height: 1.25;
    margin-bottom: ${subtitle ? '8px' : '40px'}; word-break: break-all;
  }
  .chain-subtitle {
    font-size: 17px; color: var(--text-sec); text-align: center; margin-bottom: 36px;
  }
  .chain-flow {
    display: flex;
    ${isH ? 'flex-direction: row; align-items: stretch; gap: 0;' : 'flex-direction: column; gap: 0;'}
  }
  .chain-stage-wrap {
    ${isH ? 'flex: 1; display: flex; flex-direction: row; align-items: stretch;' : 'display: flex; flex-direction: column;'}
  }
  .chain-stage {
    ${isH ? 'flex: 1;' : 'width: 100%;'}
    background: var(--card-bg);
    border-radius: 20px;
    padding: 24px 20px;
    box-shadow: var(--card-shadow);
    border: 1.5px solid var(--card-border);
    position: relative;
  }
  .chain-stage-num {
    position: absolute;
    top: -18px;
    left: 20px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 18px;
    color: white;
    box-shadow: 0 3px 10px rgba(0,0,0,0.18);
  }
  .chain-stage-name {
    display: inline-block;
    font-size: 20px;
    font-weight: 800;
    margin: 14px 0 14px 0;
    color: var(--marker-text);
    background: var(--marker);
    border-radius: 8px;
    padding: 3px 14px 5px;
    word-break: break-all;
  }
  .chain-items { list-style: none; padding: 0; margin: 0; }
  .chain-items li {
    font-size: 14px;
    color: var(--text-sec);
    padding: 7px 0;
    border-bottom: 1px dashed var(--border);
    display: flex; align-items: center; gap: 8px;
    line-height: 1.5;
  }
  .chain-items li::before {
    content: "•";
    color: var(--primary);
    font-weight: bold;
    font-size: 18px;
  }
  .chain-items li:last-child { border-bottom: none; }
  .chain-note {
    margin-top: 14px;
    padding: 10px 14px;
    background: var(--bg-note);
    border-radius: 10px;
    font-size: 12px;
    color: var(--text-sec);
    line-height: 1.55;
  }
  .chain-arrow {
    ${isH ? 'display:flex;align-items:center;justify-content:center;width:48px;flex-shrink:0;' : 'display:flex;align-items:center;justify-content:center;height:36px;'}
  }
  .chain-arrow-inner {
    ${isH ? 'font-size:28px;' : 'font-size:24px;'}
    color: var(--arrow);
    font-weight: bold;
  }
  .chain-footer { margin-top: 28px; }
  .chain-summary {
    margin-top: 30px;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
    gap: 12px;
  }
  .chain-summary-step {
    background: var(--card-bg);
    border: 1.5px solid var(--card-border);
    border-radius: 14px;
    padding: 10px 18px;
    font-size: 15px; font-weight: 700; color: var(--text);
    box-shadow: var(--card-shadow);
  }
  .chain-summary-op { font-size: 24px; font-weight: 900; color: var(--arrow); }
  .chain-summary-result {
    background: var(--marker);
    border-radius: 14px;
    padding: 10px 20px;
    font-size: 16px; font-weight: 900; color: var(--marker-text);
    box-shadow: var(--card-shadow);
  }
</style>
</head>
<body>
<div class="chain-wrap">
  <div class="chain-title">${escapeHtml(title)}</div>
  ${subtitle ? `<div class="chain-subtitle">${escapeHtml(subtitle)}</div>` : ''}
  <div class="chain-flow">
`

  stages.forEach((stage, i) => {
    const color = stageColors[i % stageColors.length]
    html += `    <div class="chain-stage-wrap">
      <div class="chain-stage">
        <div class="chain-stage-num" style="background:${color}">${i + 1}</div>
        <div class="chain-stage-name">${escapeHtml(stage.name)}</div>
        <ul class="chain-items">
`
    stage.items.forEach(item => {
      html += `          <li>${escapeHtml(item)}</li>\n`
    })
    html += `        </ul>\n`
    if (stage.note) {
      html += `        <div class="chain-note">${escapeHtml(stage.note)}</div>\n`
    }
    html += `      </div>\n`
    if (i < stages.length - 1) {
      html += `      <div class="chain-arrow"><div class="chain-arrow-inner">${isH ? '→' : '↓'}</div></div>\n`
    }
    html += `    </div>\n`
  })

  html += `  </div>\n`
  if (summary && summary.steps.length > 0) {
    html += `  <div class="chain-summary">\n`
    summary.steps.forEach((s, i) => {
      if (i > 0) html += `    <span class="chain-summary-op">→</span>\n`
      html += `    <span class="chain-summary-step">${escapeHtml(s)}</span>\n`
    })
    html += `    <span class="chain-summary-op">=</span>\n`
    html += `    <span class="chain-summary-result">${escapeHtml(summary.result)}</span>\n`
    html += `  </div>\n`
  }
  if (footerNote) {
    html += `  <div class="chain-footer dsh-tipbar">📌 ${escapeHtml(footerNote)}</div>\n`
  }
  html += `</div>
</body>
</html>`

  return html
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
