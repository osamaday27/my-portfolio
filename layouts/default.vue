<template>
  <div class="min-h-screen bg-dark">
    <!-- Navbar احترافي مع تأثير شفاف -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-dark/90 backdrop-blur-xl border-b border-gold/10 transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo مع تأثير ذهبي -->
          <NuxtLink to="/" class="flex items-center gap-3 group">
            <div class="w-10 h-10 gold-bg rounded-xl flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
              D
            </div>
            <span class="text-2xl font-bold text-white">Dev<span class="gold-text">Pro</span></span>
          </NuxtLink>

          <!-- روابط Navigation -->
          <div class="hidden md:flex items-center gap-10">
            <NuxtLink 
              v-for="link in navLinks" 
              :key="link.href"
              :to="link.href" 
              class="text-gray-400 hover:text-gold transition-all duration-300 relative group font-medium text-sm tracking-wide"
            >
              {{ link.label }}
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
            </NuxtLink>
          </div>

          <!-- البحث والثيم -->
          <div class="flex items-center gap-4">
            <!-- شريط بحث أنيق -->
            <div class="relative hidden sm:block">
              <input 
                type="text" 
                placeholder="ابحث..." 
                class="bg-dark-200/50 text-white text-sm rounded-full px-5 py-2.5 pr-12 border border-gold/10 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all duration-300 w-44 focus:w-56 placeholder-gray-500"
              />
              <Icon name="ph:magnifying-glass" class="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60 w-4 h-4" />
            </div>
            
            <!-- زر تبديل الثيم مع تأثير -->
            <button 
              @click="toggleTheme" 
              class="p-2.5 rounded-full bg-dark-200/50 border border-gold/10 hover:border-gold/30 transition-all duration-300 hover:scale-110"
            >
              <Icon :name="isDark ? 'ph:sun-bold' : 'ph:moon-bold'" class="w-5 h-5 text-gold" />
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- المحتوى الرئيسي -->
    <main class="pt-20">
      <slot />
    </main>

    <!-- Footer احترافي -->
    <footer class="bg-dark-100 border-t border-gold/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
          <!-- القسم الأول: Logo + وصف -->
          <div class="space-y-4">
            <NuxtLink to="/" class="flex items-center gap-3">
              <div class="w-10 h-10 gold-bg rounded-xl flex items-center justify-center font-bold text-xl">
                D
              </div>
              <span class="text-2xl font-bold text-white">Dev<span class="gold-text">Pro</span></span>
            </NuxtLink>
            <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
              أحول الأفكار إلى واقع رقمي بتقنيات حديثة وتصاميم احترافية.
            </p>
            <div class="flex gap-4 pt-2">
              <a href="#" class="text-gray-500 hover:text-gold transition-all duration-300 hover:scale-110">
                <Icon name="ph:github-logo" class="w-5 h-5" />
              </a>
              <a href="#" class="text-gray-500 hover:text-gold transition-all duration-300 hover:scale-110">
                <Icon name="ph:linkedin-logo" class="w-5 h-5" />
              </a>
              <a href="#" class="text-gray-500 hover:text-gold transition-all duration-300 hover:scale-110">
                <Icon name="ph:x-logo" class="w-5 h-5" />
              </a>
            </div>
          </div>

          <!-- الخدمات -->
          <div>
            <h4 class="text-white font-bold text-sm tracking-wider uppercase mb-4 gold-text">الخدمات</h4>
            <ul class="space-y-3">
              <li v-for="item in footerServices" :key="item" class="text-gray-400 hover:text-gold transition-colors cursor-pointer text-sm">
                {{ item }}
              </li>
            </ul>
          </div>

          <!-- روابط سريعة -->
          <div>
            <h4 class="text-white font-bold text-sm tracking-wider uppercase mb-4 gold-text">روابط سريعة</h4>
            <ul class="space-y-3">
              <li v-for="item in footerLinks" :key="item" class="text-gray-400 hover:text-gold transition-colors cursor-pointer text-sm">
                {{ item }}
              </li>
            </ul>
          </div>

          <!-- تواصل -->
          <div>
            <h4 class="text-white font-bold text-sm tracking-wider uppercase mb-4 gold-text">تواصل</h4>
            <p class="text-gray-400 text-sm mb-3">اشترك في النشرة البريدية</p>
            <div class="flex">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                class="flex-1 bg-dark-200/50 text-white text-sm px-4 py-2.5 rounded-r-none rounded-l-lg border border-gold/10 focus:border-gold/50 focus:outline-none placeholder-gray-500"
              />
              <button class="gold-bg px-4 py-2.5 rounded-l-none rounded-r-lg text-sm font-semibold hover:bg-gold-dark transition-colors">
                اشتراك
              </button>
            </div>
          </div>
        </div>

        <!-- حقوق النشر -->
        <div class="border-t border-gold/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-gray-500 text-sm">&copy; 2026 DevPro. جميع الحقوق محفوظة</p>
          <div class="flex gap-6 text-sm text-gray-500">
            <a href="#" class="hover:text-gold transition-colors">سياسة الخصوصية</a>
            <a href="#" class="hover:text-gold transition-colors">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
const colorMode = useColorMode()
const isDark = computed(() => colorMode.preference === 'dark')

const toggleTheme = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}

const navLinks = [
  { label: 'الرئيسية', href: '/' },
  { label: 'الخدمات', href: '/#services' },
  { label: 'الأسعار', href: '/#pricing' },
  { label: 'تواصل', href: '/#contact' }
]

const footerServices = ['تطبيقات الويب', 'تطبيقات الموبايل', 'تصميم جرافيكي', 'دورات تدريبية']
const footerLinks = ['عن المبرمج', 'المشاريع', 'المدونة', 'الأسئلة الشائعة']
</script>