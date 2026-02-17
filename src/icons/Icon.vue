<script setup lang="ts">
import { Icon as IconifyIcon } from '@iconify/vue'
import { computed } from 'vue'
import { cn } from '@/utils/cn'

export interface IconProps {
  name: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  class?: string
  label?: string
}

const props = withDefaults(defineProps<IconProps>(), { size: 'md' })

const sizeClasses = {
  xs: 'h-3 w-3',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-8 w-8',
}

const iconClass = computed(() =>
  cn('inline-block shrink-0', sizeClasses[props.size], props.class),
)
</script>

<template>
  <IconifyIcon
    :icon="name"
    :class="iconClass"
    :aria-label="label"
    :aria-hidden="!label"
  />
</template>