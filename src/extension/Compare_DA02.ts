import type { ThemeColors } from '@/composables/useTheme'
import { Compare_DA01 } from './Compare_DA01'
import { DEFAULT_THEME } from './_utils'

export const Compare_DA02 = {
  render(
    attrs: Record<string, string> = {},
    body = '',
    t: ThemeColors = DEFAULT_THEME,
    inlineRenderer?: (md: string) => string,
  ): string {
    return Compare_DA01.render({ ...attrs, direction: 'vertical' }, body, t, inlineRenderer)
  },
}
