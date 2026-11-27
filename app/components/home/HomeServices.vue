<script setup lang="ts">
import { services } from '~/data/services'

const openSlug = ref(services[1]?.slug ?? services[0]?.slug)

const toggle = (slug: string) => {
  openSlug.value = openSlug.value === slug ? undefined : slug
}
</script>

<template>
  <section id="services" class="section">
    <div class="container">
      <div class="services__head">
        <UiSectionHeading eyebrow="خدماتي" v-reveal>
          كيف أحوّل <em>أفكارك</em> إلى واقع
        </UiSectionHeading>
        <UiButton to="#pricing" variant="dark" icon="ph:arrow-up-left-bold" v-reveal="100">
          الأسعار والباقات
        </UiButton>
      </div>

      <ol class="services__list">
        <li
          v-for="(service, i) in services"
          :key="service.slug"
          class="service"
          :class="{ 'service--open': openSlug === service.slug }"
          v-reveal="i * 80"
        >
          <h3>
            <button
              :id="`service-trigger-${service.slug}`"
              type="button"
              class="service__trigger"
              :aria-expanded="openSlug === service.slug"
              :aria-controls="`service-panel-${service.slug}`"
              @click="toggle(service.slug)"
            >
              <span class="service__index ltr">{{ padIndex(i + 1) }}</span>
              <span class="service__title">{{ service.title }}</span>
              <span class="service__arrow" aria-hidden="true">
                <Icon name="ph:arrow-up-left-bold" />
              </span>
            </button>
          </h3>

          <div
            :id="`service-panel-${service.slug}`"
            class="service__panel"
            role="region"
            :aria-labelledby="`service-trigger-${service.slug}`"
            :inert="openSlug !== service.slug"
          >
            <div class="service__panel-inner">
              <div class="service__body">
                <ul class="service__tags">
                  <li v-for="item in service.deliverables" :key="item">
                    <UiChip variant="inverse">{{ item }}</UiChip>
                  </li>
                </ul>
                <p class="service__summary">{{ service.summary }}</p>
              </div>
              <NuxtLink :to="`/portfolio/${service.slug}`" class="service__link">
                <Icon :name="service.icon" />
                شاهد {{ service.projects.length }} أعمال
                <Icon name="ph:arrow-left-bold" />
              </NuxtLink>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.services__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.services__list {
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.service {
  border: 1.5px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  transition:
    background-color 0.35s ease,
    border-color 0.35s ease;
}

.service--open {
  background: var(--color-inverse);
  border-color: var(--color-inverse);
  color: var(--color-on-inverse);
}

.service__trigger {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  width: 100%;
  padding: 1.1rem 1.5rem;
  border: 0;
  background: none;
  text-align: start;
  cursor: pointer;
}

.service__index {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-ink-faint);
}

.service--open .service__index {
  color: var(--color-accent);
}

.service__title {
  flex: 1;
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 2.4vw, 1.6rem);
  font-weight: 700;
}

.service__arrow {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border: 1.5px solid var(--color-ink);
  border-radius: 50%;
  font-size: 1.1rem;
  transition:
    transform 0.35s var(--ease),
    background-color 0.25s ease;
}

.service__trigger:hover .service__arrow {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #161616;
}

.service--open .service__arrow {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #161616;
  transform: rotate(-90deg);
}

/* Collapsible panel — animates height via grid-template-rows (0fr → 1fr). */
.service__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s var(--ease);
}

.service--open .service__panel {
  grid-template-rows: 1fr;
}

.service__panel-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 0;
  overflow: hidden;
  padding-inline: 1.5rem;
  padding-inline-start: calc(1.5rem + 2.6rem);
}

.service--open .service__panel-inner {
  padding-bottom: 1.6rem;
}

.service__body {
  display: grid;
  gap: 1rem;
  max-width: 640px;
}

.service__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.service__summary {
  color: var(--color-on-inverse-soft);
}

.service__link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  color: #161616;
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  transition: transform 0.2s var(--ease);
}

.service__link:hover {
  transform: translateX(-4px);
}

@media (max-width: 640px) {
  .service__trigger {
    padding: 1rem;
    gap: 0.8rem;
  }

  .service__panel-inner {
    padding-inline: 1rem;
  }
}
</style>
