import type { HTMLAttributes } from 'vue'
import type { FariSelectOption } from '@/components/FariSelect'

export interface FariLanguageSelectProps {
  /** Current language code */
  modelValue?: string
  /** Available language options */
  options?: FariSelectOption[]
  /** Additional CSS classes */
  class?: HTMLAttributes['class']
}


