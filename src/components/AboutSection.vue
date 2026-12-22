<script setup>
import { about } from '../data/profile'

// Penanda langkah berubah dari kuning (problem) ke biru (solusi)
const tones = ['bg-accent text-ink', 'bg-accent-soft text-ink', 'bg-primary-soft text-primary', 'bg-primary text-white']
</script>

<template>
  <section id="about" aria-labelledby="about-title" class="section bg-mist">
    <div class="wrap grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
      <div v-reveal>
        <h2 id="about-title" class="heading">{{ about.heading }}</h2>
        <div class="mt-7 max-w-xl space-y-4 leading-relaxed text-muted sm:text-lg">
          <p v-for="paragraph in about.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </div>
      </div>

      <ol class="self-center">
        <li v-for="(step, i) in about.steps" :key="step.title" v-reveal="i * 90" class="group relative flex gap-5 pb-8 last:pb-0">
          <span
            v-if="i < about.steps.length - 1"
            class="absolute top-12 bottom-1 left-[1.3rem] w-0.5 bg-line"
            aria-hidden="true"
          />
          <span
            class="grid size-11 shrink-0 place-items-center rounded-full font-display font-extrabold"
            :class="tones[i % tones.length]"
            aria-hidden="true"
          >
            {{ i + 1 }}
          </span>
          <div class="pt-1">
            <h3 class="text-lg font-bold">{{ step.title }}</h3>
            <p class="mt-1 leading-relaxed text-muted">{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
