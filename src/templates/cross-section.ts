/**
 * T8: 剖面结构图模板（cross_section）
 * 专门表达真实空间关系：基底 + 表面"并排镶嵌"的独立区块 + 覆盖层 + 顶层 + 临时通道。
 * 解决爆炸分层模板（annotate）把"并排镶嵌"误画成"上下分层"的硬伤——
 * 例如 MOS 管的源极/漏极是并排嵌在衬底表面的两个独立区域，不是一整层。
 *
 * 版式：中央剖面结构 + 左右固定栏引线标注（编号圆 + 名称 + 描述）+ 简化示意角标
 */

import type { TemplateContext } from '../types.js'
import { getThemeCSS } from '../theme/index.js'

export interface CrossSectionData {
  title: string
  subtitle?: string
  /** 基底（衬底）：底部大块 */
  base: { label: string; description: string; color?: string }
  /** 镶嵌在基底顶面的独立区块（如源极 S / 漏极 D），从左到右排列 */
  embeds?: Array<{ label: string; description: string; color?: string }>
  /** 覆盖在基底表面、镶嵌区之间的层（如氧化层 SiO₂） */
  cover?: { label: string; description: string; color?: string }
  /** 最顶层（如栅极 G） */
  top?: { label: string; description: string; color?: string }
  /** 临时通道 / 动态机制（如导电沟道）：在两个镶嵌区之间画虚线桥 */
  channel?: { label: string; description: string }
  /** 基底引出端（如衬底 B），画在基底下方 */
  baseTerminal?: { label: string; description?: string }
  /** 底部贴士条（可选） */
  note?: string
  /** 角标声明，默认「简化示意 · 比例与细节有省略」，传 '' 关闭 */
  disclaimer?: string
}

interface Ann {
  label: string
  desc: string
  color: string
  ax: number // 引线锚点（元素侧）
  ay: number
  side: 'left' | 'right'
  innerX?: number // 元素内部短标签位置
  innerY?: number
  innerText?: string
}

