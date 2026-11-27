<script setup lang="ts">
withDefaults(
  defineProps<{
    text: string
    to: string
    icon?: string
  }>(),
  { icon: 'ph:arrow-up-left-bold' },
)

const pathId = useId()
</script>

<template>
  <NuxtLink :to="to" class="badge" :aria-label="text">
    <svg class="badge__ring" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path :id="pathId" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <text>
        <textPath :href="`#${pathId}`" textLength="272">{{ text }}</textPath>
      </text>
    </svg>
    <span class="badge__core"><Icon :name="icon" /></span>
  </NuxtLink>
</template>

<style scoped>
.badge {
  position: relative;
  display: grid;
  place-items: center;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #161616;
  color: #f2efe6;
  transition: transform 0.3s var(--ease);
}

.badge:hover {
  transform: scale(1.06);
}

.badge__ring {
  position: absolute;
  inset: 0;
  animation: spin 14s linear infinite;
}

/* textPath breaks with RTL text in Chromium, so the ring is always laid out LTR. */
.badge__ring text {
  direction: ltr;
  unicode-bidi: bidi-override;
  fill: currentColor;
  letter-spacing: 0.08em;
  font-family: var(--font-display);
  font-size: 11.5px;
  font-weight: 600;
}

.badge__core {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--color-accent);
  color: #161616;
  font-size: 1.35rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
