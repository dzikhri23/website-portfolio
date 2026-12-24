// Data pribadi ada di sini. Teks dalam [KURUNG] adalah placeholder.
// Kontak yang masih kosong ('') tampil sebagai placeholder dan tidak bisa diklik.
// File ini juga dibaca vite.config.js untuk SEO, jadi jangan import gambar di sini.

export const profile = {
<<<<<<< HEAD
  name: '[NAMA LENGKAP]',
=======
  name: 'II DZIKHRI MUTTAQIN',
>>>>>>> 7dd9615 (initial commit)
  role: 'Web Developer | Business & Operational Problem Solver',
  description:
    'Saya membangun website dan sistem berbasis web untuk pekerjaan sehari-hari: mencatat transaksi, memantau stok, menjadwalkan layanan, dan merekap laporan.',
  photo: 'profile-placeholder.svg', // taruh file di src/assets/ lalu ganti namanya di sini

<<<<<<< HEAD
  location: '', // contoh: 'Kota, Provinsi'
  email: '', // contoh: 'nama@domain.com'
  whatsapp: '', // angka saja dengan kode negara, contoh: '628xxxxxxxxxx'
  github: '', // URL lengkap, diawali https://
  linkedin: '', // URL lengkap, diawali https://
=======
  location: 'Tasikmalaya', // contoh: 'Kota, Provinsi'
  email: 'muttaqindzikhri@gmail.com', // contoh: 'nama@domain.com'
  whatsapp: '6281222843513', // angka saja dengan kode negara, contoh: '628xxxxxxxxxx'
  github: 'https://github.com/dzikhri23', // URL lengkap, diawali https://
>>>>>>> 7dd9615 (initial commit)
}

export const initials = profile.name
  .replace(/[[\]]/g, '')
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((word) => word[0])
  .join('')
  .toUpperCase()

const whatsappNumber = profile.whatsapp.replace(/\D/g, '')
const withoutProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export const whatsappUrl = (message) =>
  whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : ''

export const contacts = [
  {
    key: 'email',
    label: 'Email',
    value: profile.email || '[EMAIL]',
    href: profile.email && `mailto:${profile.email}`,
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    value: whatsappNumber ? `+${whatsappNumber}` : '[NOMOR WHATSAPP]',
    href: whatsappUrl('Halo, saya melihat portfolio Anda.'),
  },
  {
    key: 'github',
    label: 'GitHub',
    value: profile.github ? withoutProtocol(profile.github) : '[URL GITHUB]',
    href: profile.github,
  },
<<<<<<< HEAD
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: profile.linkedin ? withoutProtocol(profile.linkedin) : '[URL LINKEDIN]',
    href: profile.linkedin,
  },
=======
>>>>>>> 7dd9615 (initial commit)
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

// Contoh "problem → solution" di hero. projectId merujuk ke data/projects.js.
export const heroCases = [
  { projectId: 'baba-parfume', tab: 'Stok', problem: 'Stok produk perlu dicatat dan dipantau.' },
  { projectId: 'rismacakeshop', tab: 'Penjualan', problem: 'Transaksi toko kue perlu direkap jadi laporan.' },
  { projectId: 'ac-berkah-sejuk', tab: 'Booking', problem: 'Jadwal dan riwayat service AC perlu tercatat.' },
]

export const about = {
  heading: 'Pahami pekerjaannya dulu, baru tulis kodenya.',
  paragraphs: [
    'Saya web developer yang tertarik pada teknologi yang membuat pekerjaan sehari-hari lebih ringkas: aplikasi web, integrasi API, PWA, sampai IoT.',
    'Aplikasi yang pernah saya bangun antara lain point of sale, inventory, perpustakaan digital, website sekolah, katalog percetakan, dan pengelolaan booking service AC.',
    'Sebagai business & operational problem solver, saya memulai dari alur kerja dan kendalanya, lalu menerjemahkannya menjadi fitur yang memang dibutuhkan.',
  ],
  steps: [
    { title: 'Dengarkan kebutuhan', text: 'Siapa yang memakai, dan di bagian mana pekerjaannya sering tersendat.' },
    { title: 'Petakan alur kerja', text: 'Data apa yang masuk, siapa yang mengisi, dan laporan apa yang keluar.' },
    { title: 'Bangun bertahap', text: 'Fitur inti lebih dulu, lalu dilengkapi sesuai pemakaian.' },
    { title: 'Uji bersama pengguna', text: 'Dicoba pada pekerjaan nyata, lalu diperbaiki dari masukan.' },
  ],
}
