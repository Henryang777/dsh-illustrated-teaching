/**
 * SVG 原生渲染器（降级方案）
 * 不依赖浏览器，直接返回 SVG 字符串
 */

import type { PluginConfig, RenderOptions, AvailabilityReport } from '../types.js'
import type { IRenderer } from './interface.js'

export class SvgNativeRenderer implements IRenderer {
  private config: PluginConfig
  constructor(config: PluginConfig) { this.config = config }

  async renderHtml(_html: string, _options?: RenderOptions): Promise<Buffer> {
    throw new Error('SvgNativeRenderer 不支持 HTML 渲染，请使用 PlaywrightRenderer')
  }

  async renderSvg(svg: string, _options?: RenderOptions): Promise<Buffer> {
    return Buffer.from(svg, 'utf-8')
  }

  async checkAvailability(): Promise<AvailabilityReport> {
    return {
      available: true, renderer: 'svg-native',
      message: 'SVG 原生渲染器就绪（降级方案，不依赖 Chromium）',
      details: {},
    }
  }

  async close(): Promise<void> {
    // SVG 原生渲染器无资源需要释放
  }
}
