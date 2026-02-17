import type { HTMLAttributes } from 'vue'
import type { FariButtonVariants } from '@/components/FariButton'

export type FariIconButtonAs = 'button' | 'a'

export interface FariIconButtonProps {
  /** Element to render as */
  as?: FariIconButtonAs
  /** Visual style variant */
  variant?: FariButtonVariants['variant']
  /** Accessible label describing the icon action */
  ariaLabel: string
  /** Additional CSS classes */
  class?: HTMLAttributes['class']
}
