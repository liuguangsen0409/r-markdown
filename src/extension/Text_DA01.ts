import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc } from './_utils'

export const Text_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', _t: ThemeColors = DEFAULT_THEME): string {
    const cssMap: [string, string][] = [
      ['color', 'color'],
      ['size', 'font-size'],
      ['weight', 'font-weight'],
      ['style', 'font-style'],
      ['height', 'line-height'],
      ['align', 'text-align'],
      ['decoration', 'text-decoration'],
      ['spacing', 'letter-spacing'],
      ['transform', 'text-transform'],
      ['bg', 'background'],
      ['padding', 'padding'],
      ['margin', 'margin'],
      ['radius', 'border-radius'],
    ]
    const styles: string[] = []
    let hasBlock = false
    for (const [k, cssKey] of cssMap) {
      if (attrs[k]) {
        styles.push(`${cssKey}:${esc(attrs[k])}`)
        if (k === 'align' || k === 'margin') hasBlock = true
      }
    }
    if (hasBlock) styles.push('display:block', 'width:100%')
    const styleAttr = styles.length ? ` style="${styles.join(';')}"` : ''
    return `<span${styleAttr}>${body}</span>`
  },
}
