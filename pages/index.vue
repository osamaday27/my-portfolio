<template>
  <div>
    <!-- ============ HERO — split "source / preview" editor panes ============ -->
    <section class="hero">
      <div class="container hero-grid">
        <!-- source pane -->
        <div class="window rise-in rise-1 hero-source">
          <div class="window-titlebar">
            <span class="traffic-lights">
              <span class="tl-red"></span><span class="tl-amber"></span><span class="tl-green"></span>
            </span>
            <span class="filename">نبذة عني</span>
          </div>
          <div class="window-body">
            <p class="eyebrow-line">مطوّر مواقع وتطبيقات متكامل</p>

            <h1 class="hero-title">
              أحمد<span class="accent-red">عماشة</span>
            </h1>

            <p class="hero-flow">
              فكرتك <span class="accent-amber">←</span> تصميم وبرمجة <span class="accent-green">←</span> منتج جاهز للنشر<span class="caret"></span>
            </p>

            <p class="hero-desc">
              أحوّل الفكرة إلى منتج رقمي جاهز للنشر: واجهة خلفية متينة بلارافيل، وواجهة أمامية سريعة بـ Vue وNuxt.
            </p>

            <div class="hero-actions">
              <a href="#services" class="btn-cmd primary">شاهد خدماتي</a>
              <a href="#contact" class="btn-cmd outline">تواصل معي</a>
            </div>
          </div>
        </div>

        <!-- preview pane -->
        <div class="window rise-in rise-2 hero-preview">
          <div class="window-titlebar">
            <span class="traffic-lights">
              <span class="tl-red"></span><span class="tl-amber"></span><span class="tl-green"></span>
            </span>
            <span class="filename url-pill">صورتي الشخصية</span>
          </div>
          <div class="window-body preview-body">
            <img src="/1.png" alt="أحمد المبرمج" class="preview-img" />
            <span class="status-pill">
              <span class="dot dot-green"></span> متاح للعمل حالياً
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ STACK / SKILLS — signature section ============ -->
    <section id="stack" class="section gutter-section" data-line-start="01" data-line-start2="02" data-line-start3="03">
      <div class="container stack-grid">
        <div class="rise-in">
          <p class="section-eyebrow">مهاراتي</p>
          <h2 class="section-title">أدوات <span class="accent-green">أثق بها</span></h2>
          <p class="section-lead">
            خمس سنوات من بناء منتجات حقيقية علّمتني أن أختار الأداة المناسبة، لا الأكثر رواجاً.
            في الخلفية: PHP وLaravel وLivewire وMySQL. في الواجهة: Vue وNuxt وJavaScript.
          </p>
          <ul class="stack-notes">
            <li><span class="accent-red">•</span> Laravel وLivewire لبناء أنظمة تفاعلية سريعة وسهلة الصيانة</li>
            <li><span class="accent-green">•</span> Vue وNuxt لواجهات سريعة التحميل وصديقة لمحركات البحث</li>
            <li><span class="accent-amber">•</span> قواعد بيانات منظمة تعطي أداءً ثابتاً مهما كبر مشروعك</li>
          </ul>
        </div>

        <SkillStack />
      </div>
    </section>

    <!-- ============ SERVICES — file explorer ============ -->
    <section id="services" class="section">
      <div class="container">
        <div class="section-head rise-in">
          <p class="section-eyebrow">خدماتي</p>
          <h2 class="section-title">الخدمات <span class="accent-red">التي أقدّمها</span></h2>
          <p class="section-lead">اضغط على أي خدمة لتشاهد أعمالاً حقيقية من هذا النوع.</p>
        </div>

        <div class="file-list">
          <ServiceRow
            v-for="(service, i) in services"
            :key="service.slug"
            :service="service"
            :index="(i % 6) + 1"
          />
        </div>
      </div>
    </section>

    <!-- ============ PRICING — per-service tabs ============ -->
    <section id="pricing" class="section">
      <div class="container">
        <div class="section-head rise-in">
          <p class="section-eyebrow">الأسعار</p>
          <h2 class="section-title">أسعار <span class="accent-amber">لكل خدمة</span></h2>
          <p class="section-lead">اختر الخدمة أولاً، ثم الباقة التي تناسب حجم مشروعك.</p>
        </div>

        <PricingBoard :categories="pricingCategories" />
      </div>
    </section>

    <!-- ============ CONTACT — terminal form ============ -->
    <section id="contact" class="section">
      <div class="container">
        <div class="window contact-window rise-in">
          <div class="window-titlebar">
            <span class="traffic-lights">
              <span class="tl-red"></span><span class="tl-amber"></span><span class="tl-green"></span>
            </span>
            <span class="filename">تواصل معي</span>
          </div>
          <div class="window-body contact-body">
            <div class="contact-copy">
              <p class="section-eyebrow">لنبدأ مشروعك</p>
              <h2 class="section-title" style="margin-top:.5rem;">لديك فكرة؟ <span class="accent-green">لنبنيها معاً</span></h2>
              <p class="hero-desc">راسلني وسأرد خلال 24 ساعة مع تصور أولي وتقدير سعر.</p>
              <div class="hero-actions">
                <a href="mailto:dev@example.com" class="btn-cmd primary">
                  <Icon name="ph:envelope" size="16" /> أرسل إيميل
                </a>
                <a href="#" class="btn-cmd outline">
                  <Icon name="ph:whatsapp-logo" size="16" /> تواصل واتساب
                </a>
              </div>
            </div>

            <form class="contact-form" @submit.prevent>
              <label class="form-label" for="cname">الاسم</label>
              <input id="cname" type="text" placeholder="اسمك" class="form-input" />

              <label class="form-label" for="cemail">البريد الإلكتروني</label>
              <input id="cemail" type="email" placeholder="بريدك الإلكتروني" class="form-input" />

              <label class="form-label" for="cmsg">تفاصيل مشروعك</label>
              <textarea id="cmsg" rows="4" placeholder="حدّثني عن مشروعك" class="form-input"></textarea>

              <button type="submit" class="btn-cmd primary" style="width:100%; justify-content:center;">
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const services = [
  {
    slug: 'web-apps',
    title: 'تطبيقات الويب',
    ext: '.vue',
    tagClass: 'tag-green',
    icon: 'ph:browser',
    tint: '#00c46f',
    description: 'أنظمة ولوحات تحكم وتطبيقات SaaS بلارافيل وVue/Nuxt',
    count: '12 مشروع'
  },
  {
    slug: 'mobile-apps',
    title: 'تطبيقات الموبايل',
    ext: '.dart',
    tagClass: 'tag-blue',
    icon: 'ph:device-mobile',
    tint: '#2f6fb3',
    description: 'تطبيقات هجينة تعمل على iOS وAndroid بواجهة واحدة',
    count: '7 مشاريع'
  },
  {
    slug: 'graphic-design',
    title: 'التصميم الجرافيكي',
    ext: '.fig',
    tagClass: 'tag-amber',
    icon: 'ph:paint-brush',
    tint: '#c98420',
    description: 'هويات بصرية وواجهات UI جاهزة للتطوير',
    count: '20 عملاً'
  },
  {
    slug: 'courses',
    title: 'الدورات التدريبية',
    ext: '.md',
    tagClass: 'tag-red',
    icon: 'ph:graduation-cap',
    tint: '#ff2d20',
    description: 'مسارات تعليمية في Laravel وVue من الصفر للاحتراف',
    count: '5 دورات'
  },
]

