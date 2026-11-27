<script setup lang="ts">
import type { Project } from '~/types'

const props = defineProps<{ project: Project | null }>()
const emit = defineEmits<{ close: [] }>()

const closeButton = ref<HTMLButtonElement | null>(null)

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') emit('close')
}

// Lock page scroll + listen for Esc only while the lightbox is open.
watch(
  () => props.project,
  async (project) => {
    if (!import.meta.client) return
    document.body.style.overflow = project ? 'hidden' : ''
    if (project) {
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      closeButton.value?.focus()
    } else {
      window.removeEventListener('keydown', onKeydown)
    }
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div v-if="project" class="lightbox" @click.self="emit('close')">
        <div class="lightbox__panel" role="dialog" aria-modal="true" :aria-label="project.title">
          <button ref="closeButton" type="button" class="lightbox__close" aria-label="إغلاق" @click="emit('close')">
            <Icon name="ph:x-bold" />
          </button>

          <img :src="project.image" :alt="project.title" class="lightbox__img" width="900" height="675" />

          <div class="lightbox__info">
            <h2 class="lightbox__title">{{ project.title }}</h2>
            <p class="lightbox__desc">{{ project.description }}</p>
            <ul class="lightbox__tags">
              <li v-for="tag in project.tags" :key="tag">
                <UiChip variant="accent">{{ tag }}</UiChip>
              </li>
            </ul>
            <UiButton v-if="project.url" :to="project.url" icon="ph:arrow-up-left-bold">
              زيارة المشروع
            </UiButton>
            <UiButton v-else to="/#contact" variant="dark" icon="ph:arrow-up-left-bold">
              أريد مشروعاً مشابهاً
            </UiButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  background: rgba(10, 10, 9, 0.75);
  backdrop-filter: blur(6px);
}

.lightbox__panel {
  position: relative;
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 1.5rem;
  width: min(100%, 980px);
  max-height: 90vh;
  overflow-y: auto;
  padding: 0.75rem;
  border-radius: var(--radius-lg);
  background: var(--color-bg);
}

.lightbox__close {
  position: absolute;
  top: 1.25rem;
  inset-inline-start: 1.25rem;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: var(--color-ink);
  color: var(--color-bg);
  font-size: 1.1rem;
  cursor: pointer;
}

.lightbox__close:hover {
  background: var(--color-accent);
  color: #161616;
}

.lightbox__img {
  width: 100%;
  height: 100%;
  border-radius: calc(var(--radius-lg) - 8px);
  object-fit: cover;
}

.lightbox__info {
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 1rem;
  padding: 1.5rem 1rem;
}

.lightbox__title {
  font-size: 1.6rem;
  font-weight: 800;
}

.lightbox__desc {
  color: var(--color-ink-soft);
}

.lightbox__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0 0 0.5rem;
  padding: 0;
  list-style: none;
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.25s ease;
}

.lightbox-enter-active .lightbox__panel,
.lightbox-leave-active .lightbox__panel {
  transition: transform 0.3s var(--ease);
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

.lightbox-enter-from .lightbox__panel,
.lightbox-leave-to .lightbox__panel {
  transform: scale(0.96) translateY(12px);
}

@media (max-width: 768px) {
  .lightbox__panel {
    grid-template-columns: 1fr;
  }

  .lightbox__close {
    inset-inline-start: auto;
    inset-inline-end: 1.25rem;
  }
}
</style>
