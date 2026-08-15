/**
 * Playwright 无头浏览器渲染器（首选方案）
 */

import { chromium, type Browser, type BrowserContext } from 'playwright'
import type { PluginConfig, RenderOptions, AvailabilityReport } from '../types.js'
import type { IRenderer } from './interface.js'

export class PlaywrightRenderer implements IRenderer {
  private config: PluginConfig
  private browser: Browser | null = null
  private context: BrowserContext | null = null
  private initializing = false
  private initPromise: Promise<void> | null = null

  constructor(config: PluginConfig) { this.config = config }

  private async ensureInitialized(): Promise<void> {
    if (this.browser) return
    if (this.initPromise) return this.initPromise
    if (this.initializing) {
      while (this.initializing) { await new Promise(r => setTimeout(r, 100)) }
      return
    }
    this.initializing = true
    this.initPromise = this.doInit()
    return this.initPromise
  }

  private async doInit(): Promise<void> {
    try {
      const executablePath = await this.findBrowser()
      this.browser = await chromium.launch({
        executablePath: executablePath || undefined,
        headless: true,
        args: [
          '--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage',
          '--disable-gpu', '--disable-web-security', '--font-render-hinting=none',
        ],
      })
      this.context = await this.browser.newContext({
        viewport: { width: this.config.canvasWidth, height: 2400 },
        deviceScaleFactor: this.config.deviceScaleFactor,
      })
    } catch (err) {
      console.error('[PlaywrightRenderer] 初始化失败:', err)
      throw err
    } finally {
      this.initializing = false
    }
  }

  private async findBrowser(): Promise<string | null> {
    const { accessSync } = await import('node:fs')
    const candidates: string[] = []
    // README 承诺的环境变量优先：DSH_ILLUSTRATED_CHROME_PATH
    if (process.env.DSH_ILLUSTRATED_CHROME_PATH) {
      candidates.push(process.env.DSH_ILLUSTRATED_CHROME_PATH)
    }
    if (process.platform === 'win32') {
      candidates.push(
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        `C:\\Users\\${process.env.USERNAME}\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe`,
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      )
    } else if (process.platform === 'darwin') {
      candidates.push(
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      )
    } else {
      candidates.push('/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge')
    }
    for (const path of candidates) {
      try { accessSync(path); return path } catch { continue }
    }
    return null
  }

  async renderHtml(html: string, options?: RenderOptions): Promise<Buffer> {
    await this.ensureInitialized()
    if (!this.context) throw new Error('Playwright context not initialized')
    const page = await this.context.newPage()
    try {
      await page.setContent(html, { waitUntil: 'networkidle' })
      await page.waitForTimeout(600)
      const bodyBox = await page.evaluate(() => {
        const body = (globalThis as any).document.body
        const rect = body.getBoundingClientRect()
        return { width: rect.width, height: rect.height }
      })
      const width = options?.width || this.config.canvasWidth
      const scale = width / bodyBox.width
      const height = Math.ceil(bodyBox.height * scale)
      const buffer = await page.screenshot({
        type: (options?.type as 'png' | 'jpeg') || 'png',
        fullPage: false,
        clip: { x: 0, y: 0, width: bodyBox.width, height: bodyBox.height },
      })
      return buffer
    } finally {
      await page.close()
    }
  }

  async renderSvg(svg: string, options?: RenderOptions): Promise<Buffer> {
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>body{margin:0;padding:0;background:transparent;}svg{display:block;}</style>
</head><body>${svg}</body></html>`
    return this.renderHtml(html, options)
  }

  async checkAvailability(): Promise<AvailabilityReport> {
    try {
      await this.ensureInitialized()
      return {
        available: true, renderer: 'playwright',
        message: 'Playwright + Chromium 渲染器就绪',
        details: { browser: this.browser ? 'connected' : 'none', canvasWidth: this.config.canvasWidth },
      }
    } catch (err) {
      return {
        available: false, renderer: 'playwright',
        message: `Playwright 初始化失败: ${err instanceof Error ? err.message : String(err)}`,
        details: { error: String(err) },
      }
    }
  }

  async close(): Promise<void> {
    if (this.browser) { await this.browser.close(); this.browser = null; this.context = null }
  }
}
