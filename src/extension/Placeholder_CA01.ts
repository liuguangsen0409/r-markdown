import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, themePalette } from './_utils'

export const Placeholder_CA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const type = (attrs.type || 'image').trim().toLowerCase()
    const title = (attrs.title || '待补素材').trim()
    const desc = (attrs.desc || body || '').trim()
    const p = themePalette(t, attrs.color)

    const icons: Record<string, string> = {
      image: '🖼️',
      video: '🎬',
      chart: '📊',
      file: '📎',
    }
    const labels: Record<string, string> = {
      image: 'IMAGE',
      video: 'VIDEO',
      chart: 'CHART',
      file: 'FILE',
    }

    const icon = icons[type] || '🖼️'
    const tag = labels[type] || 'MEDIA'

    return `<section style="margin:20px 0;padding:24px 18px;border:1.5px dashed ${p.mid};border-radius:10px;background:#f8fafc;text-align:center"><p style="margin:0 0 8px;font-size:24px;line-height:1">${leaf(icon)}</p><p style="margin:0 0 6px"><span style="display:inline-block;padding:2px 8px;border-radius:4px;background:${p.soft};color:${p.accent};font-size:10.5px;font-weight:700;letter-spacing:1px">${leaf(esc(tag))}</span></p><p style="margin:0 0 4px;font-size:14px;font-weight:700;color:#334155">${leaf(esc(title))}</p>${desc ? `<p style="margin:0;font-size:12.5px;color:#64748b;line-height:1.6">${leaf(esc(desc))}</p>` : ''}</section>`
  },
}
