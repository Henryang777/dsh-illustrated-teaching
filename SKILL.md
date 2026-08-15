---
name: illustrated-teaching
description: 图解知识讲解（生成精美图片画廊）。当用户请求讲解、科普、教程、图解、配图类内容（“什么是”“帮我理解”“讲解”“科普”“教程”“一文看懂”“图解”“配图”“画几张图”等）时使用。自动生成 3-6 张精美配图卡片（思维导图/产业链/网格卡/对比卡/记忆卡/流程步骤/分层拆解/剖面结构 8 套模板），输出可点击的画廊页链接。严禁用 mermaid/ASCII/表格代替本插件的图片输出。
---

# SKILL.md —— 图解知识讲解插件 v2 技能定义

## 模型实操指引（最高优先级）

> **硬性规则（违反即失败）**
> 1. 用户要图解/配图/讲解时，**禁止**用 mermaid、ASCII 图、Markdown 表格、纯文字流程图来代替——那些不是本插件的产物。你必须调用下面的 HTTP API，让插件渲染成精美图片。
> 2. 调用成功后，**必须**把返回的 `galleryUrl` 作为 Markdown 链接写进回复（用户点击后在浏览器打开画廊页），不许只说“已生成”。
> 3. 数据必须是你提炼的真实知识，不许留占位文字。

插件服务运行在本地 `http://127.0.0.1:3080`。

### 调用方式（Windows 可靠版）

**不要**在命令行里内联 JSON（引号转义极易出错）。正确做法：

1. 把请求体写入临时文件，例如 `%TEMP%\dsh-it-payload.json`（UTF-8）：
```json
{"content": "主题", "style": "xiaohongshu", "items": [...]}
```
2. 用 `--data-binary @文件` 发送：
```bash
curl -s -X POST http://127.0.0.1:3080/illustrated-teaching/generate -H "Content-Type: application/json" --data-binary @"%TEMP%\dsh-it-payload.json" -o "%TEMP%\dsh-it-resp.json"
```
3. 从响应里读取 `data.galleryUrl`。

健康检查（可选）：`curl -s http://127.0.0.1:3080/illustrated-teaching/health`

### 科学严谨性铁律（结构类图解必守）

1. **空间关系必须真实**：并排镶嵌 ≠ 上下分层。物理器件结构（MOS 管、PN 结、三极管、电容、电池……）一律用 `cross_section`；`annotate` 只用于真正的分层堆叠。把并排结构画成分层是最严重的误导
2. **关键部件不缺项**：画图前先列出该结构的全部标准组成部分（例：MOS 管是四端器件 G/S/D/B，一个不能少；少了必须说明为什么省略）
3. **动态机制显式表达**：“满足条件才形成”的东西（导电沟道、耗尽层变化……）用 `channel` 虚线桥表达，描述里写清因果（谁触发、连接谁、临时还是永久），不许画成“本来就存在的一层”
4. **误导主动声明**：`cross_section` 自带“简化示意”角标；你认为仍可能误解的点，写进 `note` 贴士条主动说明
5. **生成后自查**：假设读者完全零基础，问“这张图第一眼会不会让他形成错误印象”——会，就改掉

### 分领域内容规范（数据质量决定图的档次）

**工艺/实验类**（化工、生物、材料、食品……）用 `process`：
- 每步必须带 `params`：温度/pH/时间/收率等关键参数，**用有据可查的常见范围**（如“收率 70-85%”），不许编造精确值
- `equipment` 写真实设备名（如“ÄKTA 层析系统”），`effect` 写这一步的因果作用
- `note` 写全程最关键的质控点或安全点

**硬件/装置结构类**（电脑主机、发动机、机床……）：
- 模块化组装用 `annotate`（爆炸拆解是公认表达，按真实大致方位排序），每个部件的功能描述必须一句话说对
- 搭配/兼容性的坑写进 `note`（如电源功率余量、接口代际兼容）

**学习路径/框架类**（任何学科的“怎么学”）：
- 路径顺序用 `chain`：阶段有先后，每阶段 `note` 写“到什么程度算过关”
- 知识框架用 `mindmap`：分支 = 模块，条目 = 具体知识点
- 不许把有先后的路径画成无方向的并列关系

