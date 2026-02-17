import type { HTMLAttributes, SelectHTMLAttributes } from 'vue'

export interface FariSelectOption {
  label: string
  value: string
}

export interface FariSelectProps {
  /** Select value (for v-model compatibility) */
  modelValue?: string
  /** Options to render */
  options: FariSelectOption[]
  /** Placeholder label shown when no value is selected */
  placeholder?: string
  /** Additional CSS classes */
  class?: HTMLAttributes['class']
  /** Native name attribute */
  name?: SelectHTMLAttributes['name']
  /** Disabled state */
  disabled?: boolean
}


