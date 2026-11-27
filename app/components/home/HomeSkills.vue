<script setup lang="ts">
import { skillGroups } from '~/data/skills'
</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <UiSectionHeading
        eyebrow="مهاراتي"
        lead="خمس سنوات من بناء منتجات حقيقية علّمتني أن أختار الأداة المناسبة، لا الأكثر رواجاً."
        centered
        v-reveal
      >
        أدوات <em>أثق بها</em>
      </UiSectionHeading>

      <div class="skills__grid">
        <article
          v-for="(group, i) in skillGroups"
          :key="group.title"
          class="skills__card"
          :class="{ 'skills__card--featured': i === 1 }"
          v-reveal="i * 100"
        >
          <header>
            <span class="skills__index ltr">{{ padIndex(i + 1) }}</span>
            <h3 class="skills__title">{{ group.title }}</h3>
            <p class="skills__desc">{{ group.description }}</p>
          </header>

          <ul class="skills__list">
            <li v-for="skill in group.skills" :key="skill.name" class="skills__item">
              <span class="skills__icon"><Icon :name="skill.icon" /></span>
              <span class="ltr">{{ skill.name }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
  margin-top: 3rem;
}

.skills__card {
  display: grid;
  gap: 1.75rem;
  align-content: start;
  padding: 2rem;
  border: 1.5px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  transition:
    transform 0.3s var(--ease),
    box-shadow 0.3s ease;
}

.skills__card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
}

.skills__card--featured {
  background: var(--color-accent);
  border-color: #161616;
  color: #161616;
}

.skills__index {
  display: inline-block;
  margin-bottom: 0.75rem;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--color-ink-faint);
}

.skills__card--featured .skills__index,
.skills__card--featured .skills__desc {
  color: rgba(22, 22, 22, 0.7);
}

.skills__title {
  font-size: 1.4rem;
  font-weight: 700;
}

.skills__desc {
  margin-top: 0.35rem;
  color: var(--color-ink-soft);
}

.skills__list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skills__item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem;
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  font-weight: 600;
  font-size: 0.92rem;
}

.skills__card--featured .skills__item {
  background: rgba(255, 255, 255, 0.55);
}

.skills__icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--color-surface);
  font-size: 1.15rem;
}
</style>
