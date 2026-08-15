/**
 * T7: 结构拆解标注模板 v3
 * 中心爆炸分层图 + 两侧引线标注
 * 参考图「英伟达 H200 3D 可视化拆解」风格：
 * 中心堆叠层、左右交错标注（编号圆 + 粗体名称 + 灰说明）、虚线引线
 */

import type { TemplateContext } from '../types.js'
import { getThemeCSS } from '../theme/index.js'

export interface AnnotateData {
  title: string
  subtitle?: string
  mainImage?: string
  layers: Array<{
    number: number
    label: string
    description: string
    color?: string
  }>
  /** 底部贴士条（可选） */
  note?: string
}

/** 把长描述按宽度折行（SVG text 不自动换行） */
function wrapText(text: string, maxChars: number, maxLines = 3): string[] {
  const lines: string[] = []
  let rest = text
  while (rest.length > 0 && lines.length < maxLines) {
    lines.push(rest.slice(0, maxChars))
    rest = rest.slice(maxChars)
  }
  if (rest.length > 0 && lines.length > 0) {
    lines[lines.length - 1] = lines[lines.length - 1].slice(0, -1) + '…'
  }
  return lines
}

export function renderAnnotate(context: TemplateContext): string {
  const data = context.data as unknown as AnnotateData
  const { title, subtitle, layers, note } = data
  const themeCSS = getThemeCSS(context.theme, context.width)

  const layerColors = ['var(--stage1)', 'var(--stage2)', 'var(--stage3)', 'var(--stage4)', 'var(--stage5)', 'var(--stage6)']
  const layerBgs = ['var(--primary-light)', 'var(--secondary-light)', 'var(--accent-light)', '#E8F5E9', '#F3E5F5', '#E0F7FA']

  const w = context.width
  const cx = w / 2
  const hasSubtitle = Boolean(subtitle)
  const titleY = 58
  const startY = hasSubtitle ? 150 : 120
  const layerH = 62
  const gap = 40
  const boxW = 400
  const totalH = startY + layers.length * (layerH + gap) + 40

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${totalH}" viewBox="0 0 ${w} ${totalH}">
  <defs>
    <style>
      .ann-title { font: 900 42px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); letter-spacing: 1px; }
      .ann-sub { font: 16px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .ann-label { font: 800 19px 'Noto Sans SC','Microsoft YaHei',sans-serif; }
      .ann-desc { font: 13px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .ann-num { font: 900 17px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: white; }
      .ann-layer-label { font: 700 16px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .ann-box { filter: drop-shadow(0 8px 18px rgba(0,0,0,0.12)); }
      .ann-line { fill: none; stroke-width: 2; stroke-linecap: round; stroke-dasharray: 6,5; opacity: 0.75; }
    </style>
  </defs>
  <rect width="100%" height="100%" fill="var(--canvas-bg)"/>
  <text x="${cx}" y="${titleY}" text-anchor="middle" class="ann-title">${escapeXml(title)}</text>
`
  if (hasSubtitle) {
    svg += `  <text x="${cx}" y="${titleY + 34}" text-anchor="middle" class="ann-sub">— ${escapeXml(subtitle!)} —</text>\n`
  }

  layers.forEach((layer, i) => {
    const color = layer.color || layerColors[i % layerColors.length]
    const bg = layerBgs[i % layerBgs.length]
    const y = startY + i * (layerH + gap)
    // 爆炸图：自上而下逐层收窄并交替微偏，营造 3D 堆叠感
    const shrink = i * 26
    const bw = boxW - shrink
    const bx = cx - bw / 2
    const midY = y + layerH / 2

    // 阴影 + 主体层
    svg += `  <rect x="${bx + 7}" y="${y + 9}" width="${bw}" height="${layerH}" rx="14" fill="rgba(0,0,0,0.07)"/>\n`
    svg += `  <rect class="ann-box" x="${bx}" y="${y}" width="${bw}" height="${layerH}" rx="14" fill="${bg}" stroke="${color}" stroke-width="2"/>\n`
    svg += `  <text x="${cx}" y="${midY + 6}" text-anchor="middle" class="ann-layer-label">${escapeXml(layer.label)}</text>\n`

    // 左右交错标注（固定标注栏位，保证最长文字也不出画布）
    const left = i % 2 === 0
    const numR = 20
    const anchorX = left ? bx : bx + bw // 引线锚在层的左/右边缘
    // 文字栏：左栏右对齐到 textColLX、右栏左对齐到 textColRX；
    // 13 字描述约 169px 宽，两侧各留 ~30px 边距
    const textColLX = 200
    const textColRX = w - 200
    const numCx = left ? textColLX + 12 + numR : textColRX - 12 - numR
    const numCy = midY

    // 虚线引线：层边缘 → 编号圆
    const lineEndX = left ? numCx + numR : numCx - numR
    svg += `  <line x1="${anchorX}" y1="${midY}" x2="${lineEndX}" y2="${numCy}" class="ann-line" stroke="${color}"/>\n`
    svg += `  <circle cx="${numCx}" cy="${numCy}" r="${numR}" fill="${color}"/>\n`
    svg += `  <text x="${numCx}" y="${numCy + 6}" text-anchor="middle" class="ann-num">${layer.number}</text>\n`

    // 名称 + 描述（左标注右对齐、右标注左对齐）
    const textAnchor = left ? 'end' : 'start'
    const textX = left ? textColLX : textColRX
    svg += `  <text x="${textX}" y="${numCy - 12}" text-anchor="${textAnchor}" class="ann-label" fill="${color}">${escapeXml(layer.label)}</text>\n`
    const descLines = wrapText(layer.description, 13, 2)
    descLines.forEach((line, li) => {
      svg += `  <text x="${textX}" y="${numCy + 10 + li * 18}" text-anchor="${textAnchor}" class="ann-desc">${escapeXml(line)}</text>\n`
    })
  })

  svg += '</svg>'

  const noteHtml = note
    ? `<div style="padding:0 36px 30px;"><div class="dsh-tipbar">📌 ${escapeXml(note)}</div></div>`
    : ''

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8">${themeCSS}</head>
<body style="background:var(--canvas-bg);padding:0;margin:0;">
${svg}
${noteHtml}
</body>
</html>`
}

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
