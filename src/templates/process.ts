/**
 * T6: 流程步骤格模板 v3
 * 分格 + 编号 + 图示位 + 要点栏
 * 参考图「一张图看懂半导体8大工艺」风格：
 * 编号+中文名（英文别名）、描述、标签要点、底部蓝色「关键设备/作用」注解块
 */

import type { TemplateContext } from '../types.js'
import { getThemeCSS } from '../theme/index.js'

export interface ProcessData {
  title: string
  subtitle?: string
  steps: Array<{
    number: number
    name: string
    /** 英文别名/副标题（可选），如 Oxidation、Etching */
    subtitle?: string
    description: string
    keyPoints: string[]
    /** 关键工艺参数（可选），如 "4°C 低温" "pH 7.4" "收率 70-85%"——用常见范围，不编造精确值 */
    params?: string[]
    equipment?: string
    /** 作用说明（可选），与 equipment 一起渲染进蓝色注解块 */
    effect?: string
    icon?: string
  }>
  /** 底部贴士条（可选） */
  note?: string
}

export function renderProcess(context: TemplateContext): string {
  const data = context.data as unknown as ProcessData
  const { title, subtitle, steps, note } = data
  const themeCSS = getThemeCSS(context.theme, context.width)

  const stepColors = ['var(--stage1)', 'var(--stage2)', 'var(--stage3)', 'var(--stage4)', 'var(--stage5)', 'var(--stage6)']

  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .proc-wrap { padding: 40px 36px; }
  .proc-title {
    font-size: 42px; font-weight: 900; text-align: center;
    color: var(--text); letter-spacing: 1px; line-height: 1.25;
    margin-bottom: ${subtitle ? '6px' : '32px'}; word-break: break-all;
  }
  .proc-subtitle {
    font-size: 17px; color: var(--text-sec); text-align: center; margin-bottom: 32px;
  }
  .proc-timeline { position: relative; padding-left: 46px; }
  .proc-timeline::before {
    content: "";
    position: absolute;
    left: 22px;
    top: 8px;
    bottom: 8px;
    width: 3px;
    background: var(--border);
    border-radius: 3px;
  }
  .proc-step { position: relative; margin-bottom: 24px; }
  .proc-step:last-child { margin-bottom: 0; }
  .proc-dot {
    position: absolute;
    left: -46px;
    top: 18px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 19px;
    color: white;
    box-shadow: 0 3px 10px rgba(0,0,0,0.18);
    border: 3px solid var(--canvas-bg);
  }
  .proc-card {
    background: var(--card-bg);
    border-radius: 18px;
    padding: 22px 26px;
    box-shadow: var(--card-shadow);
    border: 1.5px solid var(--card-border);
    margin-left: 12px;
  }
  .proc-name-row {
    display: flex; align-items: baseline; gap: 10px;
    margin-bottom: 8px; flex-wrap: wrap;
  }
  .proc-step-name { font-size: 21px; font-weight: 800; }
  .proc-step-sub {
    font-size: 14px; font-weight: 600; color: var(--text-sec);
  }
  .proc-step-desc {
    font-size: 15px;
    color: var(--text);
    margin-bottom: 12px;
    line-height: 1.65;
  }
  .proc-points { display: flex; flex-wrap: wrap; gap: 8px; }
  .proc-tag {
    display: inline-block;
    padding: 5px 13px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
    background: var(--bg1);
    color: var(--text-sec);
  }
  .proc-params { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .proc-param {
    display: inline-block;
    padding: 5px 13px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;
    background: var(--marker);
    color: var(--text);
  }
  .proc-meta {
    margin-top: 14px;
    background: var(--secondary-light);
    border-radius: 12px;
    padding: 12px 16px;
    font-size: 14px;
    line-height: 1.7;
    color: var(--secondary);
    font-weight: 600;
  }
  .proc-meta div { word-break: break-all; }
  .proc-note { margin-top: 26px; }
</style>
</head>
<body>
<div class="proc-wrap">
  <div class="proc-title">${escapeHtml(title)}</div>
  ${subtitle ? `<div class="proc-subtitle">${escapeHtml(subtitle)}</div>` : ''}
  <div class="proc-timeline">
`

  steps.forEach((step, i) => {
    const color = stepColors[i % stepColors.length]
    html += `    <div class="proc-step">
      <div class="proc-dot" style="background:${color}">${step.number}</div>
      <div class="proc-card">
        <div class="proc-name-row">
          <span class="proc-step-name" style="color:${color}">${step.icon ? `${step.icon} ` : ''}${escapeHtml(step.name)}</span>
          ${step.subtitle ? `<span class="proc-step-sub">(${escapeHtml(step.subtitle)})</span>` : ''}
        </div>
        <div class="proc-step-desc">${escapeHtml(step.description)}</div>
        <div class="proc-points">
`
    step.keyPoints.forEach(pt => {
      html += `          <span class="proc-tag">${escapeHtml(pt)}</span>\n`
    })
    html += `        </div>\n`
    if (step.params?.length) {
      html += `        <div class="proc-params">\n`
      step.params.forEach(p => {
        html += `          <span class="proc-param">⚙ ${escapeHtml(p)}</span>\n`
      })
      html += `        </div>\n`
    }
    if (step.equipment || step.effect) {
      html += `        <div class="proc-meta">\n`
      if (step.equipment) html += `          <div>🔧 关键设备：${escapeHtml(step.equipment)}</div>\n`
      if (step.effect) html += `          <div>🎯 作用：${escapeHtml(step.effect)}</div>\n`
      html += `        </div>\n`
    }
    html += `      </div>
    </div>
`
  })

  html += `  </div>\n`
  if (note) {
    html += `  <div class="proc-note dsh-tipbar">📌 ${escapeHtml(note)}</div>\n`
  }
  html += `</div>
</body>
</html>`

  return html
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
