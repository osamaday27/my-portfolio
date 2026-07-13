<template>
  <div v-if="category">
    <!-- breadcrumb / path bar -->
    <div class="path-bar">
      <div class="container path-inner">
        <NuxtLink to="/">الرئيسية</NuxtLink>
        <span class="sep">‹</span>
        <NuxtLink to="/#services">الخدمات</NuxtLink>
        <span class="sep">‹</span>
        <span class="accent-red">{{ category.title }}</span>
      </div>
    </div>

    <section class="gallery-hero container">
      <div class="window rise-in">
        <div class="window-titlebar">
          <span class="traffic-lights">
            <span class="tl-red"></span><span class="tl-amber"></span><span class="tl-green"></span>
          </span>
          <span class="filename">نبذة عن الخدمة</span>
        </div>
        <div class="window-body">
          <p class="section-eyebrow">معرض الأعمال</p>
          <h1 class="section-title">{{ category.title }}</h1>
          <p class="section-lead">{{ category.intro }}</p>
          <div class="stack-badges">
            <span v-for="t in category.tech" :key="t" class="tag tag-green">{{ t }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="gallery-grid">
          <button
            v-for="(project, i) in category.projects"
            :key="project.title"
            class="proj-card rise-in"
            :class="'rise-' + ((i % 6) + 1)"
            @click="openProject(project)"
          >
            <div class="proj-thumb-wrap">
              <img :src="project.image" :alt="project.title" class="proj-thumb" loading="lazy" />
              <span class="proj-overlay">
                <Icon name="ph:arrow-square-out" size="18" /> عرض المشروع
              </span>
            </div>
            <div class="proj-meta">
              <span class="mono proj-index">0{{ i + 1 }}</span>
              <div class="proj-text">
                <h3 class="proj-title">{{ project.title }}</h3>
                <p class="proj-desc">{{ project.description }}</p>
                <div class="proj-tags">
                  <span v-for="t in project.tags" :key="t" class="tag tag-blue">{{ t }}</span>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- lightbox -->
    <Teleport to="body">
      <div v-if="active" class="lightbox" @click.self="active = null">
        <div class="lightbox-panel window">
          <div class="window-titlebar">
            <span class="traffic-lights">
              <span class="tl-red"></span><span class="tl-amber"></span><span class="tl-green"></span>
            </span>
            <span class="filename">{{ active.title }}</span>
            <button class="close-btn" @click="active = null">
              <Icon name="ph:x-bold" size="16" /> إغلاق
            </button>
          </div>
          <div class="window-body lightbox-body">
            <img :src="active.image" :alt="active.title" class="lightbox-img" />
            <div class="lightbox-info">
              <h3 class="proj-title" style="font-size:1.4rem;">{{ active.title }}</h3>
              <p class="proj-desc">{{ active.description }}</p>
              <div class="proj-tags">
                <span v-for="t in active.tags" :key="t" class="tag tag-green">{{ t }}</span>
              </div>
              <a href="#" class="btn-cmd primary" style="margin-top:1.25rem;">مشاهدة المشروع كاملاً</a>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>

  <div v-else class="container not-found">
    <p class="not-found-title">هذه الخدمة غير موجودة</p>
    <NuxtLink to="/#services" class="btn-cmd primary" style="margin-top:1.5rem;">الرجوع للرئيسية</NuxtLink>
  </div>
</template>

<script setup>
const route = useRoute()
const active = ref(null)
const openProject = (p) => { active.value = p }

const data = {
  'web-apps': {
    slug: 'web-apps',
    folder: 'services/web-apps/',
    title: 'معرض تطبيقات الويب',
    intro: 'مشاريع حقيقية مبنية بلارافيل وLivewire في الخلفية، وVue أو Nuxt في الواجهة — من لوحات التحكم إلى منصات SaaS الكاملة.',
    tech: ['Laravel', 'Livewire', 'Nuxt.js', 'Vue.js', 'MySQL', 'REST API'],
    projects: [
      { title: 'نظام إدارة مطاعم', description: 'لوحة تحكم متكاملة لإدارة الطلبات والمخزون في الوقت الفعلي.', tags: ['Laravel', 'Livewire', 'MySQL'], image: 'https://picsum.photos/seed/webapp1/900/650' },
      { title: 'منصة حجوزات SaaS', description: 'نظام حجز متعدد المستأجرين مع فوترة تلقائية.', tags: ['Nuxt.js', 'Laravel API', 'Stripe'], image: 'https://picsum.photos/seed/webapp2/900/650' },
      { title: 'لوحة تحكم تحليلات', description: 'رسوم بيانية حيّة لأداء المبيعات مع تصفية متقدمة.', tags: ['Vue.js', 'Chart.js', 'Livewire'], image: 'https://picsum.photos/seed/webapp3/900/650' },
      { title: 'متجر إلكتروني مخصص', description: 'متجر كامل مع سلة، دفع إلكتروني، وإدارة منتجات.', tags: ['Laravel', 'Nuxt.js', 'MySQL'], image: 'https://picsum.photos/seed/webapp4/900/650' },
      { title: 'نظام إدارة عيادات', description: 'حجز مواعيد وملفات مرضى وتقارير طبية آمنة.', tags: ['Livewire', 'PHP', 'SQL'], image: 'https://picsum.photos/seed/webapp5/900/650' },
      { title: 'منصة تعليمية تفاعلية', description: 'دورات فيديو، اختبارات، وتتبع تقدم الطلاب.', tags: ['Vue.js', 'Laravel', 'API'], image: 'https://picsum.photos/seed/webapp6/900/650' },
    ]
  },
  'mobile-apps': {
    slug: 'mobile-apps',
    folder: 'services/mobile-apps/',
    title: 'معرض تطبيقات الموبايل',
    intro: 'تطبيقات هجينة سريعة تعمل بواجهة واحدة على iOS وAndroid، مربوطة بخلفية Laravel API.',
    tech: ['Flutter', 'Laravel API', 'Firebase', 'REST'],
    projects: [
      { title: 'تطبيق توصيل طلبات', description: 'تتبع مباشر للطلبات مع إشعارات فورية.', tags: ['Flutter', 'Laravel API'], image: 'https://picsum.photos/seed/mobile1/900/650' },
      { title: 'تطبيق لياقة بدنية', description: 'خطط تمارين مخصصة مع تتبع تقدم يومي.', tags: ['Flutter', 'Firebase'], image: 'https://picsum.photos/seed/mobile2/900/650' },
      { title: 'تطبيق حجز مواعيد', description: 'حجز وإدارة مواعيد من الهاتف مباشرة.', tags: ['Flutter', 'REST API'], image: 'https://picsum.photos/seed/mobile3/900/650' },
      { title: 'تطبيق محفظة رقمية', description: 'تحويلات آمنة وسجل معاملات تفصيلي.', tags: ['Flutter', 'Laravel'], image: 'https://picsum.photos/seed/mobile4/900/650' },
    ]
  },
  'graphic-design': {
    slug: 'graphic-design',
    folder: 'services/graphic-design/',
    title: 'معرض التصميم الجرافيكي',
    intro: 'هويات بصرية وواجهات مستخدم جاهزة للتطوير مباشرة — مصممة لتسلّم للمطوّر بلا مفاجآت.',
    tech: ['Figma', 'Adobe Illustrator', 'Design Systems'],
    projects: [
      { title: 'هوية بصرية لمقهى', description: 'شعار، ألوان، وقوالب سوشيال ميديا متكاملة.', tags: ['Branding', 'Figma'], image: 'https://picsum.photos/seed/design1/900/650' },
      { title: 'UI Kit لتطبيق بنكي', description: 'نظام تصميم كامل بمكونات جاهزة للتطوير.', tags: ['UI/UX', 'Design System'], image: 'https://picsum.photos/seed/design2/900/650' },
      { title: 'شعار شركة تقنية ناشئة', description: 'هوية بصرية عصرية تعكس طابع الابتكار.', tags: ['Logo', 'Branding'], image: 'https://picsum.photos/seed/design3/900/650' },
    ]
  },
  'courses': {
    slug: 'courses',
    folder: 'services/courses/',
    title: 'الدورات التدريبية',
    intro: 'مسارات تعليمية عملية من الصفر حتى الاحتراف في Laravel وVue، بمشاريع حقيقية لا نظرية فقط.',
    tech: ['Laravel', 'Vue.js', 'Livewire', 'Git'],
    projects: [
      { title: 'مسار Laravel من الصفر', description: '30 ساعة فيديو + 4 مشاريع تطبيقية كاملة.', tags: ['Laravel', 'PHP'], image: 'https://picsum.photos/seed/course1/900/650' },
      { title: 'احتراف Vue وNuxt', description: 'بناء تطبيقات SPA وSSR حقيقية خطوة بخطوة.', tags: ['Vue.js', 'Nuxt.js'], image: 'https://picsum.photos/seed/course2/900/650' },
      { title: 'Livewire للمحترفين', description: 'واجهات تفاعلية بدون كتابة API منفصلة.', tags: ['Livewire', 'Laravel'], image: 'https://picsum.photos/seed/course3/900/650' },
    ]
  },
}

const category = computed(() => data[route.params.slug] || null)

useHead(() => ({
  title: category.value ? `${category.value.title} — ahmed.dev` : 'الخدمة غير موجودة'
}))
</script>

<style scoped>
.path-bar { border-bottom: 1px solid var(--line); background: var(--paper-alt); }
.path-inner { display: flex; align-items: center; gap: .6rem; padding: .85rem 0; font-size: .84rem; }
.path-inner a { color: var(--ink-soft); }
.path-inner a:hover { color: var(--red); }
.sep { color: var(--ink-faint); }

.gallery-hero { margin-top: 3rem; }
.stack-badges { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1.5rem; }

.gallery-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
}
@media (min-width: 640px)  { .gallery-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .gallery-grid { grid-template-columns: repeat(3, 1fr); } }

