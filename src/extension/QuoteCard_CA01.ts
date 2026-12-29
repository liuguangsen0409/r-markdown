import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, renderRichParagraphs, themePalette } from './_utils'

export const QuoteCard_CA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const variant = (attrs.variant || 'bar').trim().toLowerCase()
    const label = attrs.label ?? 'QUOTE'
    const author = (attrs.author || '').trim()
    const p = themePalette(t, attrs.color)
    const content = (body || '').trim()

    const authorHtml = author
      ? `<p style="margin:10px 0 0;font-size:12.5px;color:#64748b;text-align:right">${leaf('— ' + esc(author))}</p>`
      : ''

    if (variant === 'opening-glow') {
      const bodyHtml = renderRichParagraphs(
        content,
        t,
        'margin:0 0 6px;font-size:15.5px;line-height:1.85;color:#1e293b;font-weight:500;text-align:left',
      )
      return `<section style="margin:24px 0;padding:20px 22px;border-radius:12px;background:linear-gradient(135deg,${p.light} 0%,#ffffff 100%);border:1px solid ${p.border};box-shadow:0 6px 20px ${p.soft}">${label ? `<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.6px;color:${p.accent}">${leaf(esc(label))}</p>` : ''}${bodyHtml}${authorHtml}</section>`
    }

    if (variant === 'opening-line') {
      const bodyHtml = renderRichParagraphs(
        content,
        t,
        'margin:0 0 6px;font-size:15px;line-height:1.85;color:#334155;text-align:left',
      )
      return `<section style="margin:24px 0;padding:16px 0;border-top:2px solid ${p.accent};border-bottom:1px solid #e2e8f0">${label ? `<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.5px;color:${p.accent}">${leaf(esc(label))}</p>` : ''}${bodyHtml}${authorHtml}</section>`
    }

    if (variant === 'zen-serif') {
      const bodyHtml = renderRichParagraphs(
        content,
        t,
        'margin:0 0 6px;font-size:16px;line-height:1.95;color:#2c2a29;text-align:center;font-weight:500',
      )
      return `<section style="margin:28px 12px;padding:18px 16px;border-top:1px solid #e5e2dc;border-bottom:1px solid #e5e2dc"><p style="margin:0 0 6px;font-size:28px;line-height:1;color:${p.accent};text-align:center;opacity:0.45">${leaf('“')}</p>${bodyHtml}${author ? `<p style="margin:12px 0 0;font-size:12px;color:#8c8780;text-align:center;letter-spacing:1px">${leaf('· ' + esc(author) + ' ·')}</p>` : ''}</section>`
    }

    if (variant === 'aside') {
      const bodyHtml = renderRichParagraphs(
        content,
        t,
        'margin:0 0 4px;font-size:13.5px;line-height:1.75;color:#64748b;text-align:left',
      )
      return `<section style="margin:18px 0;padding:10px 14px;border-left:2px dashed ${p.border};background:#fafafa;border-radius:0 6px 6px 0">${label ? `<p style="margin:0 0 4px;font-size:11px;font-weight:600;color:#94a3b8;letter-spacing:0.8px">${leaf(esc(label))}</p>` : ''}${bodyHtml}${authorHtml}</section>`
    }

    // 默认 bar
    const bodyHtml = renderRichParagraphs(
      content,
      t,
      'margin:0 0 6px;font-size:15px;line-height:1.82;color:#334155;text-align:left',
    )
    return `<section style="margin:22px 0;padding:14px 18px;border-left:4px solid ${p.accent};background:${p.light};border-radius:0 10px 10px 0">${label ? `<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1.2px;color:${p.accent}">${leaf(esc(label))}</p>` : ''}${bodyHtml}${authorHtml}</section>`
  },
}
