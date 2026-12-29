import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc } from './_utils'

export const Positioned_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', _t: ThemeColors = DEFAULT_THEME): string {
    const styles = ['position:absolute']
    for (const k of ['top', 'right', 'bottom', 'left', 'width', 'height', 'z-index', 'padding']) {
      if (attrs[k]) styles.push(`${k}:${esc(attrs[k])}`)
    }
    if (attrs.bg) styles.push(`background:${esc(attrs.bg)}`)
    if (attrs.radius) styles.push(`border-radius:${esc(attrs.radius)}`)
    if (attrs.opacity) styles.push(`opacity:${esc(attrs.opacity)}`)
    return `<section style="${styles.join(';')}">${body}</section>`
  },
}
