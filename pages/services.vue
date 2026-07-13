<template>
  <div class="services-page">
    <div class="container">
      <div class="page-header">
        <h1 class="section-title">الخدمات التي <span class="gradient-text">أقدمها</span></h1>
        <p class="page-subtitle">حلول رقمية متكاملة تناسب احتياجاتك</p>
      </div>

      <div class="services-grid">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :service="service"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
const services = [
  {
    id: 1,
    title: 'تطبيقات الويب',
    icon: '🌐',
    description: 'تطوير تطبيقات ويب تفاعلية باستخدام Nuxt.js و Vue.js مع أداء عالي وتجربة مستخدم مميزة.',
    color: '#6366f1'
  },
  {
    id: 2,
    title: 'تطبيقات الموبايل',
    icon: '📱',
    description: 'بناء تطبيقات موبايل متعددة المنصات باستخدام Flutter تعمل على iOS و Android بسلاسة.',
    color: '#ec4899'
  },
  {
    id: 3,
    title: 'التصميم الجرافيكي',
    icon: '🎨',
    description: 'تصميم هويات بصرية مميزة، شعارات، واجهات مستخدم، ومواد تسويقية احترافية.',
    color: '#f59e0b'
  },
  {
    id: 4,
    title: 'الدورات التدريبية',
    icon: '📚',
    description: 'دورات تدريبية متخصصة في تطوير الويب، الموبايل، والتصميم لمستويات مختلفة.',
    color: '#22c55e'
  }
]
</script>

<style scoped>
.services-page {
  padding: 4rem 0;
}

.page-header {
  text-align: center;
  margin-bottom: 4rem;
}

.page-subtitle {
  font-size: 1.2rem;
  color: var(--text-secondary);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>