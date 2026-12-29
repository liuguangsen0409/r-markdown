import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, resolveColor, themePalette } from './_utils'

export const Title_DA02 = {
  render(
    attrs: Record<string, string> = {},
    body = '',
    t: ThemeColors = DEFAULT_THEME,
    _fullMd?: string,
  ): string {
    const p = themePalette(t, attrs.color)
    const styleMode = (attrs.style || '').trim().toLowerCase()
    const badge = (attrs.badge || '').trim()
    const subtitle = (attrs.subtitle || '').trim()
    const avatar = (attrs.avatar || '').trim()
    const chips = (attrs.chips || '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)
    const titleSize = attrs['title-size'] || '26px'
    const titleWeight = attrs['title-weight'] || '900'
    const titleColor = resolveColor(
      attrs['title-color'],
      styleMode === 'banner' ? '#ffffff' : '#111827',
    )
    const margin = attrs.margin || '0px 0px 28px'
    const title = (body || '').trim()

    const renderChips = (onDark = false) =>
      chips.length
        ? `<section style="margin-top:14px;display:flex;flex-wrap:wrap;gap:6px">${chips
            .map((c) =>
              onDark
                ? `<span style="display:inline-block;padding:2px 10px;border-radius:999px;background:rgba(255,255,255,0.2);color:#ffffff;font-size:11.5px;font-weight:600">${leaf(esc(c))}</span>`
                : `<span style="display:inline-block;padding:2px 10px;border-radius:999px;background:${p.light};border:1px solid ${p.border};color:${p.accent};font-size:11.5px;font-weight:600">${leaf(esc(c))}</span>`,
            )
            .join('')}</section>`
        : ''

    if (styleMode === 'banner') {
      return `<section style="margin:${esc(margin)};padding:26px 22px;border-radius:14px;background:linear-gradient(135deg,${p.accent} 0%,${p.dark} 100%);color:#ffffff;box-shadow:0 10px 28px ${p.soft}">${badge ? `<p style="margin:0 0 10px"><span style="display:inline-block;padding:2px 10px;border-radius:999px;background:rgba(255,255,255,0.22);color:#ffffff;font-size:11px;font-weight:700;letter-spacing:1.2px">${leaf(esc(badge))}</span></p>` : ''}<p style="margin:0;font-size:${esc(titleSize)};font-weight:${esc(titleWeight)};color:${titleColor};line-height:1.3">${leaf(esc(title))}</p>${subtitle ? `<p style="margin:10px 0 0;font-size:14px;color:rgba(255,255,255,0.9);line-height:1.65">${leaf(esc(subtitle))}</p>` : ''}${renderChips(true)}</section>`
    }

    if (styleMode === 'float') {
      return `<section style="margin:${esc(margin)};padding:20px 22px;border-radius:14px;background:#ffffff;border:1px solid ${p.border};box-shadow:0 6px 20px ${p.soft}">${badge ? `<p style="margin:0 0 10px"><span style="display:inline-block;padding:3px 12px;border-radius:999px;background:${p.accent};color:#ffffff;font-size:11px;font-weight:700;letter-spacing:1px">${leaf(esc(badge))}</span></p>` : ''}<p style="margin:0;font-size:${esc(titleSize)};font-weight:${esc(titleWeight)};color:${titleColor};line-height:1.3">${leaf(esc(title))}</p>${subtitle ? `<p style="margin:8px 0 0;font-size:14px;color:#475569;line-height:1.65">${leaf(esc(subtitle))}</p>` : ''}${renderChips(false)}</section>`
    }

    if (styleMode === 'info') {
      const iconHtml = avatar
        ? `<img src="${esc(avatar)}" alt="" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;display:block">`
        : `<section style="width:44px;height:44px;border-radius:50%;background:${p.accent};display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#ffffff;font-size:18px;font-weight:800">${leaf('📄')}</section>`
      return `<section style="margin:${esc(margin)};padding:18px 20px;border-radius:12px;background:${p.light};border:1px solid ${p.border};display:flex;align-items:center;gap:14px">${iconHtml}<section style="flex:1;min-width:0">${badge ? `<p style="margin:0 0 4px;font-size:11px;font-weight:700;color:${p.accent};letter-spacing:1px">${leaf(esc(badge))}</p>` : ''}<p style="margin:0;font-size:20px;font-weight:${esc(titleWeight)};color:${titleColor};line-height:1.35">${leaf(esc(title))}</p>${subtitle ? `<p style="margin:4px 0 0;font-size:13px;color:#475569;line-height:1.55">${leaf(esc(subtitle))}</p>` : ''}</section></section>`
    }

    if (styleMode === 'highlight') {
      return `<section style="margin:${esc(margin)};padding:18px 22px;border-left:5px solid ${p.accent};background:#f8fafc;border-radius:0 12px 12px 0">${badge ? `<p style="margin:0 0 8px;font-size:11px;font-weight:700;color:${p.accent};letter-spacing:1.2px">${leaf(esc(badge))}</p>` : ''}<p style="margin:0;font-size:${esc(titleSize)};font-weight:${esc(titleWeight)};color:${titleColor};line-height:1.3">${leaf(esc(title))}</p>${subtitle ? `<p style="margin:10px 0 0;font-size:14px;color:#475569;line-height:1.65">${leaf(esc(subtitle))}</p>` : ''}${renderChips(false)}</section>`
    }

    if (styleMode === 'gradient') {
      return `<section style="margin:${esc(margin)};padding:24px 22px;border-radius:14px;background:linear-gradient(135deg,${p.light} 0%,#ffffff 60%,${p.soft} 100%);border:1px solid ${p.border}">${badge ? `<p style="margin:0 0 10px"><span style="display:inline-block;padding:2px 10px;border-radius:4px;background:${p.accent};color:#ffffff;font-size:11px;font-weight:700;letter-spacing:1px">${leaf(esc(badge))}</span></p>` : ''}<p style="margin:0;font-size:${esc(titleSize)};font-weight:${esc(titleWeight)};color:${titleColor};line-height:1.3">${leaf(esc(title))}</p>${subtitle ? `<p style="margin:10px 0 0;font-size:14px;color:#475569;line-height:1.65">${leaf(esc(subtitle))}</p>` : ''}${renderChips(false)}</section>`
    }

    // 默认卡片
    return `<section style="margin:${esc(margin)};padding:22px 20px;border-radius:14px;background:#ffffff;border:1px solid #e2e8f0;box-shadow:0 4px 16px rgba(15,23,42,0.05)">${badge ? `<p style="margin:0 0 10px"><span style="display:inline-block;padding:2px 10px;border-radius:999px;background:${p.light};color:${p.accent};font-size:11px;font-weight:700;letter-spacing:1px">${leaf(esc(badge))}</span></p>` : ''}<p style="margin:0;font-size:${esc(titleSize)};font-weight:${esc(titleWeight)};color:${titleColor};line-height:1.3">${leaf(esc(title))}</p>${subtitle ? `<p style="margin:10px 0 0;font-size:14px;color:#475569;line-height:1.65">${leaf(esc(subtitle))}</p>` : ''}${renderChips(false)}</section>`
  },
}
