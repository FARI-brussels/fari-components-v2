import type { HTMLAttributes } from 'vue'

export type FariContainerAs = 'div' | 'section' | 'main'

export interface FariContainerProps {
  /** Element to render as */
  as?: FariContainerAs
  /** Additional CSS classes */
  class?: HTMLAttributes['class']
}
