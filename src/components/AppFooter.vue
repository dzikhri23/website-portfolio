<script setup>
import { ArrowUp } from '@lucide/vue'
import { contacts, profile } from '../data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="on-dark bg-ink text-white">
    <div class="wrap flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
      <div class="max-w-sm">
        <p class="font-display text-2xl font-extrabold">{{ profile.name }}</p>
        <p class="mt-2 text-sm leading-relaxed text-white/70">{{ profile.role }}</p>
      </div>

      <ul class="flex flex-wrap gap-x-6 gap-y-1 text-sm font-bold" aria-label="Social links">
        <li v-for="item in contacts" :key="item.key">
          <a
            v-if="item.href"
            :href="item.href"
            :target="item.key === 'email' ? undefined : '_blank'"
            rel="noopener noreferrer"
            class="inline-flex min-h-11 items-center hover:text-accent hover:underline"
          >
            {{ item.label }}
          </a>
          <span v-else class="inline-flex min-h-11 items-center text-white/55" :title="`${item.label} belum diisi`">{{ item.label }}</span>
        </li>
      </ul>

      <a href="#home" class="inline-flex items-center gap-2 self-start rounded-xl border border-white/25 px-4 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">
        Back to top <ArrowUp class="size-4" aria-hidden="true" />
      </a>
    </div>
    <div class="border-t border-white/10">
      <p class="wrap py-5 text-sm text-white/65">&copy; {{ year }} {{ profile.name }}. Hak cipta dilindungi.</p>
    </div>
  </footer>
</template>
