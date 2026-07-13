<template>
  <div class="site" dir="rtl" lang="ar">
    <!-- ============ NAV — styled as an editor tab bar ============ -->
    <header class="tabbar-wrap">
      <div class="tabbar container">
        <NuxtLink to="/" class="logo-tab">
          <span class="traffic-lights">
            <span class="tl-red"></span><span class="tl-amber"></span><span class="tl-green"></span>
          </span>
          <span class="logo-text mono">ahmed<span class="accent-red">.dev</span></span>
        </NuxtLink>

        <nav class="tabs">
          <NuxtLink
            v-for="tab in tabs"
            :key="tab.href"
            :to="tab.href"
            class="tab"
            active-class="tab-active"
          >
            <span class="dot" :class="tab.dotClass"></span>
            <span class="mono tab-file">{{ tab.file }}</span>
            <span class="tab-label">{{ tab.label }}</span>
          </NuxtLink>
        </nav>

        <div class="tab-actions">
          <ThemeToggle />
        </div>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <!-- ============ FOOTER — terminal panel ============ -->
    <footer class="term-footer">
      <div class="container term-grid">
        <div class="term-col">
          <div class="logo-tab" style="margin-bottom:1rem;">
            <span class="traffic-lights">
              <span class="tl-red"></span><span class="tl-amber"></span><span class="tl-green"></span>
            </span>
            <span class="logo-text mono">ahmed<span class="accent-red">.dev</span></span>
          </div>
          <p class="term-desc">
            مطوّر full-stack، أبني الواجهة الخلفية بـ PHP وLaravel وLivewire،
            والواجهة الأمامية بـ Vue وNuxt — من الفكرة إلى النشر.
          </p>
          <div class="socials">
            <a href="#" aria-label="GitHub"><Icon name="ph:github-logo" /></a>
            <a href="#" aria-label="LinkedIn"><Icon name="ph:linkedin-logo" /></a>
            <a href="#" aria-label="X"><Icon name="ph:x-logo" /></a>
          </div>
        </div>

        <div class="term-col">
          <p class="mono term-heading">// services</p>
          <ul class="term-list">
            <li v-for="s in footerServices" :key="s.slug">
              <NuxtLink :to="`/portfolio/${s.slug}`">{{ s.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="term-col">
          <p class="mono term-heading">// run</p>
          <div class="term-cmd-block mono">
            <p><span class="accent-green">$</span> git clone contact@ahmed.dev</p>
            <p class="term-output">Cloning into 'new-project'...</p>
            <p class="term-output">done. <span class="caret"></span></p>
          </div>
          <a href="mailto:dev@example.com" class="btn-cmd primary" style="margin-top:1rem;">
            email --send
          </a>
        </div>
      </div>

      <div class="container term-bottom">
        <p class="mono">© 2026 ahmed.dev — build 1.0.0</p>
        <div class="term-bottom-links">
          <a href="#">سياسة الخصوصية</a>
          <a href="#">شروط الاستخدام</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
const tabs = [
  { label: 'الرئيسية', file: 'home.vue', href: '/', dotClass: 'dot-red' },
  { label: 'المهارات', file: 'stack.json', href: '/#stack', dotClass: 'dot-green' },
  { label: 'الخدمات', file: 'services.vue', href: '/#services', dotClass: 'dot-amber' },
  { label: 'الأسعار', file: 'pricing.vue', href: '/#pricing', dotClass: 'dot-blue' },
  { label: 'تواصل', file: 'contact.vue', href: '/#contact', dotClass: 'dot-red' },
]

const footerServices = [
  { slug: 'web-apps', label: 'تطبيقات الويب' },
  { slug: 'mobile-apps', label: 'تطبيقات الموبايل' },
  { slug: 'graphic-design', label: 'التصميم الجرافيكي' },
  { slug: 'courses', label: 'الدورات التدريبية' },
]
</script>

<style scoped>
.site { min-height: 100vh; display: flex; flex-direction: column; }

.tabbar-wrap {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--paper-alt);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(10px);
}
.tabbar {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  height: 64px;
}
.logo-tab { display: inline-flex; align-items: center; gap: .75rem; flex-shrink: 0; }
.logo-text { font-size: 1.05rem; font-weight: 700; }

.tabs {
  display: none;
  flex: 1;
  overflow-x: auto;
  gap: .25rem;
  scrollbar-width: none;
}
.tabs::-webkit-scrollbar { display: none; }
@media (min-width: 900px) { .tabs { display: flex; } }

.tab {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .55rem .9rem;
  border-radius: 8px 8px 0 0;
  color: var(--ink-soft);
  font-size: .88rem;
  border-bottom: 2px solid transparent;
  transition: color .2s ease, border-color .2s ease, background .2s ease;
  white-space: nowrap;
}
.tab:hover { color: var(--ink); background: var(--paper); }
.tab-active { color: var(--ink); border-color: var(--red); font-weight: 600; }
.tab-file { font-size: .74rem; opacity: .65; }

.dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
.dot-red { background: var(--red); }
.dot-green { background: var(--green); }
.dot-amber { background: var(--amber); }
.dot-blue { background: var(--blue); }

.tab-actions { display: flex; align-items: center; gap: .75rem; margin-inline-start: auto; }

/* footer */
.term-footer {
  margin-top: 6rem;
  background: var(--ink);
  color: var(--paper);
  padding: 4rem 0 1.5rem;
}
html.dark .term-footer { background: var(--paper-raised); border-top: 1px solid var(--line); }

.term-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  padding-bottom: 3rem;
}
@media (min-width: 768px) { .term-grid { grid-template-columns: 1.4fr 1fr 1fr; } }

.term-desc { color: rgba(238,243,236,.65); font-size: .92rem; max-width: 30ch; line-height: 1.8; }
html.dark .term-desc { color: var(--ink-soft); }

.socials { display: flex; gap: 1rem; margin-top: 1.25rem; font-size: 1.2rem; }
.socials a { color: rgba(238,243,236,.55); transition: color .2s, transform .2s; }
.socials a:hover { color: var(--green); transform: translateY(-2px); }

.term-heading { font-size: .78rem; color: var(--green); margin-bottom: 1rem; letter-spacing: .03em; }
.term-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: .65rem; }
.term-list a { color: rgba(238,243,236,.75); font-size: .92rem; transition: color .2s; }
.term-list a:hover { color: var(--red); }
html.dark .term-list a { color: var(--ink-soft); }

.term-cmd-block {
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 10px;
  padding: 1rem;
  font-size: .78rem;
  line-height: 1.9;
}
.term-output { color: rgba(238,243,236,.5); }

.term-bottom {
  border-top: 1px solid rgba(238,243,236,.14);
  padding-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: space-between;
  align-items: center;
  font-size: .82rem;
  color: rgba(238,243,236,.55);
}
html.dark .term-bottom { border-color: var(--line); color: var(--ink-faint); }
.term-bottom-links { display: flex; gap: 1.5rem; }
.term-bottom-links a:hover { color: var(--green); }
</style>