/**
 * 即梦生图 API（占位实现）
 */

import type { GenImageProvider } from '../types.js'

export class JimengProvider implements GenImageProvider {
  private config: { apiKey: string; baseUrl?: string }
  constructor(config: { apiKey: string; baseUrl?: string }) {
    this.config = config
  }

  checkConfig(): boolean { return !!this.config.apiKey }

  async generate(prompt: string): Promise<Buffer> {
    // 实际接入时需要替换为即梦真实 API 调用
    console.warn('[JimengProvider] 使用占位实现，请接入真实 API')
    throw new Error('即梦 API 未接入，请实现 generate 方法')
  }
}