const pricingCategories = [
  {
    slug: 'web-apps',
    label: 'تطبيقات الويب',
    tint: '#00c46f',
    plans: [
      { name: 'أساسي', price: '$199', period: 'مشروع', popular: false,
        features: ['صفحة هبوط ديناميكية', 'ربط بقاعدة بيانات', 'تصميم متجاوب', 'دعم شهر واحد'] },
      { name: 'احترافي', price: '$599', period: 'مشروع', popular: true,
        features: ['نظام إدارة كامل', 'Laravel + Livewire', 'API جاهزة للربط', 'دعم 3 أشهر', 'تحديثات مجانية'] },
      { name: 'مؤسسي', price: '$1499', period: 'مشروع', popular: false,
        features: ['منصة SaaS متكاملة', 'صلاحيات وأدوار متعددة', 'تكاملات خارجية', 'دعم 6 أشهر', 'استضافة سنة كاملة'] },
    ]
  },
  {
    slug: 'mobile-apps',
    label: 'تطبيقات الموبايل',
    tint: '#2f6fb3',
    plans: [
      { name: 'بداية', price: '$399', period: 'تطبيق', popular: false,
        features: ['تطبيق بواجهات أساسية', 'نظام واحد (Android/iOS)', 'دعم شهر واحد'] },
      { name: 'متكامل', price: '$999', period: 'تطبيق', popular: true,
        features: ['تطبيق لكلا النظامين', 'ربط API خلفي', 'إشعارات فورية', 'دعم 3 أشهر'] },
      { name: 'متقدم', price: '$2199', period: 'تطبيق', popular: false,
        features: ['ميزات مخصصة كاملة', 'لوحة تحكم إدارية', 'نشر على المتاجر', 'دعم 6 أشهر'] },
    ]
  },
  {
    slug: 'graphic-design',
    label: 'التصميم الجرافيكي',
    tint: '#c98420',
    plans: [
      { name: 'شعار', price: '$79', period: 'تصميم', popular: false,
        features: ['3 مقترحات شعار', 'ملفات متجهية', 'تعديلين مجانيين'] },
      { name: 'هوية كاملة', price: '$299', period: 'مشروع', popular: true,
        features: ['شعار + هوية بصرية', 'ألوان وخطوط', 'قوالب سوشيال ميديا', '4 تعديلات'] },
      { name: 'UI Kit', price: '$549', period: 'مشروع', popular: false,
        features: ['تصميم واجهات كاملة', 'نظام تصميم Figma', 'جاهز للتطوير مباشرة'] },
    ]
  },
  {
    slug: 'courses',
    label: 'الدورات التدريبية',
    tint: '#ff2d20',
    plans: [
      { name: 'مقدمة', price: '$29', period: 'دورة', popular: false,
        features: ['أساسيات PHP', '10 ساعات فيديو', 'وصول مدى الحياة'] },
      { name: 'احترافي', price: '$79', period: 'دورة', popular: true,
        features: ['Laravel + Livewire كامل', '30 ساعة فيديو', 'مشاريع تطبيقية', 'شهادة إتمام'] },
      { name: 'مسار متكامل', price: '$149', period: 'مسار', popular: false,
        features: ['Backend + Frontend', 'Vue وNuxt وLaravel', 'مراجعة كود شخصية', 'دعم مباشر'] },
    ]
  },
]
</script>

