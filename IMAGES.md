# دليل إضافة الصور

كل الصور توضع داخل `public/images/`، والمسار في الكود يبدأ من `/images/...`
(بدون كلمة `public`).

## شجرة الملفات

```
public/
├─ favicon.ico                          أيقونة التبويب
└─ images/
   ├─ profile/
   │  └─ portrait.webp                  صورتك الشخصية (Hero + About)        876×845 أو أكبر
   │
   ├─ og/
   │  └─ cover.jpg                      صورة المشاركة على السوشيال           1200×630
   │
   └─ services/                         صور المشاريع — كلها بنسبة 4:3       1200×900 (أو 900×675)
      ├─ web-apps/
      │  ├─ restaurant-system.webp      نظام إدارة مطاعم
      │  ├─ booking-saas.webp           منصة حجوزات SaaS
      │  ├─ analytics-dashboard.webp    لوحة تحكم تحليلات
      │  ├─ custom-store.webp           متجر إلكتروني مخصص
      │  ├─ clinic-system.webp          نظام إدارة عيادات
      │  └─ learning-platform.webp      منصة تعليمية تفاعلية
      │
      ├─ mobile-apps/
      │  ├─ delivery-app.webp           تطبيق توصيل طلبات
      │  ├─ fitness-app.webp            تطبيق لياقة بدنية
      │  ├─ appointments-app.webp       تطبيق حجز مواعيد
      │  └─ wallet-app.webp             تطبيق محفظة رقمية
      │
      ├─ graphic-design/
      │  ├─ cafe-branding.webp          هوية بصرية لمقهى
      │  ├─ banking-ui-kit.webp         UI Kit لتطبيق بنكي
      │  └─ startup-logo.webp           شعار شركة تقنية ناشئة
      │
      └─ courses/
         ├─ laravel-path.webp           مسار Laravel من الصفر
         ├─ vue-nuxt.webp               احتراف Vue وNuxt
         └─ livewire-pro.webp           Livewire للمحترفين
```

## خطوات الربط

### 1) الصورة الشخصية — `app/data/profile.ts`

```ts
photo: '/images/profile/portrait.webp',
```

### 2) صورة المشاركة (اختياري) — `app/pages/index.vue`

```ts
ogImage: '/images/og/cover.jpg',
```

### 3) صور المشاريع — `app/data/services.ts`

استبدل `placeholder('...')` بمسار الصورة، مثال:

```ts
// قبل
{ title: 'نظام إدارة مطاعم', ..., image: placeholder('webapp1') },

// بعد
{ title: 'نظام إدارة مطاعم', ..., image: '/images/services/web-apps/restaurant-system.webp' },
```

| placeholder | المسار الجديد |
|---|---|
| `webapp1` | `/images/services/web-apps/restaurant-system.webp` |
| `webapp2` | `/images/services/web-apps/booking-saas.webp` |
| `webapp3` | `/images/services/web-apps/analytics-dashboard.webp` |
| `webapp4` | `/images/services/web-apps/custom-store.webp` |
| `webapp5` | `/images/services/web-apps/clinic-system.webp` |
| `webapp6` | `/images/services/web-apps/learning-platform.webp` |
| `mobile1` | `/images/services/mobile-apps/delivery-app.webp` |
| `mobile2` | `/images/services/mobile-apps/fitness-app.webp` |
| `mobile3` | `/images/services/mobile-apps/appointments-app.webp` |
| `mobile4` | `/images/services/mobile-apps/wallet-app.webp` |
| `design1` | `/images/services/graphic-design/cafe-branding.webp` |
| `design2` | `/images/services/graphic-design/banking-ui-kit.webp` |
| `design3` | `/images/services/graphic-design/startup-logo.webp` |
| `course1` | `/images/services/courses/laravel-path.webp` |
| `course2` | `/images/services/courses/vue-nuxt.webp` |
| `course3` | `/images/services/courses/livewire-pro.webp` |

بعد ما تستبدل الكل، احذف دالة `placeholder` من أول الملف.

### إضافة مشروع جديد

1. ضع الصورة في فولدر الخدمة، مثلاً `public/images/services/web-apps/crm.webp`
2. أضف عنصراً في مصفوفة `projects` لنفس الخدمة:

```ts
{
  title: 'نظام CRM',
  description: 'وصف قصير للمشروع.',
  tags: ['Laravel', 'Vue'],
  image: '/images/services/web-apps/crm.webp',
  url: 'https://example.com', // اختياري — يظهر زر "زيارة المشروع"
},
```

عدد الأعمال في الصفحة الرئيسية وصفحة المعرض يتحدّث تلقائياً.

## قواعد

- **الصيغة:** `webp` (أخف بكثير من png/jpg). للتحويل: [squoosh.app](https://squoosh.app)
- **الحجم:** أقل من 300KB لكل صورة.
- **الأسماء:** إنجليزي، حروف صغيرة، وشرطة `-` بدل المسافات (`clinic-system.webp`، وليس `Clinic System.png`).
- **النسبة:** صور المشاريع 4:3، وإلا سيتم قصّها من الأطراف.
