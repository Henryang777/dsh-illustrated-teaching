/**
 * Wikimedia Commons 图片搜索
 */

import type { ImageSearcher, ImageSearchResult, PluginConfig } from '../types.js'

export class WikimediaSearcher implements ImageSearcher {
  private config: PluginConfig
  constructor(config: PluginConfig) { this.config = config }

  async search(query: string, limit = 5): Promise<ImageSearchResult[]> {
    try {
      const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=${limit}&format=json&origin=*`
      const res = await fetch(url, { signal: AbortSignal.timeout(8000) })
      const data = await res.json() as any
      const results: ImageSearchResult[] = []

      if (data.query?.search) {
        for (const item of data.query.search) {
          const title = item.title.replace('File:', '')
          const imageUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title)}?width=1080`
          results.push({
            title: item.title,
            sourceUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(item.title)}`,
            downloadUrl: imageUrl,
            license: 'CC BY-SA (Wikimedia Commons)',
          })
        }
      }
      return results
    } catch (err) {
      console.warn('[WikimediaSearcher] 搜索失败:', err)
      return []
    }
  }

  async download(url: string, cacheDir: string): Promise<string> {
    const { writeFileSync } = await import('node:fs')
    const { join } = await import('node:path')
    const filename = `wiki_${Date.now()}.jpg`
    const filepath = join(cacheDir, filename)
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
    const buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(filepath, buf)
    return filepath
  }
}
