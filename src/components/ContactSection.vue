<script setup>
import { reactive, ref } from 'vue'
import { Contact, GitBranch, Mail, MapPin, MessageCircle, Send } from '@lucide/vue'
import { contacts, profile, whatsappUrl } from '../data/profile'

const icons = { email: Mail, whatsapp: MessageCircle, github: GitBranch, linkedin: Contact }
const whatsappLink = whatsappUrl('Halo, saya ingin berdiskusi tentang pembuatan website.')

const form = reactive({ name: '', email: '', message: '' })
const status = ref('')

const missingWhatsapp = 'Nomor WhatsApp belum diisi di src/data/profile.js.'

// Tanpa backend: pesan dibuka di WhatsApp atau aplikasi email pengunjung.
function submit(event) {
  const channel = event.submitter?.value ?? 'whatsapp'
  const body = [`Halo, saya ${form.name.trim()}.`, form.message.trim(), form.email && `Email: ${form.email}`]
    .filter(Boolean)
    .join('\n\n')

  if (channel === 'whatsapp') {
    const url = whatsappUrl(body)
    if (!url) return (status.value = missingWhatsapp)
    window.open(url, '_blank', 'noopener')
    status.value = 'Membuka WhatsApp. Tekan kirim di sana untuk menyelesaikan.'
  } else {
    if (!profile.email) return (status.value = 'Alamat email belum diisi di src/data/profile.js.')
    const subject = encodeURIComponent(`Pesan portfolio dari ${form.name.trim()}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(body)}`
    status.value = 'Membuka aplikasi email. Tekan kirim di sana untuk menyelesaikan.'
  }
}
</script>

<template>
  <section id="contact" aria-labelledby="contact-title" class="section bg-mist">
    <div class="wrap grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
      <div v-reveal>
        <h2 id="contact-title" class="heading">Ada pekerjaan yang ingin dibuat lebih ringkas?</h2>
        <p class="mt-5 max-w-md leading-relaxed text-muted sm:text-lg">
          Ceritakan kebutuhan Anda. Kita cari bentuk solusi digital yang paling pas.
        </p>

        <ul class="mt-8 divide-y divide-line border-y border-line">
          <li v-for="item in contacts" :key="item.key" class="flex items-center gap-4 py-3.5">
            <component :is="icons[item.key]" class="size-5 shrink-0 text-primary" aria-hidden="true" />
            <span class="w-20 shrink-0 text-sm text-muted">{{ item.label }}</span>
            <a
              v-if="item.href"
              :href="item.href"
              :target="item.key === 'email' ? undefined : '_blank'"
              rel="noopener noreferrer"
              class="min-w-0 font-bold break-all hover:text-primary hover:underline"
            >
              {{ item.value }}
            </a>
            <span v-else class="min-w-0 font-semibold break-words text-muted">{{ item.value }}</span>
          </li>
          <li class="flex items-center gap-4 py-3.5">
            <MapPin class="size-5 shrink-0 text-primary" aria-hidden="true" />
            <span class="w-20 shrink-0 text-sm text-muted">Lokasi</span>
            <span class="min-w-0 font-bold">{{ profile.location || '[LOKASI]' }}</span>
          </li>
        </ul>

        <a v-if="whatsappLink" :href="whatsappLink" target="_blank" rel="noopener noreferrer" class="btn btn-primary mt-8">
          <MessageCircle class="size-5" aria-hidden="true" /> Chat di WhatsApp
        </a>
        <button v-else type="button" class="btn btn-primary mt-8" @click="status = missingWhatsapp">
          <MessageCircle class="size-5" aria-hidden="true" /> Chat di WhatsApp
        </button>
      </div>

      <form v-reveal="100" class="self-start rounded-3xl bg-accent-soft p-6 sm:p-8" @submit.prevent="submit">
        <h3 class="text-2xl font-bold">Tulis kebutuhan Anda</h3>

        <label class="mt-6 block text-sm font-bold">
          Nama
          <input v-model="form.name" class="field" name="name" autocomplete="name" required />
        </label>
        <label class="mt-4 block text-sm font-bold">
          Email <span class="font-medium text-muted">(opsional)</span>
          <input v-model="form.email" class="field" type="email" name="email" autocomplete="email" />
        </label>
        <label class="mt-4 block text-sm font-bold">
          Pesan
          <textarea v-model="form.message" class="field resize-y" name="message" rows="5" placeholder="Pekerjaan apa yang ingin dibantu?" required />
        </label>

        <div class="mt-6 flex flex-wrap gap-3">
          <button type="submit" value="whatsapp" class="btn btn-primary grow">
            Kirim via WhatsApp <Send class="size-4" aria-hidden="true" />
          </button>
          <button type="submit" value="email" class="btn btn-outline grow">
            Kirim via Email <Mail class="size-4" aria-hidden="true" />
          </button>
        </div>
        <p role="status" class="mt-4 min-h-5 text-sm font-semibold">{{ status }}</p>
      </form>
    </div>
  </section>
</template>
