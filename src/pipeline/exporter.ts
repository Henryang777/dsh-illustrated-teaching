/**
 * 导出器 v2
 * 保存图片到独立文件夹，含 manifest.json + captions.txt
 */

import { join } from 'node:path'
import { writeFileSync } from 'node:fs'
import type { PluginConfig, RenderedImage, IllustrationPlan } from '../types.js'
import { buildGalleryHtml } from './gallery.js'

export class Exporter {
  private config: PluginConfig
  constructor(config: PluginConfig) { this.config = config }

  async export(images: RenderedImage[], exportDir: string, plan: IllustrationPlan): Promise<void> {
    const manifest: {
      generatedAt: string
      topic: string
      theme: string
      total: number
      images: Array<{ index: number; filename: string; caption: string; format: string; template: string }>
    } = {
      generatedAt: new Date().toISOString(),
      topic: plan.topic,
      theme: plan.style,
      total: images.length,
      images: [],
    }

    const captions: string[] = [`# ${plan.topic} - 配图清单\n`]

    for (const img of images) {
      const ext = img.format === 'svg' ? 'svg' : 'png'
      const filename = `${String(img.index).padStart(2, '0')}-${img.template}.${ext}`
      const filepath = join(exportDir, filename)

      if (Buffer.isBuffer(img.data)) {
        writeFileSync(filepath, img.data)
      } else if (typeof img.data === 'string') {
        if (img.data.startsWith('data:')) {
          const base64 = img.data.split(',')[1]
          writeFileSync(filepath, Buffer.from(base64, 'base64'))
        } else {
          writeFileSync(filepath, img.data, 'utf-8')
        }
      }

      manifest.images.push({
        index: img.index,
        filename,
        caption: img.caption,
        format: img.format,
        template: img.template,
      })

      captions.push(`${img.index}. ${img.caption} (${filename})`)
      if (img.attribution) {
        captions.push(`   来源: ${img.attribution.source} · ${img.attribution.license}`)
      }
      captions.push('')
    }

    writeFileSync(join(exportDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf-8')
    writeFileSync(join(exportDir, 'captions.txt'), captions.join('\n'), 'utf-8')
    // 自包含画廊页：图片 base64 内联，HTTP 访问与双击离线打开均可
    writeFileSync(join(exportDir, 'gallery.html'), buildGalleryHtml(images, plan, exportDir), 'utf-8')
  }
}
