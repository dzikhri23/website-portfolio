import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile.js'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Mengisi %PROFILE_...% di index.html agar <title> dan meta SEO mengikuti data profil.
const injectProfile = () => ({
  name: 'inject-profile',
  transformIndexHtml: (html) =>
    html.replace(/%PROFILE_(\w+)%/g, (_, key) => escapeHtml(String(profile[key.toLowerCase()] ?? ''))),
})

export default defineConfig({
  base: './', // hasil build bisa ditaruh di domain utama maupun subfolder
  plugins: [vue(), tailwindcss(), injectProfile()],
  build: { assetsInlineLimit: 0 }, // gambar tetap file terpisah agar lazy loading efektif
})
