/**
 * 演示案例：讲解“什么是 PN 结”
 * 展示 SVG 示意图 + 信息卡片的完整混排效果
 */

import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = join(__dirname, '..')

async function main() {
  console.log('📚 PN 结讲解演示\n')

  const { IllustratedTeachingService } = await import(pathToFileURL(join(rootDir, '.dsh-plugin', 'service.js')).href)

  const service = new IllustratedTeachingService({
    defaultTheme: 'xiaohongshu',
    exportDir: join(rootDir, 'test-output'),
    canvasWidth: 1080,
    deviceScaleFactor: 2,
    triggers: { keywords: [], intents: [], excludePatterns: [] },
    cacheDir: join(rootDir, '.cache'),
  })

  const result = await service.generateIllustratedExplanation(
    '什么是PN结？帮我理解半导体中PN结的原理、结构和应用'
  )

  console.log(`✅ 生成了 ${result.images.length} 张配图`)
  console.log(`📁 导出目录: ${result.exportDir}`)
  console.log('\n📄 图文混排预览（前500字符）:')
  console.log(result.body.slice(0, 500) + '...')

  await service.dispose()
}

main().catch(console.error)
