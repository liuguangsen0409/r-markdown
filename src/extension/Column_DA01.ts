import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc } from './_utils'

export const Column_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', _t: ThemeColors = DEFAULT_THEME): string {
    const flex = attrs.flex || (attrs.width ? 'none' : '1')
    const styles = ['display:flex', 'flex-direction:column', `flex:${esc(flex)}`, 'min-width:0']
    if (attrs.gap) styles.push(`gap:${esc(attrs.gap)}`)
    if (attrs.align) styles.push(`align-items:${esc(attrs.align)}`)
    if (attrs.justify) styles.push(`justify-content:${esc(attrs.justify)}`)
    if (attrs.width) styles.push(`width:${esc(attrs.width)}`)
    if (attrs.padding) styles.push(`padding:${esc(attrs.padding)}`)
    if (attrs.margin) styles.push(`margin:${esc(attrs.margin)}`)
    if (attrs.bg) styles.push(`background:${esc(attrs.bg)}`)
    if (attrs.radius) styles.push(`border-radius:${esc(attrs.radius)}`)
    if (attrs.border) styles.push(`border:${esc(attrs.border)}`)
    return `<section style="${styles.join(';')}">${body}</section>`
  },
}
