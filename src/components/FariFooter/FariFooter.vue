<script setup lang="ts">
import type { FariFooterProps } from './FariFooter.types'
import { computed } from 'vue'

import { cn } from '@/utils/cn'

const props = defineProps<FariFooterProps>()

const footerClass = computed(() =>
  cn(
    'border-t border-input bg-background/80 backdrop-blur-sm text-sm text-muted-foreground',
    'mt-10',
  ),
)
</script>

<template>
  <footer :class="footerClass">
    <div class="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 md:px-6">
      <div class="flex items-center gap-2">
        <slot name="brand">
          <span class="font-semibold text-foreground">FARI UI</span>
        </slot>
      </div>
      <div class="flex items-center gap-4">
        <slot>
          <span>© {{ new Date().getFullYear() }} FARI. All rights reserved.</span>
        </slot>
      </div>
    </div>
  </footer>
</template>


