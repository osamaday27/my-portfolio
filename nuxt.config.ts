import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-13',
  css: ['~/assets/css/main.css'],
  
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},  // لـ v4
      // أو 'tailwindcss': {},     // لـ v3
    },
  },
  
  modules: ['@nuxtjs/color-mode', '@nuxt/icon'],
  
  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: ''
  }
})