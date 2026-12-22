import { onMounted, onUnmounted, ref } from 'vue'

export function useActiveSection(ids) {
  const active = ref(ids[0])
  let frame = 0

  const update = () => {
    frame = 0
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    if (atBottom) {
      active.value = ids.at(-1)
      return
    }
    const line = window.innerHeight * 0.35
    let current = ids[0]
    for (const id of ids) {
      const section = document.getElementById(id)
      if (section && section.getBoundingClientRect().top <= line) current = id
    }
    active.value = current
  }

  const schedule = () => {
    frame ||= requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
  })
  onUnmounted(() => {
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    cancelAnimationFrame(frame)
  })

  return active
}
