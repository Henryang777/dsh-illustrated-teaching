/**
 * 渲染器接口定义
 */

import type { RenderOptions, AvailabilityReport } from '../types.js'

export interface IRenderer {
  renderHtml(html: string, options?: RenderOptions): Promise<Buffer>
  renderSvg(svg: string, options?: RenderOptions): Promise<Buffer>
  checkAvailability(): Promise<AvailabilityReport>
  close?(): Promise<void>
}
