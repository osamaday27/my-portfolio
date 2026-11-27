const useActiveSectionState = () => useState<string>('active-section', () => '')

/** Read-only id of the home-page section currently in view ('' elsewhere). */
export const useActiveSection = () => readonly(useActiveSectionState())

/**
 * Observes the given sections while the calling page is mounted and
 * publishes the one in view, so the header can highlight its nav link.
 */
export function useTrackSections(sectionIds: string[]) {
  const active = useActiveSectionState()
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

  onBeforeUnmount(() => {
    observer?.disconnect()
    active.value = ''
  })
}
