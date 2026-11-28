import type { Service } from '~/types'

export const services: Service[] = [
  {
    slug: 'web-apps',
    title: 'تطبيقات الويب',
    icon: 'ph:browser-bold',
    summary:
      'أنظمة إدارة ولوحات تحكم ومنصات SaaS كاملة، بخلفية Laravel متينة وواجهة Vue/Nuxt سريعة وصديقة لمحركات البحث.',
    deliverables: ['لوحات التحكم', 'منصات SaaS', 'متاجر إلكترونية', 'REST API', 'أنظمة صلاحيات'],
    galleryIntro:
      'مشاريع حقيقية مبنية بلارافيل وLivewire في الخلفية، وVue أو Nuxt في الواجهة — من لوحات التحكم إلى منصات SaaS الكاملة.',
    tech: ['Laravel', 'Livewire', 'Nuxt', 'Vue', 'MySQL', 'REST API'],
    projects: [
      { title: 'نظام إدارة مطاعم', description: 'لوحة تحكم متكاملة لإدارة الطلبات والمخزون في الوقت الفعلي.', tags: ['Laravel', 'Livewire', 'MySQL'], image: '/images/services/web-apps/restaurant-system.webp' },
      { title: 'منصة حجوزات SaaS', description: 'نظام حجز متعدد المستأجرين مع فوترة تلقائية.', tags: ['Nuxt', 'Laravel API', 'Stripe'], image: '/images/services/web-apps/booking-saas.webp' },
      { title: 'لوحة تحكم تحليلات', description: 'رسوم بيانية حيّة لأداء المبيعات مع تصفية متقدمة.', tags: ['Vue', 'Chart.js', 'Livewire'], image: '/images/services/web-apps/analytics-dashboard.webp' },
      { title: 'متجر إلكتروني مخصص', description: 'متجر كامل مع سلة، دفع إلكتروني، وإدارة منتجات.', tags: ['Laravel', 'Nuxt', 'MySQL'], image: '/images/services/web-apps/custom-store.webp' },
      { title: 'نظام إدارة عيادات', description: 'حجز مواعيد وملفات مرضى وتقارير طبية آمنة.', tags: ['Livewire', 'PHP', 'SQL'], image: '/images/services/web-apps/clinic-system.webp' },
      { title: 'منصة تعليمية تفاعلية', description: 'دورات فيديو، اختبارات، وتتبع تقدم الطلاب.', tags: ['Vue', 'Laravel', 'API'], image: '/images/services/web-apps/learning-platform.webp' },
    ],
  },
  {
    slug: 'mobile-apps',
    title: 'تطبيقات الموبايل',
    icon: 'ph:device-mobile-bold',
    summary:
      'تطبيقات هجينة تعمل على iOS وAndroid بواجهة واحدة، مربوطة بخلفية Laravel API وإشعارات فورية.',
    deliverables: ['Android', 'iOS', 'إشعارات فورية', 'ربط API', 'النشر على المتاجر'],
    galleryIntro:
      'تطبيقات هجينة سريعة تعمل بواجهة واحدة على iOS وAndroid، مربوطة بخلفية Laravel API.',
    tech: ['Flutter', 'Laravel API', 'Firebase', 'REST'],
    projects: [
      { title: 'تطبيق توصيل طلبات', description: 'تتبع مباشر للطلبات مع إشعارات فورية.', tags: ['Flutter', 'Laravel API'], image: '/images/services/mobile-apps/delivery-app.webp' },
      { title: 'تطبيق لياقة بدنية', description: 'خطط تمارين مخصصة مع تتبع تقدم يومي.', tags: ['Flutter', 'Firebase'], image: '/images/services/mobile-apps/fitness-app.webp' },
      { title: 'تطبيق حجز مواعيد', description: 'حجز وإدارة مواعيد من الهاتف مباشرة.', tags: ['Flutter', 'REST API'], image: '/images/services/mobile-apps/appointments-app.webp' },
      { title: 'تطبيق محفظة رقمية', description: 'تحويلات آمنة وسجل معاملات تفصيلي.', tags: ['Flutter', 'Laravel'], image: '/images/services/mobile-apps/wallet-app.webp' },
    ],
  },
  {
    slug: 'graphic-design',
    title: 'تصميم الواجهات والهويات',
    icon: 'ph:paint-brush-bold',
    summary:
      'هويات بصرية وواجهات UI مصممة لتُسلَّم للمطوّر بلا مفاجآت — نظام تصميم واضح ومكوّنات جاهزة للتنفيذ.',
    deliverables: ['هوية بصرية', 'UI Kit', 'Design System', 'نماذج تفاعلية', 'Figma'],
    galleryIntro:
      'هويات بصرية وواجهات مستخدم جاهزة للتطوير مباشرة — مصممة لتسلّم للمطوّر بلا مفاجآت.',
    tech: ['Figma', 'Illustrator', 'Design Systems'],
    projects: [
      { title: 'هوية بصرية لمقهى', description: 'شعار، ألوان، وقوالب سوشيال ميديا متكاملة.', tags: ['Branding', 'Figma'], image: '/images/services/graphic-design/cafe-branding.webp' },
      { title: 'UI Kit لتطبيق بنكي', description: 'نظام تصميم كامل بمكونات جاهزة للتطوير.', tags: ['UI/UX', 'Design System'], image: '/images/services/graphic-design/banking-ui-kit.webp' },
      { title: 'شعار شركة تقنية ناشئة', description: 'هوية بصرية عصرية تعكس طابع الابتكار.', tags: ['Logo', 'Branding'], image: '/images/services/graphic-design/startup-logo.webp' },
    ],
  },
  {
    slug: 'courses',
    title: 'الدورات التدريبية',
    icon: 'ph:graduation-cap-bold',
    summary:
      'مسارات تعليمية عملية في Laravel وVue من الصفر حتى الاحتراف، مبنية على مشاريع حقيقية لا نظرية فقط.',
    deliverables: ['Laravel', 'Vue & Nuxt', 'Livewire', 'مشاريع تطبيقية', 'مراجعة كود'],
    galleryIntro:
      'مسارات تعليمية عملية من الصفر حتى الاحتراف في Laravel وVue، بمشاريع حقيقية لا نظرية فقط.',
    tech: ['Laravel', 'Vue', 'Livewire', 'Git'],
    projects: [
      { title: 'مسار Laravel من الصفر', description: '30 ساعة فيديو + 4 مشاريع تطبيقية كاملة.', tags: ['Laravel', 'PHP'], image: '/images/services/courses/laravel-path.webp' },
      { title: 'احتراف Vue وNuxt', description: 'بناء تطبيقات SPA وSSR حقيقية خطوة بخطوة.', tags: ['Vue', 'Nuxt'], image: '/images/services/courses/vue-nuxt.webp' },
      { title: 'Livewire للمحترفين', description: 'واجهات تفاعلية بدون كتابة API منفصلة.', tags: ['Livewire', 'Laravel'], image: '/images/services/courses/livewire-pro.webp' },
    ],
  },
]

export const findService = (slug: string): Service | undefined =>
  services.find((service) => service.slug === slug)
