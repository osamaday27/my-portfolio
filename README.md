# DevPro — إعادة تصميم "Code Editor"

## الفكرة
كل الموقع مصمم كأنه محرر أكواد (IDE): شريط تبويبات بدل الناف بار العادي،
نافذة كود بها traffic-lights، فجوة أرقام أسطر جانبية، ومهاراتك معروضة كملف
`stack.json` حقيقي بدل أيقونات عادية. الوضع الداكن (Dark IDE) هو الافتراضي،
والفاتح (Light IDE) اختياري بنفس الألوان لكن أفتح.

## الألوان مأخوذة من الستاك نفسه
- أحمر Laravel `#ff2d20`
- أخضر Nuxt `#00c46f` (فاتح) / `#00dc82` (داكن)
- كهرماني "تعليق كود" `#c98420`
- أزرق SQL `#2f6fb3`

## الخطوط
Amiri (عربي، للعناوين الكبيرة) + IBM Plex Sans Arabic (عربي، للنصوص) +
JetBrains Mono (لاتيني، للأكواد والوسوم — تبقى دائماً LTR داخل الصفحة RTL).

## الملفات
```
assets/css/main.css        التوكنز، الخطوط، الأنيميشن
layouts/default.vue        شريط التبويبات + الفوتر الطرفي
components/ThemeToggle.vue زر تبديل الوضع (فاتح افتراضي)
components/SkillStack.vue  عنصر التمييز: مهاراتك كملف stack.json
components/ServiceRow.vue  صف خدمة بأسلوب مستكشف الملفات
components/PricingBoard.vue أسعار منفصلة لكل خدمة (تبويبات)
pages/index.vue            الصفحة الرئيسية كاملة
pages/portfolio/[slug].vue معرض أعمال ديناميكي لكل خدمة + Lightbox
```

## خطوات التركيب
1. انسخ الملفات فوق نفس المسارات في مشروع Nuxt الحالي.
2. تأكد أن عندك هذه الموديولات في `nuxt.config.ts`:
   ```ts
   modules: ['@nuxtjs/color-mode', 'nuxt-icon'],
   colorMode: { preference: 'dark', fallback: 'dark', classSuffix: '' }
   ```
   `classSuffix: ''` مهم — الـ CSS يعتمد على `html.dark` و`html.light` مباشرة.
   الوضع الداكن هو الافتراضي (`preference: 'dark'`) والفاتح بيتفعّل بس لما المستخدم يضغط زر التبديل.
3. أضف `assets/css/main.css` في `css: ['~/assets/css/main.css']` داخل `nuxt.config.ts`.
4. استبدل `/1.png` بصورتك الشخصية (نفس المسار المستخدم في نسختك الأصلية).
5. `app.vue` لازم يستخدم `<NuxtLayout><NuxtPage /></NuxtLayout>` عشان الـ layout يشتغل.

## معرض الأعمال
الرابط `/portfolio/web-apps` أو `/portfolio/mobile-apps` أو `/portfolio/graphic-design`
أو `/portfolio/courses` — كل قسم من الصفحة الرئيسية (services) بيودي مباشرة لمعرض
خاص بيه. معرض تطبيقات الويب فيه أكبر عدد مشاريع لأنه الأهم بالنسبة لك.
الصور حالياً placeholders من picsum.photos — استبدلها بصور مشاريعك الحقيقية.

## Responsive
مبني على 3 نقاط توقف: موبايل (افتراضي)، تابلت `640px`/`768px`، ديسكتوب `1024px`+.
شريط التبويبات نفسه يختفي تحت `900px` ويعتمد على القائمة السفلية بدلاً منه — لو
حابب قائمة هامبرغر كاملة للموبايل قولّي أضيفها.