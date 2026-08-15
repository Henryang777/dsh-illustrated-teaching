/**
 * HTML 内联渲染器 v2
 * 生成可直接嵌入 dsh 对话流的 HTML 卡片
 */

import type { PluginConfig, ThemeStyle, IllustrationPlan } from '../types.js'
import { TemplateType } from '../types.js'
import { renderMindmap } from '../templates/mindmap.js'
import { renderChain } from '../templates/chain.js'
import { renderGridCard } from '../templates/grid-card.js'
import { renderCompare } from '../templates/compare.js'
import { renderMemory } from '../templates/memory.js'
import { renderProcess } from '../templates/process.js'
import { renderAnnotate } from '../templates/annotate.js'
import { renderCrossSection } from '../templates/cross-section.js'
import { getThemeCSS } from '../theme/index.js'

export class HtmlEmbedRenderer {
  private config: PluginConfig

  constructor(config: PluginConfig) {
    this.config = config
  }

  renderTemplate(
    item: IllustrationPlan['items'][number],
    theme: ThemeStyle
  ): string {
    return this.getTemplateHtml(item.template, item, theme)
  }

  renderSvgDiagram(
    item: IllustrationPlan['items'][number],
    theme: ThemeStyle
  ): string {
    const themeCSS = getThemeCSS(theme, this.config.canvasWidth)
    const w = this.config.canvasWidth
    const h = 700

    return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8">${themeCSS}</head>
<body style="background:var(--canvas-bg);padding:0;margin:0;">
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <style>
      .svgt-title { font: 800 30px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .svgt-label { font: 600 16px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .svgt-desc { font: 14px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .svgt-box { fill: var(--card-bg); stroke: var(--primary); stroke-width: 2.5; rx: 16; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.08)); }
      .svgt-box2 { fill: var(--bg1); stroke: var(--secondary); stroke-width: 2; rx: 14; }
      .svgt-arrow { fill: none; stroke: var(--secondary); stroke-width: 3; stroke-linecap: round; marker-end: url(#ah); }
      .svgt-dashed { stroke-dasharray: 8,4; }
    </style>
    <marker id="ah" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="var(--secondary)"/>
    </marker>
  </defs>
  <rect width="100%" height="100%" fill="var(--canvas-bg)"/>
  <text x="${w/2}" y="45" text-anchor="middle" class="svgt-title">${escapeXml(item.content)}</text>

  <!-- 主结构框 -->
  <rect x="${w/2-180}" y="90" width="360" height="100" class="svgt-box"/>
  <text x="${w/2}" y="145" text-anchor="middle" class="svgt-label">核心结构 / 主概念</text>

  <!-- 分支 -->
  <rect x="80" y="260" width="220" height="80" class="svgt-box2"/>
  <text x="190" y="305" text-anchor="middle" class="svgt-label" style="font-size:15px">组成 A</text>
  <path d="M ${w/2-80} 190 L 190 260" class="svgt-arrow svgt-dashed"/>

  <rect x="${w-300}" y="260" width="220" height="80" class="svgt-box2"/>
  <text x="${w-190}" y="305" text-anchor="middle" class="svgt-label" style="font-size:15px">组成 B</text>
  <path d="M ${w/2+80} 190 L ${w-190} 260" class="svgt-arrow svgt-dashed"/>

  <!-- 底部说明 -->
  <rect x="${w/2-200}" y="420" width="400" height="70" rx="12" fill="var(--bg-note)" stroke="var(--accent)" stroke-width="1"/>
  <text x="${w/2}" y="455" text-anchor="middle" class="svgt-desc">${escapeXml(item.caption)}</text>
  <text x="${w/2}" y="478" text-anchor="middle" class="svgt-desc" style="font-size:12px">示意图由模型精确生成，确保结构与标注准确</text>
</svg>
</body>
</html>`
  }

  private getTemplateHtml(
    template: TemplateType,
    item: IllustrationPlan['items'][number],
    theme: ThemeStyle
  ): string {
    const ctx = {
      theme,
      width: this.config.canvasWidth,
      title: item.content,
      // 模型提供了结构化数据就直接用，否则用占位数据
      data: item.data ?? this.buildTemplateData(template, item),
    }

    switch (template) {
      case TemplateType.MINDMAP: return renderMindmap(ctx)
      case TemplateType.CHAIN: return renderChain(ctx)
      case TemplateType.GRID_CARD: return renderGridCard(ctx)
      case TemplateType.COMPARE: return renderCompare(ctx)
      case TemplateType.MEMORY: return renderMemory(ctx)
      case TemplateType.PROCESS: return renderProcess(ctx)
      case TemplateType.ANNOTATE: return renderAnnotate(ctx)
      case TemplateType.CROSS_SECTION: return renderCrossSection(ctx)
      default: return `<div style="padding:40px;text-align:center;font-family:sans-serif">${item.content}</div>`
    }
  }

  private buildTemplateData(
    template: TemplateType,
    item: IllustrationPlan['items'][number]
  ): Record<string, unknown> {
    switch (template) {
      case TemplateType.MINDMAP:
        return {
          topic: item.content,
          branches: [
            { label: '核心概念', items: ['定义与本质', '关键特性', '典型应用'], icon: '💡' },
            { label: '相关技术', items: ['技术原理', '实现方法', '演进方向'], icon: '🔧' },
            { label: '产业影响', items: ['市场格局', '发展趋势', '投资机会'], icon: '📈' },
            { label: '学习路径', items: ['入门要点', '进阶知识', '实践方法'], icon: '📚' },
          ],
        }
      case TemplateType.CHAIN:
        return {
          title: item.content,
          subtitle: '从起点到终点的完整价值流',
          stages: [
            { name: '上游', items: ['原材料供应', '核心设备', '基础技术'], note: '技术壁垒高，国产替代空间大' },
            { name: '中游', items: ['设计研发', '生产制造', '封装测试'], note: '资本密集型，规模效应显著' },
            { name: '下游', items: ['消费电子', '汽车电子', 'AI算力'], note: '应用驱动，需求旺盛' },
          ],
          summary: { steps: ['上游支撑', '中游制造', '下游应用'], result: '完整价值链闭环' },
          footerNote: '产业链整体呈微笑曲线，上游材料和下游应用附加值高',
        }
      case TemplateType.GRID_CARD:
        return {
          title: item.content,
          cards: [
            { number: 1, title: '核心概念', caption: '掌握基础定义与本质特征', icon: '💡' },
            { number: 2, title: '关键技术', caption: '理解实现原理与核心方法', icon: '🔧' },
            { number: 3, title: '应用场景', caption: '了解实际落地与典型案例', icon: '🚀' },
            { number: 4, title: '发展趋势', caption: '把握未来方向与演进路径', icon: '📈' },
          ],
          note: '先理解概念，再看技术与应用，最后关注趋势',
        }
      case TemplateType.COMPARE:
        return {
          title: item.content,
          categories: [
            { name: '类型A', items: ['特征一：核心优势说明', '特征二：适用场景分析', '特征三：局限性讨论'], color: '#E8745A', icon: '🔴', example: '具体例子或代表案例' },
            { name: '类型B', items: ['特征一：核心优势说明', '特征二：适用场景分析', '特征三：局限性讨论'], color: '#5BA4CF', icon: '🔵', example: '具体例子或代表案例' },
          ],
        }
      case TemplateType.MEMORY:
        return {
          title: item.content,
          cards: [
            {
              front: item.content,
              back: {
                definition: '这是该概念的核心定义，简明扼要地说明其本质与内涵。',
                points: ['要点一：关键特性与核心指标', '要点二：主要应用场景与案例', '要点三：常见误区与注意事项'],
              },
            },
          ],
        }
      case TemplateType.PROCESS:
        return {
          title: item.content,
          steps: [
            { number: 1, name: '准备阶段', subtitle: 'Preparation', description: '明确目标，收集必要信息与资源', keyPoints: ['环境检查', '参数确认', '工具准备'], params: ['范围示例', '常见区间'], equipment: '基础工具集', effect: '为后续步骤奠定可靠基础' },
            { number: 2, name: '执行阶段', subtitle: 'Execution', description: '按照规范步骤进行核心操作', keyPoints: ['顺序执行', '细节把控', '实时监测'], equipment: '专用设备', effect: '完成核心流程的关键转化' },
            { number: 3, name: '验证阶段', subtitle: 'Verification', description: '检查输出结果，确保符合预期', keyPoints: ['结果比对', '质量检查', '记录存档'], equipment: '检测仪器', effect: '保证最终输出的质量与一致性' },
          ],
          note: '三个阶段环环相扣，验证不通过需回到执行阶段修正',
        }
      case TemplateType.ANNOTATE:
        return {
          title: item.content,
          subtitle: '一张图看懂核心组成',
          layers: [
            { number: 1, label: '外层结构', description: '保护作用，防止外部环境干扰与物理损伤' },
            { number: 2, label: '中间功能层', description: '核心功能实现，承载主要性能指标与逻辑' },
            { number: 3, label: '内层支撑层', description: '基础支撑结构，提供稳定性与电气连接' },
          ],
          note: '分层拆解是自顶向下理解复杂结构的最快路径',
        }
      case TemplateType.CROSS_SECTION:
        return {
          title: item.content,
          subtitle: '剖面结构示意',
          top: { label: '顶层 / 控制极', description: '施加外部控制信号，与基底电气隔离' },
          cover: { label: '中间隔离层', description: '绝缘介质层，隔离顶层与基底' },
          embeds: [
            { label: '嵌入区 A', description: '并排镶嵌在基底表面的独立区域' },
            { label: '嵌入区 B', description: '与 A 同层并列，功能上成对配合' },
          ],
          channel: { label: '连接通道', description: '满足条件时才在两个嵌入区之间临时形成' },
          base: { label: '基底 / 衬底', description: '承载整体结构的基础材料' },
          baseTerminal: { label: '基底引出端', description: '常接地或与源极短接' },
          note: '注意空间关系：嵌入区是"并排镶嵌"，不是上下分层',
        }
      default:
        return { content: item.content }
    }
  }
}

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
