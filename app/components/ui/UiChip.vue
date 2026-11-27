<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'accent' | 'outline' | 'inverse' | 'surface'
    icon?: string
  }>(),
  { variant: 'outline' },
)
</script>

<template>
  <span class="chip" :class="`chip--${variant}`">
    <Icon v-if="icon" :name="icon" class="chip__icon" />
    <slot />
  </span>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.9rem;
  border: 1.5px solid transparent;
  border-radius: var(--radius-pill);
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}

.chip__icon {
  font-size: 1rem;
}

.chip--accent {
  background: var(--color-accent);
  color: var(--color-on-accent);
  border-color: #161616;
}

.chip--outline {
  border-color: var(--color-line);
  color: var(--color-ink-soft);
}

.chip--surface {
  background: var(--color-surface);
  color: var(--color-ink);
  border-color: var(--color-ink);
}

.chip--inverse {
  border-color: var(--color-inverse-line);
  color: var(--color-on-inverse);
}
</style>
