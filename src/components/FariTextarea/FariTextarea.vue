<script setup lang="ts">
import type { FariTextareaProps } from './FariTextarea.types'
import { computed } from 'vue'

import { cn } from '@/utils/cn'

const props = withDefaults(defineProps<FariTextareaProps>(), {
  modelValue: '',
  placeholder: '',
  rows: 4,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | null]
}>()

const textareaClass = computed(() =>
  cn(
    [
      'flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm',
      'placeholder:text-muted-foreground',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'disabled:cursor-not-allowed disabled:opacity-50',
    ],
    props.class,
  ),
)

function onInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :value="modelValue ?? ''"
    :placeholder="placeholder"
    :rows="rows"
    :disabled="disabled"
    :class="textareaClass"
    @input="onInput"
  />
</template>


