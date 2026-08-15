/**
 * T1: 思维导图模板 v2
 * 中心主题 + 放射分支 + 条目卡片
 * 参考图1风格：中心圆+分支卡片+彩色连线
 */

import type { TemplateContext } from '../types.js'
import { getThemeCSS } from '../theme/index.js'

export interface MindmapData {
  topic: string
  branches: Array<{
    label: string
    items: string[]
    icon?: string
  }>
}

export function renderMindmap(context: TemplateContext): string {
  const data = context.data as unknown as MindmapData
  const { topic, branches } = data
  const themeCSS = getThemeCSS(context.theme, context.width)

  const branchColors = ['var(--stage1)', 'var(--stage2)', 'var(--stage3)', 'var(--stage4)', 'var(--stage5)', 'var(--stage6)']
  const branchBgs = ['var(--primary-light)', 'var(--secondary-light)', 'var(--accent-light)', '#E8F5E9', '#F3E5F5', '#E0F7FA']

  const cx = context.width / 2
  const cy = 380
  const radius = 240
  const angleStep = (2 * Math.PI) / Math.max(branches.length, 1)
  // 起始角偏移半个步长，避免分支正上方冲出画布、与标题重叠
  const angleOffset = -Math.PI / 2 + angleStep / 2

  // 中心圆文字：短标题单行、长标题两行拆分，绝不截字
  const topicText = topic.length > 10 ? topic.slice(0, 9) + '…' : topic
  const twoLines = topicText.length > 5
  const centerTextSvg = twoLines
    ? `    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="mm-center-text" style="font-size:16px">${escapeXml(topicText.slice(0, Math.ceil(topicText.length / 2)))}</text>
    <text x="${cx}" y="${cy + 17}" text-anchor="middle" class="mm-center-text" style="font-size:16px">${escapeXml(topicText.slice(Math.ceil(topicText.length / 2)))}</text>`
    : `    <text x="${cx}" y="${cy + 6}" text-anchor="middle" class="mm-center-text">${escapeXml(topicText)}</text>`

  let branchesSvg = ''
  let maxBottom = cy + 90

  branches.forEach((branch, i) => {
    const color = branchColors[i % branchColors.length]
    const bg = branchBgs[i % branchBgs.length]
    const angle = angleStep * i + angleOffset
    const bx = cx + Math.cos(angle) * radius
    const by = cy + Math.sin(angle) * radius
    const startX = cx + Math.cos(angle) * 72
    const startY = cy + Math.sin(angle) * 72

    // 贝塞尔曲线连接线
    const cp1x = startX + Math.cos(angle) * 60
    const cp1y = startY + Math.sin(angle) * 60
    const cp2x = bx - Math.cos(angle) * 40
    const cp2y = by - Math.sin(angle) * 40

    branchesSvg += `  <path d="M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${bx} ${by}" class="mm-connector" stroke="${color}"/>
`

    const boxW = 170
    const boxH = 45 + branch.items.length * 26
    const rx = bx - boxW / 2
    const ry = by - 22
    maxBottom = Math.max(maxBottom, ry + boxH)

    branchesSvg += `  <g class="mm-card">
      <rect x="${rx}" y="${ry}" width="${boxW}" height="${boxH}" rx="14" fill="${bg}" stroke="${color}" stroke-width="2"/>
      <text x="${bx}" y="${ry + 22}" text-anchor="middle" class="mm-branch-label" fill="${color}">${escapeXml(branch.label)}</text>
`
    branch.items.forEach((item, j) => {
      branchesSvg += `      <text x="${bx}" y="${ry + 48 + j * 24}" text-anchor="middle" class="mm-item">${escapeXml(item)}</text>
`
    })
    branchesSvg += `  </g>
`
  })

  // 画布高度按最低分支卡片自适应，不留大段空白
  const svgH = Math.ceil(maxBottom + 36)

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${context.width}" height="${svgH}" viewBox="0 0 ${context.width} ${svgH}">
  <defs>
    <style>
      .mm-title { font: 900 42px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); letter-spacing: 1px; }
      .mm-center { filter: drop-shadow(0 6px 20px rgba(0,0,0,0.15)); }
      .mm-center-text { font: 800 18px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: white; }
      .mm-branch-label { font: 700 17px 'Noto Sans SC','Microsoft YaHei',sans-serif; }
      .mm-item { font: 14px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .mm-connector { fill: none; stroke-width: 3; opacity: 0.5; stroke-linecap: round; }
      .mm-card { filter: drop-shadow(0 3px 10px rgba(0,0,0,0.08)); }
    </style>
  </defs>
  <rect width="100%" height="100%" fill="var(--canvas-bg)"/>
  <text x="${cx}" y="45" text-anchor="middle" class="mm-title">${escapeXml(topic)}</text>

  <!-- 中心圆 -->
  <g class="mm-center">
    <circle cx="${cx}" cy="${cy}" r="70" fill="url(#centerGrad)"/>
    <defs>
      <radialGradient id="centerGrad" cx="30%" cy="30%">
        <stop offset="0%" stop-color="var(--primary)"/>
        <stop offset="100%" stop-color="var(--stage1)"/>
      </radialGradient>
    </defs>
${centerTextSvg}
  </g>
${branchesSvg}</svg>`

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8">${themeCSS}</head>
<body style="background:var(--canvas-bg);padding:0;margin:0;">
${svg}
</body>
</html>`
}

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
