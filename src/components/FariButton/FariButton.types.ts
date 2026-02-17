import type { HTMLAttributes } from 'vue'
import type { FariButtonVariants } from './FariButton.variants'

export type FariButtonAs = 'button' | 'a'

export interface FariButtonProps {
  /** Element to render as */
  as?: FariButtonAs
  /** Visual style variant */
  variant?: FariButtonVariants['variant']
  /** Size of the button */
  size?: FariButtonVariants['size']
  /** HTML button type (only when as="button") */
  type?: 'button' | 'submit' | 'reset'
  /** Link href (only when as="a") */
  href?: string
  /** Link target (only when as="a") */
  target?: '_blank' | '_self'
  /** Disables the button */
  disabled?: boolean
  /** Additional CSS classes */
  class?: HTMLAttributes['class']

  asChild?: boolean
}
