<script setup>
import SectionHeading from './SectionHeading.vue'
import { experiences, transferableSkills } from '../data/experiences'
</script>

<template>
  <section id="experience" aria-labelledby="experience-title" class="section">
    <div class="wrap">
      <SectionHeading id="experience-title" title="Pengalaman kerja" text="IT maupun non-IT, keduanya membantu saya memahami orang yang akan memakai sebuah sistem." />

      <ol>
        <li v-for="item in experiences" :key="item.id" v-reveal class="group relative pb-6 pl-9 last:pb-0 sm:pl-12">
          <span class="absolute top-9 -bottom-9 left-[0.55rem] w-0.5 bg-line group-last:hidden" aria-hidden="true" />
          <span
            class="absolute top-8 left-0 size-5 rounded-full border-4 border-white ring-2"
            :class="item.type === 'IT' ? 'bg-primary ring-primary' : 'bg-accent ring-accent'"
            aria-hidden="true"
          />
          <article class="card grid gap-5 p-6 sm:p-8 md:grid-cols-[13rem_1fr]">
            <div class="flex items-center gap-3 md:flex-col md:items-start">
              <p class="font-display text-2xl font-extrabold">{{ item.period }}</p>
              <span class="tag" :class="item.type === 'IT' ? 'bg-primary-soft text-primary-dark' : 'bg-accent-soft text-ink'">
                {{ item.type }}
              </span>
            </div>
            <div>
              <h3 class="text-2xl leading-tight font-bold">{{ item.position }}</h3>
              <p class="mt-1 font-bold text-primary">{{ item.company }}</p>
              <ul class="mt-4 list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-accent">
                <li v-for="task in item.tasks" :key="task">{{ task }}</li>
              </ul>
              <ul v-if="item.skills.length" class="mt-5 flex flex-wrap gap-2" aria-label="Transferable skills">
                <li v-for="skill in item.skills" :key="skill" class="rounded-lg bg-mist px-3 py-1.5 text-xs font-bold">{{ skill }}</li>
              </ul>
            </div>
          </article>
        </li>
      </ol>

      <div v-reveal class="on-dark mt-10 rounded-3xl bg-primary p-7 text-white sm:p-10">
        <h3 class="max-w-xl text-2xl font-bold sm:text-3xl">Keterampilan yang terbawa ke setiap project</h3>
        <dl class="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
          <div v-for="skill in transferableSkills" :key="skill.name" class="border-t-2 border-accent pt-4">
            <dt class="font-display text-lg leading-tight font-bold">{{ skill.name }}</dt>
            <dd class="mt-2 text-sm leading-relaxed text-blue-50">{{ skill.text }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
