import type { ThemeColors } from '@/composables/useTheme'
import { esc, leaf, lightenHex, darkenHex, withAlpha } from '@/utils/helpers'
import { inlineFormat } from '@/utils/inlineFormat'

export const NAMED_COLORS: Record<string, string> = {
  green: '#10b981',
  red: '#ef4444',
  yellow: '#f59e0b',
  amber: '#d97706',
  blue: '#3b82f6',
  indigo: '#4f46e5',
  purple: '#8b5cf6',
  violet: '#7c3aed',
  orange: '#f97316',
  pink: '#ec4899',
  teal: '#14b8a6',
  cyan: '#06b6d4',
  gray: '#64748b',
  grey: '#64748b',
  slate: '#475569',
  dark: '#1e293b',
  black: '#111827',
  white: '#ffffff',
}

/** 将命名色 / hex / rgb 解析为有效 CSS 颜色，空值回退到 fallback */
export function resolveColor(raw: string | undefined, fallback: string): string {
  const v = (raw || '').trim()
  if (!v) return fallback
  const lower = v.toLowerCase()
  if (NAMED_COLORS[lower]) return NAMED_COLORS[lower]
  return v
}

/** 从 ThemeColors + 可选覆写色推导出一组安全的内联颜色 */
export function themePalette(t?: ThemeColors, override?: string) {
  const baseAccent = t?.accent || '#4f46e5'
  const accent = resolveColor(override, baseAccent)
  const isHex = /^#[0-9a-fA-F]{6}$/.test(accent)
  return {
    accent,
    dark: isHex ? darkenHex(accent, 0.22) : t?.dark || accent,
    light: isHex ? lightenHex(accent, 0.9) : withAlpha(accent, 0.08),
    soft: withAlpha(accent, 0.1),
    border: isHex ? lightenHex(accent, 0.72) : withAlpha(accent, 0.25),
    mid: isHex ? lightenHex(accent, 0.45) : withAlpha(accent, 0.45),
  }
}

/** 安全包裹一个空装饰元素（避免被公众号编辑器清理） */
export function emptyLeaf(): string {
  return '<span leaf=""><br></span>'
}

/** Mac 红黄绿三圆点（纯内联样式、无 position/div，公众号安全） */
export function macDots(size = 10, gap = 6): string {
  const dot = (bg: string) =>
    `<span style="display:inline-block;width:${size}px;height:${size}px;border-radius:50%;background:${bg};font-size:0;line-height:0;overflow:hidden;vertical-align:middle">${emptyLeaf()}</span>`
  return `<section style="display:inline-flex;align-items:center;gap:${gap}px;flex-shrink:0;line-height:0">${dot('#FF5F56')}${dot('#FFBD2E')}${dot('#27C93F')}</section>`
}

/** 将多行文本按空行或换行拆分为公众号安全的 <p> 段落（保留行内样式） */
export function renderRichParagraphs(
  body: string,
  t: ThemeColors,
  pStyle: string,
  preserveLines = true,
): string {
  const trimmed = (body || '').replace(/\r\n?/g, '\n').trim()
  if (!trimmed) return ''
  const blocks = preserveLines ? trimmed.split('\n') : trimmed.split(/\n{2,}/)
  return blocks
    .map((line) => {
      const s = line.trim()
      if (!s) return `<p style="margin:0;height:8px;font-size:0;line-height:0">${emptyLeaf()}</p>`
      return `<p style="${pStyle}">${inlineFormat(s, t)}</p>`
    })
    .join('')
}

/** 默认兜底主题色（当调用方省略 t 时使用） */
export const DEFAULT_THEME: ThemeColors = {
  accent: '#4f46e5',
  dark: '#3730a3',
  light: '#eef2ff',
  border: '#c7d2fe',
  rgb: '79,70,229',
}

export { esc, leaf, withAlpha, lightenHex, darkenHex, inlineFormat }