function wrapText(text: string, maxChars: number, maxLines = 2): string[] {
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

export function renderCrossSection(context: TemplateContext): string {
  const data = context.data as unknown as CrossSectionData
  const { title, subtitle, base, note } = data
  const embeds = data.embeds || []
  const { cover, top, channel, baseTerminal } = data
  const themeCSS = getThemeCSS(context.theme, context.width)

  const w = context.width
  const cx = w / 2
  const hasSubtitle = Boolean(subtitle)
  const titleY = 58

  // 标注栏位（左右固定，文字不出画布）
  const textColLX = 180
  const textColRX = w - 180
  const numR = 20
  const numCxL = textColLX + 12 + numR
  const numCxR = textColRX - 12 - numR

  // 结构区
  const sx = 290
  const sw = w - 580
  const startY = hasSubtitle ? 132 : 104
  const topH = 46
  const coverH = 34
  const embedH = 62
  const baseH = 150

  let yCursor = startY
  const topY = yCursor
  if (top) yCursor += topH + 14
  const coverY = yCursor
  if (cover) yCursor += coverH
  const baseTop = yCursor
  const structureBottom = baseTop + baseH

  // 镶嵌区水平布局：等距分布
  const n = embeds.length
  const margin = sw * 0.1
  const slotW = (sw - margin * 2) / Math.max(n, 1)
  const embedW = Math.min(150, slotW * 0.52)
  const embedRects = embeds.map((_, i) => {
    const center = sx + margin + slotW * (i + 0.5)
    return { x: center - embedW / 2, w: embedW, cx: center }
  })

  // 覆盖层：横跨首末镶嵌区之间（略压边，符合工艺实际）；无镶嵌区则居中 56%
  let coverX = sx + sw * 0.22
  let coverW = sw * 0.56
  if (n >= 2) {
    coverX = embedRects[0].x + embedRects[0].w - 14
    coverW = embedRects[n - 1].x + 14 - coverX
  } else if (n === 1) {
    coverX = embedRects[0].x + embedRects[0].w * 0.4
    coverW = embedRects[0].w * 0.9
    coverX = Math.min(coverX, sx + sw - coverW - 20)
  }

  // 顶层：与覆盖层同中心、略窄
  const topW = cover ? coverW * 0.88 : sw * 0.5
  const topX = cover ? coverX + (coverW - topW) / 2 : cx - topW / 2

  // 颜色
  const palette = ['var(--stage1)', 'var(--stage2)', 'var(--stage3)', 'var(--stage4)', 'var(--stage5)', 'var(--stage6)']
  const bgPalette = ['var(--primary-light)', 'var(--secondary-light)', 'var(--accent-light)', '#E8F5E9', '#F3E5F5', '#E0F7FA']

  // ── 组装标注列表（编号顺序 = 自上而下、先左后右的阅读顺序）──
  const anns: Ann[] = []
  if (top) {
    anns.push({ label: top.label, desc: top.description, color: top.color || palette[0], ax: topX, ay: topY + topH / 2, side: 'left', innerX: topX + topW / 2, innerY: topY + topH / 2 + 5, innerText: top.label })
  }
  if (cover) {
    anns.push({ label: cover.label, desc: cover.description, color: cover.color || palette[1], ax: coverX + coverW, ay: coverY + coverH / 2, side: 'right', innerX: coverX + coverW / 2, innerY: coverY + coverH / 2 + 4, innerText: coverW > 90 ? cover.label : '' })
  }
  embeds.forEach((e, i) => {
    const r = embedRects[i]
    const side: 'left' | 'right' = r.cx <= cx ? 'left' : 'right'
    anns.push({ label: e.label, desc: e.description, color: e.color || palette[(i + 2) % palette.length], ax: side === 'left' ? r.x : r.x + r.w, ay: baseTop + embedH * 0.55, side, innerX: r.cx, innerY: baseTop + embedH / 2 + 5, innerText: e.label })
  })
  if (channel && n >= 2) {
    anns.push({ label: channel.label, desc: channel.description, color: 'var(--accent)', ax: cx, ay: baseTop + 26, side: 'right' })
  }
  anns.push({ label: base.label, desc: base.description, color: base.color || palette[3], ax: sx, ay: baseTop + baseH * 0.62, side: 'left', innerX: cx, innerY: baseTop + baseH - 22, innerText: base.label })

  // 同侧垂直防重叠：最少间隔 64px
  const lastCy: Record<'left' | 'right', number> = { left: -1e9, right: -1e9 }
  const placed = anns.map((a) => {
    const cy = Math.max(a.ay, lastCy[a.side] + 64)
    lastCy[a.side] = cy
    return { ...a, cy }
  })

  const disclaimer = data.disclaimer === undefined ? '简化示意 · 比例与细节有省略' : data.disclaimer
  const termH = baseTerminal ? 64 : 16
  const totalH = structureBottom + termH + (disclaimer ? 44 : 20)

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${totalH}" viewBox="0 0 ${w} ${totalH}">
  <defs>
    <style>
      .cs-title { font: 900 42px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); letter-spacing: 1px; }
      .cs-sub { font: 16px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .cs-label { font: 800 19px 'Noto Sans SC','Microsoft YaHei',sans-serif; }
      .cs-desc { font: 13px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .cs-num { font: 900 17px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: white; }
      .cs-inner { font: 700 15px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .cs-inner-sm { font: 700 12px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .cs-line { fill: none; stroke-width: 2; stroke-linecap: round; stroke-dasharray: 6,5; opacity: 0.75; }
      .cs-channel { fill: none; stroke: var(--accent); stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 10,7; }
      .cs-disc { font: 12px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); opacity: .8; }
      .cs-term { font: 700 14px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .cs-term-desc { font: 12px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
    </style>
  </defs>
  <rect width="100%" height="100%" fill="var(--canvas-bg)"/>
  <text x="${cx}" y="${titleY}" text-anchor="middle" class="cs-title">${escapeXml(title)}</text>
`
  if (hasSubtitle) {
    svg += `  <text x="${cx}" y="${titleY + 34}" text-anchor="middle" class="cs-sub">— ${escapeXml(subtitle!)} —</text>\n`
  }

  // ── 结构本体（先画底层，逐层向上）──
  // 基底
  const baseColor = base.color || palette[3]
  svg += `  <rect x="${sx + 6}" y="${baseTop + 8}" width="${sw}" height="${baseH}" rx="14" fill="rgba(0,0,0,0.06)"/>\n`
  svg += `  <rect x="${sx}" y="${baseTop}" width="${sw}" height="${baseH}" rx="14" fill="${bgPalette[3]}" stroke="${baseColor}" stroke-width="2"/>\n`

  // 镶嵌区（压在基底上缘，视觉上"嵌进"表面）
  embeds.forEach((e, i) => {
    const r = embedRects[i]
    const color = e.color || palette[(i + 2) % palette.length]
    const bg = bgPalette[(i + 2) % bgPalette.length]
    svg += `  <rect x="${r.x}" y="${baseTop}" width="${r.w}" height="${embedH}" rx="12" fill="${bg}" stroke="${color}" stroke-width="2.5"/>\n`
  })

  // 沟道虚线桥（先画，避免压字）
  if (channel && n >= 2) {
    const x1 = embedRects[0].x + embedRects[0].w - 4
    const x2 = embedRects[n - 1].x + 4
    svg += `  <line x1="${x1}" y1="${baseTop + 26}" x2="${x2}" y2="${baseTop + 26}" class="cs-channel"/>\n`
  }

  // 覆盖层
  if (cover) {
    const color = cover.color || palette[1]
    svg += `  <rect x="${coverX + 5}" y="${coverY + 7}" width="${coverW}" height="${coverH}" rx="10" fill="rgba(0,0,0,0.07)"/>\n`
    svg += `  <rect x="${coverX}" y="${coverY}" width="${coverW}" height="${coverH}" rx="10" fill="${bgPalette[1]}" stroke="${color}" stroke-width="2"/>\n`
  }

  // 顶层
  if (top) {
    const color = top.color || palette[0]
    svg += `  <rect x="${topX + 6}" y="${topY + 8}" width="${topW}" height="${topH}" rx="12" fill="rgba(0,0,0,0.08)"/>\n`
    svg += `  <rect x="${topX}" y="${topY}" width="${topW}" height="${topH}" rx="12" fill="${bgPalette[0]}" stroke="${color}" stroke-width="2.5"/>\n`
  }

  // 元素内部短标签
  for (const a of placed) {
    if (!a.innerText) continue
    const cls = a.innerText.length > 6 ? 'cs-inner-sm' : 'cs-inner'
    svg += `  <text x="${a.innerX}" y="${a.innerY}" text-anchor="middle" class="${cls}">${escapeXml(a.innerText)}</text>\n`
  }

  // 基底引出端（如衬底 B）
  if (baseTerminal) {
    const tx = sx + sw * 0.78
    svg += `  <line x1="${tx}" y1="${structureBottom}" x2="${tx}" y2="${structureBottom + 24}" stroke="var(--text-sec)" stroke-width="2.5"/>\n`
    svg += `  <circle cx="${tx}" cy="${structureBottom + 30}" r="6" fill="var(--card-bg)" stroke="var(--text-sec)" stroke-width="2.5"/>\n`
    svg += `  <text x="${tx + 14}" y="${structureBottom + 35}" text-anchor="start" class="cs-term">${escapeXml(baseTerminal.label)}</text>\n`
    if (baseTerminal.description) {
      svg += `  <text x="${tx + 14}" y="${structureBottom + 53}" text-anchor="start" class="cs-term-desc">${escapeXml(baseTerminal.description)}</text>\n`
    }
  }

  // ── 引线标注 ──
  placed.forEach((a, idx) => {
    const numCx = a.side === 'left' ? numCxL : numCxR
    const lineEndX = a.side === 'left' ? numCx + numR : numCx - numR
    svg += `  <line x1="${a.ax}" y1="${a.ay}" x2="${lineEndX}" y2="${a.cy}" class="cs-line" stroke="${a.color}"/>\n`
    svg += `  <circle cx="${numCx}" cy="${a.cy}" r="${numR}" fill="${a.color}"/>\n`
    svg += `  <text x="${numCx}" y="${a.cy + 6}" text-anchor="middle" class="cs-num">${idx + 1}</text>\n`
    const textAnchor = a.side === 'left' ? 'end' : 'start'
    const textX = a.side === 'left' ? textColLX : textColRX
    svg += `  <text x="${textX}" y="${a.cy - 12}" text-anchor="${textAnchor}" class="cs-label" fill="${a.color}">${escapeXml(a.label)}</text>\n`
    wrapText(a.desc, 11, 2).forEach((line, li) => {
      svg += `  <text x="${textX}" y="${a.cy + 10 + li * 18}" text-anchor="${textAnchor}" class="cs-desc">${escapeXml(line)}</text>\n`
    })
  })

  // 简化示意角标
  if (disclaimer) {
    svg += `  <text x="${w - 24}" y="${totalH - 14}" text-anchor="end" class="cs-disc">⚠ ${escapeXml(disclaimer)}</text>\n`
  }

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
