<script setup lang="ts">
import type { FariContainerProps } from './FariContainer.types'
import { computed } from 'vue'

import { cn } from '@/utils/cn'

const props = withDefaults(defineProps<FariContainerProps>(), {
  as: 'div',
})

const containerClass = computed(() =>
  cn(
    'mx-auto w-full max-w-5xl px-4 py-6 md:px-6 md:py-8 lg:max-w-6xl lg:px-8 lg:py-10',
    props.class,
  ),
)
</script>

<template>
  <component
    :is="as"
    :class="containerClass"
  >
    <slot />
  </component>
</template>


