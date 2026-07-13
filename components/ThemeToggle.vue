<template>
  <button @click="toggleTheme" class="theme-toggle" :aria-label="'تبديل الثيم'">
    <Icon :name="isDark ? 'ph:sun-bold' : 'ph:moon-bold'" size="24" />
  </button>
</template>

<script setup>
const colorMode = useColorMode()
const isDark = computed(() => colorMode.preference === 'dark')

const toggleTheme = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<style scoped>
.theme-toggle {
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.theme-toggle:hover {
  transform: rotate(20deg);
  border-color: var(--accent);
}
</style>