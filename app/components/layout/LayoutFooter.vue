<script setup lang="ts">
import { navLinks, profile } from '~/data/profile'
import { services } from '~/data/services'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__cta">
        <h2 class="footer__headline">
          لديك فكرة؟ <span class="text-accent">لنبنِها معاً.</span>
        </h2>
        <UiButton :to="`mailto:${profile.email}`" icon="ph:arrow-up-left-bold">
          راسلني الآن
        </UiButton>
      </div>

      <div class="footer__grid">
        <div class="footer__about">
          <NuxtLink to="/" class="footer__logo ltr">
            {{ profile.brand }}<span class="text-accent">.</span>
          </NuxtLink>
          <p>{{ profile.intro }}</p>
          <ul class="footer__socials">
            <li v-for="social in profile.socials" :key="social.label">
              <a :href="social.href" target="_blank" rel="noopener" :aria-label="social.label">
                <Icon :name="social.icon" />
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="روابط الموقع">
          <h3 class="footer__title">روابط سريعة</h3>
          <ul class="footer__list">
            <li v-for="link in navLinks" :key="link.section">
              <NuxtLink :to="{ path: '/', hash: `#${link.section}` }">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </nav>

        <nav aria-label="معارض الأعمال">
          <h3 class="footer__title">الأعمال</h3>
          <ul class="footer__list">
            <li v-for="service in services" :key="service.slug">
              <NuxtLink :to="`/portfolio/${service.slug}`">{{ service.title }}</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="footer__bottom">
        <p>© {{ year }} {{ profile.firstName }} {{ profile.lastName }} — جميع الحقوق محفوظة</p>
        <p class="ltr">{{ profile.email }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: auto;
  padding-top: clamp(3.5rem, 8vw, 6rem);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  background: var(--color-inverse);
  color: var(--color-on-inverse);
}

.footer__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid var(--color-inverse-line);
}

.footer__headline {
  font-size: clamp(2rem, 5vw, 3.4rem);
  font-weight: 800;
  max-width: 16ch;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 2.5rem;
  padding-block: 3rem;
}

.footer__logo {
  display: inline-block;
  margin-bottom: 1rem;
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 800;
}

.footer__about p {
  max-width: 36ch;
  color: var(--color-on-inverse-soft);
}

.footer__socials {
  display: flex;
  gap: 0.6rem;
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
}

.footer__socials a {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--color-inverse-line);
  border-radius: 50%;
  font-size: 1.1rem;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.footer__socials a:hover {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #161616;
}

.footer__title {
  margin-bottom: 1rem;
  font-size: 1rem;
  color: var(--color-accent);
}

.footer__list {
  display: grid;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__list a {
  color: var(--color-on-inverse-soft);
  transition: color 0.2s ease;
}

.footer__list a:hover {
  color: var(--color-on-inverse);
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1.5rem;
  border-top: 1px solid var(--color-inverse-line);
  font-size: 0.85rem;
  color: var(--color-on-inverse-soft);
}

@media (max-width: 768px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer__about {
    grid-column: 1 / -1;
  }
}
</style>
