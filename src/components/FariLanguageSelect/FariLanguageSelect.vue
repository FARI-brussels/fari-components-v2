<script setup lang="ts">
import type { FariLanguageSelectProps } from './FariLanguageSelect.types'
import type { FariSelectOption } from '@/components/FariSelect'
import { computed } from 'vue'

import { FariSelect } from '@/components/FariSelect'
import { cn } from '@/utils/cn'

const props = withDefaults(defineProps<FariLanguageSelectProps>(), {
  modelValue: 'en',
  options: (): FariSelectOption[] => [
    { label: 'English', value: 'en' },
    { label: 'Français', value: 'fr' },
    { label: 'Deutsch', value: 'de' },
  ],
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const selectClass = computed(() => cn('w-40', props.class))

function handleUpdate(value: string) {
  emit('update:modelValue', value)
}
</script>

<template>
  <FariSelect
    :model-value="modelValue"
    :options="options"
    placeholder="Select language"
    :class="selectClass"
    @update:model-value="handleUpdate"
  />
</template>


