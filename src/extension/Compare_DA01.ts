import type { ThemeColors } from '@/composables/useTheme'
import { parseAttrs } from '@/utils/helpers'
import { Img_DA01 } from './Img_DA01'
import { DEFAULT_THEME, esc, leaf, themePalette } from './_utils'

function extractSide(body: string, side: 'left' | 'right'): string {
  const re = new RegExp(`<${side}>([\\s\\S]*?)<\\/${side}>`, 'i')
  const m = body.match(re)
  return m ? m[1].trim() : ''
}

function renderSideContent(
  raw: string,
  t: ThemeColors,
  inlineRenderer?: (md: string) => string,
): string {
  if (!raw) return ''
  return raw
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => {
      const s = line.trim()
      if (!s) return ''
      if (/^<img\s/i.test(s)) {
        return Img_DA01.render(parseAttrs(s), '', t)
      }
      const rendered = inlineRenderer ? inlineRenderer(s) : esc(s)
      return `<p style="margin:0 0 6px;font-size:13.5px;line-height:1.7;color:#334155">${rendered}</p>`
    })
    .filter(Boolean)
    .join('')
}

export const Compare_DA01 = {
  render(
    attrs: Record<string, string> = {},
    body = '',
    t: ThemeColors = DEFAULT_THEME,
    inlineRenderer?: (md: string) => string,
  ): string {
    const p = themePalette(t, attrs.color)
    const direction = (attrs.direction || 'horizontal').trim().toLowerCase()
    const leftLabel = attrs['left-label'] || 'BEFORE'
    const leftTitle = attrs['left-title'] || ''
    const rightLabel = attrs['right-label'] || 'AFTER'
    const rightTitle = attrs['right-title'] || ''

    const leftBody = renderSideContent(extractSide(body, 'left'), t, inlineRenderer)
    const rightBody = renderSideContent(extractSide(body, 'right'), t, inlineRenderer)

    const leftCard = `<section style="flex:1;min-width:0;padding:14px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0"><p style="margin:0 0 4px;font-size:10.5px;font-weight:700;letter-spacing:1.2px;color:#64748b">${leaf(esc(leftLabel))}</p>${leftTitle ? `<p style="margin:0 0 10px;font-size:14.5px;font-weight:700;color:#334155">${leaf(esc(leftTitle))}</p>` : ''}${leftBody}</section>`
    const rightCard = `<section style="flex:1;min-width:0;padding:14px;border-radius:10px;background:${p.light};border:1px solid ${p.border}"><p style="margin:0 0 4px;font-size:10.5px;font-weight:700;letter-spacing:1.2px;color:${p.accent}">${leaf(esc(rightLabel))}</p>${rightTitle ? `<p style="margin:0 0 10px;font-size:14.5px;font-weight:700;color:#1e293b">${leaf(esc(rightTitle))}</p>` : ''}${rightBody}</section>`

    if (direction === 'vertical') {
      return `<section style="margin:22px 0;display:flex;flex-direction:column;gap:12px">${leftCard}${rightCard}</section>`
    }
    return `<section style="margin:22px 0;display:flex;gap:12px;align-items:stretch">${leftCard}${rightCard}</section>`
  },
}
