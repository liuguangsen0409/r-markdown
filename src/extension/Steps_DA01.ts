import type { ThemeColors } from '@/composables/useTheme'
import { normalizePipe } from '@/utils/helpers'
import { DEFAULT_THEME, esc, inlineFormat, leaf, themePalette } from './_utils'

export const Steps_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const items = normalizePipe(body || '')
      .replace(/\r\n?/g, '\n')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => /^[-*+]\s+/.test(l))
      .map((l) => {
        const clean = l.replace(/^[-*+]\s+/, '')
        const parts = clean.split('|').map((s) => s.trim())
        return { title: parts[0] || '', desc: parts.slice(1).join(' | ') }
      })
    if (!items.length) return ''

    const p = themePalette(t, attrs.color)
    const label = (attrs.label || '').trim()
    const title = (attrs.title || '').trim()
    const hint = (attrs.hint || '').trim()
    const activeIdx = Math.max(1, parseInt(attrs.active || '1', 10) || 1)
    const direction = (attrs.direction || 'horizontal').trim().toLowerCase()

    const headerHtml =
      label || title
        ? `<section style="margin-bottom:14px">${label ? `<p style="margin:0 0 4px;font-size:10.5px;font-weight:700;letter-spacing:1.4px;color:${p.accent}">${leaf(esc(label))}</p>` : ''}${title ? `<p style="margin:0;font-size:16.5px;font-weight:800;color:#111827;line-height:1.4">${leaf(esc(title))}</p>` : ''}</section>`
        : ''

    if (direction === 'vertical') {
      const rowsHtml = items
        .map((it, idx) => {
          const isActive = idx + 1 === activeIdx
          const num = String(idx + 1).padStart(2, '0')
          return `<section style="display:flex;gap:12px;align-items:flex-start;margin-bottom:${idx < items.length - 1 ? '12px' : '0'}"><span style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;flex-shrink:0;background:${isActive ? p.accent : p.light};color:${isActive ? '#ffffff' : p.accent};border:1px solid ${isActive ? p.accent : p.border};font-size:12px;font-weight:800">${leaf(num)}</span><section style="flex:1;min-width:0;padding:10px 14px;border-radius:10px;background:${isActive ? p.light : '#f8fafc'};border:1px solid ${isActive ? p.border : '#e2e8f0'}"><p style="margin:0;font-size:14.5px;font-weight:700;color:#111827">${inlineFormat(it.title, t)}</p>${it.desc ? `<p style="margin:4px 0 0;font-size:13px;color:#475569;line-height:1.6">${inlineFormat(it.desc, t)}</p>` : ''}</section></section>`
        })
        .join('')
      return `<section style="margin:22px 0;padding:18px;border-radius:14px;background:#ffffff;border:1px solid #e2e8f0;box-shadow:0 4px 16px rgba(15,23,42,0.04)">${headerHtml}${rowsHtml}</section>`
    }

    const cardsHtml = items
      .map((it, idx) => {
        const isActive = idx + 1 === activeIdx
        const num = String(idx + 1).padStart(2, '0')
        return `<section style="display:inline-block;vertical-align:top;width:168px;white-space:normal;padding:14px;border-radius:10px;margin-right:${idx < items.length - 1 ? '10px' : '0'};background:${isActive ? p.light : '#f8fafc'};border:1px solid ${isActive ? p.accent : '#e2e8f0'}"><p style="margin:0 0 8px"><span style="display:inline-block;padding:2px 8px;border-radius:999px;background:${isActive ? p.accent : '#e2e8f0'};color:${isActive ? '#ffffff' : '#475569'};font-size:11px;font-weight:800">${leaf(num)}</span></p><p style="margin:0 0 4px;font-size:14px;font-weight:700;color:#111827">${inlineFormat(it.title, t)}</p>${it.desc ? `<p style="margin:0;font-size:12.5px;color:#475569;line-height:1.55">${inlineFormat(it.desc, t)}</p>` : ''}</section>`
      })
      .join('')

    return `<section style="margin:22px 0;padding:18px;border-radius:14px;background:#ffffff;border:1px solid #e2e8f0;box-shadow:0 4px 16px rgba(15,23,42,0.04)">${headerHtml}<section style="overflow-x:auto;-webkit-overflow-scrolling:touch;white-space:nowrap;padding-bottom:6px">${cardsHtml}</section>${hint ? `<p style="margin:8px 0 0;font-size:11.5px;color:#94a3b8;text-align:right">${leaf(esc(hint))}</p>` : ''}</section>`
  },
}
