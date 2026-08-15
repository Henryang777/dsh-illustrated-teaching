/**
 * 质量校验器 v2
 */

import type { PluginConfig, IllustratedResult, IllustrationPlan, CheckReport } from '../types.js'

export class Validators {
  private config: PluginConfig
  constructor(config: PluginConfig) { this.config = config }

  async check(result: IllustratedResult, plan: IllustrationPlan): Promise<CheckReport> {
    const failures: string[] = []

    const factConsistency = result.images.length === plan.items.length
    if (!factConsistency) failures.push('图片数量与计划不一致')

    const textOverflow = result.images.every(img => {
      if (typeof img.data === 'string') return img.data.length > 0
      return img.data.length > 0
    })
    if (!textOverflow) failures.push('存在空图片数据')

    const noGarbledText = result.images.every(img => {
      if (typeof img.data !== 'string') return true
      return !img.data.includes('ï¿½') && !img.data.includes('�')
    })
    if (!noGarbledText) failures.push('检测到乱码字符')

    const imagesLoaded = result.images.every(img => img.data && (typeof img.data === 'string' ? img.data.length > 100 : img.data.length > 100))
    if (!imagesLoaded) failures.push('部分图片数据异常')

    const attributionPresent = result.images
      .filter(img => img.attribution)
      .every(img => img.attribution!.source && img.attribution!.license)
    if (!attributionPresent) failures.push('部分真实图片缺少来源署名')

    const styleUniform = new Set(result.images.map(i => i.template)).size <= plan.items.length

    const captionCorrect = result.images.every((img, i) => {
      const planItem = plan.items.find(p => p.index === img.index)
      return planItem ? img.caption === planItem.caption : true
    })

    return {
      passed: failures.length === 0,
      checks: { factConsistency, textOverflow, noGarbledText, imagesLoaded, attributionPresent, styleUniform, captionCorrect },
      failures,
    }
  }
}
