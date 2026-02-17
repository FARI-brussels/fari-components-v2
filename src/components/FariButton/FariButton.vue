<script setup lang="ts">
import type { FariButtonProps } from './FariButton.types'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'

import { cn } from '@/utils/cn'
import { fariButtonVariants } from './FariButton.variants'

const props = withDefaults(defineProps<FariButtonProps>(), {
  as: 'button',
  variant: 'default',
  size: 'default',
  asChild: false,
})

const buttonClass = computed(() =>
  cn(fariButtonVariants({ variant: props.variant, size: props.size }), props.class),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="buttonClass"
    :disabled="disabled"
  >
    <slot />
  </Primitive>
</template>
