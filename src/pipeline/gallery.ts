/**
 * 画廊页生成器
 * 把一次生成的所有图解打包成一个自包含 HTML 页面（图片 base64 内联），
 * 既可以通过 /illustrated-teaching/view?id=... 在浏览器打开，
 * 也可以直接双击导出目录里的 gallery.html 离线查看。
 */

import type { RenderedImage, IllustrationPlan } from '../types.js'

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** 把渲染结果转成 <img> 可用的 src；极端降级（HTML 字符串）走 iframe srcdoc */
function imageMarkup(img: RenderedImage): string {
  const data = img.data
  if (Buffer.isBuffer(data)) {
    const mime = img.format === 'svg' ? 'image/svg+xml' : `image/${img.format}`
    return `<img src="data:${mime};base64,${data.toString('base64')}" alt="${esc(img.caption)}">`
  }
  if (typeof data === 'string' && data.startsWith('data:')) {
    return `<img src="${data}" alt="${esc(img.caption)}">`
  }
  // 字符串 HTML / SVG：用 iframe 隔离，保证页面结构不被破坏
  const doc = typeof data === 'string' ? data : String(data)
  return `<iframe class="frame" srcdoc="${esc(doc)}" scrolling="no" onload="this.style.height=this.contentDocument.body.scrollHeight+'px'"></iframe>`
}

export function buildGalleryHtml(
  images: RenderedImage[],
  plan: IllustrationPlan,
  exportDir: string
): string {
  const date = new Date().toLocaleString('zh-CN', { hour12: false })
  const cards = images
    .map((img) => {
      const attr = img.attribution
        ? `<p class="attr">来源：${esc(img.attribution.source)} · ${esc(img.attribution.license)} · <a href="${esc(img.attribution.url)}">原图链接</a></p>`
        : ''
      return `
    <section class="card">
      <div class="pic">${imageMarkup(img)}</div>
      <p class="cap"><span class="num">${img.index}</span>${esc(img.caption)}</p>
      ${attr}
    </section>`
    })
    .join('\n')

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(plan.topic)} · 图解</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 48px 16px 96px;
    background: #FFF6EA;
    font-family: "Microsoft YaHei", "PingFang SC", "Source Han Sans SC", sans-serif;
    color: #2B2B2B;
  }
  .wrap { max-width: 1120px; margin: 0 auto; }
  h1 { font-size: 46px; font-weight: 900; text-align: center; margin: 0 0 10px; letter-spacing: 1px; }
  .sub { text-align: center; color: #A3937C; font-size: 16px; margin: 0 0 8px; }
  .sub .tag {
    display: inline-block; background: rgba(255, 222, 89, .62); border-radius: 8px;
    padding: 1px 10px; font-weight: 700; color: #2B2B2B;
  }
  .card {
    background: #FFFFFF; border-radius: 26px;
    box-shadow: 0 10px 34px rgba(180, 140, 60, .14);
    padding: 20px; margin: 38px 0;
  }
  .pic img { width: 100%; display: block; border-radius: 16px; }
  .pic .frame { width: 100%; border: 0; display: block; }
  .cap { margin: 16px 4px 0; font-size: 19px; color: #5C5344; line-height: 1.6; }
  .num {
    display: inline-block; min-width: 30px; text-align: center;
    background: #FFE08A; color: #2B2B2B; border-radius: 999px;
    font-weight: 800; padding: 2px 10px; margin-right: 10px;
  }
  .attr { margin: 6px 4px 0; font-size: 13px; color: #B7AB94; }
  .attr a { color: #B7AB94; }
  .footer {
    text-align: center; color: #B7AB94; font-size: 14px; margin-top: 56px; line-height: 1.9;
  }
  .footer code { background: #F3E9D7; border-radius: 6px; padding: 2px 8px; }
  @media (max-width: 720px) {
    h1 { font-size: 32px; }
    .card { padding: 12px; margin: 24px 0; }
  }
</style>
</head>
<body>
  <div class="wrap">
    <h1>🎨 ${esc(plan.topic)}</h1>
    <p class="sub">共 <span class="tag">${images.length} 张图解</span> · ${esc(date)} · illustrated-teaching 生成</p>
    ${cards}
    <p class="footer">导出目录：<code>${esc(exportDir)}</code><br>本页面为自包含文件，可直接保存或分享</p>
  </div>
</body>
</html>
`
}