**概念/原理类**：
- 术语第一次出现就在 `caption`/`description` 里用白话解释
- 数值、比例只写有依据的范围；拿不准就不写数字，写“通常/大多数情况下”

### 本科学习场景规范（默认读者是大一~大四零基础）

1. **每个术语都配白话**：首次出现的专业词，紧跟一句人话解释（“耗散结构”→“靠不断交换能量维持的有序状态”）
2. **每个分类都给典型例子**：用 `compare` 时填 `example`；例子选最有名、最好记的（“例：高通、联发科”）
3. **每条链都给总结公式**：用 `chain` 时填 `summary`，把整条链浓缩成“A → B → C = 一句话结论”，方便考前速记
4. **每套图至少一个“考试重点”**：把最容易考/最容易混的点写进某张图的 `note` 贴士条
5. **类比优先**：能用生活类比就用（“内存 = CPU 的临时工作台”），写在 `caption`/`description` 里
6. **深度封顶**：点到本科理解所需为止，不堆研究生级细节；但出现的每个事实必须是对的

### items[] 规划（结构化模式，强烈推荐）

**工作方式**：先规划 3-6 张图，为每张选择合适的模板并**填入真实知识数据**，然后一次性 POST。`items[]` 每项字段：

| 字段 | 说明 |
|------|------|
| `form` | 固定填 `info_card` 即可（信息卡片） |
| `template` | 8 选 1：`mindmap` 思维导图 / `chain` 产业链 / `grid_card` 网格卡 / `compare` 对比 / `memory` 记忆卡 / `process` 流程步骤 / `annotate` 分层拆解 / `cross_section` 剖面结构 |
| `content` | 这张图的主题（卡片大标题） |
| `caption` | 一句话图注 |
| `data` | 模板的结构化数据（见下） |

**各模板 data 字段速查**（都支持 `title` 大标题、`note` 底部贴士条）：
- `mindmap`：`{topic, branches: [{label, items: []}]}`（2-5 个分支最佳）
- `chain`：`{title, subtitle?, stages: [{name, items: [], note?}], summary?: {steps: [], result}, footerNote?}`（3 阶段最佳；`summary` 是底部总结公式条 A→B=结论）
- `grid_card`：`{title, subtitle?, cards: [{number, title, caption, icon?}], note?}`（4-8 张卡，icon 用 emoji）
- `compare`：`{title, subtitle?, categories: [{name, items: [], icon?, example?}]}`（2-3 栏；`example` 渲染为栏底“例：典型例子”行，分类科普必备）
- `memory`：`{title, cards: [{front, back: {definition, points: []}}]}`
- `process`：`{title, steps: [{number, name, subtitle?, description, keyPoints: [], params?, equipment?, effect?}], note?}`（subtitle 可填英文别名；`params` 填关键工艺参数如温度/pH/收率，**用常见范围**）
- `annotate`：`{title, subtitle?, layers: [{number, label, description}], note?}`（3-6 层，左右自动交错标注；**只用于真正的上下分层堆叠**，如协议栈/包装/地质层）
- `cross_section`：`{title, subtitle?, top?, cover?, embeds: [{label, description}], channel?, base, baseTerminal?, note?, disclaimer?}`（**物理器件剖面专用**：基底 + 表面并排镶嵌的独立区块 + 覆盖层 + 顶层 + 临时通道虚线；自动带“简化示意”角标）

**完整示例**（一张网格卡）：
```json
{"content": "PN结", "items": [{"form": "info_card", "template": "grid_card", "content": "PN结核心要点", "caption": "PN结知识点速览", "data": {"title": "PN结核心要点", "cards": [{"number": 1, "title": "形成原理", "caption": "P型N型接触面载流子扩散与漂移平衡", "icon": "⚡"}, {"number": 2, "title": "单向导电性", "caption": "正向偏置导通、反向偏置截止", "icon": "➡️"}, {"number": 3, "title": "耗尽层", "caption": "交界处的空间电荷区，内建电场所在", "icon": "🧱"}, {"number": 4, "title": "典型应用", "caption": "二极管、三极管、太阳能电池的基础", "icon": "🔋"}], "note": "PN结是半导体器件的最基本单元"}}]}
```

