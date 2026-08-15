/**
 * 中文字体检测
 */

import { join } from 'node:path'

export async function detectChineseFonts(): Promise<string[]> {
  const { execSync } = await import('node:child_process')
  const fonts: string[] = []

  const check = (cmd: string) => {
    try {
      execSync(cmd, { stdio: 'pipe', encoding: 'utf-8' })
      return true
    } catch { return false }
  }

  if (process.platform === 'win32') {
    // Windows 没有 fc-list（fontconfig），改为直接检查字体文件/注册表
    const { existsSync } = await import('node:fs')
    const windir = process.env.WINDIR || 'C:\\Windows'
    const fontFiles: Array<[string, string[]]> = [
      ['Microsoft YaHei', ['msyh.ttc', 'msyh.ttf']],
      ['SimSun', ['simsun.ttc']],
      ['SimHei', ['simhei.ttf']],
      ['Noto Sans SC', ['NotoSansSC-Regular.otf']],
      ['KaiTi', ['simkai.ttf']],
    ]
    const fontsDir = join(windir, 'Fonts')
    for (const [name, files] of fontFiles) {
      if (files.some((f) => existsSync(join(fontsDir, f)))) fonts.push(name)
    }
    // 用户目录安装的字体（如 Noto Sans SC 常装在这里）
    try {
      const userFonts = join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Windows', 'Fonts')
      const { readdirSync } = await import('node:fs')
      const installed = readdirSync(userFonts).join(' ').toLowerCase()
      if (installed.includes('noto') && installed.includes('sc') && !fonts.includes('Noto Sans SC')) {
        fonts.push('Noto Sans SC')
      }
    } catch { /* ignore */ }
  } else if (process.platform === 'darwin') {
    if (check('fc-list : family | grep -i "pingfang"')) fonts.push('PingFang SC')
    if (check('fc-list : family | grep -i "heiti"')) fonts.push('Heiti SC')
  } else {
    if (check('fc-list : family | grep -i "noto sans cjk"')) fonts.push('Noto Sans CJK')
    if (check('fc-list : family | grep -i "wenquanyi"')) fonts.push('WenQuanYi')
  }

  // 通用fallback检查
  const generic = ['Noto Sans SC', 'Source Han Sans', 'Microsoft YaHei', 'PingFang SC', 'Hiragino Sans GB']
  for (const f of generic) {
    try {
      execSync(`fc-list : family="${f}"`, { stdio: 'pipe' })
      if (!fonts.includes(f)) fonts.push(f)
    } catch { /* ignore */ }
  }

  return fonts.length > 0 ? fonts : ['未检测到专用中文字体，将使用系统默认字体']
}
