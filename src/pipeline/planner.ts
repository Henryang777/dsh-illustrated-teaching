/**
 * 配图规划器 v2
 * 分析内容结构，输出配图计划
 */

import type { PluginConfig, IllustrationPlan, IllustrationPlanItem, ThemeStyle } from '../types.js'
import { ImageForm, TemplateType } from '../types.js'

export class Planner {
  private config: PluginConfig

  constructor(config: PluginConfig) {
    this.config = config
  }

  async plan(content: string, theme: ThemeStyle): Promise<IllustrationPlan> {
    const topic = Planner.extractTopic(content)
    const items = this.analyzeContent(content, topic)
    return { topic, items, style: theme }
  }

  /** 提取干净的主题：去触发词前缀、去标点、限长 */
  static extractTopic(content: string): string {
    let t = content.trim()
    // 去掉开头的触发/语气词（可叠加拿掉，如“请帮我讲解一下”）
    const prefixes = [
      '请', '帮我', '给我', '我想知道', '能不能', '可以',
      '什么是', '帮我理解', '如何理解', '讲解一下', '讲解', '解释一下', '解释',
      '科普一下', '科普', '介绍一下', '介绍', '说说', '讲讲', '谈谈',
      '一文看懂', '一张图看懂', '教我', '分析一下', '分析',
    ]
    let changed = true
    while (changed) {
      changed = false
      for (const p of prefixes) {
        if (t.startsWith(p)) {
          t = t.slice(p.length).trim()
          changed = true
        }
      }
    }
    // 去掉尾部疑问/语气
    t = t.replace(/[？?。\.!！~～\s]+$/g, '').replace(/^(的|是|关于)/, '')
    // 太长就取前 12 字（标题位有限）
    return t.slice(0, 12)
  }

  private analyzeContent(content: string, topic: string): IllustrationPlanItem[] {
    const items: IllustrationPlanItem[] = []
    let index = 1
    const c = content.toLowerCase()

    const isProcess = /步骤|流程|过程|工艺|怎么做|如何|步骤/i.test(c)
    const isCompare = /对比|区别|差异|vs|versus|比较|不同/i.test(c)
    const isStructure = /结构|组成|拆解|内部|架构|分层/i.test(c)
    const isChain = /产业链|上下游|全景|分类|类型|生态/i.test(c)
    const isConcept = /什么是|概念|定义|原理|机制/i.test(c)

    // 第1张：总览/引入图
    if (isChain) {
      items.push({
        index: index++, position: '开头引入',
        form: ImageForm.INFO_CARD, content: `${topic} 全景概览`,
        template: TemplateType.CHAIN,
        caption: `${topic}产业链/分类全景一览`,
      })
    } else if (isConcept) {
      items.push({
        index: index++, position: '开头引入',
        form: ImageForm.SVG_DIAGRAM, content: `${topic} 核心概念`,
        template: TemplateType.MINDMAP,
        caption: `${topic}核心概念与关联知识`,
      })
    } else {
      items.push({
        index: index++, position: '开头引入',
        form: ImageForm.SVG_DIAGRAM, content: `${topic} 结构示意`,
        template: TemplateType.MINDMAP,
        caption: `${topic}知识框架`,
      })
    }

    // 第2张：对比/分类或结构拆解
    if (isCompare) {
      items.push({
        index: index++, position: '原理讲解',
        form: ImageForm.INFO_CARD, content: `${topic} 对比分析`,
        template: TemplateType.COMPARE,
        caption: `${topic}关键差异对比`,
      })
    } else if (isStructure) {
      items.push({
        index: index++, position: '原理讲解',
        form: ImageForm.SVG_DIAGRAM, content: `${topic} 结构拆解`,
        template: TemplateType.ANNOTATE,
        caption: `${topic}内部结构详解`,
      })
    }

    // 第3张：流程/步骤图
    if (isProcess) {
      items.push({
        index: index++, position: '过程讲解',
        form: ImageForm.INFO_CARD, content: `${topic} 流程步骤`,
        template: TemplateType.PROCESS,
        caption: `${topic}关键步骤分解`,
      })
    }

    // 第4张：网格知识卡片
    if (!isCompare) {
      items.push({
        index: index++, position: '要点总结',
        form: ImageForm.INFO_CARD, content: `${topic} 关键要点`,
        template: TemplateType.GRID_CARD,
        caption: `${topic}核心知识点速览`,
      })
    }

    // 第5张：记忆卡片
    if (content.length > 50) {
      items.push({
        index: index++, position: '结尾',
        form: ImageForm.INFO_CARD, content: `${topic} 记忆要点`,
        template: TemplateType.MEMORY,
        caption: `${topic}核心概念记忆卡`,
      })
    }

    return items.slice(0, 6)
  }
}
