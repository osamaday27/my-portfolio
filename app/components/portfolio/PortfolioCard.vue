<script setup lang="ts">
import type { Project } from '~/types'

defineProps<{
  project: Project
  index: number
}>()

defineEmits<{ open: [] }>()
</script>

<template>
  <article class="card">
    <button type="button" class="card__media" :aria-label="`عرض ${project.title}`" @click="$emit('open')">
      <img :src="project.image" :alt="project.title" width="900" height="675" loading="lazy" />
      <span class="card__zoom" aria-hidden="true"><Icon name="ph:arrows-out-bold" /></span>
    </button>

    <div class="card__body">
      <span class="card__index ltr">{{ padIndex(index) }}</span>
      <h2 class="card__title">{{ project.title }}</h2>
      <p class="card__desc">{{ project.description }}</p>
      <ul class="card__tags">
        <li v-for="tag in project.tags" :key="tag">
          <UiChip>{{ tag }}</UiChip>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  border: 1.5px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  overflow: hidden;
  transition:
    transform 0.35s var(--ease),
    box-shadow 0.35s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
}

.card__media {
  position: relative;
  display: block;
  margin: 0.6rem 0.6rem 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius-lg) - 8px);
  overflow: hidden;
  aspect-ratio: 4 / 3;
  cursor: zoom-in;
}

.card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease);
}

.card:hover .card__media img {
  transform: scale(1.06);
}

.card__zoom {
  position: absolute;
  top: 0.9rem;
  inset-inline-end: 0.9rem;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-accent);
  color: #161616;
  font-size: 1.15rem;
  opacity: 0;
  transform: scale(0.8);
  transition:
    opacity 0.3s ease,
    transform 0.3s var(--ease);
}

.card:hover .card__zoom,
.card__media:focus-visible .card__zoom {
  opacity: 1;
  transform: none;
}

.card__body {
  display: grid;
  gap: 0.5rem;
  padding: 1.25rem 1.5rem 1.5rem;
}

.card__index {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--color-accent);
}

.card__title {
  font-size: 1.2rem;
  font-weight: 700;
}

.card__desc {
  color: var(--color-ink-soft);
  font-size: 0.92rem;
}

.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0.5rem 0 0;
  padding: 0;
  list-style: none;
}
</style>
