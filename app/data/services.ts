import type { Service } from '~/types'

const placeholder = (seed: string) => `https://picsum.photos/seed/${seed}/900/675`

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
      { title: 'نظام إدارة مطاعم', description: 'لوحة تحكم متكاملة لإدارة الطلبات والمخزون في الوقت الفعلي.', tags: ['Laravel', 'Livewire', 'MySQL'], image: placeholder('webapp1') },
      { title: 'منصة حجوزات SaaS', description: 'نظام حجز متعدد المستأجرين مع فوترة تلقائية.', tags: ['Nuxt', 'Laravel API', 'Stripe'], image: placeholder('webapp2') },
      { title: 'لوحة تحكم تحليلات', description: 'رسوم بيانية حيّة لأداء المبيعات مع تصفية متقدمة.', tags: ['Vue', 'Chart.js', 'Livewire'], image: placeholder('webapp3') },
      { title: 'متجر إلكتروني مخصص', description: 'متجر كامل مع سلة، دفع إلكتروني، وإدارة منتجات.', tags: ['Laravel', 'Nuxt', 'MySQL'], image: placeholder('webapp4') },
      { title: 'نظام إدارة عيادات', description: 'حجز مواعيد وملفات مرضى وتقارير طبية آمنة.', tags: ['Livewire', 'PHP', 'SQL'], image: placeholder('webapp5') },
      { title: 'منصة تعليمية تفاعلية', description: 'دورات فيديو، اختبارات، وتتبع تقدم الطلاب.', tags: ['Vue', 'Laravel', 'API'], image: placeholder('webapp6') },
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
      { title: 'تطبيق توصيل طلبات', description: 'تتبع مباشر للطلبات مع إشعارات فورية.', tags: ['Flutter', 'Laravel API'], image: placeholder('mobile1') },
      { title: 'تطبيق لياقة بدنية', description: 'خطط تمارين مخصصة مع تتبع تقدم يومي.', tags: ['Flutter', 'Firebase'], image: placeholder('mobile2') },
      { title: 'تطبيق حجز مواعيد', description: 'حجز وإدارة مواعيد من الهاتف مباشرة.', tags: ['Flutter', 'REST API'], image: placeholder('mobile3') },
      { title: 'تطبيق محفظة رقمية', description: 'تحويلات آمنة وسجل معاملات تفصيلي.', tags: ['Flutter', 'Laravel'], image: placeholder('mobile4') },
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
      { title: 'هوية بصرية لمقهى', description: 'شعار، ألوان، وقوالب سوشيال ميديا متكاملة.', tags: ['Branding', 'Figma'], image: placeholder('design1') },
      { title: 'UI Kit لتطبيق بنكي', description: 'نظام تصميم كامل بمكونات جاهزة للتطوير.', tags: ['UI/UX', 'Design System'], image: placeholder('design2') },
      { title: 'شعار شركة تقنية ناشئة', description: 'هوية بصرية عصرية تعكس طابع الابتكار.', tags: ['Logo', 'Branding'], image: placeholder('design3') },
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
      { title: 'مسار Laravel من الصفر', description: '30 ساعة فيديو + 4 مشاريع تطبيقية كاملة.', tags: ['Laravel', 'PHP'], image: placeholder('course1') },
      { title: 'احتراف Vue وNuxt', description: 'بناء تطبيقات SPA وSSR حقيقية خطوة بخطوة.', tags: ['Vue', 'Nuxt'], image: placeholder('course2') },
      { title: 'Livewire للمحترفين', description: 'واجهات تفاعلية بدون كتابة API منفصلة.', tags: ['Livewire', 'Laravel'], image: placeholder('course3') },
    ],
  },
]

export const findService = (slug: string): Service | undefined =>
  services.find((service) => service.slug === slug)
