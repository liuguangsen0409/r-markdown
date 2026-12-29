import type { ThemeColors } from '@/composables/useTheme'
import { parseMarkdownTable } from '@/utils/helpers'
import { DEFAULT_THEME, esc, inlineFormat } from './_utils'

export const Table_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const { headers, rows, alignments } = parseMarkdownTable(body)
    if (!headers.length) return ''

    const width = (attrs.width || '').trim()
    const height = (attrs.height || '').trim()
    const padding = attrs.padding || '16px'
    const margin = attrs.margin || '24px 0px'
    const radius = attrs.radius || '14px'
    const scrollX = attrs['scroll-x'] !== 'false'
    const scrollY = attrs['scroll-y'] === 'true'
    const striped = attrs.striped === 'true'
    const compact = attrs.compact === 'true'
    const border = attrs.border === 'true'
    const nowrap = attrs.nowrap === 'true'
    const fontSize = attrs['font-size'] || '13px'
    const headerBg = attrs['header-bg'] || 'rgba(241,245,249,0.9)'
    const headerColor = attrs['header-color'] || '#334155'
    const bg = attrs.bg || 'rgba(255,255,255,0.95)'
    const cellColor = attrs['cell-color'] || '#334155'
    const stripedBg = attrs['striped-bg'] || '#f8fafc'
    const stripedColor = attrs['striped-color'] || cellColor
    const borderColor = attrs['border-color'] || 'rgba(226,232,240,0.9)'

    const cellPad = compact ? '6px 8px' : '10px 12px'
    const cellBorder = border ? `1px solid ${esc(borderColor)}` : `0px`
    const rowBottomBorder = border ? '' : `border-bottom:1px solid ${esc(borderColor)};`
    const wrapCss = nowrap ? 'white-space:nowrap;' : 'word-break:break-word;'

    const wrapperStyle = [
      'width:100%',
      scrollX ? 'overflow-x:auto;-webkit-overflow-scrolling:touch;' : '',
      scrollY && height
        ? `max-height:${esc(height)};overflow-y:auto;-webkit-overflow-scrolling:touch;`
        : '',
    ]
      .filter(Boolean)
      .join('')

    const tableWidth = width
      ? `width:${esc(width)};min-width:${esc(width)};`
      : 'width:100%;min-width:115px;'

    const theadHtml = headers
      .map((cell, ci) => {
        if (cell.colspan === 0 || cell.rowspan === 0) return ''
        const al = alignments[ci] || 'left'
        const spanAttrs = `${cell.colspan > 1 ? ` colspan="${cell.colspan}"` : ''}${cell.rowspan > 1 ? ` rowspan="${cell.rowspan}"` : ''}`
        return `<th${spanAttrs} valign="top" align="${al}" style="vertical-align:top;border:${cellBorder};${rowBottomBorder}padding:${cellPad};background:${esc(headerBg)};color:${esc(headerColor)};font-size:${esc(fontSize)};font-weight:700;text-align:${al};${wrapCss}">${inlineFormat(cell.text, t)}</th>`
      })
      .join('')

    const tbodyHtml = rows
      .map((row, ri) => {
        const isStripe = striped && ri % 2 === 1
        const rBg = isStripe ? stripedBg : bg
        const rColor = isStripe ? stripedColor : cellColor
        const tds = row
          .map((cell, ci) => {
            if (cell.colspan === 0 || cell.rowspan === 0) return ''
            const al = alignments[ci] || 'left'
            const spanAttrs = `${cell.colspan > 1 ? ` colspan="${cell.colspan}"` : ''}${cell.rowspan > 1 ? ` rowspan="${cell.rowspan}"` : ''}`
            return `<td${spanAttrs} valign="top" align="${al}" style="vertical-align:top;border:${cellBorder};${ri < rows.length - 1 ? rowBottomBorder : ''}padding:${cellPad};background:${esc(rBg)};color:${esc(rColor)};font-size:${esc(fontSize)};text-align:${al};line-height:1.6;${wrapCss}">${inlineFormat(cell.text, t)}</td>`
          })
          .join('')
        return `<tr>${tds}</tr>`
      })
      .join('')

    return `<section style="margin:${esc(margin)};border-radius:${esc(radius)};border:1px solid ${esc(borderColor)};overflow:hidden;background:${esc(bg)};box-shadow:rgba(15,23,42,0.04) 0px 8px 20px"><section style="padding:${esc(padding)}"><section style="${wrapperStyle}"><table style="border:0;border-collapse:collapse;table-layout:auto;${tableWidth}"><thead><tr>${theadHtml}</tr></thead><tbody>${tbodyHtml}</tbody></table></section></section></section>`
  },
}
