<script setup>
import { nextTick, ref, watch } from 'vue'
import { Check, ExternalLink, GitBranch, X } from '@lucide/vue'
import { asset } from '../composables/assets'

const props = defineProps({ project: { type: Object, default: null } })
const emit = defineEmits(['close'])

const dialog = ref(null)
// Disimpan terpisah agar isi tidak hilang saat animasi menutup
const shown = ref(null)

watch(
  () => props.project,
  async (project) => {
    if (!project) return dialog.value?.close()
    shown.value = project
    await nextTick()
    if (!dialog.value.open) dialog.value.showModal()
    dialog.value.scrollTop = 0
  },
)
</script>

<template>
  <dialog ref="dialog" class="modal" aria-labelledby="modal-title" @close="emit('close')" @click.self="dialog.close()">
    <article v-if="shown">
      <div class="sticky top-0 z-10 flex h-0 justify-end">
        <button
          type="button"
          class="mt-3 mr-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white shadow-lift transition hover:rotate-90"
          aria-label="Tutup detail project"
          autofocus
          @click="dialog.close()"
        >
          <X class="size-5" aria-hidden="true" />
        </button>
      </div>

      <img :src="asset(shown.image)" :alt="`Ilustrasi ${shown.name}`" width="640" height="400" class="aspect-[16/9] w-full bg-primary-soft object-cover" />

      <div class="space-y-7 p-6 sm:p-8">
        <header>
          <p class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold text-muted">
            <span class="tag bg-primary-soft text-primary-dark">{{ shown.category }}</span>
            <span v-if="shown.context">{{ shown.context }}</span>
            <span v-if="shown.year">{{ shown.year }}</span>
          </p>
          <h2 id="modal-title" class="mt-3 text-3xl leading-tight font-bold">{{ shown.name }}</h2>
        </header>

        <section>
          <h3 class="text-lg font-bold">Overview</h3>
          <p class="mt-1.5 leading-relaxed text-muted">{{ shown.overview }}</p>
        </section>

        <div class="grid gap-3 sm:grid-cols-2">
          <section class="rounded-md bg-accent-soft p-5">
            <h3 class="text-lg font-bold">Problem</h3>
            <p class="mt-1.5 text-sm leading-relaxed">{{ shown.problem }}</p>
          </section>
          <section class="rounded-2xl bg-primary-soft p-5">
            <h3 class="text-lg font-bold text-primary-dark">Solution</h3>
            <p class="mt-1.5 text-sm leading-relaxed">{{ shown.solution }}</p>
          </section>
        </div>

        <section>
          <h3 class="text-lg font-bold">Features</h3>
          <ul class="mt-3 grid gap-2.5 sm:grid-cols-2">
            <li v-for="feature in shown.features" :key="feature" class="flex items-start gap-2.5 text-sm">
              <Check class="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {{ feature }}
            </li>
          </ul>
        </section>

        <section>
          <h3 class="text-lg font-bold">Tech stack</h3>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="item in shown.tech" :key="item" class="rounded-lg border border-line px-3 py-1.5 text-sm font-bold">{{ item }}</li>
            <li v-if="!shown.tech.length" class="rounded-lg border border-dashed border-muted/40 px-3 py-1.5 text-sm text-muted">[Teknologi]</li>
          </ul>
        </section>

        <div v-if="shown.demo || shown.github" class="flex flex-wrap gap-3">
          <a v-if="shown.demo" :href="shown.demo" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Live Demo <ExternalLink class="size-4" aria-hidden="true" />
          </a>
          <a v-if="shown.github" :href="shown.github" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
            GitHub <GitBranch class="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  </dialog>
</template>
