<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Menu, X } from '@lucide/vue'
import BrandMark from './BrandMark.vue'
import { navLinks } from '../data/profile'
import { useActiveSection } from '../composables/useActiveSection'

const active = useActiveSection(navLinks.map((link) => link.id))
const open = ref(false)
const scrolled = ref(false)
const toggle = ref(null)
const list = ref(null)
const marker = ref({ width: '0px', transform: 'translateX(0)' })

// Stabilo kuning yang bergeser ke menu aktif
function moveMarker() {
  const link = list.value?.querySelector(`[href="#${active.value}"]`)
  if (link) marker.value = { width: `${link.offsetWidth - 16}px`, transform: `translateX(${link.offsetLeft + 8}px)` }
}
watch(active, () => nextTick(moveMarker))

const onScroll = () => (scrolled.value = window.scrollY > 8)
const onKeydown = (event) => {
  if (event.key !== 'Escape' || !open.value) return
  open.value = false
  toggle.value.focus()
}
const onResize = () => {
  if (window.matchMedia('(min-width: 768px)').matches) open.value = false
  moveMarker()
}

onMounted(() => {
  onScroll()
  moveMarker()
  document.fonts?.ready.then(moveMarker)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  document.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <!-- Scrim: tap di luar menu hanya menutup menu, tidak menekan elemen di bawahnya -->
  <Transition name="fade">
    <div v-if="open" class="fixed inset-0 z-30 bg-ink/35 md:hidden" aria-hidden="true" @click="open = false" />
  </Transition>

  <!-- Garis bawah memakai box-shadow agar tinggi header pas 4.5rem (anchor #home mendarat di y=0) -->
  <header
    class="sticky top-0 z-40 backdrop-blur transition-shadow duration-300"
    :class="[open ? 'bg-white' : 'bg-white/90', scrolled || open ? 'shadow-[0_1px_0_0_var(--color-line)]' : 'shadow-[0_1px_0_0_transparent]']"
  >
    <nav class="wrap flex h-[4.5rem] items-center justify-between gap-4" aria-label="Navigasi utama">
      <BrandMark />

      <ul ref="list" class="relative hidden items-center md:flex">
        <li aria-hidden="true" class="pointer-events-none absolute bottom-1.5 left-0 h-2 rounded-full bg-accent transition-all duration-300" :style="marker" />
        <li v-for="link in navLinks" :key="link.id">
          <a
            :href="`#${link.id}`"
            :aria-current="active === link.id ? 'location' : undefined"
            class="relative block px-2 py-2 text-sm font-semibold transition-colors hover:text-primary lg:px-3.5"
            :class="active === link.id ? 'text-ink' : 'text-muted'"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <button
        ref="toggle"
        type="button"
        class="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-line md:hidden"
        aria-controls="mobile-menu"
        :aria-expanded="open"
        :aria-label="open ? 'Tutup menu' : 'Buka menu'"
        @click="open = !open"
      >
        <component :is="open ? X : Menu" class="size-5" aria-hidden="true" />
      </button>
    </nav>

    <Transition name="menu">
      <div v-show="open" id="mobile-menu" class="absolute inset-x-0 top-full border-b border-line bg-white shadow-lift md:hidden">
        <ul class="wrap py-3">
          <li v-for="link in navLinks" :key="link.id">
            <a
              :href="`#${link.id}`"
              :aria-current="active === link.id ? 'location' : undefined"
              class="block rounded-xl px-4 py-3 font-semibold"
              :class="active === link.id ? 'bg-accent-soft text-ink' : 'text-muted'"
              @click="open = false"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>
