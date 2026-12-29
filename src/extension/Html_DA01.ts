import type { ThemeColors } from '@/composables/useTheme'
import { DEFAULT_THEME } from './_utils'

export const Html_DA01 = {
  render(_attrs: Record<string, string> = {}, body = '', _t: ThemeColors = DEFAULT_THEME): string {
    return body || ''
  },
}
