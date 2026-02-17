import type { VariantProps } from '@/utils/variants'
import { cva } from '@/utils/variants'

export const fariLinkVariants = cva(
  [
    'inline-flex items-center gap-1 text-sm font-medium',
    'transition-colors cursor-pointer',
  ],
  {
    variants: {
      variant: {
        default: 'text-primary underline-offset-4 hover:underline active:text-primary/80',
        muted: 'text-muted-foreground hover:text-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)
export type FariLinkVariants = VariantProps<typeof fariLinkVariants>
