<template>
  <div>
    <!-- service switcher -->
    <div class="price-tabs">
      <button
        v-for="cat in categories"
        :key="cat.slug"
        class="price-tab"
        :class="{ active: activeSlug === cat.slug }"
        @click="activeSlug = cat.slug"
      >
        <span class="dot" :style="{ background: cat.tint }"></span>
        {{ cat.label }}
      </button>
    </div>

    <div class="plans-grid">
      <div
        v-for="(plan, i) in activeCategory.plans"
        :key="plan.name"
        class="plan-card"
        :class="{ popular: plan.popular }"
      >
        <div v-if="plan.popular" class="popular-flag">الأكثر طلباً</div>

        <div class="plan-head">
          <h3 class="plan-name">{{ plan.name }}</h3>
        </div>

        <div class="plan-price">
          <span class="price mono">{{ plan.price }}</span>
          <span class="period">/{{ plan.period }}</span>
        </div>

        <ul class="plan-features">
          <li v-for="feature in plan.features" :key="feature">
            <Icon name="ph:check-circle-fill" size="16" class="check-icon" />
            <span>{{ feature }}</span>
          </li>
        </ul>

        <button class="btn-cmd" :class="plan.popular ? 'primary' : 'outline'">
          {{ plan.popular ? 'ابدأ مشروعك الآن' : 'اختر هذه الباقة' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  categories: { type: Array, required: true }
})

const activeSlug = ref(props.categories[0]?.slug)
const activeCategory = computed(() =>
  props.categories.find(c => c.slug === activeSlug.value) || props.categories[0]
)
</script>

<style scoped>
.price-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  margin-bottom: 2.5rem;
  border-bottom: 1px solid var(--line);
  padding-bottom: 1rem;
}
.price-tab {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  background: var(--paper-raised);
  border: 1px solid var(--line);
  color: var(--ink-soft);
  padding: .55rem 1rem;
  border-radius: 8px;
  font-size: .85rem;
  cursor: pointer;
  transition: all .2s ease;
}
.price-tab:hover { color: var(--ink); border-color: var(--line-strong); }
.price-tab.active { color: var(--ink); border-color: var(--red); background: var(--paper-alt); font-weight: 600; }
.dot { width: 7px; height: 7px; border-radius: 50%; }

.plans-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 1.5rem;
  align-items: start;
}

.plan-card {
  position: relative;
  background: var(--paper-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
}
.plan-card:hover { transform: translateY(-4px); box-shadow: var(--shadow); }
.plan-card.popular { border-color: var(--red); }

.popular-flag {
  position: absolute; top: -12px; right: 1.5rem;
  background: var(--red); color: #fff;
  font-size: .72rem; padding: .3rem .7rem; border-radius: 5px;
  font-weight: 600;
}

.plan-head { display: flex; align-items: baseline; gap: .6rem; }
.plan-name { font-size: 1.3rem; font-weight: 700; }

.plan-price { display: flex; align-items: baseline; gap: .3rem; }
.price { font-size: 2.3rem; font-weight: 700; color: var(--red); }
.period { font-size: .85rem; color: var(--ink-faint); }

.plan-features { list-style: none; padding: 0; display: flex; flex-direction: column; gap: .65rem; flex-grow: 1; font-size: .88rem; color: var(--ink-soft); }
.plan-features li { display: flex; align-items: center; gap: .55rem; }
.check-icon { color: var(--green-dim); flex-shrink: 0; }

.btn-cmd { justify-content: center; width: 100%; }
</style>