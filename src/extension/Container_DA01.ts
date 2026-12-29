import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc } from './_utils'

export const Container_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', _t: ThemeColors = DEFAULT_THEME): string {
    const styles: string[] = []
    if (attrs.padding) styles.push(`padding:${esc(attrs.padding)}`)
    if (attrs.margin) styles.push(`margin:${esc(attrs.margin)}`)
    if (attrs.bg || attrs.background) styles.push(`background:${esc(attrs.bg || attrs.background)}`)
    if (attrs.color) styles.push(`color:${esc(attrs.color)}`)
    if (attrs.border) styles.push(`border:${esc(attrs.border)}`)
    if (attrs['border-left']) styles.push(`border-left:${esc(attrs['border-left'])}`)
    if (attrs['border-top']) styles.push(`border-top:${esc(attrs['border-top'])}`)
    if (attrs['border-right']) styles.push(`border-right:${esc(attrs['border-right'])}`)
    if (attrs['border-bottom']) styles.push(`border-bottom:${esc(attrs['border-bottom'])}`)
    if (attrs.radius || attrs['border-radius'])
      styles.push(`border-radius:${esc(attrs.radius || attrs['border-radius'])}`)
    if (attrs.shadow) styles.push(`box-shadow:${esc(attrs.shadow)}`)
    if (attrs.width) styles.push(`width:${esc(attrs.width)}`)
    if (attrs['max-width']) styles.push(`max-width:${esc(attrs['max-width'])}`)
    if (attrs.height) styles.push(`height:${esc(attrs.height)}`)
    if (attrs['max-height']) styles.push(`max-height:${esc(attrs['max-height'])}`)
    if (attrs.overflow) styles.push(`overflow:${esc(attrs.overflow)}`)
    if (attrs.align) styles.push(`text-align:${esc(attrs.align)}`)
    if (attrs.display) styles.push(`display:${esc(attrs.display)}`)
    if (attrs.flex) styles.push(`flex:${esc(attrs.flex)}`)
    if (attrs.gap) styles.push(`gap:${esc(attrs.gap)}`)
    const styleAttr = styles.length ? ` style="${styles.join(';')}"` : ''
    return `<section${styleAttr}>${body}</section>`
  },
}
