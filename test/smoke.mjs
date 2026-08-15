/**
 * 冒烟测试
 * 自动渲染全部 7 套模板 + 1 张 SVG 示意图 + 环境自检
 */

import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { mkdirSync, existsSync } from 'node:fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = join(__dirname, '..')
const outDir = join(rootDir, 'test-output', Date.now().toString())

// Windows 下 ESM 动态导入必须走 file:// URL
const importLocal = (absPath) => import(pathToFileURL(absPath).href)

// 与插件 PlaywrightRenderer 一致的浏览器解析顺序：环境变量 → 系统 Chrome/Edge → Playwright 自带
function findSystemBrowser() {
  if (process.env.DSH_ILLUSTRATED_CHROME_PATH && existsSync(process.env.DSH_ILLUSTRATED_CHROME_PATH)) {
    return process.env.DSH_ILLUSTRATED_CHROME_PATH
  }
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    `C:\\Users\\${process.env.USERNAME}\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe`,
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ]
  for (const p of candidates) { if (existsSync(p)) return p }
  return null
}

async function launchBrowser(chromium) {
  const sysBrowser = findSystemBrowser()
  return chromium.launch({
    headless: true,
    executablePath: sysBrowser || undefined,
    args: ['--no-sandbox'],
  })
}

async function main() {
  console.log('🧪 dsh-illustrated-teaching v2 冒烟测试\n')

  mkdirSync(outDir, { recursive: true })
  console.log(`📁 输出目录: ${outDir}\n`)

  // 1. 环境自检
  console.log('━'.repeat(50))
  console.log('1️⃣  环境自检')
  console.log('━'.repeat(50))

  const nodeVersion = process.version
  console.log(`   Node.js: ${nodeVersion}`)

  // 检测 Playwright
  let playwrightOk = false
  try {
    const { chromium } = await import('playwright')
    const browser = await launchBrowser(chromium)
    await browser.close()
    playwrightOk = true
    const usedBrowser = findSystemBrowser()
    console.log(`   ✅ Playwright 就绪（浏览器: ${usedBrowser || 'Playwright 自带 Chromium'}）`)
  } catch (e) {
    console.log(`   ❌ Playwright 不可用: ${e.message}`)
    console.log('   💡 运行: npx playwright install chromium')
  }

  // 检测中文字体
  const { detectChineseFonts } = await importLocal(join(rootDir, '.dsh-plugin', 'utils', 'font-check.js'))
  const fonts = await detectChineseFonts()
  console.log(`   📝 中文字体: ${fonts.join(', ')}`)

  // 检测网络
  let networkOk = false
  try {
    const ctrl = new AbortController()
    setTimeout(() => ctrl.abort(), 5000)
    await fetch('https://commons.wikimedia.org', { signal: ctrl.signal, method: 'HEAD' })
    networkOk = true
    console.log('   🌐 网络连接: 正常')
  } catch {
    console.log('   🌐 网络连接: 不可用（Wikimedia 搜索将降级为 SVG）')
  }

  // 2. 模板渲染测试
  console.log('\n' + '━'.repeat(50))
  console.log('2️⃣  模板渲染测试（7套 + SVG）')
  console.log('━'.repeat(50))

  const { getThemeCSS } = await importLocal(join(rootDir, '.dsh-plugin', 'theme', 'index.js'))
  const theme = 'xiaohongshu'
  const width = 1080

  const templates = [
    { name: 'mindmap', file: 'templates/mindmap.js', data: { topic: '冒烟测试-思维导图', branches: [{ label: '分支A', items: ['条目1', '条目2'] }, { label: '分支B', items: ['条目3'] }] } },
    { name: 'chain', file: 'templates/chain.js', data: { title: '冒烟测试-产业链', subtitle: '完整价值流', stages: [{ name: '上游', items: ['材料'] }, { name: '下游', items: ['应用'] }], summary: { steps: ['上游支撑', '下游应用'], result: '价值链闭环' }, footerNote: '底部贴士条' } },
    { name: 'grid-card', file: 'templates/grid-card.js', data: { title: '冒烟测试-网格卡', cards: [{ number: 1, title: '卡片1', caption: '说明' }, { number: 2, title: '卡片2', caption: '说明' }], note: '一句话总结这些要点' } },
    { name: 'compare', file: 'templates/compare.js', data: { title: '冒烟测试-对比', categories: [{ name: 'A类', items: ['特征1'], example: '典型案例甲' }, { name: 'B类', items: ['特征2'], example: '典型案例乙' }] } },
    { name: 'memory', file: 'templates/memory.js', data: { title: '冒烟测试-记忆', cards: [{ front: '概念', back: { definition: '定义', points: ['要点'] } }] } },
    { name: 'process', file: 'templates/process.js', data: { title: '冒烟测试-流程', steps: [{ number: 1, name: '步骤1', subtitle: 'Step One', description: '描述', keyPoints: ['要点'], params: ['4°C 低温', 'pH 7.4'], equipment: '设备A', effect: '作用说明' }], note: '底部贴士条' } },
    { name: 'annotate', file: 'templates/annotate.js', data: { title: '冒烟测试-拆解', subtitle: '一张图看懂核心组成', layers: [{ number: 1, label: '层1', description: '说明文字一' }, { number: 2, label: '层2', description: '说明文字二' }, { number: 3, label: '层3', description: '说明文字三' }, { number: 4, label: '层4', description: '说明文字四' }], note: '底部贴士条' } },
    { name: 'cross-section', file: 'templates/cross-section.js', data: { title: '冒烟测试-剖面', subtitle: '剖面结构示意', top: { label: '顶层 G', description: '控制极，施加外部信号' }, cover: { label: '隔离层', description: '绝缘介质，隔离顶层与基底' }, embeds: [{ label: '嵌入区 A', description: '并排镶嵌在基底表面' }, { label: '嵌入区 B', description: '与 A 同层并列成对' }], channel: { label: '连接通道', description: '满足条件时临时形成' }, base: { label: '基底', description: '承载整体结构的基础材料' }, baseTerminal: { label: '基底引出 B', description: '常接地' }, note: '嵌入区是并排镶嵌，不是上下分层' } },
  ]

  for (const t of templates) {
    try {
      const mod = await importLocal(join(rootDir, '.dsh-plugin', t.file))
      const renderFn = Object.values(mod).find((v) => typeof v === 'function')
      const ctx = { theme, width, title: t.data.title || 'Test', data: t.data }
      const html = renderFn(ctx)
      const outFile = join(outDir, `template-${t.name}.html`)
      const { writeFileSync } = await import('node:fs')
      writeFileSync(outFile, html, 'utf-8')

      if (playwrightOk) {
        const { chromium } = await import('playwright')
        const browser = await launchBrowser(chromium)
        const context = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 2 })
        const page = await context.newPage()
        await page.setContent(html, { waitUntil: 'networkidle' })
        await page.waitForTimeout(500)
        const box = await page.evaluate(() => ({ w: document.body.scrollWidth, h: document.body.scrollHeight }))
        const pngPath = join(outDir, `template-${t.name}.png`)
        await page.screenshot({ path: pngPath, clip: { x: 0, y: 0, width: box.w, height: box.h } })
        await browser.close()
        console.log(`   ✅ ${t.name} → ${pngPath}`)
      } else {
        console.log(`   ⚠️  ${t.name} → ${outFile} (Playwright 不可用，仅输出 HTML)`)
      }
    } catch (e) {
      console.log(`   ❌ ${t.name} 失败: ${e.message}`)
    }
  }

  // SVG 示意图测试
  try {
    const { HtmlEmbedRenderer } = await importLocal(join(rootDir, '.dsh-plugin', 'renderer', 'html-embed.js'))
    const renderer = new HtmlEmbedRenderer({ canvasWidth: 1080, deviceScaleFactor: 2 })
    const svgHtml = renderer.renderSvgDiagram({ index: 1, content: 'SVG示意图测试', caption: '测试', template: 'mindmap', position: '', form: 'svg_diagram' }, theme)
    const svgFile = join(outDir, 'svg-diagram.html')
    const { writeFileSync } = await import('node:fs')
    writeFileSync(svgFile, svgHtml, 'utf-8')
    console.log(`   ✅ svg_diagram → ${svgFile}`)
  } catch (e) {
    console.log(`   ❌ svg_diagram 失败: ${e.message}`)
  }

  // 3. 总结
  console.log('\n' + '━'.repeat(50))
  console.log('3️⃣  测试总结')
  console.log('━'.repeat(50))
  console.log(`   输出目录: ${outDir}`)
  console.log(`   Playwright: ${playwrightOk ? '✅ 可用' : '❌ 不可用'}`)
  console.log(`   网络: ${networkOk ? '✅ 正常' : '⚠️ 不可用'}`)
  console.log(`   中文字体: ${fonts.length > 0 ? '✅ ' + fonts[0] : '⚠️ 未检测到'}`)
  console.log('\n🎉 冒烟测试完成！')
}

main().catch(console.error)
