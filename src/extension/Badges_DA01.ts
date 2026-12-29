import type { ThemeColors } from '@/composables/useTheme'
import { normalizePipe } from '@/utils/helpers'
import { DEFAULT_THEME, esc, leaf, resolveColor, themePalette } from './_utils'

export const Badges_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const items = normalizePipe(body || '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)
    if (!items.length) return ''

    const tone = (attrs.tone || 'accent').trim().toLowerCase()
    const margin = attrs.margin || '14px 0px'
    const p = themePalette(t)

    let defaultColor = p.accent
    let defaultBg = p.light
    let defaultBorder = `1px solid ${p.border}`

    if (tone === 'green') {
      defaultColor = '#047857'
      defaultBg = '#ecfdf5'
      defaultBorder = '1px solid #a7f3d0'
    } else if (tone === 'yellow') {
      defaultColor = '#b45309'
      defaultBg = '#fffbeb'
      defaultBorder = '1px solid #fde68a'
    } else if (tone === 'dark') {
      defaultColor = '#f8fafc'
      defaultBg = '#1e293b'
      defaultBorder = '1px solid #1e293b'
    }

    const color = attrs.color ? resolveColor(attrs.color, defaultColor) : defaultColor
    const rawBg = (attrs.bg || '').trim()
    let bgCss = defaultBg
    let borderCss = defaultBorder
    if (rawBg) {
      const bgStops = normalizePipe(rawBg)
        .split('|')
        .map((s) => resolveColor(s.trim(), p.accent))
        .filter(Boolean)
      bgCss =
        bgStops.length > 1 ? `linear-gradient(90deg,${bgStops.join(',')})` : bgStops[0] || defaultBg
      borderCss = 'none'
    }

    const pills = items
      .map(
        (label) =>
          `<span style="display:inline-block;padding:4px 12px;border-radius:999px;background:${bgCss};color:${esc(color)};border:${borderCss};font-size:12px;font-weight:700;line-height:1.4;letter-spacing:0.2px">${leaf(esc(label))}</span>`,
      )
      .join('')

    return `<section style="margin:${esc(margin)};display:flex;flex-wrap:wrap;gap:8px;align-items:center">${pills}</section>`
  },
}
