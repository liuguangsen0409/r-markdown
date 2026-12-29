import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, resolveColor, themePalette } from './_utils'

export const PTitle_DA02 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const level = (attrs.level || '1').trim()
    const num = (attrs.num || '').trim()
    const title = (attrs.title || body || '').trim()
    const subtitle = (attrs.subtitle || '').trim()
    const p = themePalette(t, attrs.color)
    const numColor = resolveColor(attrs['num-color'], p.accent)
    const titleColor = attrs.color ? resolveColor(attrs.color, '#111827') : '#111827'
    const subtitleColor = resolveColor(attrs['subtitle-color'], '#64748b')

    const sizeMap: Record<string, { num: string; title: string; margin: string }> = {
      '1': { num: '22px', title: '19px', margin: '30px 0 16px' },
      '2': { num: '17px', title: '16.5px', margin: '24px 0 12px' },
      '3': { num: '14px', title: '15px', margin: '18px 0 10px' },
      '4': { num: '12.5px', title: '14px', margin: '14px 0 8px' },
    }
    const sz = sizeMap[level] || sizeMap['1']

    return `<section style="margin:${sz.margin};display:flex;align-items:center;gap:12px">${num ? `<span style="font-size:${sz.num};font-weight:900;color:${numColor};line-height:1;flex-shrink:0">${leaf(esc(num))}</span><span style="display:inline-block;width:2px;height:20px;background:${p.accent};border-radius:1px;flex-shrink:0;font-size:0;line-height:0"><span leaf=""><br></span></span>` : `<span style="display:inline-block;width:3px;height:20px;background:${p.accent};border-radius:2px;flex-shrink:0;font-size:0;line-height:0"><span leaf=""><br></span></span>`}<section style="flex:1;min-width:0"><p style="margin:0;font-size:${sz.title};font-weight:800;color:${titleColor};line-height:1.35">${leaf(esc(title))}</p>${subtitle ? `<p style="margin:2px 0 0;font-size:11px;color:${subtitleColor};letter-spacing:1.2px">${leaf(esc(subtitle))}</p>` : ''}</section></section>`
  },
}
