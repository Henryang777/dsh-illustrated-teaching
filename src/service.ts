/**
 * 图解知识讲解核心服务 v2
 * 负责：触发判断 → 配图规划 → 图片生成 → 图文混排 → 导出 → 自检
 */

import { join } from 'node:path'
import { mkdirSync } from 'node:fs'
import type { PluginConfig, IllustratedResult, IllustrationPlan, RenderedImage, ThemeStyle, AvailabilityReport } from './types.js'
import { ImageForm } from './types.js'
import { Planner } from './pipeline/planner.js'
import { DecisionMatrix } from './pipeline/decision-matrix.js'
import { Mixer } from './pipeline/mixer.js'
import { Exporter } from './pipeline/exporter.js'
import { Validators } from './utils/validators.js'
import { PlaywrightRenderer } from './renderer/playwright-renderer.js'
import { SvgNativeRenderer } from './renderer/svg-native-renderer.js'
import { HtmlEmbedRenderer } from './renderer/html-embed.js'
import { WikimediaSearcher } from './search/wikimedia.js'
import { WikipediaSearcher } from './search/wikipedia.js'
import { ImageCache } from './cache/image-cache.js'

export class IllustratedTeachingService {
  private config: PluginConfig
  private planner: Planner
  private decisionMatrix: DecisionMatrix
  private mixer: Mixer
  private exporter: Exporter
  private validators: Validators
  private primaryRenderer: PlaywrightRenderer
  private fallbackRenderer: SvgNativeRenderer
  private htmlRenderer: HtmlEmbedRenderer
  private searchers: { wikimedia: WikimediaSearcher; wikipedia: WikipediaSearcher }
  private imageCache: ImageCache
  private disposed = false

  constructor(config: PluginConfig) {
    this.config = config
    this.planner = new Planner(config)
    this.decisionMatrix = new DecisionMatrix(config)
    this.mixer = new Mixer(config)
    this.exporter = new Exporter(config)
    this.validators = new Validators(config)
    this.primaryRenderer = new PlaywrightRenderer(config)
    this.fallbackRenderer = new SvgNativeRenderer(config)
    this.htmlRenderer = new HtmlEmbedRenderer(config)
    this.searchers = {
      wikimedia: new WikimediaSearcher(config),
      wikipedia: new WikipediaSearcher(config),
    }
    this.imageCache = new ImageCache(config.cacheDir)
  }

  shouldTrigger(content: string): boolean {
    const { triggers } = this.config
    const text = content.trim()
    for (const pattern of triggers.excludePatterns) {
      if (new RegExp(pattern, 'i').test(text)) return false
    }
    for (const keyword of triggers.keywords) {
      if (text.includes(keyword)) return true
    }
    return false
  }

  async generateIllustratedExplanation(
    content: string,
    style?: ThemeStyle,
    items?: IllustrationPlan['items']
  ): Promise<IllustratedResult> {
    if (this.disposed) throw new Error('Service has been disposed')
    const theme = style || this.config.defaultTheme

    // 模型直接给配图计划（含结构化模板数据）时优先采用，否则自动规划
    const plan: IllustrationPlan = items?.length
      ? {
          topic: Planner.extractTopic(content),
          style: theme,
          items: items.map((it, i) => ({ ...it, index: i + 1 })),
        }
      : await this.planner.plan(content, theme)
    const images = await this.renderPlan(plan)
    const body = this.mixer.mix(content, images, plan)

    const timestamp = Date.now().toString()
    const exportDir = join(this.config.exportDir, timestamp)
    mkdirSync(exportDir, { recursive: true })
    await this.exporter.export(images, exportDir, plan)

    const result: IllustratedResult = { body, images, exportDir }
    const checkReport = await this.validators.check(result, plan)
    if (!checkReport.passed) {
      console.warn('[illustrated-teaching] 质量自检未通过:', checkReport.failures)
    }
    return result
  }

  private async renderPlan(plan: IllustrationPlan): Promise<RenderedImage[]> {
    const images: RenderedImage[] = []
    for (const item of plan.items) {
      try {
        const image = await this.renderItem(item, plan.style)
        images.push(image)
      } catch (err) {
        console.error(`[illustrated-teaching] 渲染第 ${item.index} 张图失败:`, err)
      }
    }
    return images
  }

