import type { HTMLAttributes } from 'vue'
import type { FariLinkVariants } from './FariLink.variants'

export interface FariLinkProps {
  /** Destination URL */
  href: string
  /** Link target */
  target?: '_blank' | '_self' | '_parent' | '_top'
  /** Visual style variant */
  variant?: FariLinkVariants['variant']
  /** Additional CSS classes */
  class?: HTMLAttributes['class']
}