<style scoped>
.hero { padding: 3rem 0 5rem; }
.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: stretch;
}
@media (min-width: 1024px) {
  .hero-grid { grid-template-columns: 1.1fr .9fr; }
}

.eyebrow-line {
  color: var(--green-dim);
  font-size: .82rem;
  font-weight: 600;
  margin: 0;
  letter-spacing: .02em;
}

.hero-title {
  font-family: 'Amiri', serif;
  font-weight: 700;
  font-size: clamp(2.3rem, 5vw, 3.6rem);
  margin: .75rem 0 1.25rem;
  line-height: 1.1;
}

.hero-flow {
  margin: 0;
  font-size: .95rem;
  font-weight: 600;
  color: var(--ink-soft);
}

.hero-desc { color: var(--ink-soft); margin: 1.5rem 0 1.75rem; max-width: 46ch; line-height: 1.9; }

.hero-actions { display: flex; flex-wrap: wrap; gap: .9rem; }

.hero-preview { display: flex; flex-direction: column; }
.url-pill {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .2rem .9rem;
  flex: 1;
  text-align: center;
}
.preview-body {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background:
    radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--green) 12%, transparent), transparent 55%),
    var(--paper-alt);
  min-height: 340px;
  padding: 2.5rem;
}
.preview-img {
  width: 100%;
  max-width: 280px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 16px;
  border: 3px solid var(--paper-raised);
  box-shadow: var(--shadow);
  transform: rotate(-2deg);
}
.status-pill {
  position: absolute;
  bottom: 1.5rem;
  inset-inline-start: 1.5rem;
  background: var(--paper-raised);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .45rem .9rem;
  font-size: .74rem;
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  direction: ltr;
  box-shadow: var(--shadow);
}
.dot { width: 7px; height: 7px; border-radius: 50%; }
.dot-green { background: var(--green); box-shadow: 0 0 0 3px color-mix(in srgb, var(--green) 25%, transparent); }

.section { padding: 5rem 0; }
.section-head { max-width: 640px; margin-bottom: 3rem; }
.section-lead { color: var(--ink-soft); margin-top: 1rem; line-height: 1.9; }

.stack-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
}
@media (min-width: 1024px) { .stack-grid { grid-template-columns: 1fr 1fr; } }

.stack-notes { list-style: none; padding: 0; margin-top: 1.75rem; display: flex; flex-direction: column; gap: .75rem; font-size: .84rem; color: var(--ink-soft); }

.file-list { display: flex; flex-direction: column; gap: .85rem; }

.contact-window { overflow: visible; }
.contact-body {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  padding: 2.5rem;
}
@media (min-width: 900px) { .contact-body { grid-template-columns: 1.1fr .9fr; } }

.contact-form { display: flex; flex-direction: column; gap: .4rem; }
.form-label { font-size: .78rem; color: var(--ink-faint); margin-top: .6rem; }
.form-input {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: .75rem .9rem;
  color: var(--ink);
  font-family: inherit;
  resize: vertical;
}
.form-input:focus { outline: none; border-color: var(--green-dim); }
</style>