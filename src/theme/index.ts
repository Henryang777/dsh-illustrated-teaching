/**
 * 统一主题系统
 * 提供 CSS 变量定义，换主题只改一处
 */

import { ThemeStyle } from '../types.js'

export interface ThemePalette {
  // Canvas
  canvasBg: string
  canvasGradient: string
  // Cards
  cardBg: string
  cardBorder: string
  cardShadow: string
  // Text
  text: string
  textSecondary: string
  textInverse: string
  // Accent colors
  primary: string
  primaryLight: string
  secondary: string
  secondaryLight: string
  accent: string
  accentLight: string
  success: string
  warning: string
  danger: string
  // Background tints
  bg1: string
  bg2: string
  bg3: string
  bgNote: string
  // Stage/Category colors (for chain/compare)
  stage1: string
  stage2: string
  stage3: string
  stage4: string
  stage5: string
  stage6: string
  // Misc
  border: string
  arrow: string
  divider: string
  highlight: string
}

export function getThemePalette(theme: ThemeStyle): ThemePalette {
  if (theme === ThemeStyle.ACADEMIC) {
    return {
      canvasBg: '#FAFBFC',
      canvasGradient: 'linear-gradient(180deg, #FAFBFC 0%, #F0F4F8 100%)',
      cardBg: '#FFFFFF',
      cardBorder: '#E2E8F0',
      cardShadow: '0 4px 24px rgba(43, 87, 154, 0.08)',
      text: '#1E293B',
      textSecondary: '#64748B',
      textInverse: '#FFFFFF',
      primary: '#2B579A',
      primaryLight: '#E8F0FE',
      secondary: '#5B9BD5',
      secondaryLight: '#EBF5FB',
      accent: '#70AD47',
      accentLight: '#E8F5E9',
      success: '#70AD47',
      warning: '#F5A623',
      danger: '#E74C3C',
      bg1: '#F0F4F8',
      bg2: '#E8F0FE',
      bg3: '#EBF5FB',
      bgNote: '#F8FAFC',
      stage1: '#2B579A',
      stage2: '#5B9BD5',
      stage3: '#70AD47',
      stage4: '#9B59B6',
      stage5: '#E67E22',
      stage6: '#1ABC9C',
      border: '#E2E8F0',
      arrow: '#2B579A',
      divider: '#CBD5E1',
      highlight: '#FEF3C7',
    }
  }
  // 小红书风（默认）- 暖色、米色底、活泼
  return {
    canvasBg: '#FDF8F3',
    canvasGradient: 'linear-gradient(180deg, #FDF8F3 0%, #FFF5EB 100%)',
    cardBg: '#FFFFFF',
    cardBorder: '#F0E6D8',
    cardShadow: '0 6px 28px rgba(232, 116, 90, 0.10)',
    text: '#2D2A26',
    textSecondary: '#8C7E70',
    textInverse: '#FFFFFF',
    primary: '#E8745A',
    primaryLight: '#FFF0EB',
    secondary: '#5BA4CF',
    secondaryLight: '#E8F4FC',
    accent: '#F5C542',
    accentLight: '#FFF8E1',
    success: '#6FCF97',
    warning: '#F5A623',
    danger: '#EB5757',
    bg1: '#FFF5EB',
    bg2: '#FFF0EB',
    bg3: '#FEF9F3',
    bgNote: '#FFF8F0',
    stage1: '#E8745A',
    stage2: '#5BA4CF',
    stage3: '#F5C542',
    stage4: '#6FCF97',
    stage5: '#BB6BD9',
    stage6: '#56CCF2',
    border: '#F0E6D8',
    arrow: '#E8745A',
    divider: '#F0E6D8',
    highlight: '#FFF3CD',
  }
}

