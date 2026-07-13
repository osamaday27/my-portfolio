<template>
  <div>
    <nav class="navbar">
      <div class="container nav-container">
        <NuxtLink to="/" class="logo">Dev<span class="gradient-text">Pro</span></NuxtLink>
        
        <div class="nav-links">
          <NuxtLink to="/" class="nav-link">الرئيسية</NuxtLink>
          <NuxtLink to="/services" class="nav-link">الخدمات</NuxtLink>
          <NuxtLink to="/pricing" class="nav-link">الأسعار</NuxtLink>
        </div>

        <ThemeToggle />
      </div>
    </nav>

    <main>
      <slot />
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 DevPro. جميع الحقوق محفوظة</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import ThemeToggle from '~/components/ThemeToggle.vue'
</script>

<style scoped>
.navbar {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  backdrop-filter: blur(10px);
  z-index: 100;
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.8rem;
  font-weight: 800;
  text-decoration: none;
  color: var(--text-primary);
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-link {
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  transition: color 0.3s ease;
  position: relative;
}

.nav-link:hover {
  color: var(--accent);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent);
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 2rem 0;
  text-align: center;
  color: var(--text-secondary);
  margin-top: 4rem;
}

@media (max-width: 768px) {
  .nav-links {
    gap: 1rem;
    font-size: 0.9rem;
  }
  
  .logo {
    font-size: 1.4rem;
  }
}
</style>