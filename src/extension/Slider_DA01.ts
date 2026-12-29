import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, themePalette } from './_utils'

export const Slider_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const p = themePalette(t, attrs.color)
    const fromAttr = (attrs.images || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const fromBody = (body || '')
      .replace(/\r\n?/g, '\n')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const m = l.match(/!\[[^\]]*\]\(([^)]+)\)/)
        return m ? m[1].trim() : l.startsWith('http') || l.startsWith('idb:') ? l : ''
      })
      .filter(Boolean)

    const imgs = (fromAttr.length ? fromAttr : fromBody).slice(0, 8)
    if (!imgs.length) return ''

    const height = Number(attrs.height)
    const width = Number(attrs.width)
    const ratioPx =
      height > 0 && width > 0
        ? Math.min(360, Math.max(160, Math.round((height / width) * 340)))
        : 220

    const slides = imgs
      .map(
        (src, idx) =>
          `<section style="display:inline-block;vertical-align:top;width:92%;margin-right:${idx < imgs.length - 1 ? '10px' : '0'};border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;background:#f8fafc"><img src="${esc(src)}" alt="slide-${idx + 1}" style="width:100%;height:${ratioPx}px;object-fit:cover;display:block"></section>`,
      )
      .join('')

    return `<section style="margin:22px 0"><section style="overflow-x:auto;-webkit-overflow-scrolling:touch;white-space:nowrap;padding:4px 0 8px">${slides}</section><p style="margin:4px 0 0;font-size:11.5px;color:#64748b;text-align:center"><span style="color:${p.accent};font-weight:700">${leaf('← 左右滑动查看全部 ' + imgs.length + ' 张 →')}</span></p></section>`
  },
}