/** 获取统一的主题 CSS */
export function getThemeCSS(theme: ThemeStyle, width: number): string {
  const p = getThemePalette(theme)
  const fontStack = "'Noto Sans SC', 'Microsoft YaHei', 'PingFang SC', 'Hiragino Sans GB', sans-serif"

  return `
  <style>
    :root {
      --canvas-bg: ${p.canvasBg};
      --canvas-grad: ${p.canvasGradient};
      --card-bg: ${p.cardBg};
      --card-border: ${p.cardBorder};
      --card-shadow: ${p.cardShadow};
      --text: ${p.text};
      --text-sec: ${p.textSecondary};
      --text-inv: ${p.textInverse};
      --primary: ${p.primary};
      --primary-light: ${p.primaryLight};
      --secondary: ${p.secondary};
      --secondary-light: ${p.secondaryLight};
      --accent: ${p.accent};
      --accent-light: ${p.accentLight};
      --success: ${p.success};
      --warning: ${p.warning};
      --danger: ${p.danger};
      --bg1: ${p.bg1};
      --bg2: ${p.bg2};
      --bg3: ${p.bg3};
      --bg-note: ${p.bgNote};
      --stage1: ${p.stage1};
      --stage2: ${p.stage2};
      --stage3: ${p.stage3};
      --stage4: ${p.stage4};
      --stage5: ${p.stage5};
      --stage6: ${p.stage6};
      --border: ${p.border};
      --arrow: ${p.arrow};
      --divider: ${p.divider};
      --highlight: ${p.highlight};
      --marker: rgba(255, 222, 89, 0.62);
      --marker-text: #2D2A26;
      --tipbar-bg: #EAF6EA;
      --tipbar-border: #9FD3A8;
      --font: ${fontStack};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      margin: 0;
      padding: 0;
      background: var(--canvas-bg);
      font-family: var(--font);
      color: var(--text);
      width: ${width}px;
      overflow-x: hidden;
    }
    .dsh-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 20px;
      box-shadow: var(--card-shadow);
      padding: 28px;
      margin-bottom: 20px;
    }
    .dsh-title {
      font-size: 32px;
      font-weight: 800;
      color: var(--text);
      text-align: center;
      margin-bottom: 8px;
      letter-spacing: -0.5px;
    }
    .dsh-subtitle {
      font-size: 16px;
      color: var(--text-sec);
      text-align: center;
      margin-bottom: 28px;
    }
    .dsh-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      font-weight: 800;
      font-size: 18px;
      color: var(--text-inv);
      flex-shrink: 0;
    }
    .dsh-tag {
      display: inline-block;
      padding: 4px 14px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-inv);
    }
    .dsh-note {
      background: var(--bg-note);
      border-left: 4px solid var(--accent);
      padding: 14px 18px;
      border-radius: 0 12px 12px 0;
      font-size: 14px;
      color: var(--text-sec);
      line-height: 1.6;
    }
    .dsh-footer {
      text-align: center;
      font-size: 12px;
      color: var(--text-sec);
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px dashed var(--border);
    }

    /* ===== 参考图提炼的共享组件（小红书/学术风通用） ===== */
    /* 超大粗黑主标题（学参考图：标题永远是视觉锚点） */
    .dsh-bigtitle {
      font-size: 46px;
      font-weight: 900;
      color: var(--text);
      text-align: center;
      line-height: 1.25;
      letter-spacing: 1px;
      margin-bottom: 10px;
      word-break: break-all;
    }
    /* 荧光笔高亮（学参考图：黄色 marker 笔刷在小节标题下） */
    .dsh-marker {
      background: var(--marker);
      border-radius: 6px;
      padding: 1px 10px 3px;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
    }
    /* 荧光笔小节标题条 */
    .dsh-section-title {
      display: inline-block;
      font-size: 22px;
      font-weight: 800;
      color: var(--marker-text);
      background: var(--marker);
      border-radius: 8px;
      padding: 4px 16px 6px;
    }
    /* 彩色胶囊标签（学参考图：核心作用/为什么紧缺 小 pill） */
    .dsh-pill {
      display: inline-block;
      padding: 5px 16px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 700;
      color: #fff;
      line-height: 1.4;
    }
    /* 黄底黑字编号圆（小红书高辨识元素） */
    .dsh-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      background: var(--marker);
      color: var(--marker-text);
      font-weight: 900;
      font-size: 22px;
      flex-shrink: 0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.10);
    }
    /* 底部小贴士条（学参考图：浅绿圆角 + emoji） */
    .dsh-tipbar {
      background: var(--tipbar-bg);
      border: 1.5px solid var(--tipbar-border);
      border-radius: 14px;
      padding: 14px 20px;
      font-size: 15px;
      color: var(--text);
      line-height: 1.65;
    }
  </style>`
}
