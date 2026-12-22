<script setup>
import { initials, profile } from '../data/profile'
</script>

<template>
  <a href="#home" class="group flex min-w-0 items-center gap-2.5">
    <span
      class="relative grid size-10 shrink-0 place-items-center rounded-xl bg-primary font-display text-sm font-extrabold text-white"
      aria-hidden="true"
    >
      {{ initials }}
      <span
        class="absolute -right-1 -bottom-1 size-3.5 rounded-full border-2 border-white bg-accent transition-transform duration-300 group-hover:scale-125"
      />
    </span>
    <span class="truncate font-display font-bold">{{ profile.name }}</span>
  </a>
</template>
