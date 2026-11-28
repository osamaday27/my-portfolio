import type { Directive } from 'vue'

/**
 * v-reveal — fades an element in the first time it enters the viewport.
 * Optional value = delay in ms, e.g. v-reveal="120".
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  const getObserver = () => {
    observer ??= new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          (entry.target as HTMLElement).dataset.revealed = ''
          obs.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    )
    return observer
  }

  const reveal: Directive<HTMLElement, number | undefined> = {
    getSSRProps: () => ({ 'data-reveal': '' }),

    mounted(el, { value }) {
      el.dataset.reveal = ''
      if (value) el.style.setProperty('--reveal-delay', `${value}ms`)
      getObserver().observe(el)
    },

    unmounted(el) {
      observer?.unobserve(el)
    },
  }

  nuxtApp.vueApp.directive('reveal', reveal)
})
