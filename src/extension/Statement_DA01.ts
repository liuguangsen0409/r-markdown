import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, inlineFormat, resolveColor, themePalette } from './_utils'

export const Statement_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const p = themePalette(t, attrs.color)
    const textColor = attrs.color ? resolveColor(attrs.color, '#334155') : '#334155'
    const divider = attrs.divider === 'true'
    const line = divider
      ? `<section style="width:36px;height:2px;background:${p.accent};margin:12px auto;font-size:0;line-height:0"><span leaf=""><br></span></section>`
      : ''

    return `<section style="margin:26px 12px;padding:${divider ? '14px 12px' : '16px 18px'};text-align:center">${line}<p style="margin:0;font-size:18px;font-weight:800;color:${textColor};line-height:1.6;letter-spacing:0.3px">${inlineFormat((body || '').trim(), t)}</p>${line}</section>`
  },
}
