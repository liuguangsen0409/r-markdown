import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME, esc, leaf, resolveColor, themePalette } from './_utils'

const DEFAULT_SERIES_COLORS = [
  '#4f46e5',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#06b6d4',
  '#8b5cf6',
  '#ec4899',
]

export const Chart_DA01 = {
  render(attrs: Record<string, string> = {}, _body = '', t: ThemeColors = DEFAULT_THEME): string {
    const type = (attrs.type || 'bar').trim().toLowerCase()
    const labels = (attrs.labels || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const rawValues = (attrs.values || '').trim()
    if (!rawValues) return ''

    const seriesValues = rawValues
      .split(';')
      .map((g) => g.split(',').map((n) => parseFloat(n.trim()) || 0))
    const primary = seriesValues[0] || []
    if (!primary.length) return ''

    const p = themePalette(t, attrs.color)
    const customColors = (attrs.colors || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((c) => resolveColor(c, p.accent))
    const palette = customColors.length
      ? customColors
      : [p.accent, ...DEFAULT_SERIES_COLORS.slice(1)]
    const title = (attrs.title || '').trim()
    const unit = (attrs.unit || '').trim()
    const legends = (attrs.legends || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const w = Math.max(260, parseInt(attrs.width || '375', 10) || 375)
    const h = Math.max(160, parseInt(attrs.height || '230', 10) || 230)
    const padL = 38
    const padR = 16
    const padT = 24
    const padB = 34
    const innerW = w - padL - padR
    const innerH = h - padT - padB
    const maxVal = Math.max(1, ...seriesValues.flat())

    let svgBody = ''

    if (type === 'pie') {
      const total = primary.reduce((a, b) => a + Math.max(0, b), 0) || 1
      const cx = Math.round(w / 2)
      const cy = Math.round(h / 2)
      const r = Math.min(innerW, innerH) / 2 - 6
      let startAngle = -Math.PI / 2
      primary.forEach((val, idx) => {
        const ratio = Math.max(0, val) / total
        const endAngle = startAngle + ratio * Math.PI * 2
        const x1 = cx + r * Math.cos(startAngle)
        const y1 = cy + r * Math.sin(startAngle)
        const x2 = cx + r * Math.cos(endAngle)
        const y2 = cy + r * Math.sin(endAngle)
        const largeArc = ratio > 0.5 ? 1 : 0
        const fill = palette[idx % palette.length]
        if (ratio >= 0.999) {
          svgBody += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${esc(fill)}"/>`
        } else {
          svgBody += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${esc(fill)}" stroke="#ffffff" stroke-width="1.5"/>`
        }
        startAngle = endAngle
      })
      const legendHtml = primary
        .map((val, idx) => {
          const pct = Math.round((Math.max(0, val) / total) * 100)
          const color = palette[idx % palette.length]
          const lbl = labels[idx] || `#${idx + 1}`
          return `<span style="display:inline-flex;align-items:center;gap:4px;font-size:11.5px;color:#475569"><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${esc(color)};font-size:0;line-height:0"><span leaf=""><br></span></span>${leaf(esc(lbl) + ' ' + val + unit + ' (' + pct + '%)')}</span>`
        })
        .join('')
      return `<section style="margin:22px 0;padding:16px;border-radius:12px;background:#ffffff;border:1px solid #e2e8f0;text-align:center">${title ? `<p style="margin:0 0 10px;font-size:15px;font-weight:700;color:#111827">${leaf(esc(title))}</p>` : ''}<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;height:auto;display:block;margin:0 auto">${svgBody}</svg><section style="margin-top:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:10px">${legendHtml}</section></section>`
    }

    // 网格线
    for (let g = 0; g <= 3; g++) {
      const gy = padT + (innerH / 3) * g
      const gv = Math.round(maxVal - (maxVal / 3) * g)
      svgBody += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>`
      svgBody += `<text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#94a3b8">${gv}</text>`
    }

    if (type === 'line') {
      seriesValues.forEach((series, si) => {
        const stroke = palette[si % palette.length]
        const stepX = series.length > 1 ? innerW / (series.length - 1) : innerW
        const pts = series.map((v, idx) => ({
          x: padL + idx * stepX,
          y: padT + innerH - (v / maxVal) * innerH,
          v,
        }))
        const d = pts
          .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
          .join(' ')
        svgBody += `<path d="${d}" fill="none" stroke="${esc(stroke)}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
        pts.forEach((pt) => {
          svgBody += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.5" fill="#ffffff" stroke="${esc(stroke)}" stroke-width="2"/>`
          if (si === 0) {
            svgBody += `<text x="${pt.x.toFixed(1)}" y="${(pt.y - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="#475569">${pt.v}${esc(unit)}</text>`
          }
        })
      })
      labels.forEach((lbl, idx) => {
        const stepX = labels.length > 1 ? innerW / (labels.length - 1) : innerW
        const x = padL + idx * stepX
        svgBody += `<text x="${x.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10" fill="#64748b">${esc(lbl)}</text>`
      })
    } else if (type === 'scatter') {
      const groups = rawValues.split('|')
      groups.forEach((g, gi) => {
        const fill = palette[gi % palette.length]
        const pairs = g
          .split(';')
          .map((pair) => pair.split(',').map((n) => parseFloat(n.trim()) || 0))
          .filter((pair) => pair.length >= 2)
        const maxX = Math.max(1, ...pairs.map((q) => q[0]))
        const maxY = Math.max(1, ...pairs.map((q) => q[1]))
        pairs.forEach(([xVal, yVal]) => {
          const cx = padL + (xVal / maxX) * innerW
          const cy = padT + innerH - (yVal / maxY) * innerH
          svgBody += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" fill="${esc(fill)}" fill-opacity="0.82"/>`
        })
      })
    } else {
      // bar 默认柱状图
      const groupCount = primary.length
      const seriesCount = seriesValues.length
      const slotW = innerW / groupCount
      const barW = Math.max(8, Math.min(36, (slotW * 0.68) / seriesCount))
      seriesValues.forEach((series, si) => {
        series.forEach((v, idx) => {
          const bh = Math.max(2, (v / maxVal) * innerH)
          const gx = padL + idx * slotW + (slotW - barW * seriesCount) / 2 + si * barW
          const gy = padT + innerH - bh
          const fill =
            seriesCount === 1 && customColors.length > 1
              ? palette[idx % palette.length]
              : palette[si % palette.length]
          svgBody += `<rect x="${gx.toFixed(1)}" y="${gy.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${esc(fill)}"/>`
          svgBody += `<text x="${(gx + barW / 2).toFixed(1)}" y="${(gy - 5).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#475569">${v}${esc(unit)}</text>`
        })
      })
      labels.forEach((lbl, idx) => {
        const cx = padL + idx * slotW + slotW / 2
        svgBody += `<text x="${cx.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10" fill="#64748b">${esc(lbl)}</text>`
      })
    }

    const legendHtml = legends.length
      ? `<section style="margin-top:8px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px">${legends
          .map(
            (lg, idx) =>
              `<span style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:#475569"><span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:${esc(palette[idx % palette.length])};font-size:0;line-height:0"><span leaf=""><br></span></span>${leaf(esc(lg))}</span>`,
          )
          .join('')}</section>`
      : ''

    return `<section style="margin:22px 0;padding:16px;border-radius:12px;background:#ffffff;border:1px solid #e2e8f0;text-align:center">${title ? `<p style="margin:0 0 10px;font-size:15px;font-weight:700;color:#111827">${leaf(esc(title))}</p>` : ''}<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;height:auto;display:block;margin:0 auto">${svgBody}</svg>${legendHtml}</section>`
  },
}
