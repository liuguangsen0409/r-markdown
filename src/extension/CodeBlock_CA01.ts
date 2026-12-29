import hljs from 'highlight.js/lib/common'
import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, macDots, themePalette } from './_utils'

const DARK_HL: Record<string, string> = {
  keyword: '#c678dd',
  built_in: '#56b6c2',
  type: '#e5c07b',
  literal: '#56b6c2',
  number: '#d19a66',
  string: '#98c379',
  regexp: '#98c379',
  comment: '#7f848e',
  doctag: '#7f848e',
  meta: '#7f848e',
  title: '#61afef',
  attr: '#d19a66',
  attribute: '#d19a66',
  variable: '#e06c75',
  tag: '#e06c75',
  name: '#e06c75',
  params: '#cbd5e1',
  property: '#e06c75',
  operator: '#56b6c2',
  symbol: '#56b6c2',
  selector: '#e06c75',
  bullet: '#61afef',
  link: '#98c379',
  quote: '#98c379',
  addition: '#98c379',
  deletion: '#e06c75',
  section: '#61afef',
  function: '#61afef',
}

const LIGHT_HL: Record<string, string> = {
  keyword: '#7c3aed',
  built_in: '#0284c7',
  type: '#b45309',
  literal: '#0284c7',
  number: '#c2410c',
  string: '#15803d',
  regexp: '#15803d',
  comment: '#94a3b8',
  doctag: '#94a3b8',
  meta: '#64748b',
  title: '#2563eb',
  attr: '#b45309',
  attribute: '#b45309',
  variable: '#be123c',
  tag: '#be123c',
  name: '#be123c',
  params: '#334155',
  property: '#be123c',
  operator: '#0f766e',
  symbol: '#0f766e',
  selector: '#be123c',
  bullet: '#2563eb',
  link: '#15803d',
  quote: '#15803d',
  addition: '#15803d',
  deletion: '#be123c',
  section: '#2563eb',
  function: '#2563eb',
}

function highlightCodeLine(line: string, lang: string, isDark: boolean): string {
  const palette = isDark ? DARK_HL : LIGHT_HL
  let out: string
  try {
    out =
      lang && lang !== 'text' && hljs.getLanguage(lang)
        ? hljs.highlight(line, { language: lang }).value
        : hljs.highlightAuto(line).value
  } catch {
    out = esc(line)
  }
  return out.replace(/class="hljs-([a-z_]+)[^"]*"/g, (_m, cls: string) =>
    palette[cls] ? `style="color:${palette[cls]}"` : '',
  )
}

export const CodeBlock_CA01 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    const theme = (attrs.theme || 'dark-mac').trim().toLowerCase()
    const lang = (attrs.lang || 'javascript').trim()
    const title = (attrs.title || '').trim()
    const wrap = attrs.wrap !== 'false'
    const maxHeight = (attrs['max-height'] || '').trim()
    const isDark = theme === 'dark-mac' || theme === 'dark'
    const p = themePalette(t, attrs.color)

    const rawLines = (body || '')
      .replace(/\r\n?/g, '\n')
      .replace(/^\n+|\n+$/g, '')
      .split('\n')
    const lineStyle = wrap
      ? 'white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;'
      : 'white-space:nowrap;'
    const codeInner = rawLines
      .map((ln) => {
        const lead = (ln.match(/^[ \t]*/) || [''])[0]
        const indent = lead.replace(/\t/g, '  ').replace(/ /g, '&nbsp;')
        const rest = ln.slice(lead.length)
        const hl = rest
          ? highlightCodeLine(rest, lang, isDark).replace(/<\/span> <span/g, '</span>&nbsp;<span')
          : ''
        return `<section leaf="" style="${lineStyle}">${indent + hl || '&nbsp;'}</section>`
      })
      .join('')

    const scrollRules: string[] = []
    if (!wrap) scrollRules.push('overflow-x:auto;-webkit-overflow-scrolling:touch;')
    if (maxHeight && maxHeight !== 'none') {
      scrollRules.push(
        `max-height:${esc(maxHeight)};overflow-y:auto;-webkit-overflow-scrolling:touch;`,
      )
    }
    const headerLabel = title || lang

    if (theme === 'light-bar') {
      return `<section data-lang="${esc(lang)}" style="margin:20px 0;border-radius:8px;overflow:hidden;border:1px solid #e2e8f0;border-left:4px solid ${p.accent};background:#f8fafc;color:#1e293b"><section style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:#f1f5f9;border-bottom:1px solid #e2e8f0"><span style="font-size:11.5px;font-weight:700;color:${p.accent};letter-spacing:0.6px">${leaf(esc(headerLabel))}</span></section><section style="padding:14px 16px;font-size:12.5px;line-height:1.68;font-family:SFMono-Regular,Consolas,Monaco,monospace;${scrollRules.join('')}">${codeInner}</section></section>`
    }

    if (theme === 'light-mac') {
      return `<section data-lang="${esc(lang)}" style="margin:20px 0;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;background:#f8fafc;color:#1e293b"><section style="display:flex;align-items:center;justify-content:space-between;padding:9px 14px;background:#f1f5f9;border-bottom:1px solid #e2e8f0">${macDots(10, 6)}<span style="font-size:11px;font-weight:600;color:#64748b;letter-spacing:0.6px">${leaf(esc(headerLabel))}</span></section><section style="padding:14px 16px;font-size:12.5px;line-height:1.68;font-family:SFMono-Regular,Consolas,Monaco,monospace;${scrollRules.join('')}">${codeInner}</section></section>`
    }

    // 默认 dark-mac
    return `<section data-lang="${esc(lang)}" style="margin:20px 0;border-radius:10px;overflow:hidden;border:1px solid #1e293b;background:#1e1e2e;color:#cdd6f4;box-shadow:0 4px 14px rgba(15,23,42,0.16)"><section style="display:flex;align-items:center;justify-content:space-between;padding:9px 14px;background:#26263a;border-bottom:1px solid rgba(255,255,255,0.08)">${macDots(10, 6)}<span style="font-size:11px;font-weight:600;color:#94a3b8;letter-spacing:0.6px">${leaf(esc(headerLabel))}</span></section><section style="padding:14px 16px;font-size:12.5px;line-height:1.68;font-family:SFMono-Regular,Consolas,Monaco,monospace;${scrollRules.join('')}">${codeInner}</section></section>`
  },
}
