import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc } from './_utils'

export const Row_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', _t: ThemeColors = DEFAULT_THEME): string {
    const gap = attrs.gap || '12px'
    const align = attrs.align || 'stretch'
    const justify = attrs.justify || 'flex-start'
    const wrap = attrs.wrap === 'true' ? 'wrap' : 'nowrap'
    const styles = [
      'display:flex',
      'flex-direction:row',
      `gap:${esc(gap)}`,
      `align-items:${esc(align)}`,
      `justify-content:${esc(justify)}`,
      `flex-wrap:${wrap}`,
    ]
    if (attrs.margin) styles.push(`margin:${esc(attrs.margin)}`)
    else styles.push('margin:16px 0')
    if (attrs.padding) styles.push(`padding:${esc(attrs.padding)}`)
    if (attrs.bg) styles.push(`background:${esc(attrs.bg)}`)
    if (attrs.radius) styles.push(`border-radius:${esc(attrs.radius)}`)
    if (attrs.border) styles.push(`border:${esc(attrs.border)}`)
    return `<section style="${styles.join(';')}">${body}</section>`
  },
}
