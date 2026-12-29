import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, resolveColor, themePalette } from './_utils'

function estimateReadingStats(md?: string): { chars: number; mins: number } {
  const text = (md || '').replace(/<[^>]+>/g, '').replace(/\s+/g, '')
  const chars = text.length
  const mins = Math.max(1, Math.round(chars / 350))
  return { chars, mins }
}

export const Title_DA01 = {
  render(
    attrs: Record<string, string> = {},
    body = '',
    t: ThemeColors = DEFAULT_THEME,
    fullMd?: string,
  ): string {
    const p = themePalette(t, attrs.color)
    const badge = (attrs.badge || '').trim()
    const subtitle = (attrs.subtitle || '').trim()
    const chips = (attrs.chips || '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)
    const titleSize = attrs['title-size'] || '26px'
    const titleWeight = attrs['title-weight'] || '900'
    const titleColor = resolveColor(attrs['title-color'], '#111827')
    const margin = attrs.margin || '0px 0px 28px'
    const stats = fullMd ? estimateReadingStats(fullMd) : null

    const chipHtml = chips.length
      ? `<section style="margin-top:14px;display:flex;flex-wrap:wrap;gap:6px">${chips
          .map(
            (c) =>
              `<span style="display:inline-block;padding:2px 10px;border-radius:999px;background:${p.light};border:1px solid ${p.border};color:${p.accent};font-size:11.5px;font-weight:600">${leaf(esc(c))}</span>`,
          )
          .join('')}</section>`
      : ''

    return `<section style="margin:${esc(margin)};padding:22px 22px 20px;border-radius:14px;background:linear-gradient(135deg,#ffffff 0%,${p.light} 100%);border:1px solid ${p.border};box-shadow:0 8px 24px ${p.soft}"><section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">${badge ? `<span style="display:inline-block;padding:3px 10px;border-radius:999px;background:${p.accent};color:#ffffff;font-size:11px;font-weight:700;letter-spacing:1px">${leaf(esc(badge))}</span>` : '<span leaf=""><br></span>'}${stats ? `<span style="font-size:11.5px;color:#64748b">${leaf(`约 ${stats.chars} 字 · ${stats.mins} 分钟`)}</span>` : ''}</section><p style="margin:0;font-size:${esc(titleSize)};font-weight:${esc(titleWeight)};color:${titleColor};line-height:1.3">${leaf(esc((body || '').trim()))}</p>${subtitle ? `<p style="margin:10px 0 0;font-size:14px;color:#475569;line-height:1.65">${leaf(esc(subtitle))}</p>` : ''}${chipHtml}</section>`
  },
}
