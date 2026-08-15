/**
 * DALL-E 生图 API（占位实现）
 */

import type { GenImageProvider } from '../types.js'

export class DalleProvider implements GenImageProvider {
  private config: { apiKey: string; baseUrl?: string }
  constructor(config: { apiKey: string; baseUrl?: string }) {
    this.config = config
  }

  checkConfig(): boolean { return !!this.config.apiKey }

  async generate(prompt: string): Promise<Buffer> {
    console.warn('[DalleProvider] 使用占位实现，请接入真实 API')
    throw new Error('DALL-E API 未接入，请实现 generate 方法')
  }
}
