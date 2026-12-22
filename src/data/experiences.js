// Tambah pengalaman dengan menyalin satu objek. Urutan di sini = urutan di timeline.
// type: 'IT' atau 'Non-IT'. skills boleh dikosongkan ([]).
export const experiences = [
  {
    id: 'production-leader',
    type: 'Non-IT',
    position: 'Production Leader',
    company: '[NAMA PERUSAHAAN A]',
    period: '[TAHUN]',
    tasks: [
      'Mengawasi proses produksi',
      'Mengoordinasikan tim dan membagi tugas',
      'Memantau kualitas dan mengejar target',
      'Menyelesaikan kendala operasional',
    ],
    skills: ['Leadership', 'Teamwork', 'Communication', 'Problem Solving', 'Operational Management'],
  },
  {
    id: 'pkl',
    type: 'IT',
    position: 'Praktik Kerja Lapangan (PKL)',
    company: '[NAMA TEMPAT PKL]',
    period: '[TAHUN]',
    tasks: ['Membuat Web POS untuk transaksi dan pengelolaan penjualan'],
    skills: [],
  },
]

export const transferableSkills = [
  { name: 'Leadership', text: 'Mengarahkan tim dan membagi tugas dengan jelas.' },
  { name: 'Teamwork', text: 'Bekerja bersama banyak peran menuju satu target.' },
  { name: 'Communication', text: 'Menerjemahkan bahasa pengguna menjadi kebutuhan teknis.' },
  { name: 'Problem Solving', text: 'Mencari sumber kendala sebelum memilih solusi.' },
  { name: 'Operational Management', text: 'Memahami target, kualitas, dan alur operasional.' },
]
