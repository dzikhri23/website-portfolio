<script setup>
import { ArrowUpRight } from '@lucide/vue'
import { asset } from '../composables/assets'

defineProps({ project: { type: Object, required: true } })
defineEmits(['open'])
</script>

<template>
  <article
    class="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lift has-[button:focus-visible]:border-primary has-[button:focus-visible]:shadow-lift"
  >
    <div class="aspect-[16/10] overflow-hidden bg-primary-soft">
      <img
        :src="asset(project.image)"
        :alt="`Ilustrasi ${project.name}`"
        width="640"
        height="400"
        loading="lazy"
        decoding="async"
        class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <div class="flex flex-1 flex-col p-6">
      <p class="flex items-center justify-between gap-3 text-sm">
        <span class="tag bg-primary-soft text-primary-dark">{{ project.category }}</span>
        <span v-if="project.year" class="font-bold text-muted">{{ project.year }}</span>
      </p>
      <h3 class="mt-3 text-xl leading-tight font-bold">{{ project.name }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-muted">{{ project.description }}</p>

      <ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Teknologi">
        <li v-for="item in project.tech" :key="item" class="rounded-md bg-mist px-2 py-1 text-xs font-bold">{{ item }}</li>
        <li v-if="!project.tech.length" class="rounded-md border border-dashed border-muted/40 px-2 py-0.5 text-xs font-semibold text-muted">
          [Teknologi]
        </li>
      </ul>

      <div class="mt-auto pt-5">
        <!-- after:inset-0 membuat seluruh kartu bisa diklik -->
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 font-bold text-primary after:absolute after:inset-0"
          :aria-label="`Lihat detail ${project.name}`"
          @click="$emit('open')"
        >
          Lihat detail
          <ArrowUpRight class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </article>
</template>
