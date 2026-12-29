import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf } from './_utils'

export const Mermaid_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', _t: ThemeColors = DEFAULT_THEME): string {
    const code = (body || '').trim()
    if (!code) return ''
    const width = attrs.width || '100%'
    const align = (attrs.align || 'center').trim().toLowerCase()
    const renderWidth = attrs['render-width'] || attrs.renderWidth || ''
    const theme = attrs.theme || 'default'
    const margin =
      align === 'left' ? '20px auto 20px 0' : align === 'right' ? '20px 0 20px auto' : '20px auto'

    return `<section class="mermaid-block" data-mermaid-code="${esc(code)}" data-mermaid-render-width="${esc(renderWidth)}" data-mermaid-theme="${esc(theme)}" style="margin:${margin};width:${esc(width)};max-width:100%;text-align:${esc(align)}"><section class="mermaid-svg-container" style="display:inline-block;max-width:100%;overflow-x:auto"><p style="margin:0;padding:12px 16px;font-size:12.5px;color:#64748b;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px">${leaf('Mermaid 图表渲染中…')}</p></section></section>`
  },
}
