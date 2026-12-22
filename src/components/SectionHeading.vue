<script setup>
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  text: { type: String, default: '' },
})
</script>

<template>
  <header v-reveal class="mb-10 flex flex-col gap-4 sm:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
    <h2 :id="id" class="heading max-w-2xl">{{ title }}</h2>
    <p v-if="text" class="max-w-md leading-relaxed text-muted">{{ text }}</p>
    <slot />
  </header>
</template>