**完整示例 2**（MOS 管剖面，`cross_section`——注意 S/D 并排镶嵌、沟道动态形成、四端齐全）：
```json
{"content": "MOS管", "items": [{"form": "info_card", "template": "cross_section", "content": "MOS管结构剖面", "caption": "一张图看懂 G/S/D/B 四端与导电沟道", "data": {"title": "MOS管结构剖面", "subtitle": "MOS Cross-Section", "top": {"label": "栅极 G", "description": "金属/多晶硅，施加控制电压"}, "cover": {"label": "氧化层 SiO₂", "description": "绝缘层，栅极与衬底电气隔离"}, "embeds": [{"label": "源极 S", "description": "N+ 区，并排镶嵌在衬底表面"}, {"label": "漏极 D", "description": "N+ 区，与源极并列为独立区域"}], "channel": {"label": "导电沟道", "description": "栅压超阈值后形成的电子桥，临时连接S与D"}, "base": {"label": "P 型衬底", "description": "基础材料，表面可反型成N沟道"}, "baseTerminal": {"label": "衬底引出 B", "description": "第四端，常接地或与S短接"}, "note": "S/D 是并排镶嵌的两个独立区域，不是一整层；沟道是加栅压后临时形成的"}}]}
```

### 响应与回复格式

返回 JSON 的关键字段：
- `data.galleryUrl`：**画廊页链接（最重要）**，浏览器打开可看全部图解
- `data.galleryFile`：画廊页的本地文件路径（双击可离线打开，自包含）
- `data.exportDir`：PNG + captions.txt + manifest.json 导出目录
- `data.images[]`：base64 图片 + 图注

**你回复用户时必须这样做**：
1. 先用你自己的知识正常讲解内容（概念→原理→例子），讲解里不要画 mermaid/ASCII 图
2. 调用 API 生成配图（数据是你提炼的真实知识）
3. 回复结尾放上画廊链接和图注清单，格式：

```
图解已生成 👇
[🎨 点击打开「XX」图解画廊](data.galleryUrl 的值)

1. 图注一
2. 图注二
...
（离线可看：galleryFile 路径）
```

## 触发条件

### 自动触发（推荐）

Agent 检测到以下模式时自动进入图解模式：

**关键词匹配**（优先级：高）
- `什么是.*`
- `帮我理解.*`
- `讲解.*`
- `科普.*`
- `教程.*`
- `一文看懂.*`
- `一张图看懂.*`
- `如何理解.*`
- `介绍一下.*`

**语义意图**（优先级：中）
- 教育 / 讲解 / 知识传递 / 科普

### 排除模式（不触发）

- 纯问答：`今天几号`、`1+1=？`
- 闲聊：`你好`、`谢谢`、`再见`
- 代码请求：`写个快排`、`帮我 debug`

## 执行流程

```
[用户请求]
    │
    ▼
[触发判断] ──否──→ [正常回复]
    │是
    ▼
[Step 1] 内容分析
  - 提取主题、核心概念
  - 识别内容类型：概念/流程/对比/结构
    │
    ▼
[Step 2] 配图规划
  - 输出配图计划（3-6张）
  - 每张指定：位置、形式、模板、图注
    │
    ▼
[Step 3] 逐张生成（按决策矩阵）
  ┌────────────────────────────────────────┐
  │ 优先级1: SVG精确手绘示意图              │
  │   → 抽象结构/原理/电路/分子式           │
  │   → DeepSeek 编写带中文标注的 SVG       │
  ├────────────────────────────────────────┤
  │ 优先级2: 真实图片嵌入                   │
  │   → Wikimedia Commons → Wikipedia       │
  │   → 下载转 base64 内联                  │
  ├────────────────────────────────────────┤
  │ 优先级3: 排版类信息卡片                 │
  │   → 套用 7 套 HTML 模板（v2 精美版）    │
  │   → Playwright 截图输出 PNG             │
  ├────────────────────────────────────────┤
  │ 优先级4: 漫画/卡通插画（可选）          │
  │   → 外部生图 API / SVG 降级             │
  └────────────────────────────────────────┘
    │
    ▼
[Step 4] 图文混排
  - 图片插入正文相应位置
  - 每张配一句话图注
  - HTML 卡片嵌入对话流
    │
    ▼
[Step 5] 导出保存
  - 保存到 ~/dsh-illustrated-output/{timestamp}/
  - 含 manifest.json + captions.txt
    │
    ▼
[Step 6] 质量自检
  ✓ 事实一致性
  ✓ 文字无溢出/截断/乱码
  ✓ 真实图片加载成功+来源署名
  ✓ 主题风格统一
  ✓ 图注对应正确
```

