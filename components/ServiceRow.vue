<template>
  <NuxtLink :to="`/portfolio/${service.slug}`" class="file-row rise-in" :class="'rise-' + index">
    <span class="file-icon" :style="{ background: service.tint }">
      <Icon :name="service.icon" size="20" />
    </span>

    <span class="file-main">
      <span class="file-name-line">
        <span class="file-name">{{ service.title }}</span>
        <span class="tag" :class="service.tagClass">{{ service.ext }}</span>
      </span>
      <span class="file-comment mono">// {{ service.description }}</span>
    </span>

    <span class="file-meta">
      <span class="mono file-count">{{ service.count }}</span>
      <Icon name="ph:arrow-left" size="18" class="file-arrow" />
    </span>
  </NuxtLink>
</template>

<script setup>
defineProps({
  service: { type: Object, required: true },
  index: { type: Number, default: 1 }
})
</script>

<style scoped>
.file-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.15rem 1.25rem;
  border: 1px solid var(--line);
  border-inline-start: 3px solid transparent;
  border-radius: 10px;
  background: var(--paper-raised);
  transition: border-color .25s ease, transform .2s ease, box-shadow .25s ease;
}
.file-row:hover {
  border-inline-start-color: var(--red);
  transform: translateX(-4px);
  box-shadow: var(--shadow);
}
[dir="rtl"] .file-row:hover { transform: translateX(4px); }

.file-icon {
  width: 42px; height: 42px;
  border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.file-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: .3rem; }
.file-name-line { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; }
.file-name { font-weight: 700; font-size: 1.05rem; }
.file-comment { font-size: .78rem; color: var(--ink-faint); direction: rtl; unicode-bidi: isolate; }

.file-meta { display: flex; align-items: center; gap: .75rem; flex-shrink: 0; }
.file-count { font-size: .72rem; color: var(--ink-faint); }
.file-arrow { color: var(--ink-faint); transition: transform .25s ease, color .25s ease; }
.file-row:hover .file-arrow { color: var(--red); transform: translateX(-3px); }
[dir="rtl"] .file-row:hover .file-arrow { transform: translateX(3px) scaleX(-1); }
</style>