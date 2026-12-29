import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, inlineFormat, resolveColor, themePalette } from './_utils'

export const Lead_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const p = themePalette(t, attrs.color)
    const textColor = resolveColor(attrs['text-color'], '#334155')
    const bg = resolveColor(attrs.bg, p.light)
    const round = attrs.round || '0px 10px 10px 0px'

    return `<section style="margin:20px 0;padding:14px 18px;background:${esc(bg)};border-left:4px solid ${p.accent};border-radius:${esc(round)};font-size:15px;line-height:1.8;color:${esc(textColor)}"><p style="margin:0">${inlineFormat((body || '').trim(), t)}</p></section>`
  },
}
