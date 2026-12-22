<script setup>
import { Code, Database, PanelsTopLeft, Wrench } from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import { skillGroups } from '../data/skills'

const styles = {
  frontend: { icon: PanelsTopLeft, tile: 'bg-primary text-white', chip: 'hover:border-primary hover:bg-primary-soft' },
  backend: { icon: Database, tile: 'bg-ink text-white', chip: 'hover:border-ink hover:bg-mist' },
  tools: { icon: Wrench, tile: 'bg-accent text-ink', chip: 'hover:border-accent hover:bg-accent-soft' },
}
const fallback = { icon: Code, tile: 'bg-primary-soft text-primary', chip: 'hover:border-primary' }
const styleFor = (id) => styles[id] ?? fallback
</script>

<template>
  <section id="skills" aria-labelledby="skills-title" class="section">
    <div class="wrap">
      <SectionHeading id="skills-title" title="Yang saya pakai untuk membangun" text="Dari tampilan, pengolahan data, sampai alat bantu kerja sehari-hari." />

      <div class="space-y-4">
        <article
          v-for="(group, i) in skillGroups"
          :key="group.id"
          v-reveal="i * 80"
          class="card grid gap-6 p-6 sm:p-8 md:grid-cols-[19rem_1fr] md:items-center"
        >
          <div class="flex items-center gap-4">
            <span class="grid size-14 shrink-0 place-items-center rounded-2xl" :class="styleFor(group.id).tile">
              <component :is="styleFor(group.id).icon" class="size-6" aria-hidden="true" />
            </span>
            <div>
              <h3 class="text-2xl font-bold">{{ group.title }}</h3>
              <p class="text-sm leading-snug text-muted">{{ group.summary }}</p>
            </div>
          </div>
          <ul class="flex flex-wrap gap-2.5">
            <li
              v-for="item in group.items"
              :key="item"
              class="rounded-xl border border-line px-4 py-2.5 text-sm font-bold transition duration-200 hover:-translate-y-0.5"
              :class="styleFor(group.id).chip"
            >
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
