<template>
  <div>
    <!-- service switcher, styled like the tab bar -->
    <div class="price-tabs mono">
      <button
        v-for="cat in categories"
        :key="cat.slug"
        class="price-tab"
        :class="{ active: activeSlug === cat.slug }"
        @click="activeSlug = cat.slug"
      >
        <span class="dot" :style="{ background: cat.tint }"></span>
        {{ cat.file }}
      </button>
    </div>

    <div class="plans-grid">
      <div
        v-for="(plan, i) in activeCategory.plans"
        :key="plan.name"
        class="plan-card"
        :class="{ popular: plan.popular }"
      >
        <div v-if="plan.popular" class="popular-flag mono">// الأكثر طلباً</div>

        <div class="plan-head">
          <span class="mono plan-hash">#{{ i + 1 }}</span>
          <h3 class="plan-name">{{ plan.name }}</h3>
        </div>

        <div class="plan-price">
          <span class="price mono">{{ plan.price }}</span>
          <span class="period mono">/{{ plan.period }}</span>
        </div>

        <ul class="plan-features mono">
          <li v-for="feature in plan.features" :key="feature">
            <span class="k">"{{ feature }}"</span><span class="v">: true,</span>
          </li>
        </ul>

        <button class="btn-cmd" :class="plan.popular ? 'primary' : 'outline'">
          {{ plan.popular ? 'start --project' : 'select --plan' }}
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
  font-size: .8rem;
  cursor: pointer;
  transition: all .2s ease;
  direction: ltr;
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
  font-size: .68rem; padding: .25rem .6rem; border-radius: 5px;
  direction: rtl; unicode-bidi: isolate;
}

.plan-head { display: flex; align-items: baseline; gap: .6rem; }
.plan-hash { color: var(--ink-faint); font-size: .85rem; direction: ltr; }
.plan-name { font-size: 1.3rem; font-weight: 700; }

.plan-price { display: flex; align-items: baseline; gap: .3rem; direction: ltr; }
.price { font-size: 2.3rem; font-weight: 700; color: var(--red); }
.period { font-size: .85rem; color: var(--ink-faint); }

.plan-features { list-style: none; padding: 0; display: flex; flex-direction: column; gap: .6rem; flex-grow: 1; font-size: .78rem; direction: ltr; text-align: left; }
.k { color: var(--blue); }
.v { color: var(--green-dim); }

.btn-cmd { justify-content: center; width: 100%; }
</style>