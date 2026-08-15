/**
 * 图片本地缓存
 */

import { join } from 'node:path'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'

export class ImageCache {
  private cacheDir: string
  constructor(cacheDir: string) {
    this.cacheDir = cacheDir
    mkdirSync(cacheDir, { recursive: true })
  }

  private hash(url: string): string {
    return createHash('md5').update(url).digest('hex')
  }

  async getOrDownload(url: string, title?: string): Promise<string> {
    const h = this.hash(url)
    const ext = url.split('.').pop()?.split('?')[0] || 'jpg'
    const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg'].includes(ext.toLowerCase()) ? ext : 'jpg'
    const filename = `${h}_${(title || 'img').slice(0, 30).replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '_')}.${safeExt}`
    const filepath = join(this.cacheDir, filename)

    if (existsSync(filepath)) return filepath

    const res = await fetch(url, { signal: AbortSignal.timeout(20000) })
    const buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(filepath, buf)
    return filepath
  }

  async toBase64(filepath: string): Promise<string> {
    const buf = readFileSync(filepath)
    const ext = filepath.split('.').pop()?.toLowerCase() || 'png'
    const mime = ext === 'svg' ? 'image/svg+xml' : ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`
    return `data:${mime};base64,${buf.toString('base64')}`
  }
}