## 决策矩阵

### 铁律

1. **科学结构图禁止 AI 生图**（必出错）
   - 涉及：PN结、能带、电路、分子式、力学分析等
   - 只走 SVG 精确手绘 或 真实图片

2. **一次回答的多张图共用同一主题**
   - 风格统一（配色、字体、圆角、阴影）

3. **所有真实图片必须带来源署名**
   - Wikimedia Commons / Wikipedia

### 形式选择流程

```
内容特征分析
    │
    ├─ 物理器件结构/剖面 ──→ cross_section 剖面图（P3）
    │   （MOS/PN结/三极管/电容/电池等，并排镶嵌关系）
    │
    ├─ 抽象结构/原理/公式 ──→ SVG 示意图（P1）
    │
    ├─ 真正的分层堆叠 ──────→ annotate 分层拆解（P3）
    │   （协议栈/包装结构/地质分层等）
    │
    ├─ 实物/产品/设备 ──────→ 真实图片（P2）
    │   └─ 搜索不到 ────────→ 降级 SVG（P1）
    │
    ├─ 流程/分类/对比 ──────→ 信息卡片（P3）
    │
    └─ 拟人化/场景化 ───────→ 漫画插画（P4）
        └─ 未配置 API ──────→ 降级 SVG 扁平插画
```

## 8 套模板速查（v2）

| 模板 | 适用场景 | 视觉特点 |
|------|----------|----------|
| T1 思维导图 | 知识框架、概念关联 | 中心圆+贝塞尔曲线+彩色分支卡片 |
| T2 产业链 | 上下游、阶段流 | 箭头连接+编号圆点+阶段注释 |
| T3 网格卡片 | 多知识点并列 | 2列网格+编号+图标+阴影卡片 |
| T4 对比卡片 | A vs B、分类对比 | VS分栏+彩色标签+勾选标记 |
| T5 记忆卡片 | 复习、概念背诵 | 正面彩色+背面定义+要点列表 |
| T6 流程步骤 | 工艺步骤、操作指南 | 时间线+编号圆点+标签云 |
| T7 分层拆解 | **真正的分层堆叠**（协议栈/包装/地质层） | 分层3D偏移+引线+编号 |
| T8 剖面结构 | **物理器件结构**（MOS/PN结/三极管，并排镶嵌关系） | 基底+镶嵌区块+覆盖层+沟道虚线+四端齐全+简化角标 |

## 主题系统

```
theme/
└── index.ts          # 统一 CSS 变量定义
    ├── 小红书风（默认）: 暖色、米色底、活泼
    └── 学术风: 蓝色系、白底、严谨
```

换主题只改 `defaultTheme` 配置，所有模板自动跟随。

## 配置参考

```yaml
plugins:
  illustrated-teaching:
    defaultTheme: xiaohongshu
    exportDir: ~/dsh-illustrated-output
    canvasWidth: 1080
    deviceScaleFactor: 2
    triggers:
      keywords: [什么是, 帮我理解, 讲解, 科普, 教程]
      excludePatterns: ['^\d+\+\d+', 今天几号, '^(你好|谢谢|再见)']
```

## 故障排查

| 现象 | 可能原因 | 解决 |
|------|----------|------|
| Playwright 截图失败 | Chromium 未下载 | `npx playwright install chromium` |
| 中文显示方块 | 中文字体缺失 | 安装思源黑体或确认系统字体 |
| Wikimedia 搜索无结果 | 网络不通 | 检查外网访问，或降级为 SVG |
| 图片导出失败 | 目录权限 | 检查 exportDir 可写权限 |

## 版本兼容性

**本插件针对 dsh 0.1.0-rc.6 开发。**

升级 dsh 前需验证：
1. Cordis 插件 API 是否有破坏性变更
2. `webServer` / `sessions` 注入是否可用
3. HTML 卡片渲染模式是否变更
