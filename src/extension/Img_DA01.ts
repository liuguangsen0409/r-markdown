import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, themePalette } from './_utils'

export const Img_DA01 = {
  render(attrs: Record<string, string> = {}, _body = '', t: ThemeColors = DEFAULT_THEME): string {
    const src = (attrs.src || '').trim()
    if (!src) return ''
    const alt = attrs.alt || ''
    const desc = (attrs.desc || '').trim()
    const width = attrs.width || '100%'
    const height = attrs.height || 'auto'
    const radius = attrs.radius || '8px'
    const fit = attrs.fit || 'cover'
    const align = (attrs.align || 'left').trim().toLowerCase()
    const left = (attrs.left || '').trim()
    const top = (attrs.top || '').trim()
    const overflow = attrs.overflow || 'hidden'
    const shadow =
      attrs.shadow === 'true' ? 'rgba(15,23,42,0.1) 0px 10px 24px' : (attrs.shadow || '').trim()
    const frame = (attrs.frame || 'none').trim().toLowerCase()
    const isGif = attrs.gif === 'true'
    const p = themePalette(t, attrs.color)

    const defaultMargin =
      align === 'center' ? '18px auto' : align === 'right' ? '18px 0px 18px auto' : '18px 0px'
    const margin = attrs.margin || defaultMargin

    const boxStyles = [
      `width:${esc(width)}`,
      height !== 'auto' ? `height:${esc(height)}` : '',
      `border-radius:${esc(radius)}`,
      `overflow:${esc(overflow)}`,
      `margin:${esc(margin)}`,
      shadow ? `box-shadow:${esc(shadow)}` : '',
      left ? `margin-left:${esc(left)}` : '',
      top ? `margin-top:${esc(top)}` : '',
      'max-width:100%',
    ]
      .filter(Boolean)
      .join(';')

    const imgStyles = [
      'width:100%',
      height !== 'auto' ? 'height:100%' : '',
      `object-fit:${esc(fit)}`,
      'display:block',
    ]
      .filter(Boolean)
      .join(';')

    const gifBadge = isGif
      ? `<p style="margin:6px 0 0;text-align:center"><span style="display:inline-block;padding:1px 8px;border-radius:999px;background:${p.soft};color:${p.accent};font-size:10.5px;font-weight:700;letter-spacing:0.8px">${leaf('GIF')}</span></p>`
      : ''

    const descHtml = desc
      ? `<p style="margin:8px 0 0;font-size:12.5px;color:#64748b;text-align:center;line-height:1.5">${leaf(esc(desc))}</p>`
      : ''

    const innerImg = `<section style="${boxStyles}"><img src="${esc(src)}" alt="${esc(alt)}" style="${imgStyles}"></section>`

    if (frame === 'card') {
      return `<section style="margin:20px 0;padding:10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 4px 14px rgba(15,23,42,0.06)"><section style="border-radius:${esc(radius)};overflow:${esc(overflow)};${height !== 'auto' ? `height:${esc(height)}` : ''}"><img src="${esc(src)}" alt="${esc(alt)}" style="${imgStyles}"></section>${gifBadge}${descHtml}</section>`
    }

    if (frame === 'ticket') {
      return `<section style="margin:20px 0;padding:10px 10px 12px;background:#fffdf7;border:1.5px dashed ${p.mid};border-radius:10px"><section style="border-radius:6px;overflow:${esc(overflow)};${height !== 'auto' ? `height:${esc(height)}` : ''}"><img src="${esc(src)}" alt="${esc(alt)}" style="${imgStyles}"></section>${gifBadge}${descHtml}</section>`
    }

    if (!desc && !isGif) return innerImg
    return `<section style="margin:${esc(margin)};max-width:100%"><section style="width:${esc(width)};${height !== 'auto' ? `height:${esc(height)};` : ''}border-radius:${esc(radius)};overflow:${esc(overflow)};${shadow ? `box-shadow:${esc(shadow)};` : ''}${align === 'center' ? 'margin:0 auto;' : align === 'right' ? 'margin:0 0 0 auto;' : ''}max-width:100%"><img src="${esc(src)}" alt="${esc(alt)}" style="${imgStyles}"></section>${gifBadge}${descHtml}</section>`
  },
}
