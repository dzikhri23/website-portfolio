const files = import.meta.glob('../assets/**/*.{svg,png,jpg,jpeg,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const fallback = files['../assets/projects/placeholder.svg']

// path relatif terhadap src/assets. Kalau file tidak ada, tampil placeholder (bukan gambar rusak).
export function asset(path) {
  const url = files[`../assets/${path}`]
  if (!url && import.meta.env.DEV) console.warn(`[asset] File tidak ditemukan di src/assets: "${path}"`)
  return url ?? fallback
}
