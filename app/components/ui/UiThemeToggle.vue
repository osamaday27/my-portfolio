<script setup lang="ts">
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

const toggle = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <button
    type="button"
    class="toggle"
    :aria-label="isDark ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'"
    @click="toggle"
  >
    <ClientOnly>
      <Icon :name="isDark ? 'ph:sun-bold' : 'ph:moon-bold'" />
      <template #fallback><Icon name="ph:moon-bold" /></template>
    </ClientOnly>
  </button>
</template>

<style scoped>
.toggle {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(242, 239, 230, 0.2);
  border-radius: 50%;
  background: transparent;
  color: #f2efe6;
  font-size: 1.1rem;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.toggle:hover {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #161616;
}
</style>
