import type { NavLink, Profile } from '~/types'

export const profile: Profile = {
  firstName: 'أحمد',
  lastName: 'عماشة',
  brand: 'Ahmed',
  role: 'مطوّر مواقع وتطبيقات متكامل',
  badge: 'مطوّر Full-Stack بخبرة 5 سنوات',
  intro: 'أبني الواجهة الخلفية بـ Laravel وLivewire، والواجهة الأمامية بـ Vue وNuxt.',
  quote: 'أحوّل فكرتك إلى منتج رقمي سريع، متين، وجاهز للنشر.',
  about: [
    'أنا أحمد، مطوّر Full-Stack أعمل منذ خمس سنوات على بناء منتجات حقيقية: أنظمة إدارة، منصات SaaS، متاجر، وتطبيقات موبايل.',
    'أختار الأداة المناسبة للمشكلة لا الأكثر رواجاً، وأكتب كوداً نظيفاً يسهل على أي فريق أن يكمل عليه من بعدي.',
  ],
  photo: '/1.png',
  email: 'dev@example.com',
  whatsapp: '201000000000',
  responseTime: 'خلال 24 ساعة',
  stats: [
    { value: '+5', label: 'سنوات خبرة' },
    { value: '+40', label: 'مشروع منجز' },
    { value: '+30', label: 'عميل سعيد' },
  ],
  socials: [
    { label: 'GitHub', icon: 'ph:github-logo-bold', href: 'https://github.com/' },
    { label: 'LinkedIn', icon: 'ph:linkedin-logo-bold', href: 'https://linkedin.com/' },
    { label: 'X', icon: 'ph:x-logo-bold', href: 'https://x.com/' },
    { label: 'Behance', icon: 'ph:behance-logo-bold', href: 'https://behance.net/' },
  ],
}

export const navLinks: NavLink[] = [
  { label: 'الرئيسية', section: 'home' },
  { label: 'الخدمات', section: 'services' },
  { label: 'عنّي', section: 'about' },
  { label: 'المهارات', section: 'skills' },
  { label: 'الأسعار', section: 'pricing' },
]

export const marqueeItems: string[] = [
  'تطبيقات الويب',
  'Laravel',
  'لوحات التحكم',
  'Nuxt & Vue',
  'تطبيقات الموبايل',
  'UI / UX',
  'REST API',
  'متاجر إلكترونية',
]
