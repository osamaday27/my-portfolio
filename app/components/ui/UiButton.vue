<script setup lang="ts">
type Variant = 'accent' | 'outline' | 'dark' | 'light'

const props = withDefaults(
  defineProps<{
    to?: string
    variant?: Variant
    icon?: string
    type?: 'button' | 'submit'
    block?: boolean
  }>(),
  { variant: 'accent', type: 'button' },
)

const isExternal = computed(() => !!props.to && /^(https?:|mailto:|tel:)/.test(props.to))
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :external="isExternal"
    :target="to.startsWith('http') ? '_blank' : undefined"
    class="btn"
    :class="[`btn--${variant}`, { 'btn--block': block }]"
  >
    <slot />
    <span v-if="icon" class="btn__icon"><Icon :name="icon" /></span>
  </NuxtLink>

  <button v-else :type="type" class="btn" :class="[`btn--${variant}`, { 'btn--block': block }]">
    <slot />
    <span v-if="icon" class="btn__icon"><Icon :name="icon" /></span>
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 52px;
  padding: 0.4rem 1.6rem;
  padding-inline-end: 0.4rem;
  border: 1.5px solid transparent;
  border-radius: var(--radius-pill);
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition:
    transform 0.25s var(--ease),
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease;
}

.btn:not(:has(.btn__icon)) {
  padding-inline-end: 1.6rem;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn--block {
  width: 100%;
}

.btn__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 1.1rem;
  transition: transform 0.3s var(--ease);
}

.btn:hover .btn__icon {
  transform: rotate(-45deg);
}

.btn--accent {
  background: var(--color-accent);
  color: var(--color-on-accent);
}
.btn--accent .btn__icon {
  background: var(--color-ink);
  color: var(--color-accent);
}

.btn--outline {
  border-color: var(--color-ink);
  color: var(--color-ink);
  background: var(--color-surface);
}
.btn--outline .btn__icon {
  background: var(--color-ink);
  color: var(--color-bg);
}
.btn--outline:hover {
  background: var(--color-ink);
  color: var(--color-bg);
}
.btn--outline:hover .btn__icon {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.btn--dark {
  background: var(--color-ink);
  color: var(--color-bg);
}
.btn--dark .btn__icon {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.btn--light {
  background: var(--color-on-inverse);
  color: #161616;
}
.btn--light .btn__icon {
  background: var(--color-accent);
  color: var(--color-on-accent);
}
</style>
