<script setup>
import { computed, ref } from 'vue'
import { ArrowDown, ArrowUpRight, MessageCircle } from '@lucide/vue'
import { heroCases, profile } from '../data/profile'
import { projects } from '../data/projects'
import { asset } from '../composables/assets'

defineEmits(['open-project'])

const cases = heroCases
  .map((item) => ({ ...item, project: projects.find((project) => project.id === item.projectId) }))
  .filter((item) => item.project)
const index = ref(0)
const current = computed(() => cases[index.value])
</script>

<template>
  <section id="home" aria-labelledby="hero-title" class="overflow-x-clip">
    <div class="wrap grid items-center gap-14 pt-10 pb-16 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:pt-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-14">
      <div>
<<<<<<< HEAD
        <h1 id="hero-title" class="rise -translate-y-[3px] text-[clamp(2.5rem,8.5vw,6rem)] leading-[0.95] font-extrabold tracking-tight break-words">
          II DZIKHRI MUTTAQIN
=======
        <h1 id="hero-title" class="rise text-[clamp(2.5rem,8.5vw,6rem)] leading-[0.95] font-extrabold tracking-tight break-words">
          {{ profile.name }}
>>>>>>> 7dd9615 (initial commit)
        </h1>
        <p class="rise mt-6 max-w-lg text-xl leading-snug font-bold text-primary [--d:90ms] sm:text-2xl">
          {{ profile.role }}
        </p>
        <p class="rise mt-5 max-w-xl text-base leading-relaxed text-muted [--d:180ms] sm:text-lg">
          {{ profile.description }}
        </p>
        <div class="rise mt-8 flex flex-wrap gap-3 [--d:270ms]">
          <a href="#projects" class="btn btn-primary">
            View Projects <ArrowDown class="size-5" aria-hidden="true" />
          </a>
          <a href="#contact" class="btn btn-outline">
            Contact Me <MessageCircle class="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div class="rise relative mx-auto w-full max-w-[25rem] [--d:220ms]">
        <div class="absolute top-10 -right-1 bottom-44 left-12 rounded-[2rem] bg-primary" aria-hidden="true" />
        <div class="absolute -top-5 right-1 size-20 rounded-full bg-accent" aria-hidden="true" />

        <figure class="relative mr-7 overflow-hidden rounded-[1.75rem] border-[6px] border-white bg-primary-soft shadow-card">
          <img
            :src="asset(profile.photo)"
            :alt="`Foto profil ${profile.name}`"
            width="480"
            height="480"
            fetchpriority="high"
            class="aspect-square w-full object-cover"
          />
        </figure>

        <template v-if="current">
          <!-- Problem: kertas catatan. Solution: kartu aplikasi. -->
          <div class="relative -mt-14 w-[76%] -rotate-3 rounded-[3px] bg-accent p-4 shadow-[0_14px_24px_-14px_rgb(14_26_54/0.45)]">
            <p class="font-display text-sm font-extrabold">Problem</p>
            <Transition name="swap" mode="out-in">
              <p :key="current.projectId" class="mt-1 min-h-12 leading-6 font-semibold">{{ current.problem }}</p>
            </Transition>
          </div>

          <div class="relative -mt-1 ml-auto w-[82%] rounded-2xl border border-line bg-white p-4 shadow-lift">
            <p class="font-display text-sm font-extrabold text-primary">Solution</p>
            <Transition name="swap" mode="out-in">
              <div :key="current.projectId" class="mt-2 flex items-center gap-3">
                <img :src="asset(current.project.image)" alt="" width="72" height="45" class="h-12 w-[4.5rem] shrink-0 rounded-lg object-cover" />
                <p class="min-w-0 flex-1 text-sm leading-tight font-bold">{{ current.project.name }}</p>
                <button
                  type="button"
                  class="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-white transition hover:scale-110 hover:bg-primary-dark"
                  :aria-label="`Lihat detail ${current.project.name}`"
                  @click="$emit('open-project', current.projectId)"
                >
                  <ArrowUpRight class="size-5" aria-hidden="true" />
                </button>
              </div>
            </Transition>
          </div>

          <div role="group" aria-label="Pilih contoh problem dan solusi" class="mt-5 flex justify-center gap-2">
            <button
              v-for="(item, i) in cases"
              :key="item.projectId"
              type="button"
              class="min-h-11 cursor-pointer rounded-full px-5 text-sm font-bold transition"
              :class="i === index ? 'bg-ink text-white' : 'bg-mist text-muted hover:bg-primary-soft hover:text-primary'"
              :aria-pressed="i === index"
              @click="index = i"
            >
              {{ item.tab }}
            </button>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
