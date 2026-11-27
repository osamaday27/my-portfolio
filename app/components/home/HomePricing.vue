<script setup lang="ts">
import { pricing } from '~/data/pricing'
import { services } from '~/data/services'

const tabs = pricing.map((category) => ({
  ...category,
  label: services.find((service) => service.slug === category.serviceSlug)?.title ?? category.serviceSlug,
}))

const activeSlug = ref(tabs[0]?.serviceSlug)
const activeCategory = computed(() => tabs.find((tab) => tab.serviceSlug === activeSlug.value))
</script>

<template>
  <section id="pricing" class="section">
    <div class="container">
      <UiSectionHeading
        eyebrow="الأسعار"
        lead="اختر الخدمة أولاً، ثم الباقة التي تناسب حجم مشروعك."
        centered
        v-reveal
      >
        باقات <em>واضحة</em> لكل خدمة
      </UiSectionHeading>

      <div class="pricing__tabs" role="tablist" aria-label="الخدمات" v-reveal="80">
        <button
          v-for="tab in tabs"
          :id="`pricing-tab-${tab.serviceSlug}`"
          :key="tab.serviceSlug"
          type="button"
          role="tab"
          class="pricing__tab"
          :aria-selected="activeSlug === tab.serviceSlug"
          aria-controls="pricing-panel"
          @click="activeSlug = tab.serviceSlug"
        >
          {{ tab.label }}
        </button>
      </div>

      <Transition name="fade" mode="out-in">
        <div
          v-if="activeCategory"
          id="pricing-panel"
          :key="activeCategory.serviceSlug"
          class="pricing__plans"
          role="tabpanel"
          :aria-labelledby="`pricing-tab-${activeCategory.serviceSlug}`"
        >
          <article
            v-for="plan in activeCategory.plans"
            :key="plan.name"
            class="plan"
            :class="{ 'plan--featured': plan.featured }"
          >
            <header class="plan__head">
              <h3 class="plan__name">{{ plan.name }}</h3>
              <UiChip v-if="plan.featured" variant="accent" icon="ph:fire-fill">الأكثر طلباً</UiChip>
            </header>

            <p class="plan__price">
              <span class="ltr">{{ formatPrice(plan.price) }}</span>
              <small>/ {{ plan.unit }}</small>
            </p>

            <ul class="plan__features">
              <li v-for="feature in plan.features" :key="feature">
                <Icon name="ph:check-circle-fill" class="plan__check" />
                {{ feature }}
              </li>
            </ul>

            <UiButton
              to="#contact"
              :variant="plan.featured ? 'accent' : 'outline'"
              icon="ph:arrow-up-left-bold"
              block
            >
              اختر الباقة
            </UiButton>
          </article>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.pricing__tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem;
  width: fit-content;
  max-width: 100%;
  margin: 2.5rem auto;
  padding: 0.35rem;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
}

.pricing__tab {
  padding: 0.6rem 1.25rem;
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-bg);
  opacity: 0.75;
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.pricing__tab:hover {
  opacity: 1;
}

.pricing__tab[aria-selected='true'] {
  background: var(--color-accent);
  color: #161616;
  opacity: 1;
  font-weight: 600;
}

.pricing__plans {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  align-items: stretch;
  gap: 1.25rem;
}

.plan {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem;
  border: 1.5px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}

.plan--featured {
  background: var(--color-inverse);
  border-color: var(--color-inverse);
  color: var(--color-on-inverse);
}

.plan__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.plan__name {
  font-size: 1.35rem;
  font-weight: 700;
}

.plan__price {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px dashed var(--color-line);
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 1;
}

.plan--featured .plan__price {
  color: var(--color-accent);
  border-color: var(--color-inverse-line);
}

.plan__price small {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-ink-faint);
}

.plan--featured .plan__price small {
  color: var(--color-on-inverse-soft);
}

.plan__features {
  display: grid;
  gap: 0.75rem;
  flex: 1;
  margin: 0;
  padding: 0;
  list-style: none;
}

.plan__features li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.plan__check {
  flex-shrink: 0;
  font-size: 1.2rem;
  color: var(--color-accent);
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s var(--ease);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
