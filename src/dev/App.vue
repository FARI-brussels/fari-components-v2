<script setup lang="ts">
import { ref } from 'vue'
import { FariButton } from '@/components/FariButton'

const count = ref(0)
const isLoading = ref(false)

function handleClick() {
  isLoading.value = true
  setTimeout(() => {
    count.value++
    isLoading.value = false
  }, 1000)
}
</script>

<template>
  <div class="min-h-screen bg-background p-8">
    <div class="mx-auto max-w-3xl space-y-8">
      <h1 class="text-3xl font-bold">FARI UI - Dev Playground</h1>

      <!-- Button Variants -->
      <section class="space-y-4">
        <h2 class="text-xl font-semibold">Button Variants</h2>
        <div class="flex flex-wrap gap-4">
          <FariButton variant="default">Default</FariButton>
          <FariButton variant="secondary">Secondary</FariButton>
          <FariButton variant="outline">Outline</FariButton>
          <FariButton variant="ghost">Ghost</FariButton>
          <FariButton variant="link">Link</FariButton>
          <FariButton variant="destructive">Destructive</FariButton>
        </div>
      </section>

      <!-- Button Sizes -->
      <section class="space-y-4">
        <h2 class="text-xl font-semibold">Button Sizes</h2>
        <div class="flex flex-wrap items-center gap-4">
          <FariButton size="sm">Small</FariButton>
          <FariButton size="default">Default</FariButton>
          <FariButton size="lg">Large</FariButton>
          <FariButton size="icon">🔥</FariButton>
        </div>
      </section>

      <!-- Button States -->
      <section class="space-y-4">
        <h2 class="text-xl font-semibold">Button States</h2>
        <div class="flex flex-wrap gap-4">
          <FariButton disabled>Disabled</FariButton>
          <FariButton @click="handleClick">
            Clicked {{ count }} times
          </FariButton>
        </div>
      </section>

      <!-- Button as Link -->
      <section class="space-y-4">
        <h2 class="text-xl font-semibold">Button as Link</h2>
        <div class="flex flex-wrap gap-4">
          <FariButton as="a" href="https://google.com" target="_blank">
            External Link
          </FariButton>
          <FariButton as="a" href="#top" variant="outline">
            Anchor Link
          </FariButton>
        </div>
      </section>
    </div>
  </div>
</template>