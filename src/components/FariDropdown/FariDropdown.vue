<script setup lang="ts">
import type { FariDropdownProps, FariDropdownItem } from './FariDropdown.types'

const props = defineProps<FariDropdownProps>()

const emit = defineEmits<{
  select: [item: FariDropdownItem]
}>()

function handleSelect(item: FariDropdownItem) {
  emit('select', item)
}
</script>

<template>
  <details class="relative inline-block text-left">
    <summary class="list-none">
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span>{{ label }}</span>
        <span class="h-4 w-4">▾</span>
      </button>
    </summary>

    <div
      class="absolute right-0 z-10 mt-2 w-48 rounded-md border border-input bg-background py-1 shadow-lg"
    >
      <button
        v-for="item in items"
        :key="item.value"
        type="button"
        class="flex w-full cursor-pointer items-center px-3 py-2 text-left text-sm text-foreground hover:bg-accent hover:text-accent-foreground"
        @click="handleSelect(item)"
      >
        {{ item.label }}
      </button>
    </div>
  </details>
</template>


