<script setup lang="ts">
withDefaults(
  defineProps<{
    items: string[]
    variant?: 'accent' | 'dark'
    reverse?: boolean
  }>(),
  { variant: 'accent', reverse: false },
)
</script>

<template>
  <div class="marquee" :class="[`marquee--${variant}`, { 'marquee--reverse': reverse }]">
    <!-- Track is rendered twice so the loop is seamless; the copy is hidden from AT. -->
    <ul v-for="copy in 2" :key="copy" class="marquee__track" :aria-hidden="copy === 2">
      <li v-for="item in items" :key="item" class="marquee__item">
        <Icon name="ph:sparkle-fill" class="marquee__star" />
        <span>{{ item }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.marquee {
  --gap: 2.5rem;
  display: flex;
  gap: var(--gap);
  overflow: hidden;
  padding-block: 1.1rem;
  direction: ltr;
  user-select: none;
}

.marquee--accent {
  background: var(--color-accent);
  color: #161616;
  border-block: 2px solid #161616;
}

.marquee--dark {
  background: #161616;
  color: #f2efe6;
}

.marquee__track {
  display: flex;
  flex-shrink: 0;
  gap: var(--gap);
  min-width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  animation: scroll 32s linear infinite;
}

.marquee--reverse .marquee__track {
  animation-direction: reverse;
}

.marquee:hover .marquee__track {
  animation-play-state: paused;
}

.marquee__item {
  display: inline-flex;
  align-items: center;
  gap: var(--gap);
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 2.4vw, 1.6rem);
  font-weight: 700;
  white-space: nowrap;
}

.marquee__star {
  font-size: 1.3em;
}

.marquee--dark .marquee__star {
  color: var(--color-accent);
}

@keyframes scroll {
  to {
    transform: translateX(calc(-100% - var(--gap)));
  }
}
</style>
