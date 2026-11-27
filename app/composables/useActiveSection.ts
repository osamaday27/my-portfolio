/**
 * Tracks which of the given page sections is currently in view,
 * so the header can highlight the matching nav link.
 */
export function useActiveSection(sectionIds: string[]) {
  const active = ref(sectionIds[0] ?? '')
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) active.value = visible.target.id
      },
      // A thin band in the upper-middle of the viewport decides the active section.
      { rootMargin: '-40% 0px -55% 0px' },
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return readonly(active)
}
