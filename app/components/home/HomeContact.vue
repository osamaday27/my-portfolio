<script setup lang="ts">
import { profile } from '~/data/profile'

const { fields, errors, submitted, submit } = useContactForm()

const whatsappUrl = `https://wa.me/${profile.whatsapp}`
</script>

<template>
  <section id="contact" class="section">
    <div class="container">
      <div class="contact" v-reveal>
        <div class="contact__intro">
          <UiSectionHeading eyebrow="لنبدأ مشروعك" inverse>
            لديك فكرة؟ <em>لنبنِها</em> معاً
          </UiSectionHeading>
          <p class="contact__lead">
            راسلني وسأرد {{ profile.responseTime }} بتصور أولي وتقدير للسعر.
          </p>

          <ul class="contact__channels">
            <li>
              <a :href="`mailto:${profile.email}`" class="contact__channel">
                <span class="contact__channel-icon"><Icon name="ph:envelope-simple-bold" /></span>
                <span>
                  <small>البريد الإلكتروني</small>
                  <strong class="ltr">{{ profile.email }}</strong>
                </span>
              </a>
            </li>
            <li>
              <a :href="whatsappUrl" target="_blank" rel="noopener" class="contact__channel">
                <span class="contact__channel-icon"><Icon name="ph:whatsapp-logo-bold" /></span>
                <span>
                  <small>واتساب</small>
                  <strong>محادثة مباشرة</strong>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <form class="form" novalidate @submit.prevent="submit">
          <div class="form__field">
            <label for="contact-name">الاسم</label>
            <input
              id="contact-name"
              v-model="fields.name"
              type="text"
              autocomplete="name"
              placeholder="اسمك الكامل"
              :aria-invalid="!!errors.name"
              aria-describedby="contact-name-error"
            />
            <p v-if="errors.name" id="contact-name-error" class="form__error">{{ errors.name }}</p>
          </div>

          <div class="form__field">
            <label for="contact-email">البريد الإلكتروني</label>
            <input
              id="contact-email"
              v-model="fields.email"
              type="email"
              autocomplete="email"
              dir="ltr"
              placeholder="you@example.com"
              :aria-invalid="!!errors.email"
              aria-describedby="contact-email-error"
            />
            <p v-if="errors.email" id="contact-email-error" class="form__error">{{ errors.email }}</p>
          </div>

          <div class="form__field">
            <label for="contact-message">تفاصيل مشروعك</label>
            <textarea
              id="contact-message"
              v-model="fields.message"
              rows="4"
              placeholder="حدّثني عن فكرتك، الموعد المتوقع، والميزانية التقريبية"
              :aria-invalid="!!errors.message"
              aria-describedby="contact-message-error"
            />
            <p v-if="errors.message" id="contact-message-error" class="form__error">
              {{ errors.message }}
            </p>
          </div>

          <UiButton type="submit" icon="ph:paper-plane-tilt-bold" block>إرسال الرسالة</UiButton>

          <p v-if="submitted" class="form__success" role="status">
            تم فتح بريدك الإلكتروني برسالة جاهزة — اضغط إرسال من هناك.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  padding: clamp(1.75rem, 5vw, 3.5rem);
  border-radius: var(--radius-lg);
  background: var(--color-inverse);
  color: var(--color-on-inverse);
}

.contact__intro {
  display: grid;
  align-content: start;
  gap: 1.5rem;
}

.contact__lead {
  color: var(--color-on-inverse-soft);
  font-size: 1.05rem;
}

.contact__channels {
  display: grid;
  gap: 0.75rem;
  margin: 0.5rem 0 0;
  padding: 0;
  list-style: none;
}

.contact__channel {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem 1rem;
  border: 1px solid var(--color-inverse-line);
  border-radius: var(--radius-md);
  transition: border-color 0.2s ease;
}

.contact__channel:hover {
  border-color: var(--color-accent);
}

.contact__channel > span:last-child {
  display: grid;
  line-height: 1.5;
}

.contact__channel small {
  color: var(--color-on-inverse-soft);
}

.contact__channel-icon {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--color-accent);
  color: #161616;
  font-size: 1.25rem;
}

/* ---------- form ---------- */
.form {
  display: grid;
  gap: 1.1rem;
  align-content: start;
  padding: clamp(1.25rem, 3vw, 2rem);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-ink);
}

.form__field {
  display: grid;
  gap: 0.4rem;
}

.form__field label {
  font-size: 0.9rem;
  font-weight: 600;
}

.form__field input,
.form__field textarea {
  width: 100%;
  padding: 0.85rem 1.1rem;
  border: 1.5px solid var(--color-line);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  resize: vertical;
  transition: border-color 0.2s ease;
}

.form__field input:focus,
.form__field textarea:focus {
  outline: none;
  border-color: var(--color-accent);
}

.form__field [aria-invalid='true'] {
  border-color: #d64532;
}

.form__error {
  font-size: 0.82rem;
  color: #d64532;
}

.form__success {
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--color-accent) 22%, transparent);
  font-size: 0.9rem;
  font-weight: 600;
}

@media (max-width: 900px) {
  .contact {
    grid-template-columns: 1fr;
  }
}
</style>
