// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  echarts: {
    charts: ['BarChart'],
    components: ['DatasetComponent', 'GridComponent', 'TooltipComponent'],
  },
  modules: [
    '@nuxtjs/tailwindcss',
    'nuxt-lucide-icons',
    '@pinia/nuxt',
    "nuxt-charts",
    '@nuxtjs/google-fonts',
    'convex-nuxt',
    '@clerk/nuxt',
    'nuxt-echarts',
  ],
  
  convex: {
    url: process.env.CONVEX_URL
  },
  css: [
    '~/assets/css/main.css',
  ],
})