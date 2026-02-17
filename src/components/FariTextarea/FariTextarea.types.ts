import type { HTMLAttributes, TextareaHTMLAttributes } from 'vue'

export interface FariTextareaProps {
  /** Textarea value (for v-model compatibility) */
  modelValue?: string | null
  /** Placeholder text */
  placeholder?: string
  /** Number of rows */
  rows?: TextareaHTMLAttributes['rows']
  /** Additional CSS classes */
  class?: HTMLAttributes['class']
  /** Disabled state */
  disabled?: boolean
}


