<script setup lang="ts">
import { navLinks, profile } from '~/data/profile'

const route = useRoute()
const activeSection = useActiveSection()
const isActive = (section: string) => activeSection.value === section

const menuOpen = ref(false)
watch(() => route.fullPath, () => (menuOpen.value = false))
</script>

<template>
  <header class="header">
    <div class="container">
      <nav class="bar" aria-label="القائمة الرئيسية">
        <NuxtLink to="/" class="logo">
          <span class="logo__mark" aria-hidden="true">
            <Icon name="ph:code-bold" />
          </span>
          <span class="ltr">{{ profile.brand }}<span class="text-accent">.</span></span>
        </NuxtLink>

        <ul id="main-menu" class="links" :class="{ 'links--open': menuOpen }">
          <li v-for="link in navLinks" :key="link.section">
            <NuxtLink
              :to="{ path: '/', hash: `#${link.section}` }"
              class="links__item"
              :class="{ 'links__item--active': isActive(link.section) }"
              :aria-current="isActive(link.section) ? 'true' : undefined"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>

        <div class="actions">
          <UiThemeToggle />
          <NuxtLink :to="{ path: '/', hash: '#contact' }" class="cta">تواصل معي</NuxtLink>
          <button
            type="button"
            class="burger"
            :aria-expanded="menuOpen"
            aria-controls="main-menu"
            aria-label="فتح القائمة"
            @click="menuOpen = !menuOpen"
          >
            <Icon :name="menuOpen ? 'ph:x-bold' : 'ph:list-bold'" />
          </button>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  padding-block: 0.9rem;
}

.bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 64px;
  padding: 0.6rem 0.6rem 0.6rem 0.6rem;
  padding-inline-start: 1.25rem;
  border-radius: var(--radius-pill);
  background: #161616;
  color: #f2efe6;
  box-shadow: var(--shadow-md);
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 800;
}

.logo__mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-accent);
  color: #161616;
  font-size: 1.1rem;
}

.links {
  display: flex;
  gap: 0.25rem;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.links__item {
  display: block;
  padding: 0.5rem 1.1rem;
  border-radius: var(--radius-pill);
  font-size: 0.92rem;
  font-weight: 500;
  color: rgba(242, 239, 230, 0.7);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.links__item:hover {
  color: #f2efe6;
}

.links__item--active {
  background: var(--color-accent);
  color: #161616;
  font-weight: 600;
}

.links__item--active:hover {
  color: #161616;
}

.actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-inline-start: auto;
}

.cta {
  display: inline-flex;
  align-items: center;
  height: 44px;
  padding-inline: 1.3rem;
  border-radius: var(--radius-pill);
  background: #f2efe6;
  color: #161616;
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 600;
  transition: background-color 0.2s ease;
}

.cta:hover {
  background: var(--color-accent);
}

.burger {
  display: none;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: var(--color-accent);
  color: #161616;
  font-size: 1.25rem;
  cursor: pointer;
}

@media (max-width: 960px) {
  .burger {
    display: grid;
  }

  .cta {
    display: none;
  }

  .links {
    position: absolute;
    top: calc(100% + 0.6rem);
    inset-inline: 0;
    flex-direction: column;
    padding: 0.75rem;
    border-radius: var(--radius-md);
    background: #161616;
    box-shadow: var(--shadow-md);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px);
    transition:
      opacity 0.25s ease,
      transform 0.25s var(--ease),
      visibility 0.25s;
  }

  .links--open {
    opacity: 1;
    visibility: visible;
    transform: none;
  }

  .links__item {
    padding: 0.8rem 1.1rem;
  }
}
</style>
