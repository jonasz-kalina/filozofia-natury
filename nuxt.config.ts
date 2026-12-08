import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  app: {
    baseURL: '/filozofia-natury/',
    head: {
      meta: [
        { name: 'robots', content: 'noindex, nofollow' }
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap'
        }
      ]
    }
  },

  devtools: {
    enabled: true
  },

  modules: [
    '@primevue/nuxt-module'
  ],

  css: [
    '~/assets/css/main.css',
    'primeicons/primeicons.css'
  ],

  primevue: {
    options: {
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.p-dark'
        }
      }
    }
  },

  runtimeConfig: {
    public: {
      PRIMEUI_LICENSE: ''
    }
  }
})