<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: isNotFound.value ? 'الصفحة غير موجودة' : 'حدث خطأ' })

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <section class="error container">
      <p class="error__code ltr">{{ error.statusCode }}</p>
      <h1 class="error__title">
        {{ isNotFound ? 'الصفحة التي تبحث عنها غير موجودة' : 'حدث خطأ غير متوقع' }}
      </h1>
      <p class="error__text">{{ error.statusMessage }}</p>
      <UiButton icon="ph:arrow-up-left-bold" @click="goHome">العودة للرئيسية</UiButton>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  display: grid;
  justify-items: center;
  gap: 1rem;
  padding-block: clamp(5rem, 12vw, 9rem);
  text-align: center;
}

.error__code {
  font-family: var(--font-display);
  font-size: clamp(6rem, 20vw, 11rem);
  font-weight: 800;
  line-height: 1;
  color: var(--color-accent);
  -webkit-text-stroke: 3px var(--color-ink);
}

.error__title {
  font-size: clamp(1.4rem, 3vw, 2rem);
}

.error__text {
  margin-bottom: 1rem;
  color: var(--color-ink-soft);
}
</style>
