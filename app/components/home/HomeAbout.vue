<script setup lang="ts">
import { profile } from '~/data/profile'

const highlights = ['Full-Stack', 'Laravel', 'Vue & Nuxt', 'كود نظيف']
</script>

<template>
  <section id="about" class="about">
    <div class="container about__inner">
      <div class="about__media" v-reveal>
        <div class="about__card">
          <img
            :src="profile.photo"
            :alt="`${profile.firstName} ${profile.lastName}`"
            width="876"
            height="845"
            loading="lazy"
          />
        </div>
        <ul class="about__chips">
          <li v-for="(item, i) in highlights" :key="item" :class="`about__chip about__chip--${i + 1}`">
            <UiChip :variant="i % 2 ? 'accent' : 'surface'">{{ item }}</UiChip>
          </li>
        </ul>
      </div>

      <div class="about__content">
        <UiSectionHeading eyebrow="عنّي" inverse v-reveal>
          من هو <em>{{ profile.firstName }} {{ profile.lastName }}</em>؟
        </UiSectionHeading>

        <div class="about__text" v-reveal="100">
          <p v-for="paragraph in profile.about" :key="paragraph">{{ paragraph }}</p>
        </div>

        <dl class="about__stats" v-reveal="160">
          <div v-for="stat in profile.stats" :key="stat.label" class="about__stat">
            <dt>{{ stat.label }}</dt>
            <dd class="ltr">{{ stat.value }}</dd>
          </div>
        </dl>

        <div class="about__footer" v-reveal="220">
          <UiButton to="#contact" icon="ph:arrow-up-left-bold">ابدأ مشروعك</UiButton>
          <span class="about__signature" aria-hidden="true">{{ profile.firstName }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  padding-block: clamp(4rem, 9vw, 7rem);
  background: var(--color-inverse);
  color: var(--color-on-inverse);
  overflow-x: clip;
}

.about__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(2.5rem, 6vw, 5rem);
}

/* ---------- media ---------- */
.about__media {
  position: relative;
  max-width: 440px;
  width: 100%;
  margin-inline: auto;
}

.about__card {
  aspect-ratio: 4 / 5;
  padding: 14px;
  border-radius: var(--radius-lg);
  background: var(--color-accent);
  rotate: 3deg;
}

.about__card img {
  width: 100%;
  height: 100%;
  border-radius: calc(var(--radius-lg) - 10px);
  object-fit: cover;
  object-position: center 15%;
  rotate: -3deg;
}

.about__chips {
  margin: 0;
  padding: 0;
  list-style: none;
}

.about__chip {
  position: absolute;
}

.about__chip--1 { top: 12%; inset-inline-end: -10%; rotate: 8deg; }
.about__chip--2 { top: 40%; inset-inline-start: -12%; rotate: -10deg; }
.about__chip--3 { bottom: 22%; inset-inline-end: -8%; rotate: -6deg; }
.about__chip--4 { bottom: 6%; inset-inline-start: -4%; rotate: 6deg; }

/* ---------- content ---------- */
.about__content {
  display: grid;
  gap: 1.75rem;
}

.about__text {
  display: grid;
  gap: 1rem;
  color: var(--color-on-inverse-soft);
  font-size: 1.05rem;
}

.about__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin: 0;
}

.about__stat {
  display: flex;
  flex-direction: column-reverse;
  padding: 1.1rem 1.25rem;
  border: 1px solid var(--color-inverse-line);
  border-radius: var(--radius-md);
  background: var(--color-inverse-raised);
}

.about__stat dd {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4vw, 2.4rem);
  font-weight: 800;
  color: var(--color-accent);
  text-align: start;
}

.about__stat dt {
  font-size: 0.88rem;
  color: var(--color-on-inverse-soft);
}

.about__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
}

.about__signature {
  font-family: var(--font-script);
  font-size: 2.6rem;
  line-height: 1;
  color: var(--color-on-inverse);
  rotate: -6deg;
}

@media (max-width: 900px) {
  .about__inner {
    grid-template-columns: 1fr;
  }

  .about__chip--1,
  .about__chip--3 {
    inset-inline-end: -2%;
  }

  .about__chip--2,
  .about__chip--4 {
    inset-inline-start: -2%;
  }
}

@media (max-width: 480px) {
  .about__stats {
    grid-template-columns: 1fr;
  }
}
</style>
