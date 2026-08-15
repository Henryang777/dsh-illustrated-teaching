/**
 * 生图 API 工厂
 */

import type { GenImageProvider } from '../types.js'

export async function createProvider(config: { provider: string; apiKey: string; baseUrl?: string }): Promise<GenImageProvider> {
  switch (config.provider) {
    case 'jimeng':
      const { JimengProvider } = await import('./jimeng.js')
      return new JimengProvider(config)
    case 'doubao':
      const { DoubaoProvider } = await import('./doubao.js')
      return new DoubaoProvider(config)
    case 'dalle':
      const { DalleProvider } = await import('./dalle.js')
      return new DalleProvider(config)
    default:
      throw new Error(`不支持的生图 provider: ${config.provider}`)
  }
}
