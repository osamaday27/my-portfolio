<script setup lang="ts">
import { marqueeItems, navLinks, profile } from '~/data/profile'

useSeoMeta({
  title: profile.role,
  description: profile.intro,
  ogTitle: `${profile.firstName} ${profile.lastName} — ${profile.role}`,
  ogDescription: profile.quote,
  ogImage: profile.photo,
})

useTrackSections(navLinks.map((link) => link.section))
</script>

<template>
  <div>
    <HomeHero />

    <div class="bands" aria-hidden="true">
      <UiMarquee :items="marqueeItems" variant="dark" reverse class="bands__back" />
      <UiMarquee :items="marqueeItems" class="bands__front" />
    </div>

    <HomeServices />
    <HomeAbout />
    <HomeSkills />
    <HomePricing />
    <HomeContact />
  </div>
</template>

<style scoped>
/* Two crossing marquee ribbons */
.bands {
  position: relative;
  display: grid;
  margin-block: 3rem 1rem;
  overflow: hidden;
  padding-block: 2.5rem;
}

.bands > * {
  grid-area: 1 / 1;
  width: 110%;
  margin-inline-start: -5%;
}

.bands__back {
  rotate: 3deg;
}

.bands__front {
  rotate: -2deg;
}
</style>
