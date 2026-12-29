import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc } from './_utils'

export const Stack_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', _t: ThemeColors = DEFAULT_THEME): string {
    const styles = ['position:relative', 'overflow:hidden']
    if (attrs.width) styles.push(`width:${esc(attrs.width)}`)
    else styles.push('width:100%')
    if (attrs.height) styles.push(`height:${esc(attrs.height)}`)
    if (attrs.ratio || attrs['aspect-ratio'])
      styles.push(`aspect-ratio:${esc(attrs.ratio || attrs['aspect-ratio'])}`)
    if (attrs.radius) styles.push(`border-radius:${esc(attrs.radius)}`)
    if (attrs.bg) styles.push(`background:${esc(attrs.bg)}`)
    styles.push(`margin:${esc(attrs.margin || '18px 0')}`)
    return `<section style="${styles.join(';')}">${body}</section>`
  },
}
