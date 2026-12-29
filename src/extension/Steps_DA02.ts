import type { ThemeColors } from '@/composables/useTheme'
import { Steps_DA01 } from './Steps_DA01'
import { DEFAULT_THEME } from './_utils'

export const Steps_DA02 = {
  render(attrs: Record<string, string> = {}, body = '', t: ThemeColors = DEFAULT_THEME): string {
    return Steps_DA01.render({ ...attrs, direction: attrs.direction || 'vertical' }, body, t)
  },
}