  private async renderItem(
    item: IllustrationPlan['items'][number],
    theme: ThemeStyle
  ): Promise<RenderedImage> {
    switch (item.form) {
      case ImageForm.SVG_DIAGRAM:
        return this.renderSvgDiagram(item, theme)
      case ImageForm.REAL_IMAGE:
        return this.renderRealImage(item, theme)
      case ImageForm.INFO_CARD:
        return this.renderInfoCard(item, theme)
      case ImageForm.COMIC:
        return this.renderComic(item, theme)
      default:
        return this.renderInfoCard(item, theme)
    }
  }

  private async renderSvgDiagram(
    item: IllustrationPlan['items'][number],
    theme: ThemeStyle
  ): Promise<RenderedImage> {
    const svgHtml = this.htmlRenderer.renderSvgDiagram(item, theme)
    try {
      const buffer = await this.primaryRenderer.renderHtml(svgHtml, {
        width: this.config.canvasWidth,
        deviceScaleFactor: this.config.deviceScaleFactor,
      })
      return { index: item.index, format: 'png', data: buffer, caption: item.caption, template: item.template }
    } catch {
      return { index: item.index, format: 'svg', data: svgHtml, caption: item.caption, template: item.template }
    }
  }

  private async renderRealImage(
    item: IllustrationPlan['items'][number],
    _theme: ThemeStyle
  ): Promise<RenderedImage> {
    let searchResults = await this.searchers.wikimedia.search(item.content, 3)
    if (searchResults.length === 0) {
      searchResults = await this.searchers.wikipedia.search(item.content, 3)
    }
    if (searchResults.length === 0) {
      console.warn(`[illustrated-teaching] 未找到"${item.content}"的真实图片，降级为 SVG`)
      return this.renderSvgDiagram(item, _theme)
    }
    const result = searchResults[0]
    const cachedPath = await this.imageCache.getOrDownload(result.downloadUrl, result.title)
    const base64 = await this.imageCache.toBase64(cachedPath)
    return {
      index: item.index, format: 'png', data: base64,
      caption: item.caption, template: item.template,
      attribution: { source: result.title, license: result.license, url: result.sourceUrl },
    }
  }

  private async renderInfoCard(
    item: IllustrationPlan['items'][number],
    theme: ThemeStyle
  ): Promise<RenderedImage> {
    const html = this.htmlRenderer.renderTemplate(item, theme)
    try {
      const buffer = await this.primaryRenderer.renderHtml(html, {
        width: this.config.canvasWidth,
        deviceScaleFactor: this.config.deviceScaleFactor,
      })
      return { index: item.index, format: 'png', data: buffer, caption: item.caption, template: item.template }
    } catch (err) {
      console.warn('[illustrated-teaching] Playwright 截图失败，使用 HTML 内联:', err)
      return { index: item.index, format: 'svg', data: html, caption: item.caption, template: item.template }
    }
  }

  private async renderComic(
    item: IllustrationPlan['items'][number],
    theme: ThemeStyle
  ): Promise<RenderedImage> {
    if (this.config.genImageApi?.apiKey) {
      try {
        const { createProvider } = await import('./gen-image/factory.js')
        const provider = await createProvider(this.config.genImageApi)
        const buffer = await provider.generate(item.content)
        return { index: item.index, format: 'png', data: buffer, caption: item.caption, template: item.template }
      } catch (err) {
        console.warn('[illustrated-teaching] 生图 API 调用失败，降级为 SVG:', err)
      }
    }
    return this.renderSvgDiagram(item, theme)
  }

  async healthCheck(): Promise<{
    status: string
    nodeVersion: string
    playwright: AvailabilityReport
    svgRenderer: AvailabilityReport
    chineseFonts: string[]
    network: boolean
  }> {
    const playwrightReport = await this.primaryRenderer.checkAvailability()
    const svgReport = await this.fallbackRenderer.checkAvailability()
    const { detectChineseFonts } = await import('./utils/font-check.js')
    const chineseFonts = await detectChineseFonts()
    let network = false
    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 5000)
      await fetch('https://commons.wikimedia.org', { signal: controller.signal, method: 'HEAD' })
      clearTimeout(timeout)
      network = true
    } catch { network = false }
    return {
      status: 'ok', nodeVersion: process.version,
      playwright: playwrightReport, svgRenderer: svgReport,
      chineseFonts, network,
    }
  }

  async dispose(): Promise<void> {
    if (this.disposed) return
    this.disposed = true
    await this.primaryRenderer.close?.()
    await this.fallbackRenderer.close?.()
  }
}
