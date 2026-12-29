import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, themePalette } from './_utils'

export const SecTag_CA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const variant = (attrs.variant || 'bar').trim().toLowerCase()
    const badge = attrs.badge ?? '01'
    const title = (attrs.title || body || '').trim()
    const p = themePalette(t, attrs.color)

    if (variant === 'pill') {
      return `<section style="margin:24px 0 12px;display:flex;align-items:center;gap:10px">${badge ? `<span style="display:inline-block;padding:3px 10px;border-radius:999px;background:${p.accent};color:#ffffff;font-size:11.5px;font-weight:700;letter-spacing:0.6px;line-height:1.4">${leaf(esc(badge))}</span>` : ''}${title ? `<span style="font-size:16px;font-weight:700;color:#1e293b;line-height:1.4">${leaf(esc(title))}</span>` : ''}</section>`
    }

    if (variant === 'num') {
      return `<section style="margin:24px 0 12px;display:flex;align-items:baseline;gap:10px;padding-bottom:8px;border-bottom:1px solid #e2e8f0">${badge ? `<span style="font-size:24px;font-weight:900;color:${p.accent};line-height:1">${leaf(esc(badge))}</span>` : ''}${title ? `<span style="font-size:16.5px;font-weight:700;color:#1e293b;line-height:1.4">${leaf(esc(title))}</span>` : ''}</section>`
    }

    if (variant === 'step') {
      return `<section style="margin:22px 0 12px;display:flex;align-items:center;gap:10px"><span style="display:inline-block;padding:2px 8px;border-radius:4px;background:${p.light};border:1px solid ${p.border};color:${p.accent};font-size:11px;font-weight:700;letter-spacing:0.8px">${leaf('STEP ' + esc(badge || '01'))}</span><span style="flex:1;height:1px;background:${p.border};font-size:0;line-height:0"><span leaf=""><br></span></span>${title ? `<span style="font-size:14.5px;font-weight:700;color:#1e293b">${leaf(esc(title))}</span>` : ''}</section>`
    }

    // 默认 bar
    return `<section style="margin:24px 0 12px;display:flex;align-items:center;gap:8px;padding-left:10px;border-left:4px solid ${p.accent}">${badge ? `<span style="font-size:12px;font-weight:800;color:${p.accent};letter-spacing:0.6px">${leaf(esc(badge))}</span>` : ''}${title ? `<span style="font-size:16px;font-weight:700;color:#1e293b;line-height:1.4">${leaf(esc(title))}</span>` : ''}</section>`
  },
}
