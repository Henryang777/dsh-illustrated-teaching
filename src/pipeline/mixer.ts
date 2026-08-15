/**
 * 图文混排器 v2
 * 将图片插入正文相应位置，生成图文混排的 Markdown/HTML
 */

import type { PluginConfig, RenderedImage, IllustrationPlan } from '../types.js'

export class Mixer {
  private config: PluginConfig
  constructor(config: PluginConfig) { this.config = config }

  mix(content: string, images: RenderedImage[], plan: IllustrationPlan): string {
    const parts: string[] = []
    parts.push(`# ${plan.topic}\n`)
    parts.push(`${content}\n`)

    for (const img of images) {
      const imgData = Buffer.isBuffer(img.data)
        ? `data:image/${img.format};base64,${img.data.toString('base64')}`
        : img.data

      parts.push(`\n---\n`)
      parts.push(`<div style="text-align:center;margin:20px 0;">`)
      if (img.format === 'svg' && typeof imgData === 'string' && imgData.includes('<svg')) {
        parts.push(imgData)
      } else {
        parts.push(`<img src="${imgData}" alt="${img.caption}" style="max-width:100%;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.1);"/>`)
      }
      parts.push(`<p style="font-size:13px;color:#888;margin-top:8px;font-style:italic;">${img.caption}</p>`)
      if (img.attribution) {
        parts.push(`<p style="font-size:11px;color:#aaa;">图片来源: ${img.attribution.source} · ${img.attribution.license}</p>`)
      }
      parts.push(`</div>`)
    }

    parts.push(`\n---\n`)
    parts.push(`<div style="font-size:12px;color:#999;text-align:center;margin-top:16px;">`)
    parts.push(`📁 全部图片已保存到: <code>${plan.topic}</code> 导出文件夹`)
    parts.push(`</div>`)

    return parts.join('\n')
  }
}
