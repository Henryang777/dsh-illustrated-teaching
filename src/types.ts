// dsh-illustrated-teaching v2 核心类型定义
// 所有类型领域无关，适用于任何学科

/** 图片形式枚举 */
export enum ImageForm {
  SVG_DIAGRAM = 'svg_diagram',
  REAL_IMAGE = 'real_image',
  INFO_CARD = 'info_card',
  COMIC = 'comic',
}

/** 模板类型枚举（7套） */
export enum TemplateType {
  MINDMAP = 'mindmap',
  CHAIN = 'chain',
  GRID_CARD = 'grid_card',
  COMPARE = 'compare',
  MEMORY = 'memory',
  PROCESS = 'process',
  ANNOTATE = 'annotate',
  CROSS_SECTION = 'cross_section',
}

/** 主题风格 */
export enum ThemeStyle {
  XIAOHONGSHU = 'xiaohongshu',
  ACADEMIC = 'academic',
}

/** 单张配图计划 */
export interface IllustrationPlanItem {
  index: number;
  position: string;
  form: ImageForm;
  content: string;
  template: TemplateType;
  caption: string;
  /** 模型直接提供的模板结构化数据（提供时跳过占位数据） */
  data?: Record<string, unknown>;
}

/** 完整配图计划 */
export interface IllustrationPlan {
  topic: string;
  items: IllustrationPlanItem[];
  style: ThemeStyle;
}

/** 渲染后的图片 */
export interface RenderedImage {
  index: number;
  format: 'png' | 'svg' | 'jpeg';
  data: string | Buffer;
  caption: string;
  template: TemplateType;
  attribution?: {
    source: string;
    license: string;
    url: string;
  };
}

/** 真实图片搜索结果 */
export interface ImageSearchResult {
  title: string;
  sourceUrl: string;
  downloadUrl: string;
  license: string;
  author?: string;
}

/** 图解讲解结果 */
export interface IllustratedResult {
  body: string;
  images: RenderedImage[];
  exportDir: string;
}

/** 质量自检报告 */
export interface CheckReport {
  passed: boolean;
  checks: {
    factConsistency: boolean;
    textOverflow: boolean;
    noGarbledText: boolean;
    imagesLoaded: boolean;
    attributionPresent: boolean;
    styleUniform: boolean;
    captionCorrect: boolean;
  };
  failures: string[];
}

/** 模板渲染上下文 */
export interface TemplateContext {
  theme: ThemeStyle;
  width: number;
  title: string;
  data: Record<string, unknown>;
}

/** 渲染器接口 */
export interface IRenderer {
  renderHtml(html: string, options?: RenderOptions): Promise<Buffer>;
  renderSvg(svg: string, options?: RenderOptions): Promise<Buffer>;
  checkAvailability(): Promise<AvailabilityReport>;
  close?(): Promise<void>;
}

/** 渲染选项 */
export interface RenderOptions {
  width?: number;
  height?: number;
  deviceScaleFactor?: number;
  type?: 'png' | 'jpeg';
}

/** 可用性报告 */
export interface AvailabilityReport {
  available: boolean;
  renderer: string;
  message: string;
  details?: Record<string, unknown>;
}

/** 搜索接口 */
export interface ImageSearcher {
  search(query: string, limit?: number): Promise<ImageSearchResult[]>;
  download(url: string, cacheDir: string): Promise<string>;
}

/** 生图API接口 */
export interface GenImageProvider {
  generate(prompt: string, options?: Record<string, unknown>): Promise<Buffer>;
  checkConfig(): boolean;
}

/** 触发条件配置 */
export interface TriggerConfig {
  keywords: string[];
  intents: string[];
  excludePatterns: string[];
}

/** 插件配置 */
export interface PluginConfig {
  defaultTheme: ThemeStyle;
  exportDir: string;
  canvasWidth: number;
  deviceScaleFactor: number;
  triggers: TriggerConfig;
  genImageApi?: {
    provider: string;
    apiKey: string;
    baseUrl?: string;
  };
  cacheDir: string;
}

/** 默认配置 */
export const DEFAULT_CONFIG: PluginConfig = {
  defaultTheme: ThemeStyle.XIAOHONGSHU,
  exportDir: '~/dsh-illustrated-output',
  canvasWidth: 1080,
  deviceScaleFactor: 2,
  triggers: {
    keywords: [
      '什么是',
      '帮我理解',
      '讲解',
      '科普',
      '教程',
      '一文看懂',
      '一张图看懂',
      '如何理解',
      '介绍一下',
    ],
    intents: ['教育', '讲解', '知识传递', '科普'],
    excludePatterns: [
      '^\\d+\\+\\d+',
      '今天几号',
      '^(你好|谢谢|再见)',
    ],
  },
  cacheDir: '~/.cache/dsh-illustrated-teaching',
};
