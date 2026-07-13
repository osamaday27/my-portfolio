<template>
  <div>
    <!-- Hero Section مع تأثيرات بصرية مذهلة -->
    <section class="relative min-h-screen flex items-center overflow-hidden">
      <!-- خلفية متحركة مع نقاط ذهبية -->
      <div class="absolute inset-0 bg-gradient-to-br from-dark via-dark-100 to-dark"></div>
      <div class="absolute inset-0 opacity-30">
        <div class="absolute top-20 left-20 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 right-20 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      </div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="flex flex-col lg:flex-row items-center gap-16">
          <!-- الصورة الشخصية مع تأثيرات -->
          <div class="lg:w-1/3 flex justify-center">
            <div class="relative group">
              <!-- إضاءة خلفية -->
              <div class="absolute inset-0 bg-gold/20 rounded-full blur-3xl group-hover:blur-4xl transition-all duration-700"></div>
              <!-- إطار ذهبي دائري -->
              <div class="absolute inset-0 rounded-full border-2 border-gold/30 animate-pulse"></div>
              <!-- الصورة -->
              <img 
                src="/1.png" 
                alt="أحمد المبرمج" 
                class="relative rounded-full w-72 h-72 object-cover border-4 border-gold shadow-2xl gold-glow group-hover:scale-105 transition-all duration-500"
              />
              <!-- علامة توثيق ذهبية -->
              <div class="absolute -bottom-2 -right-2 gold-bg rounded-full p-2 shadow-lg">
                <Icon name="ph:check-circle" class="w-6 h-6" />
              </div>
            </div>
          </div>
          
          <!-- النصوص -->
          <div class="lg:w-2/3 text-center lg:text-right space-y-6">
            <span class="inline-block px-5 py-2 text-sm font-semibold text-gold border border-gold/30 rounded-full gold-glow">
              🚀 مرحباً، أنا
            </span>
            <h1 class="text-5xl md:text-7xl font-black leading-tight">
              <span class="text-white">أحمد</span><br>
              <span class="gold-gradient-text">المبرمج</span>
            </h1>
            <p class="text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              أحول الأفكار إلى تطبيقات رقمية مميزة. خبرة 5+ سنوات في تطوير 
              تطبيقات الويب والموبايل والتصميم الجرافيكي.
            </p>
            <div class="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
              <a href="#services" class="btn-gold">
                استكشف خدماتي
                <Icon name="ph:arrow-left" class="inline mr-2 w-4 h-4" />
              </a>
              <a href="#contact" class="btn-outline-gold">
                تواصل معي
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- قسم الخدمات -->
    <section id="services" class="py-24 relative">
      <div class="absolute inset-0 bg-dark-100/30"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 space-y-4">
          <span class="gold-text font-semibold text-sm tracking-wider uppercase">خدماتي</span>
          <h2 class="text-4xl md:text-5xl font-bold text-white">
            خدماتي <span class="gold-text">المميزة</span>
          </h2>
          <div class="gold-divider"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="service in services" 
            :key="service.id"
            class="glass-card p-8 rounded-2xl text-center group transition-all duration-500 hover:-translate-y-2"
          >
            <div class="w-16 h-16 gold-bg rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
              <Icon :name="service.icon" class="w-8 h-8" />
            </div>
            <h3 class="text-xl font-bold text-white mb-3">{{ service.title }}</h3>
            <p class="text-gray-400 text-sm leading-relaxed">{{ service.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- قسم الأسعار -->
    <section id="pricing" class="py-24 bg-dark-100/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 space-y-4">
          <span class="gold-text font-semibold text-sm tracking-wider uppercase">الأسعار</span>
          <h2 class="text-4xl md:text-5xl font-bold text-white">
            خطط <span class="gold-text">العمل</span>
          </h2>
          <div class="gold-divider"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            v-for="plan in plans" 
            :key="plan.name"
            class="glass-card p-8 rounded-2xl text-center transition-all duration-500 hover:-translate-y-2 gold-glow-hover"
            :class="plan.popular ? 'border-gold/40 relative' : 'border-gold/10'"
          >
            <div v-if="plan.popular" class="absolute -top-4 left-1/2 -translate-x-1/2 gold-bg px-5 py-1.5 rounded-full text-sm font-bold">
              ★ الأكثر طلباً
            </div>
            <h3 class="text-2xl font-bold text-white mb-2">{{ plan.name }}</h3>
            <div class="flex items-center justify-center gap-1 mb-4">
              <span class="text-5xl font-black gold-text">{{ plan.price }}</span>
              <span class="text-gray-400 text-sm">/{{ plan.period }}</span>
            </div>
            <ul class="space-y-3 text-gray-300 mb-8 text-right">
              <li v-for="feature in plan.features" :key="feature" class="flex items-center justify-end gap-2">
                <span>{{ feature }}</span>
                <Icon name="ph:check-circle" class="w-5 h-5 text-gold flex-shrink-0" />
              </li>
            </ul>
            <button class="w-full btn-gold text-center justify-center">
              اختر الخطة
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- قسم التواصل -->
    <section id="contact" class="py-24">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <span class="gold-text font-semibold text-sm tracking-wider uppercase">تواصل معي</span>
        <h2 class="text-4xl md:text-5xl font-bold text-white">
          لنبدأ <span class="gold-text">مشروعك</span> اليوم
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
          لديك فكرة مشروع؟ أنا هنا لمساعدتك في تحويلها إلى واقع.
        </p>
        <div class="flex flex-wrap gap-4 justify-center">
          <a href="mailto:dev@example.com" class="btn-gold inline-flex items-center gap-2">
            <Icon name="ph:envelope" class="w-5 h-5" />
            أرسل رسالة
          </a>
          <a href="#" class="btn-outline-gold inline-flex items-center gap-2">
            <Icon name="ph:whatsapp-logo" class="w-5 h-5" />
            واتساب
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const services = [
  { id: 1, title: 'تطبيقات الويب', icon: 'ph:browser', description: 'تطبيقات ويب تفاعلية بأداء عالي وتجربة مستخدم مميزة' },
  { id: 2, title: 'تطبيقات الموبايل', icon: 'ph:phone', description: 'تطبيقات موبايل متعددة المنصات تعمل بسلاسة على iOS و Android' },
  { id: 3, title: 'تصميم جرافيكي', icon: 'ph:paint-brush', description: 'هويات بصرية وشعارات ومواد تسويقية احترافية' },
  { id: 4, title: 'دورات تدريبية', icon: 'ph:book', description: 'دورات متخصصة في تطوير الويب والموبايل لمستويات مختلفة' }
]

const plans = [
  {
    name: 'ابتدائي',
    price: '$99',
    period: 'مشروع',
    features: ['موقع ويب بسيط', 'تصميم متجاوب', 'تحسين SEO أساسي', 'دعم لمدة شهر'],
    popular: false
  },
  {
    name: 'متقدم',
    price: '$249',
    period: 'مشروع',
    features: ['تطبيق ويب متكامل', 'واجهة برمجية API', 'لوحة تحكم إدارية', 'دعم 3 أشهر', 'تحديثات شهرية'],
    popular: true
  },
  {
    name: 'احترافي',
    price: '$499',
    period: 'مشروع',
    features: ['تطبيق ويب + موبايل', 'تصميم جرافيكي متكامل', 'نظام إدارة محتوى', 'دعم 6 أشهر', 'تدريب فريق العمل'],
    popular: false
  }
]
</script>