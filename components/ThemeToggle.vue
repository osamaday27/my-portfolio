<template>
  <button @click="toggleTheme" class="theme-toggle mono" :aria-label="'تبديل الوضع'">
    <Icon :name="isDark ? 'ph:sun-bold' : 'ph:moon-stars-bold'" size="16" />
    <span class="theme-toggle-label">{{ isDark ? 'light' : 'dark' }}</span>
  </button>
</template>

<script setup>
const colorMode = useColorMode()
// light is the primary/default theme
const isDark = computed(() => colorMode.preference === 'dark')

const toggleTheme = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  background: var(--paper-raised);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: .45rem .7rem;
  font-size: .74rem;
  color: var(--ink-soft);
  cursor: pointer;
  transition: border-color .2s ease, color .2s ease, transform .2s ease;
}
.theme-toggle:hover {
  border-color: var(--green-dim);
  color: var(--ink);
  transform: translateY(-1px);
}
.theme-toggle-label { direction: ltr; }
</style>