/**
 * dsh-illustrated-teaching v2 插件入口
 * Cordis 插件：name + inject + apply 标准模式
 * 针对 dsh 0.1.0-rc.6 开发
 */

import { join, resolve, basename } from 'node:path'
import { homedir } from 'node:os'
import { mkdirSync, existsSync, readFileSync } from 'node:fs'
import type { Context, Session } from 'cordis'
import type { PluginConfig } from './types.js'
import { DEFAULT_CONFIG } from './types.js'
import { IllustratedTeachingService } from './service.js'

export const name = 'illustrated-teaching'
export const inject = ['webServer', 'sessions'] as const

export interface Config extends PluginConfig {}

// 注意：不要导出 koishi 风格的 Config 对象——cordis 0.1.0-rc.6 的
// resolveConfig 要求 Config 必须是带 .validate 的 schemastery Schema，
// 普通对象会导致启动崩溃。配置合并由 apply 内的 DEFAULT_CONFIG 兜底。

export function apply(ctx: Context, config?: Config) {
  const userConfig = config || ({} as Partial<PluginConfig>)
  const mergedConfig: PluginConfig = {
    ...DEFAULT_CONFIG,
    ...userConfig,
    triggers: {
      ...DEFAULT_CONFIG.triggers,
      ...(userConfig.triggers || {}),
    },
  }

  const exportDir = mergedConfig.exportDir.startsWith('~/')
    ? join(homedir(), mergedConfig.exportDir.slice(2))
    : resolve(mergedConfig.exportDir)

  const cacheDir = mergedConfig.cacheDir.startsWith('~/')
    ? join(homedir(), mergedConfig.cacheDir.slice(2))
    : resolve(mergedConfig.cacheDir)

  mkdirSync(exportDir, { recursive: true })
  mkdirSync(cacheDir, { recursive: true })

  const service = new IllustratedTeachingService({
    ...mergedConfig,
    exportDir,
    cacheDir,
  })

  // cordis 要求先 provide 声明服务，再 set 赋值
  ctx.provide('illustratedTeaching')
  ctx.set('illustratedTeaching', service)

  ctx.on('session', async (session: Session) => {
    const content = (session as any).content || ''
    if (!service.shouldTrigger(content)) return
    ;(session as any).illustrationRequested = true
    ;(session as any).illustrationConfig = mergedConfig
  })

  // dsh 的 webServer 不是 Express：用 register({kind, path, handler}) 注册，
  // req/res 是 Node 原生对象（req 可读流、res.writeHead/end）。
  const json = (res: any, status: number, body: unknown, extra: Record<string, string> = {}) => {
    res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', ...extra })
    res.end(JSON.stringify(body))
  }
  const readBody = async (req: any, limit = 1024 * 1024): Promise<string | null> => {
    let data = ''
    for await (const chunk of req) {
      data += chunk
      if (data.length > limit) return null
    }
    return data
  }

  const webServer = typeof (ctx as any).get === 'function' ? (ctx as any).get('webServer') : (ctx as any).webServer
  webServer?.register({
    kind: 'exact',
    path: '/illustrated-teaching/generate',
    handler: async (req: any, res: any) => {
      try {
        if (req.method !== 'POST') {
          json(res, 405, { success: false, error: 'method not allowed; use POST' }, { allow: 'POST' })
          return
        }
        const raw = await readBody(req)
        if (raw === null) { json(res, 413, { success: false, error: 'request body too large' }); return }
        let body: any
        try { body = JSON.parse(raw || '{}') } catch { json(res, 400, { success: false, error: 'invalid JSON body' }); return }
        const result = await service.generateIllustratedExplanation(body.content, body.style, body.items)
        // Buffer 转 base64，保证 JSON 可序列化
        const safeImages = result.images.map((img) => ({
          ...img,
          data: Buffer.isBuffer(img.data) ? `data:image/${img.format};base64,${img.data.toString('base64')}` : img.data,
        }))
        // 画廊页：导出自包含 gallery.html，同时通过 /view 路由在线访问
        const exportId = basename(result.exportDir)
        const host = (req.headers && req.headers.host) || '127.0.0.1:3080'
        const galleryUrl = `http://${host}/illustrated-teaching/view?id=${exportId}`
        json(res, 200, {
          success: true,
          data: {
            ...result,
            images: safeImages,
            galleryUrl,
            galleryFile: join(result.exportDir, 'gallery.html'),
          },
        })
      } catch (err) {
        json(res, 500, { success: false, error: err instanceof Error ? err.message : String(err) })
      }
    },
  })

  webServer?.register({
    kind: 'exact',
    path: '/illustrated-teaching/view',
    handler: async (req: any, res: any) => {
      // webServer 按 pathname 匹配，query 需自行解析
      let id = ''
      try {
        id = new URL(req.url || '/', 'http://localhost').searchParams.get('id') || ''
      } catch { id = '' }
      // 只允许时间戳目录名，防止路径穿越
      if (!/^\d{6,}$/.test(id)) {
        res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' })
        res.end('invalid id')
        return
      }
      const file = join(exportDir, id, 'gallery.html')
      if (!existsSync(file)) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
        res.end('gallery not found（该次生成可能已被清理）')
        return
      }
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      res.end(readFileSync(file))
    },
  })

  webServer?.register({
    kind: 'exact',
    path: '/illustrated-teaching/health',
    handler: async (req: any, res: any) => {
      if (req.method !== 'GET') {
        json(res, 405, { error: 'method not allowed; use GET' }, { allow: 'GET' })
        return
      }
      const report = await service.healthCheck()
      json(res, 200, report)
    },
  })

  ctx.on('dispose', async () => {
    await service.dispose()
  })
}

declare module 'cordis' {
  interface Context {
    illustratedTeaching: IllustratedTeachingService
  }
}
