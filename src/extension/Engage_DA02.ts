import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, resolveColor, withAlpha } from './_utils'

export const Engage_DA02 = {
  render(attrs: Record<string, string> = {}, _body = '', t: ThemeColors = DEFAULT_THEME): string {
    const title = attrs.title || '感谢你的阅读与支持！'
    const subtitle = attrs.subtitle || '喜欢就互动一下吧～ 💚'
    const rawColors = (attrs.color || 'red|green|yellow')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)
    const c1 = resolveColor(rawColors[0], '#ef4444')
    const c2 = resolveColor(rawColors[1] || rawColors[0], '#10b981')
    const c3 = resolveColor(rawColors[2] || rawColors[0], '#f59e0b')

    const items = [
      {
        label: '点赞',
        color: c1,
        svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="display:block;margin:0 auto"><path d="M12 21s-6.7-4.35-9.2-8.28C1.2 10.22 2.2 6.5 5.6 5.6c2.1-.55 4.2.35 5.4 2.05 1.2-1.7 3.3-2.6 5.4-2.05 3.4.9 4.4 4.62 2.8 7.12C18.7 16.65 12 21 12 21z" fill="${esc(c1)}"/></svg>`,
      },
      {
        label: '转发',
        color: c2,
        svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="display:block;margin:0 auto"><path d="M14 5l7 7-7 7v-4H8c-2.5 0-4.5 1-6 3 1-5 4-8 10-8h2V5z" fill="${esc(c2)}"/></svg>`,
      },
      {
        label: '推荐',
        color: c3,
        svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="display:block;margin:0 auto"><path d="M12 3l2.8 5.68 6.27.91-4.54 4.42 1.07 6.24L12 17.3l-5.6 2.95 1.07-6.24-4.54-4.42 6.27-.91L12 3z" fill="${esc(c3)}"/></svg>`,
      },
    ]

    const cols = items
      .map(
        (it) =>
          `<section style="flex:1;padding:12px 6px;border-radius:10px;background:${withAlpha(it.color, 0.08)};text-align:center">${it.svg}<p style="margin:6px 0 0;font-size:12px;font-weight:700;color:${esc(it.color)}">${leaf(it.label)}</p></section>`,
      )
      .join('')

    return `<section style="margin:32px 0 12px;padding:22px 18px;border-radius:14px;background:#ffffff;border:1px solid ${withAlpha(t.accent, 0.2)};box-shadow:0 6px 20px rgba(15,23,42,0.05);text-align:center"><p style="margin:0 0 4px;font-size:16.5px;font-weight:800;color:#111827;line-height:1.4">${leaf(esc(title))}</p><p style="margin:0 0 16px;font-size:13px;color:#64748b">${leaf(esc(subtitle))}</p><section style="display:flex;gap:10px">${cols}</section></section>`
  },
}
