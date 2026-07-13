<template>
  <div class="pricing-page">
    <div class="container">
      <div class="page-header">
        <h1 class="section-title">خطط <span class="gradient-text">الأسعار</span></h1>
        <p class="page-subtitle">اختر الخطة المناسبة لمشروعك</p>
      </div>

      <div class="pricing-grid">
        <div v-for="plan in plans" :key="plan.name" class="pricing-card card" :class="{ popular: plan.popular }">
          <div v-if="plan.popular" class="popular-badge">الأكثر طلباً</div>
          <h3 class="plan-name">{{ plan.name }}</h3>
          <div class="plan-price">
            <span class="price">{{ plan.price }}</span>
            <span class="period">{{ plan.period }}</span>
          </div>
          <ul class="plan-features">
            <li v-for="feature in plan.features" :key="feature">
              <span class="check">✓</span> {{ feature }}
            </li>
          </ul>
          <button class="btn-primary plan-btn">اختر الخطة</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const plans = [
  {
    name: 'ابتدائي',
    price: '$99',
    period: '/مشروع',
    features: [
      'موقع ويب بسيط',
      'تصميم متجاوب',
      'تحسين SEO أساسي',
      'دعم لمدة شهر'
    ],
    popular: false
  },
  {
    name: 'متقدم',
    price: '$249',
    period: '/مشروع',
    features: [
      'تطبيق ويب متكامل',
      'واجهة برمجية API',
      'لوحة تحكم إدارية',
      'دعم لمدة 3 أشهر',
      'تحديثات شهرية'
    ],
    popular: true
  },
  {
    name: 'احترافي',
    price: '$499',
    period: '/مشروع',
    features: [
      'تطبيق ويب + موبايل',
      'تصميم جرافيكي متكامل',
      'نظام إدارة محتوى',
      'دعم لمدة 6 أشهر',
      'تدريب فريق العمل',
      'استضافة لمدة عام'
    ],
    popular: false
  }
]
</script>

<style scoped>
.pricing-page {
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

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  align-items: start;
}

.pricing-card {
  text-align: center;
  position: relative;
  padding: 2.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.pricing-card.popular {
  border-color: var(--accent);
  transform: scale(1.05);
  box-shadow: 0 20px 40px -12px rgba(99, 102, 241, 0.3);
}

.popular-badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--accent);
  color: white;
  padding: 0.3rem 1.5rem;
  border-radius: 2rem;
  font-size: 0.8rem;
  font-weight: 600;
}

.plan-name {
  font-size: 1.5rem;
  font-weight: 700;
}

.plan-price {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.25rem;
}

.price {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--accent);
}

.period {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.plan-features {
  list-style: none;
  padding: 0;
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex-grow: 1;
}

.plan-features li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
}

.check {
  color: var(--accent);
  font-weight: 700;
}

.plan-btn {
  width: 100%;
  margin-top: 1rem;
}

@media (max-width: 768px) {
  .pricing-card.popular {
    transform: scale(1);
  }
}
</style>