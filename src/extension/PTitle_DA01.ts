import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, resolveColor, themePalette } from './_utils'

export const PTitle_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const level = (attrs.level || '1').trim()
    const num = (attrs.num || '').trim()
    const title = (attrs.title || body || '').trim()
    const subtitle = (attrs.subtitle || '').trim()
    const size = (attrs.size || 'normal').trim()
    const numStyle = (attrs['num-style'] || '').trim()
    const prefix = (attrs.prefix || '').trim()
    const suffix = (attrs.suffix || '').trim()
    const hide = (attrs.hide || '').trim()
    const variant = (attrs.variant || 'default').trim().toLowerCase()

    const p = themePalette(t, attrs.color)
    const numColor = resolveColor(attrs['num-color'], p.accent)
    const titleColor = attrs.color ? resolveColor(attrs.color, '#111827') : '#111827'
    const subtitleColor = resolveColor(attrs['subtitle-color'], '#64748b')

    const titleText = `${prefix ? prefix + ' ' : ''}${title}${suffix ? ' ' + suffix : ''}`

    // gzh-design P0 标题变体
    if (variant === 'watermark') {
      return `<section style="margin:32px 0 16px;text-align:center">${num ? `<p style="margin:0 0 -10px;font-size:38px;font-weight:900;color:${p.soft};letter-spacing:2px;line-height:1">${leaf(esc(num))}</p>` : ''}<p style="margin:0;font-size:20px;font-weight:800;color:${titleColor};line-height:1.4;letter-spacing:0.5px">${leaf(esc(titleText))}</p>${subtitle ? `<p style="margin:6px 0 0;font-size:11.5px;color:${subtitleColor};letter-spacing:1.8px">${leaf(esc(subtitle))}</p>` : ''}</section>`
    }
    if (variant === 'part') {
      return `<section style="margin:32px 0 16px;padding:12px 16px;background:${p.light};border-radius:8px;border-left:4px solid ${p.accent}"><p style="margin:0 0 2px;font-size:11px;font-weight:700;color:${numColor};letter-spacing:1.6px">${leaf('PART ' + esc(num || '01'))}</p><p style="margin:0;font-size:19px;font-weight:800;color:${titleColor};line-height:1.35">${leaf(esc(titleText))}</p>${subtitle ? `<p style="margin:4px 0 0;font-size:12px;color:${subtitleColor}">${leaf(esc(subtitle))}</p>` : ''}</section>`
    }
    if (variant === 'serif') {
      return `<section style="margin:30px 0 14px;padding-bottom:10px;border-bottom:1px solid #e5e2dc;text-align:center">${num ? `<p style="margin:0 0 6px;font-size:11.5px;color:${numColor};letter-spacing:2.4px">${leaf(esc(num))}</p>` : ''}<p style="margin:0;font-size:20px;font-weight:600;color:#2c2a29;line-height:1.5;letter-spacing:1px">${leaf(esc(titleText))}</p>${subtitle ? `<p style="margin:6px 0 0;font-size:12px;color:#8c8780;letter-spacing:0.8px">${leaf(esc(subtitle))}</p>` : ''}</section>`
    }

    if (level === '2') {
      const badge = num
        ? numStyle === 'circle'
          ? `<span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:${numColor};color:#ffffff;font-size:12px;font-weight:700;flex-shrink:0">${leaf(esc(num))}</span>`
          : numStyle === 'square'
            ? `<span style="display:inline-flex;align-items:center;justify-content:center;padding:2px 7px;border-radius:5px;background:${numColor};color:#ffffff;font-size:12px;font-weight:700;flex-shrink:0">${leaf(esc(num))}</span>`
            : `<span style="font-size:16px;font-weight:800;color:${numColor};line-height:1;flex-shrink:0">${leaf(esc(num))}</span>`
        : ''
      return `<section style="margin:26px 0 12px;display:flex;align-items:center;gap:8px;padding-bottom:6px;border-bottom:1px solid ${p.border}">${badge}<span style="font-size:17px;font-weight:700;color:${titleColor};line-height:1.4">${leaf(esc(titleText))}</span>${subtitle ? `<span style="font-size:11.5px;color:${subtitleColor};margin-left:auto">${leaf(esc(subtitle))}</span>` : ''}</section>`
    }

    if (level === '3') {
      const badge = num
        ? numStyle === 'circle'
          ? `<span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:${p.light};color:${numColor};font-size:11px;font-weight:700;flex-shrink:0">${leaf(esc(num))}</span>`
          : `<span style="display:inline-block;padding:1px 6px;border-radius:4px;background:${p.light};color:${numColor};font-size:11px;font-weight:700;flex-shrink:0">${leaf(esc(num))}</span>`
        : `<span style="display:inline-block;width:4px;height:14px;border-radius:2px;background:${p.accent};flex-shrink:0;font-size:0;line-height:0"><span leaf=""><br></span></span>`
      return `<section style="margin:20px 0 10px;display:flex;align-items:center;gap:8px">${badge}<span style="font-size:15.5px;font-weight:700;color:${titleColor};line-height:1.45">${leaf(esc(titleText))}</span></section>`
    }

    if (level === '4') {
      return `<section style="margin:16px 0 8px;display:flex;align-items:center;gap:6px">${num ? `<span style="font-size:12px;font-weight:700;color:${numColor}">${leaf(esc(num) + '.')}</span>` : `<span style="color:${p.accent};font-size:12px;font-weight:700">${leaf('▸')}</span>`}<span style="font-size:14.5px;font-weight:700;color:${titleColor};line-height:1.45">${leaf(esc(titleText))}</span></section>`
    }

    // level === '1'
    const numSize = size === 'small' ? '22px' : size === 'medium' ? '26px' : '32px'
    const titleSize = size === 'small' ? '17px' : size === 'medium' ? '19px' : '21px'
    const showNum = num && hide !== 'num'
    const showLine = hide !== 'line'
    return `<section style="margin:32px 0 16px"><section style="display:flex;align-items:baseline;gap:10px">${showNum ? `<span style="font-size:${numSize};font-weight:900;color:${numColor};line-height:1;letter-spacing:-0.5px;flex-shrink:0">${leaf(esc(num))}</span>` : ''}<section style="flex:1;min-width:0"><p style="margin:0;font-size:${titleSize};font-weight:800;color:${titleColor};line-height:1.35">${leaf(esc(titleText))}</p>${subtitle ? `<p style="margin:3px 0 0;font-size:11px;font-weight:600;color:${subtitleColor};letter-spacing:1.4px;text-transform:uppercase">${leaf(esc(subtitle))}</p>` : ''}</section></section>${showLine ? `<section style="margin-top:10px;height:2px;background:linear-gradient(90deg,${p.accent} 0%,${p.border} 45%,transparent 100%);font-size:0;line-height:0"><span leaf=""><br></span></section>` : ''}</section>`
  },
}

export const PTitle = PTitle_DA01
