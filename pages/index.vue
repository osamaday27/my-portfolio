<template>
  <div class="hero">
    <div class="container">
      <div class="hero-content">
        <div class="hero-text">
          <span class="badge">🚀 مبرمج محترف</span>
          <h1 class="hero-title">
            أحمد <span class="gradient-text">المبرمج</span>
          </h1>
          <p class="hero-subtitle">
            أحول الأفكار إلى تطبيقات رقمية مميزة. خبرة 5+ سنوات في تطوير 
            تطبيقات الويب والموبايل والتصميم الجرافيكي.
          </p>
          <div class="hero-buttons">
            <NuxtLink to="/services" class="btn-primary">استكشف خدماتي</NuxtLink>
            <a href="#contact" class="btn-outline">تواصل معي</a>
          </div>
        </div>

        <div class="hero-code">
          <div class="code-block">
            <div class="code-header">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <pre><code>
<span class="code-keyword">const</span> <span class="code-variable">developer</span> = {
  <span class="code-property">name</span>: <span class="code-string">'أحمد'</span>,
  <span class="code-property">skills</span>: [<span class="code-string">'Vue'</span>, <span class="code-string">'Nuxt'</span>, <span class="code-string">'Flutter'</span>],
  <span class="code-property">passion</span>: <span class="code-string">'بناء تجارب رقمية مميزة'</span>
}
            </code></pre>
          </div>
        </div>
      </div>

      <!-- إحصائيات سريعة -->
      <div class="stats">
        <div class="stat-item">
          <span class="stat-number">15+</span>
          <span class="stat-label">مشروع منجز</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">5+</span>
          <span class="stat-label">سنوات خبرة</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">100%</span>
          <span class="stat-label">رضا العملاء</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero {
  padding: 4rem 0;
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.badge {
  background: var(--accent);
  color: white;
  padding: 0.3rem 1rem;
  border-radius: 2rem;
  font-size: 0.85rem;
  font-weight: 600;
  width: fit-content;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: var(--text-secondary);
  max-width: 500px;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}

.hero-code {
  background: var(--bg-secondary);
  border-radius: 1rem;
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.code-block {
  padding: 1.5rem;
}

.code-header {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}

.dot.red { background: #ef4444; }
.dot.yellow { background: #f59e0b; }
.dot.green { background: #22c55e; }

pre {
  font-family: 'Inter', monospace;
  font-size: 0.9rem;
  color: var(--text-primary);
}

.code-keyword { color: #818cf8; }
.code-variable { color: #f472b6; }
.code-property { color: #34d399; }
.code-string { color: #fbbf24; }

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  display: block;
  color: var(--accent);
}

.stat-label {
  color: var(--text-secondary);
  font-size: 1rem;
}

@media (max-width: 968px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .stats {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>