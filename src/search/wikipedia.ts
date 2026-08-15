/**
 * Wikipedia 图片搜索
 */

import type { ImageSearcher, ImageSearchResult, PluginConfig } from '../types.js'

export class WikipediaSearcher implements ImageSearcher {
  private config: PluginConfig
  constructor(config: PluginConfig) { this.config = config }

  async search(query: string, limit = 5): Promise<ImageSearchResult[]> {
    try {
      const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=${limit}&format=json&origin=*`
      const res = await fetch(searchUrl, { signal: AbortSignal.timeout(8000) })
      const data = await res.json() as any
      const results: ImageSearchResult[] = []

      if (data.query?.search) {
        for (const item of data.query.search) {
          const pageUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles=${encodeURIComponent(item.title)}&pithumbsize=800&format=json&origin=*`
          try {
            const imgRes = await fetch(pageUrl, { signal: AbortSignal.timeout(8000) })
            const imgData = await imgRes.json() as any
            const pages = imgData.query?.pages
            if (pages) {
              const page = Object.values(pages)[0] as any
              if (page.thumbnail?.source) {
                results.push({
                  title: item.title,
                  sourceUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`,
                  downloadUrl: page.thumbnail.source,
                  license: 'CC BY-SA (Wikipedia)',
                })
              }
            }
          } catch { continue }
        }
      }
      return results
    } catch (err) {
      console.warn('[WikipediaSearcher] 搜索失败:', err)
      return []
    }
  }

  async download(url: string, cacheDir: string): Promise<string> {
    const { writeFileSync } = await import('node:fs')
    const { join } = await import('node:path')
    const filename = `wp_${Date.now()}.jpg`
    const filepath = join(cacheDir, filename)
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
    const buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(filepath, buf)
    return filepath
  }
}
