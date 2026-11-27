<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow: string
    lead?: string
    inverse?: boolean
    centered?: boolean
  }>(),
  { inverse: false, centered: false },
)
</script>

<template>
  <header class="heading" :class="{ 'heading--inverse': inverse, 'heading--centered': centered }">
    <p class="heading__eyebrow">
      <span class="heading__dots" aria-hidden="true"><i /><i /></span>
      {{ eyebrow }}
    </p>
    <h2 class="heading__title"><slot /></h2>
    <p v-if="lead" class="heading__lead">{{ lead }}</p>
  </header>
</template>

<style scoped>
.heading {
  display: grid;
  gap: 1rem;
  max-width: 620px;
}

.heading--centered {
  margin-inline: auto;
  text-align: center;
  justify-items: center;
}

.heading__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-ink-soft);
}

.heading__dots {
  display: inline-flex;
}

.heading__dots i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-ink);
}

.heading__dots i + i {
  margin-inline-start: -4px;
  background: var(--color-accent);
}

.heading__title {
  font-size: clamp(2rem, 4.5vw, 3rem);
  font-weight: 700;
}

/* Highlighted words inside the title get the hand-drawn underline. */
.heading__title :deep(em) {
  position: relative;
  font-style: normal;
  color: var(--color-accent);
}

.heading__title :deep(em)::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  bottom: -0.15em;
  height: 0.3em;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 12' preserveAspectRatio='none'%3E%3Cpath d='M2 9 C 30 2, 70 2, 118 7' fill='none' stroke='%23fba919' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")
    no-repeat center / 100% 100%;
}

.heading__lead {
  color: var(--color-ink-soft);
  font-size: 1.05rem;
}

.heading--inverse .heading__eyebrow,
.heading--inverse .heading__lead {
  color: var(--color-on-inverse-soft);
}

.heading--inverse .heading__title {
  color: var(--color-on-inverse);
}

.heading--inverse .heading__dots i:first-child {
  background: var(--color-on-inverse);
}
</style>