.proj-card {
  text-align: right;
  background: var(--paper-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  cursor: pointer;
  padding: 0;
  transition: transform .3s ease, box-shadow .3s ease;
}
.proj-card:hover { transform: translateY(-6px); box-shadow: var(--shadow); }

.proj-thumb-wrap { position: relative; aspect-ratio: 4/3; overflow: hidden; }
.proj-thumb { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.proj-card:hover .proj-thumb { transform: scale(1.06); }
.proj-overlay {
  position: absolute; inset: 0;
  background: rgba(10,14,10,.55);
  color: #fff;
  display: flex; align-items: center; justify-content: center; gap: .5rem;
  font-size: .78rem;
  opacity: 0;
  transition: opacity .3s ease;
  direction: ltr;
}
.proj-card:hover .proj-overlay { opacity: 1; }

.proj-meta { display: flex; gap: 1rem; padding: 1.25rem; }
.proj-index { color: var(--ink-faint); font-size: .78rem; flex-shrink: 0; }
.proj-title { font-size: 1.05rem; font-weight: 700; margin: 0 0 .4rem; }
.proj-desc { font-size: .84rem; color: var(--ink-soft); line-height: 1.7; margin: 0 0 .75rem; }
.proj-tags { display: flex; flex-wrap: wrap; gap: .4rem; }

.lightbox {
  position: fixed; inset: 0; z-index: 100;
  background: rgba(8,10,7,.75);
  display: flex; align-items: center; justify-content: center;
  padding: 1.5rem;
  backdrop-filter: blur(4px);
}
.lightbox-panel { max-width: 900px; width: 100%; max-height: 90vh; overflow-y: auto; }
.close-btn {
  margin-inline-start: auto;
  display: inline-flex; align-items: center; gap: .4rem;
  background: none; border: none; color: var(--ink-soft); cursor: pointer; font-size: .82rem;
}
.close-btn:hover { color: var(--red); }
.lightbox-body { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
@media (min-width: 768px) { .lightbox-body { grid-template-columns: 1.3fr 1fr; } }
.lightbox-img { width: 100%; border-radius: 10px; object-fit: cover; }

.not-found { padding: 8rem 0; text-align: center; }
.not-found-title { font-size: 1.2rem; font-weight: 600; color: var(--ink-soft); }
</style>