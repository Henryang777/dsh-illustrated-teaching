/**
 * 生图降级方案：SVG 扁平插画
 */

import type { PluginConfig } from '../types.js'

export function generateFallbackSvg(content: string, width: number): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="500" viewBox="0 0 ${width} 500">
  <rect width="100%" height="100%" fill="#FDF8F3"/>
  <text x="${width/2}" y="60" text-anchor="middle" font-size="26" font-weight="bold" fill="#333">${content}</text>
  <rect x="${width/2-150}" y="120" width="300" height="200" rx="16" fill="#FFF" stroke="#E8745A" stroke-width="2"/>
  <text x="${width/2}" y="230" text-anchor="middle" font-size="16" fill="#666">🎨 SVG 扁平插画（生图 API 未配置）</text>
  <text x="${width/2}" y="270" text-anchor="middle" font-size="13" fill="#999">如需漫画/插画效果，请配置生图 API</text>
</svg>`
}
