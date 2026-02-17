<script setup lang="ts">
import type { FariLinkProps } from './FariLink.types'
import { computed } from 'vue'

import { cn } from '@/utils/cn'
import { fariLinkVariants } from './FariLink.variants'

const props = withDefaults(defineProps<FariLinkProps>(), {
  target: '_self',
  variant: 'default',
})

const linkClass = computed(() =>
  cn(fariLinkVariants({ variant: props.variant }), props.class),
)
</script>

<template>
  <a
    :href="href"
    :target="target"
    :class="linkClass"
  >
    <span
      v-if="$slots.prepend"
      class="inline-flex items-center justify-center"
    >
      <slot name="prepend" />
    </span>

    <span class="inline-flex items-center justify-center">
      <slot />
    </span>

    <span
      v-if="$slots.append"
      class="inline-flex items-center justify-center"
    >
      <slot name="append" />
    </span>
  </a>
</template>


