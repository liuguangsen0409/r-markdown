import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, macDots, renderRichParagraphs, themePalette } from './_utils'

export const Prompt_CA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const variant = (attrs.variant || 'light-mac').trim().toLowerCase()
    const title = attrs.title ?? (variant === 'inline-cmd' ? 'CMD' : 'PROMPT')
    const maxHeight = (attrs['max-height'] ?? '180px').trim()
    const p = themePalette(t, attrs.color)
    const content = (body || '').trim()

    if (variant === 'inline-prompt') {
      return `<section style="margin:18px 0;padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-left:3px solid ${p.accent};border-radius:6px;font-size:13.5px;line-height:1.7;color:#334155;word-break:break-word;overflow-wrap:break-word">${title ? `<span style="display:inline-block;margin-right:8px;padding:1px 6px;border-radius:3px;background:${p.soft};color:${p.accent};font-size:11px;font-weight:700;letter-spacing:0.5px;vertical-align:middle">${leaf(esc(title))}</span>` : ''}<span style="vertical-align:middle">${renderRichParagraphs(content, t, 'margin:0;display:inline;font-size:13.5px;line-height:1.7;color:#334155', false) || leaf('')}</span></section>`
    }

    if (variant === 'inline-cmd') {
      return `<section style="margin:18px 0;padding:10px 14px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;line-height:1.65;color:#1e293b;font-family:Menlo,Consolas,Monaco,monospace;word-break:break-all;overflow-wrap:anywhere">${title ? `<span style="display:inline-block;margin-right:8px;color:${p.accent};font-weight:700">${leaf(esc(title) + ' $')}</span>` : `<span style="color:${p.accent};font-weight:700;margin-right:6px">${leaf('$')}</span>`}<span>${leaf(esc(content).replace(/\n/g, '<br>'))}</span></section>`
    }

    const scrollStyle =
      maxHeight && maxHeight !== 'none'
        ? `max-height:${esc(maxHeight)};overflow-y:auto;-webkit-overflow-scrolling:touch;`
        : ''

    if (variant === 'dark-mac') {
      const bodyHtml = renderRichParagraphs(
        content,
        t,
        'margin:0 0 8px;font-size:13.5px;line-height:1.75;color:#e2e8f0;text-align:left;white-space:pre-wrap;word-break:break-word;overflow-wrap:break-word',
      )
      return `<section style="margin:20px 0;border-radius:10px;overflow:hidden;border:1px solid #1e293b;background:#0f172a;box-shadow:0 4px 14px rgba(15,23,42,0.16)"><section style="display:flex;align-items:center;justify-content:space-between;padding:9px 14px;background:#1e293b;border-bottom:1px solid rgba(255,255,255,0.08)">${macDots(10, 6)}${title ? `<span style="font-size:11px;font-weight:600;color:#94a3b8;letter-spacing:1px">${leaf(esc(title))}</span>` : '<span leaf=""><br></span>'}</section><section style="padding:14px 16px;${scrollStyle}">${bodyHtml}</section></section>`
    }

    if (variant === 'light-bar') {
      const bodyHtml = renderRichParagraphs(
        content,
        t,
        'margin:0 0 8px;font-size:13.5px;line-height:1.78;color:#334155;text-align:left;white-space:pre-wrap;word-break:break-word;overflow-wrap:break-word',
      )
      return `<section style="margin:20px 0;border-radius:8px;overflow:hidden;border:1px solid #e2e8f0;border-left:4px solid ${p.accent};background:#f8fafc"><section style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:#f1f5f9;border-bottom:1px solid #e2e8f0">${title ? `<span style="font-size:11.5px;font-weight:700;color:${p.accent};letter-spacing:0.8px">${leaf(esc(title))}</span>` : '<span leaf=""><br></span>'}</section><section style="padding:14px 16px;${scrollStyle}">${bodyHtml}</section></section>`
    }

    // 默认 light-mac（浅灰 Mac 圆点固定顶栏 + 可滚动正文）
    const bodyHtml = renderRichParagraphs(
      content,
      t,
      'margin:0 0 8px;font-size:13.5px;line-height:1.78;color:#334155;text-align:left;white-space:pre-wrap;word-break:break-word;overflow-wrap:break-word',
    )
    return `<section style="margin:20px 0;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;background:#f8fafc"><section style="display:flex;align-items:center;justify-content:space-between;padding:9px 14px;background:#f1f5f9;border-bottom:1px solid #e2e8f0">${macDots(10, 6)}${title ? `<span style="font-size:11px;font-weight:600;color:${p.accent};letter-spacing:0.8px">${leaf(esc(title))}</span>` : '<span leaf=""><br></span>'}</section><section style="padding:14px 16px;${scrollStyle}">${bodyHtml}</section></section>`
  },
}
