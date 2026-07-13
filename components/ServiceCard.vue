<template>
  <div class="service-card card">
    <div class="service-icon" :style="{ background: service.color }">
      <span>{{ service.icon }}</span>
    </div>
    <h3 class="service-title">{{ service.title }}</h3>
    <p class="service-description">{{ service.description }}</p>
    <NuxtLink to="/pricing" class="service-link">
      معرفة الأسعار ←
    </NuxtLink>
  </div>
</template>

<script setup>
defineProps({
  service: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.service-card {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.service-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.service-title {
  font-size: 1.5rem;
  font-weight: 700;
}

.service-description {
  color: var(--text-secondary);
  line-height: 1.7;
  flex-grow: 1;
}

.service-link {
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.3s ease;
  display: inline-block;
}

.service-link:hover {
  transform: translateX(5px);
}
</style>