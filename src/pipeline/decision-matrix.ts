/**
 * 图片形式决策矩阵 v2
 */

import type { PluginConfig, IllustrationPlanItem } from '../types.js'
import { ImageForm } from '../types.js'

export class DecisionMatrix {
  private config: PluginConfig
  constructor(config: PluginConfig) { this.config = config }

  decide(items: IllustrationPlanItem[]): IllustrationPlanItem[] {
    return items.map(item => ({ ...item, form: this.decideForm(item) }))
  }

  private decideForm(item: IllustrationPlanItem): ImageForm {
    const content = item.content.toLowerCase()
    const scientificTerms = [
      '结构', '原理', '机制', '公式', '方程', '电路', '能带',
      'pn结', '晶体管', 'mos', 'cmos', '逻辑门', '算法',
      '分子', '原子', '化学键', '反应式', '力学', '电磁',
    ]
    const isScientific = scientificTerms.some(t => content.includes(t))

    if (isScientific) {
      if (this.shouldUseRealImage(item)) return ImageForm.REAL_IMAGE
      return ImageForm.SVG_DIAGRAM
    }

    switch (item.template) {
      case 'annotate':
      case 'mindmap':
        return ImageForm.SVG_DIAGRAM
      case 'chain':
      case 'process':
        if (content.includes('实物') || content.includes('产品')) return ImageForm.REAL_IMAGE
        return ImageForm.INFO_CARD
      case 'grid_card':
      case 'compare':
      case 'memory':
        return ImageForm.INFO_CARD
      default:
        return ImageForm.INFO_CARD
    }
  }

  private shouldUseRealImage(item: IllustrationPlanItem): boolean {
    const content = item.content.toLowerCase()
    const triggers = ['实物', '产品', '装置', '设备', '照片', '图像', '芯片', '晶圆', '光刻机', '工厂', '产线']
    return triggers.some(t => content.includes(t))
  }
}
