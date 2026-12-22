<script setup>
import { computed, ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/projects'

defineEmits(['open-project'])

const ALL = 'Semua'
const count = (category) =>
  category === ALL ? projects.length : projects.filter((project) => project.category === category).length
const categories = [ALL, ...[...new Set(projects.map((project) => project.category))].sort((a, b) => count(b) - count(a))]

const active = ref(ALL)
const filtered = computed(() =>
  active.value === ALL ? projects : projects.filter((project) => project.category === active.value),
)
</script>

<template>
  <section id="projects" aria-labelledby="projects-title" class="section bg-mist">
    <div class="wrap">
      <SectionHeading id="projects-title" title="Project yang pernah saya bangun" text="Buka detail untuk melihat problem yang dijawab dan fitur tiap project." />

      <div v-reveal>
        <div role="group" aria-label="Filter kategori project" class="mb-8 flex flex-wrap gap-2">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="min-h-11 cursor-pointer rounded-full border px-5 text-sm font-bold transition active:scale-95"
            :class="active === category ? 'border-primary bg-primary text-white' : 'border-line bg-white text-muted hover:border-primary hover:text-primary'"
            :aria-pressed="active === category"
            @click="active = category"
          >
            {{ category }}
            <span class="ml-1 font-semibold opacity-70">{{ count(category) }}</span>
          </button>
        </div>

        <p class="sr-only" aria-live="polite">{{ filtered.length }} project ditampilkan</p>

        <TransitionGroup tag="ul" name="grid" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="project in filtered" :key="project.id">
            <ProjectCard :project="project" @open="$emit('open-project', project.id)" />
          </li>
        </TransitionGroup>
      </div>
    </div>
  </section>
</template>
