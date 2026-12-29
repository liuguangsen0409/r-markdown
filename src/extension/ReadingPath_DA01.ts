import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, themePalette } from './_utils'

export type ReadingPathEntry = { num?: string; title?: string; subtitle?: string } | string

export const ReadingPath_DA01 = {
  render(
    attrs: Record<string, string> = {},
    items: ReadingPathEntry[] | string = [],
    t: ThemeColors = DEFAULT_THEME,
  ): string {
    const p = themePalette(t, attrs.color)
    const rawList: ReadingPathEntry[] = Array.isArray(items)
      ? items
      : String(items || '')
          .split('\n')
          .map((s) => s.replace(/^[-*]\s*/, '').trim())
          .filter(Boolean)

    const list = rawList
      .map((entry, idx) => {
        if (typeof entry === 'string') {
          const text = entry.trim()
          return text ? { num: String(idx + 1).padStart(2, '0'), title: text } : null
        }
        const title = (entry.title || '').trim()
        if (!title) return null
        return { num: (entry.num || String(idx + 1).padStart(2, '0')).trim(), title }
      })
      .filter((x): x is { num: string; title: string } => x !== null)

    if (!list.length) return ''

    const margin = attrs.margin || '20px 0'
    const stepsHtml = list
      .map((item, idx) => {
        const arrow =
          idx < list.length - 1
            ? `<span style="color:${p.mid};font-size:12px;margin:0 2px">${leaf('→')}</span>`
            : ''
        return `<span style="display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;background:#ffffff;border:1px solid ${p.border};font-size:12px;color:#334155;font-weight:600"><span style="color:${p.accent};font-weight:800">${leaf(esc(item.num))}</span><span>${leaf(esc(item.title))}</span></span>${arrow}`
      })
      .join('')

    return `<section style="margin:${esc(margin)};padding:14px 16px;border-radius:12px;background:${p.light};border:1px solid ${p.border}"><p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.4px;color:${p.accent}">${leaf('READING PATH · 阅读路线')}</p><section style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${stepsHtml}</section></section>`
  },
}
