import type { ThemeColors } from '@/composables/useTheme'
import { normalizePipe } from '@/utils/helpers'
import { DEFAULT_THEME, esc, leaf, renderRichParagraphs, themePalette } from './_utils'

export const Breaking_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const p = themePalette(t, attrs.color)
    const badge = (attrs.badge || 'BREAKING').trim()
    const title = (attrs.title || '').trim()
    const subtitle = (attrs.subtitle || '').trim()
    const chips = normalizePipe(attrs.chips || '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)
    const marginTop = attrs.top !== undefined ? '0px' : '24px'

    const chipHtml = chips.length
      ? `<section style="margin-top:12px;display:flex;flex-wrap:wrap;gap:6px">${chips
          .map(
            (c) =>
              `<span style="display:inline-block;padding:2px 9px;border-radius:999px;background:#ffffff;border:1px solid ${p.border};color:${p.accent};font-size:11px;font-weight:700">${leaf(esc(c))}</span>`,
          )
          .join('')}</section>`
      : ''

    const bodyHtml = renderRichParagraphs(
      body,
      t,
      'margin:0 0 8px;font-size:14px;line-height:1.8;color:#334155',
    )

    return `<section style="margin:${marginTop} 0 24px;padding:18px 20px;border-radius:14px;background:linear-gradient(135deg,${p.light} 0%,#ffffff 100%);border:1.5px solid ${p.border};box-shadow:0 8px 22px ${p.soft}"><section style="display:flex;align-items:center;gap:8px;margin-bottom:8px">${badge ? `<span style="display:inline-block;padding:2px 10px;border-radius:999px;background:${p.accent};color:#ffffff;font-size:11px;font-weight:800;letter-spacing:1px">${leaf(esc(badge))}</span>` : ''}${subtitle ? `<span style="font-size:12px;color:#64748b;font-weight:600">${leaf(esc(subtitle))}</span>` : ''}</section>${title ? `<p style="margin:0 0 10px;font-size:18px;font-weight:800;color:#111827;line-height:1.35">${leaf(esc(title))}</p>` : ''}${bodyHtml ? `<section style="margin-top:8px;padding-top:10px;border-top:1px dashed ${p.border}">${bodyHtml}</section>` : ''}${chipHtml}</section>`
  },
}
