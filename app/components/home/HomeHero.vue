<script setup lang="ts">
import { profile } from '~/data/profile'
import { services } from '~/data/services'

const floatingChips = ['Laravel', 'Nuxt', 'Livewire', 'لوحات تحكم', 'API']
const clientInitials = ['م', 'س', 'ن']
const [mainStat, ...otherStats] = profile.stats
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero__inner">
      <p class="hero__badge" v-reveal>
        <Icon name="ph:seal-check-fill" class="text-accent" />
        {{ profile.badge }}
      </p>

      <div class="hero__title-wrap" v-reveal="80">
        <h1 class="hero__title">
          أنا <span class="text-accent">{{ profile.firstName }} {{ profile.lastName }}</span>
        </h1>
        <UiRotatingBadge
          class="hero__rotating"
          to="#contact"
          text="HIRE ME • AVAILABLE FOR WORK • "
        />
      </div>
      <p class="hero__role" v-reveal="140">{{ profile.role }}</p>

      <div class="hero__stage">
        <!-- start column (right in RTL): socials + rating -->
        <aside class="hero__side hero__side--start" v-reveal="200">
          <div>
            <p class="hero__label">تابعني على</p>
            <ul class="hero__socials">
              <li v-for="social in profile.socials" :key="social.label">
                <a :href="social.href" target="_blank" rel="noopener" :aria-label="social.label">
                  <Icon :name="social.icon" />
                </a>
              </li>
            </ul>
          </div>

          <div class="hero__clients">
            <div class="hero__avatars" aria-hidden="true">
              <span v-for="initial in clientInitials" :key="initial">{{ initial }}</span>
            </div>
            <p>
              <strong class="text-accent">{{ mainStat?.value }} {{ mainStat?.label }}</strong>
              <span v-for="stat in otherStats" :key="stat.label" class="hero__clients-sub">
                {{ stat.value }} {{ stat.label }}
              </span>
            </p>
          </div>
        </aside>

        <!-- portrait -->
        <div class="hero__portrait" v-reveal="120">
          <div class="hero__arch">
            <img
              :src="profile.photo"
              :alt="`${profile.firstName} ${profile.lastName}`"
              width="876"
              height="845"
              fetchpriority="high"
            />
          </div>

          <ul class="hero__chips" aria-label="أبرز المهارات">
            <li
              v-for="(chip, i) in floatingChips"
              :key="chip"
              :class="`hero__chip hero__chip--${i + 1}`"
            >
              <UiChip :variant="i % 2 ? 'surface' : 'accent'">{{ chip }}</UiChip>
            </li>
          </ul>

          <div class="hero__actions">
            <UiButton :to="`/portfolio/${services[0]?.slug}`" icon="ph:arrow-up-left-bold">
              أعمالي
            </UiButton>
            <UiButton to="#contact" variant="outline">وظّفني</UiButton>
          </div>
        </div>

        <!-- end column (left in RTL): quote -->
        <aside class="hero__side hero__side--end" v-reveal="260">
          <Icon name="ph:quotes-fill" class="hero__quote-mark" />
          <p class="hero__quote">{{ profile.quote }}</p>
          <p class="hero__intro">{{ profile.intro }}</p>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: clamp(2rem, 5vw, 3.5rem);
  overflow: hidden;
}

.hero__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  font-size: 0.88rem;
  font-weight: 600;
  box-shadow: var(--shadow-sm);
}

.hero__title-wrap {
  position: relative;
  margin-top: 1.5rem;
}

.hero__title {
  font-size: clamp(2.1rem, 8vw, 5.5rem);
  font-weight: 800;
  line-height: 1.15;
}

.hero__rotating {
  position: absolute;
  top: -40px;
  inset-inline-end: -150px;
}

.hero__role {
  margin-top: 0.75rem;
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 2.2vw, 1.35rem);
  color: var(--color-ink-soft);
}

/* ---------- stage: side | portrait | side ---------- */
.hero__stage {
  display: grid;
  grid-template-columns: 1fr minmax(0, 440px) 1fr;
  align-items: end;
  gap: 2rem;
  width: 100%;
  margin-top: 2.5rem;
}

.hero__side {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  padding-bottom: 7rem;
  text-align: start;
}

.hero__side--end {
  gap: 0.75rem;
  align-items: flex-end;
  text-align: end;
}

.hero__label {
  margin-bottom: 0.75rem;
  font-weight: 600;
}

.hero__socials {
  display: flex;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero__socials a {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-ink);
  color: var(--color-bg);
  font-size: 1.05rem;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.hero__socials a:hover {
  background: var(--color-accent);
  color: #161616;
}

.hero__clients {
  display: grid;
  gap: 0.6rem;
}

.hero__clients p {
  display: grid;
  font-size: 0.9rem;
  line-height: 1.6;
}

.hero__clients strong {
  font-family: var(--font-display);
  font-size: 1.15rem;
}

.hero__clients-sub {
  color: var(--color-ink-soft);
}

.hero__avatars {
  display: flex;
}

.hero__avatars span {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 2px solid var(--color-bg);
  border-radius: 50%;
  background: var(--color-ink);
  color: var(--color-accent);
  font-family: var(--font-display);
  font-weight: 700;
}

.hero__avatars span + span {
  margin-inline-start: -12px;
}

.hero__avatars span:nth-child(2) {
  background: var(--color-accent);
  color: #161616;
}

.hero__quote-mark {
  font-size: 2.2rem;
  color: var(--color-accent);
}

.hero__quote {
  max-width: 24ch;
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.6;
}

.hero__intro {
  max-width: 30ch;
  font-size: 0.92rem;
  color: var(--color-ink-soft);
}

/* ---------- portrait ---------- */
.hero__portrait {
  position: relative;
  padding-bottom: 2rem;
}

.hero__arch {
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: 999px 999px var(--radius-lg) var(--radius-lg);
  overflow: hidden;
  background: #0d0d0d;
  box-shadow: 0 0 0 10px var(--color-accent), var(--shadow-md);
}

.hero__arch img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 15%;
}

.hero__chips {
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero__chip {
  position: absolute;
  z-index: 1;
}

.hero__chip--1 { top: 18%; inset-inline-start: -14%; rotate: -8deg; }
.hero__chip--2 { top: 34%; inset-inline-end: -16%; rotate: 6deg; }
.hero__chip--3 { top: 52%; inset-inline-start: -18%; rotate: 5deg; }
.hero__chip--4 { top: 60%; inset-inline-end: -12%; rotate: -6deg; }
.hero__chip--5 { top: 6%; inset-inline-end: -2%; rotate: 10deg; }

.hero__actions {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.5rem;
  margin-inline: auto;
  width: max-content;
  border-radius: var(--radius-pill);
  background: color-mix(in srgb, var(--color-bg) 80%, transparent);
  backdrop-filter: blur(10px);
}

/* ---------- responsive ---------- */
@media (max-width: 1024px) {
  .hero__rotating {
    display: none;
  }

  .hero__stage {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .hero__portrait {
    order: -1;
    width: min(100%, 400px);
  }

  .hero__side {
    padding-bottom: 0;
    align-items: center;
    text-align: center;
  }

  .hero__side--start {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2rem;
  }

  .hero__socials {
    justify-content: center;
  }

  .hero__clients {
    justify-items: center;
  }
}

@media (max-width: 520px) {
  .hero__chip--1,
  .hero__chip--3 {
    inset-inline-start: -4%;
  }

  .hero__chip--2,
  .hero__chip--4 {
    inset-inline-end: -4%;
  }

  .hero__actions {
    position: static;
    margin-top: 1.5rem;
  }
}
</style>
