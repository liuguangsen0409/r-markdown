import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, inlineFormat, leaf, themePalette } from './_utils'

export const CaseFlow_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const p = themePalette(t, attrs.color)
    const lines = (body || '')
      .replace(/\r\n?/g, '\n')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => /^[-*+]\s+/.test(l))
    if (!lines.length) return ''

    const items = lines.map((l, idx) => {
      const clean = l.replace(/^[-*+]\s+/, '')
      const m = clean.match(/^\[([^\]]+)\]\s*(.*)$/)
      return {
        tag: m ? m[1].trim() : `案例 ${String(idx + 1).padStart(2, '0')}`,
        text: m ? m[2].trim() : clean,
      }
    })

    const rowsHtml = items
      .map(
        (it, idx) =>
          `<section style="display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;margin-bottom:${idx < items.length - 1 ? '10px' : '0'}"><span style="display:inline-block;padding:2px 8px;border-radius:6px;background:${p.accent};color:#ffffff;font-size:11px;font-weight:700;flex-shrink:0;line-height:1.6">${leaf(esc(it.tag))}</span><p style="margin:0;flex:1;min-width:0;font-size:14px;line-height:1.7;color:#334155">${inlineFormat(it.text, t)}</p></section>`,
      )
      .join('')

    return `<section style="margin:22px 0">${rowsHtml}</section>`
  },
}
