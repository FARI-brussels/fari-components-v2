import type { HTMLAttributes } from 'vue'

export interface FariDropdownItem {
  label: string
  value: string
}

export interface FariDropdownProps {
  /** Button label */
  label: string
  /** Items to render in the dropdown */
  items: FariDropdownItem[]
  /** Additional CSS classes for the trigger button */
  class?: HTMLAttributes['class']
}


