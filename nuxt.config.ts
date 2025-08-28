// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  // Enable SSR
  ssr: true,
  
  // Enable pages directory
  pages: true,
  
  // Modules
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],
  
  // App configuration
  app: {
    head: {
      title: 'Produse Alimentare Proaspete - Igor\'s Food',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Produse alimentare proaspete livrate la ușa ta. Ingrediente de calitate pentru o viață sănătoasă.' },
        { name: 'keywords', content: 'alimente, proaspete, organice, cumpărături, livrare, românia' },
        { property: 'og:title', content: 'Produse Alimentare Proaspete - Igor\'s Food' },
        { property: 'og:description', content: 'Produse alimentare proaspete livrate la ușa ta. Ingrediente de calitate pentru o viață sănătoasă.' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  }
})
