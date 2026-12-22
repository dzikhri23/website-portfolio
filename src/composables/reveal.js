// v-reveal="delayMs": elemen muncul halus saat masuk layar (sekali saja).
// Memakai atribut data agar tidak tertimpa saat Vue memperbarui class.
const observer =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue
            target.dataset.reveal = 'visible'
            observer.unobserve(target)
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      )
    : null

export const reveal = {
  mounted(el, { value }) {
    if (!observer) return
    el.dataset.reveal = 'hidden'
    if (value) el.style.setProperty('--reveal-delay', `${value}ms`)
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
