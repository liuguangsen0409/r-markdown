import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, renderRichParagraphs, themePalette } from './_utils'

export const Cta_DA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const p = themePalette(t, attrs.color)
    const label = (attrs.label || 'ACTION').trim()
    const title = (attrs.title || '').trim()
    const button = (attrs.button || '').trim()
    const isLight = attrs.light !== undefined && attrs.light !== 'false'
    const descHtml = renderRichParagraphs(
      body,
      t,
      `margin:8px 0 0;font-size:13.5px;line-height:1.7;color:${isLight ? '#475569' : 'rgba(255,255,255,0.88)'};text-align:center`,
    )

    if (isLight) {
      return `<section style="margin:26px 0;padding:24px 20px;border-radius:14px;background:${p.light};border:1px solid ${p.border};text-align:center">${label ? `<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.8px;color:${p.accent}">${leaf(esc(label))}</p>` : ''}${title ? `<p style="margin:0;font-size:18px;font-weight:800;color:#111827;line-height:1.4">${leaf(esc(title))}</p>` : ''}${descHtml}${button ? `<p style="margin:16px 0 0"><span style="display:inline-block;padding:9px 22px;border-radius:999px;background:${p.accent};color:#ffffff;font-size:13.5px;font-weight:700;letter-spacing:0.4px">${leaf(esc(button))}</span></p>` : ''}</section>`
    }

    return `<section style="margin:26px 0;padding:26px 20px;border-radius:14px;background:linear-gradient(135deg,${p.accent} 0%,${p.dark} 100%);text-align:center;box-shadow:0 10px 26px ${p.soft}">${label ? `<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.8px;color:rgba(255,255,255,0.82)">${leaf(esc(label))}</p>` : ''}${title ? `<p style="margin:0;font-size:18.5px;font-weight:800;color:#ffffff;line-height:1.4">${leaf(esc(title))}</p>` : ''}${descHtml}${button ? `<p style="margin:16px 0 0"><span style="display:inline-block;padding:9px 22px;border-radius:999px;background:#ffffff;color:${p.accent};font-size:13.5px;font-weight:700;letter-spacing:0.4px">${leaf(esc(button))}</span></p>` : ''}</section>`
  },
}

export const CTA_DA01 = Cta_DA01
