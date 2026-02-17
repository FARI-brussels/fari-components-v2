<script setup lang="ts">
import type { FariSelectProps } from './FariSelect.types'
import { computed } from 'vue'

import { cn } from '@/utils/cn'

const props = withDefaults(defineProps<FariSelectProps>(), {
  modelValue: '',
  placeholder: '',
  disabled: false,
  options: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const selectClass = computed(() =>
  cn(
    [
      'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm',
      'text-foreground',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'disabled:cursor-not-allowed disabled:opacity-50',
    ],
    props.class,
  ),
)

function onChange(event: Event) {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <select
    :name="name"
    :value="modelValue"
    :disabled="disabled"
    :class="selectClass"
    @change="onChange"
  >
    <option
      v-if="placeholder"
      disabled
      value=""
    >
      {{ placeholder }}
    </option>
    <option
      v-for="option in options"
      :key="option.value"
      :value="option.value"
    >
      {{ option.label }}
    </option>
  </select>
</template>


