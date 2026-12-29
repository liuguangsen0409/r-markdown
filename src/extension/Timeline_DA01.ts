import type { ThemeColors } from '@/composables/useTheme'
import { normalizePipe } from '@/utils/helpers'
import { DEFAULT_THEME, esc, inlineFormat, leaf, themePalette } from './_utils'

export const Timeline_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const p = themePalette(t, attrs.color)
    const lines = normalizePipe(body || '')
      .replace(/\r\n?/g, '\n')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => /^[-*+]\s+/.test(l))
    if (!lines.length) return ''

    const items = lines.map((l) => {
      const clean = l.replace(/^[-*+]\s+/, '')
      const parts = clean.split('|').map((s) => s.trim())
      return {
        date: parts[0] || '',
        title: parts[1] || '',
        desc: parts[2] || '',
        extra: parts.slice(3).join(' | '),
      }
    })

    const rowsHtml = items
      .map((it, idx) => {
        const isLast = idx === items.length - 1
        return `<section style="display:flex;gap:14px;align-items:stretch"><section style="display:flex;flex-direction:column;align-items:center;width:16px;flex-shrink:0"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${p.accent};border:3px solid ${p.light};flex-shrink:0;font-size:0;line-height:0;margin-top:4px"><span leaf=""><br></span></span>${isLast ? '' : `<span style="display:inline-block;width:2px;flex:1;background:${p.border};min-height:24px;margin-top:4px;font-size:0;line-height:0"><span leaf=""><br></span></span>`}</section><section style="flex:1;min-width:0;padding-bottom:${isLast ? '0' : '20px'}">${it.date ? `<p style="margin:0 0 3px;font-size:11.5px;font-weight:700;color:${p.accent};letter-spacing:0.6px">${leaf(esc(it.date))}</p>` : ''}${it.title ? `<p style="margin:0 0 4px;font-size:15px;font-weight:700;color:#111827;line-height:1.4">${inlineFormat(it.title, t)}</p>` : ''}${it.desc ? `<p style="margin:0;font-size:13.5px;color:#475569;line-height:1.65">${inlineFormat(it.desc, t)}</p>` : ''}${it.extra ? `<section style="margin-top:8px">${inlineFormat(it.extra, t)}</section>` : ''}</section></section>`
      })
      .join('')

    return `<section style="margin:22px 0;padding:18px;border-radius:14px;background:#ffffff;border:1px solid #e2e8f0">${rowsHtml}</section>`
  },
}
