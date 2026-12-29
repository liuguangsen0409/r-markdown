import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, renderRichParagraphs, themePalette } from './_utils'

export const TipCard_CA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const variant = (attrs.variant || 'badge').trim().toLowerCase()
    const content = (body || '').trim()
    const defaultLabels: Record<string, string> = {
      badge: '提示',
      pitfall: '避坑提醒',
      warning: '注意',
      minimal: '小贴士',
    }
    const label = attrs.label ?? (defaultLabels[variant] || '提示')

    const presetColors: Record<string, { main: string; bg: string; border: string; icon: string }> =
      {
        pitfall: { main: '#b91c1c', bg: '#fef2f2', border: '#fecaca', icon: '🚫' },
        warning: { main: '#b45309', bg: '#fffbeb', border: '#fde68a', icon: '⚠️' },
      }

    const p = themePalette(t, attrs.color)
    const scheme =
      !attrs.color && presetColors[variant]
        ? presetColors[variant]
        : {
            main: p.accent,
            bg: p.light,
            border: p.border,
            icon: variant === 'pitfall' ? '🚫' : variant === 'warning' ? '⚠️' : '💡',
          }

    const bodyHtml = renderRichParagraphs(
      content,
      t,
      'margin:0 0 6px;font-size:14px;line-height:1.78;color:#334155;text-align:left',
    )

    if (variant === 'minimal') {
      return `<section style="margin:20px 0;padding:12px 16px;border-left:3px solid ${scheme.main};background:#f8fafc;border-radius:0 6px 6px 0">${label ? `<p style="margin:0 0 4px;font-size:12px;font-weight:700;color:${scheme.main}">${leaf(esc(label))}</p>` : ''}${bodyHtml}</section>`
    }

    if (variant === 'warning' || variant === 'pitfall') {
      return `<section style="margin:20px 0;padding:14px 16px;background:${scheme.bg};border:1px solid ${scheme.border};border-left:4px solid ${scheme.main};border-radius:8px">${label ? `<p style="margin:0 0 6px;font-size:13px;font-weight:700;color:${scheme.main}">${leaf(scheme.icon + ' ' + esc(label))}</p>` : ''}${bodyHtml}</section>`
    }

    // 默认 badge（胶囊标题徽章）
    return `<section style="margin:22px 0;padding:14px 16px;background:${scheme.bg};border:1px solid ${scheme.border};border-radius:10px">${label ? `<p style="margin:0 0 8px"><span style="display:inline-block;padding:2px 10px;border-radius:999px;background:${scheme.main};color:#ffffff;font-size:11.5px;font-weight:700;letter-spacing:0.6px">${leaf(scheme.icon + ' ' + esc(label))}</span></p>` : ''}${bodyHtml}</section>`
  },
}
