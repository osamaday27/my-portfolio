# Ahmed Amasha — Portfolio

موقع شخصي (عربي RTL) مبني بـ **Nuxt 4 + TypeScript**، بهوية بصرية:
خلفية كريمي `#f2efe6` · أسود `#161616` · برتقالي `#fba919`.

## التشغيل

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # بناء للإنتاج
npm run generate   # موقع ثابت (static)
npx nuxi typecheck # فحص الأنواع
```

## هيكل المشروع

```
app/
├─ data/            ← كل المحتوى هنا (عدّل النصوص بدون لمس المكونات)
│  ├─ profile.ts    الاسم، النبذة، الإحصائيات، روابط التواصل، القائمة
│  ├─ services.ts   الخدمات + مشاريع معرض كل خدمة
│  ├─ pricing.ts    باقات الأسعار لكل خدمة
│  └─ skills.ts     المهارات مقسمة لمجموعات
├─ types/           أنواع TypeScript للبيانات
├─ components/
│  ├─ ui/           مكونات عامة: UiButton, UiChip, UiSectionHeading, UiMarquee, UiRotatingBadge, UiThemeToggle
│  ├─ layout/       LayoutHeader, LayoutFooter
│  ├─ home/         أقسام الصفحة الرئيسية (Hero, Services, About, Skills, Pricing, Contact)
│  └─ portfolio/    PortfolioCard, PortfolioLightbox
├─ composables/
│  ├─ useActiveSection.ts   تمييز رابط القسم الظاهر في الهيدر
│  └─ useContactForm.ts     حالة وتحقق نموذج التواصل (يفتح البريد برسالة جاهزة)
├─ plugins/reveal.ts        directive ‏v-reveal لأنيميشن الظهور عند التمرير
├─ utils/format.ts          formatPrice, padIndex
├─ assets/css/main.css      design tokens + الأساسيات
├─ pages/index.vue          الصفحة الرئيسية
├─ pages/portfolio/[slug].vue  معرض أعمال كل خدمة (slug غير موجود ← 404)
└─ error.vue                صفحة الأخطاء
```

## قبل النشر

- `app/data/profile.ts`: ضع بريدك الحقيقي، رقم واتساب (`whatsapp`)، وروابط حساباتك.
- `app/data/services.ts`: استبدل صور `picsum.photos` بصور مشاريعك، وأضف `url` لأي مشروع منشور.
- `public/1.png`: صورتك الشخصية.

## الوضع الداكن

الوضع الفاتح (الكريمي) هو الافتراضي، والداكن متاح من زر القمر في الهيدر.
الألوان كلها CSS variables في `main.css` (`:root` و `html.dark`).
