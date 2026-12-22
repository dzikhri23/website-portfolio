# Portfolio (Vue 3 + Vite + Tailwind CSS)

## Menjalankan

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev       # buka alamat yang tampil, biasanya http://localhost:5173
npm run build     # hasil produksi di folder dist/
npm run preview   # mencoba hasil build
```

## Mengisi data

Semua isi ada di `src/data`. Teks dalam `[KURUNG SIKU]` adalah placeholder yang perlu diganti.

| File | Isi |
| --- | --- |
| `profile.js` | nama, role, deskripsi, foto, email, WhatsApp, GitHub, LinkedIn, lokasi, teks About |
| `projects.js` | 9 project. Filter dibuat otomatis dari `category`. Tombol Live Demo / GitHub muncul jika `demo` / `github` diisi |
| `experiences.js` | timeline pengalaman. Salin satu objek untuk menambah |
| `skills.js` | kelompok skill |

Kontak yang masih kosong tampil sebagai placeholder dan tidak bisa diklik.

**Gambar:** simpan di `src/assets` (foto profil) atau `src/assets/projects` (thumbnail, rasio 16:10, misalnya 1280x800; format svg/png/jpg/webp), lalu ganti nama file di data.

**Warna dan font:** `@theme` di `src/assets/main.css`.
