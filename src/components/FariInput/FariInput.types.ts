import type { HTMLAttributes, InputHTMLAttributes } from 'vue'

export interface FariInputProps {
  /** Input type */
  type?: InputHTMLAttributes['type']
  /** Input value (for v-model compatibility) */
  modelValue?: string | number | null
  /** Placeholder text */
  placeholder?: string
  /** Additional CSS classes */
  class?: HTMLAttributes['class']
  /** Disabled state */
  disabled?: boolean
}


