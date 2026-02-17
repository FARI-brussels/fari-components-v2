<script setup lang="ts">
import type { FariIconButtonProps } from './FariIconButton.types'
import { FariButton } from '@/components/FariButton'

const props = withDefaults(defineProps<FariIconButtonProps>(), {
  as: 'button',
  variant: 'default',
})
</script>

<template>
  <FariButton
    :as="props.as"
    :variant="props.variant"
    size="icon"
    :aria-label="props.ariaLabel"
    :class="props.class"
  >
    <slot />
  </FariButton>
</template>
