<script setup lang="ts">
import { findService, services } from '~/data/services'
import type { Project } from '~/types'

definePageMeta({
  // Unknown slugs render the 404 error page.
  validate: (route) => !!findService(String(route.params.slug)),
})

const route = useRoute()
const service = computed(() => findService(String(route.params.slug)))
const activeProject = ref<Project | null>(null)

useSeoMeta({
  title: () => `معرض ${service.value?.title ?? ''}`,
  description: () => service.value?.galleryIntro,
})
</script>

<template>
  <div v-if="service">
    <section class="intro">
      <div class="container">
        <nav class="crumbs" aria-label="مسار التنقل">
          <NuxtLink to="/">الرئيسية</NuxtLink>
          <Icon name="ph:caret-left-bold" aria-hidden="true" />
          <NuxtLink :to="{ path: '/', hash: '#services' }">الخدمات</NuxtLink>
          <Icon name="ph:caret-left-bold" aria-hidden="true" />
          <span aria-current="page">{{ service.title }}</span>
        </nav>

        <div class="intro__grid">
          <UiSectionHeading eyebrow="معرض الأعمال" :lead="service.galleryIntro" v-reveal>
            <em>{{ service.title }}</em>
          </UiSectionHeading>

          <div class="intro__meta" v-reveal="100">
            <p class="intro__count">
              <strong class="ltr">{{ padIndex(service.projects.length) }}</strong>
              أعمال منشورة
            </p>
            <ul class="intro__tech">
              <li v-for="tech in service.tech" :key="tech">
                <UiChip variant="surface">{{ tech }}</UiChip>
              </li>
            </ul>
          </div>
        </div>

        <nav class="switcher" aria-label="معارض أخرى">
          <NuxtLink
            v-for="item in services"
            :key="item.slug"
            :to="`/portfolio/${item.slug}`"
            class="switcher__item"
            active-class="switcher__item--active"
          >
            <Icon :name="item.icon" />
            {{ item.title }}
          </NuxtLink>
        </nav>
      </div>
    </section>

    <section class="gallery">
      <div class="container gallery__grid">
        <PortfolioCard
          v-for="(project, i) in service.projects"
          :key="project.title"
          v-reveal="(i % 3) * 90"
          :project="project"
          :index="i + 1"
          @open="activeProject = project"
        />
      </div>
    </section>

    <PortfolioLightbox :project="activeProject" @close="activeProject = null" />
  </div>
</template>

<style scoped>
.intro {
  padding-block: 2.5rem 2rem;
}

.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 2.5rem;
  font-size: 0.9rem;
  color: var(--color-ink-soft);
}

.crumbs a:hover {
  color: var(--color-ink);
}

.crumbs [aria-current] {
  color: var(--color-ink);
  font-weight: 600;
}

.intro__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  align-items: end;
  gap: 2rem;
}

.intro__meta {
  display: grid;
  gap: 1rem;
  justify-items: end;
}

.intro__count {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  font-weight: 600;
  color: var(--color-ink-soft);
}

.intro__count strong {
  font-family: var(--font-display);
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1;
  color: var(--color-ink);
}

.intro__tech {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.switcher {
  display: flex;
  gap: 0.5rem;
  margin-top: 3rem;
  padding-bottom: 0.5rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.switcher__item {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  border: 1.5px solid var(--color-line);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.switcher__item:hover {
  border-color: var(--color-ink);
}

.switcher__item--active {
  background: var(--color-ink);
  border-color: var(--color-ink);
  color: var(--color-bg);
}

.gallery {
  padding-bottom: clamp(4rem, 9vw, 7rem);
}

.gallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

@media (max-width: 860px) {
  .intro__grid {
    grid-template-columns: 1fr;
  }

  .intro__meta {
    justify-items: start;
  }

  .intro__tech {
    justify-content: flex-start;
  }
}
</style>
