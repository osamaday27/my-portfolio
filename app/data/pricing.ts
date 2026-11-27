import type { PricingCategory } from '~/types'

export const pricing: PricingCategory[] = [
  {
    serviceSlug: 'web-apps',
    plans: [
      { name: 'أساسي', price: 199, unit: 'مشروع', features: ['صفحة هبوط ديناميكية', 'ربط بقاعدة بيانات', 'تصميم متجاوب', 'دعم شهر واحد'] },
      { name: 'احترافي', price: 599, unit: 'مشروع', featured: true, features: ['نظام إدارة كامل', 'Laravel + Livewire', 'API جاهزة للربط', 'دعم 3 أشهر', 'تحديثات مجانية'] },
      { name: 'مؤسسي', price: 1499, unit: 'مشروع', features: ['منصة SaaS متكاملة', 'صلاحيات وأدوار متعددة', 'تكاملات خارجية', 'دعم 6 أشهر', 'استضافة سنة كاملة'] },
    ],
  },
  {
    serviceSlug: 'mobile-apps',
    plans: [
      { name: 'بداية', price: 399, unit: 'تطبيق', features: ['تطبيق بواجهات أساسية', 'نظام واحد (Android/iOS)', 'دعم شهر واحد'] },
      { name: 'متكامل', price: 999, unit: 'تطبيق', featured: true, features: ['تطبيق لكلا النظامين', 'ربط API خلفي', 'إشعارات فورية', 'دعم 3 أشهر'] },
      { name: 'متقدم', price: 2199, unit: 'تطبيق', features: ['ميزات مخصصة كاملة', 'لوحة تحكم إدارية', 'نشر على المتاجر', 'دعم 6 أشهر'] },
    ],
  },
  {
    serviceSlug: 'graphic-design',
    plans: [
      { name: 'شعار', price: 79, unit: 'تصميم', features: ['3 مقترحات شعار', 'ملفات متجهية', 'تعديلان مجانيان'] },
      { name: 'هوية كاملة', price: 299, unit: 'مشروع', featured: true, features: ['شعار + هوية بصرية', 'ألوان وخطوط', 'قوالب سوشيال ميديا', '4 تعديلات'] },
      { name: 'UI Kit', price: 549, unit: 'مشروع', features: ['تصميم واجهات كاملة', 'نظام تصميم Figma', 'جاهز للتطوير مباشرة'] },
    ],
  },
  {
    serviceSlug: 'courses',
    plans: [
      { name: 'مقدمة', price: 29, unit: 'دورة', features: ['أساسيات PHP', '10 ساعات فيديو', 'وصول مدى الحياة'] },
      { name: 'احترافي', price: 79, unit: 'دورة', featured: true, features: ['Laravel + Livewire كامل', '30 ساعة فيديو', 'مشاريع تطبيقية', 'شهادة إتمام'] },
      { name: 'مسار متكامل', price: 149, unit: 'مسار', features: ['Backend + Frontend', 'Vue وNuxt وLaravel', 'مراجعة كود شخصية', 'دعم مباشر'] },
    ],
  },
]
