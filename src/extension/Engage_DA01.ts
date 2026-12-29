import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, themePalette } from './_utils'

export const Engage_DA01 = {
  render(attrs: Record<string, string> = {}, _body = '', t: ThemeColors = DEFAULT_THEME): string {
    const p = themePalette(t, attrs.color)
    const title = attrs.title || '希望这篇文章对你有帮助'
    const label = attrs.label || 'THANKS FOR READING'

    return `<section style="margin:32px 0 12px;padding:22px 20px;border-radius:14px;background:${p.light};border:1px solid ${p.border};text-align:center"><p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:2px;color:${p.accent}">${leaf(esc(label))}</p><p style="margin:0 0 14px;font-size:16px;font-weight:700;color:#1e293b;line-height:1.5">${leaf(esc(title))}</p><section style="display:flex;justify-content:center;gap:20px;font-size:12.5px;color:#475569"><span>${leaf('👍 点赞')}</span><span>${leaf('↗️ 转发')}</span><span>${leaf('⭐ 在看')}</span></section></section>`
  },
}
