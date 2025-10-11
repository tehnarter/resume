export default defineNuxtConfig({
  compatibilityDate: "2025-05-03",
  typescript: {
    shim: false,
  },
  ssr: true,
  devtools: { enabled: false },
  css: ["@/assets/styles/main.scss", "swiper/css"],
  // vite: {
  //   css: {
  //     preprocessorOptions: {
  //       scss: {
  //         additionalData: '@use "@/assets/styles/utils" as*;',
  //       },
  //     },
  //   },
  // },
  modules: [
    "@nuxtjs/color-mode",
    "@pinia/nuxt",
    "@nuxtjs/i18n",
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
    "nuxt-gtag",
    "nuxt-swiper",
    "@vite-pwa/nuxt",
  ],

  site: {
    // або вручну звідси підтягни
    url: process.env.NUXT_PUBLIC_SITE_URL || "https://example.com",
    name: process.env.NUXT_SITE_NAME || "Default Site Name",
    trailingSlash: true, // шляхи з / в sitemap
  },

  gtag: {
    // id: "G-EFSP2Y6YBS", // 🔁 Увімкни, коли отримаєш ID від Google Analytics
  },

  app: {
      baseURL: "/",
    head: {
      title: "Resume", // Заголовок вашого додатка
      meta: [
        { charset: "utf-8" }, // Кодування символів
        { name: "viewport", content: "width=device-width, initial-scale=1" }, // Налаштування вікна перегляду для мобільних пристроїв
        {
          name: "description",
          content: "Resume application", // Опис вашого додатка, що з'являється у результатах пошуку
        },
        // Open Graph meta tags
        { property: "og:title", content: "My Resume" }, // Заголовок для соціальних мереж
        { property: "og:description", content: "Frontend Developer" }, // Опис для соціальних мереж
        {
          property: "og:image",
          content: "https://resume-cv.pp.ua/web-dev.jpg",
        }, // Зображення для попереднього перегляду
        { property: "og:url", content: "https://resume-cv.pp.ua" }, // URL-адреса вашого контенту
      ],
      link: [
        // Налаштування фавікони
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" }, // Налаштування фавікони
        // Додаткові іконки для різних розмірів і платформ
        // { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        // { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        // { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      ],
      script: [
        { src: "https://telegram.org/js/telegram-web-app.js" },
        // Додаткові скрипти, якщо потрібно
      ],
    },
  },
  i18n: {
    lazy: true,
    langDir: "locales",
    strategy: "prefix_except_default",
    defaultLocale: "ua",
    locales: [
      {
        code: "ua",
        iso: "uk-UA",
        file: "ua.json",
        name: "Українська",
      },
      {
        code: "en",
        iso: "en-US",
        file: "en.json",
        name: "English",
      },
      {
        code: "pl",
        iso: "pl-PL",
        file: "pl.json",
        name: "Polski",
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      alwaysRedirect: true,
      fallbackLocale: "ua",
    },
  },

  pwa: {
    registerType: "autoUpdate", //  "autoUpdate" Автооновлення PWA при зміні контенту
    //"prompt" (за замовчуванням) Ручне оновлення
    manifest: {
      name: "RESUME",
      short_name: "CV",
      description: "My resume-cv",
      display: "standalone",
      theme_color: "#d3e3fd",
      background_color: "#46607f",
      icons: [
        {
          src: "icon-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "icon-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
      screenshots: [
        {
          src: "pwa-app.jpg",
          type: "image/jpg",
          sizes: "540x720",
          form_factor: "narrow",
          label: "Application",
        },
        {
          src: "pwa-web_app.jpg",
          type: "image/jpg",
          sizes: "720x540",
          form_factor: "wide",
          label: "WEBApplication",
        },
      ],
    },
    workbox: {
      navigateFallback: "/",
      skipWaiting: true, //  true — новий SW автоматично активується після встановлення
      clientsClaim: true, //true — новий SW захоплює всі вкладки одразу
      globPatterns: [
        "**/*.{js,css,html,png,jpg,svg,ico,json,woff2}", //	Файли, які треба закешувати
       // "**/_payload.json", //  Потрібно для ssr:true
        "_nuxt/builds/**/*.json", // Якщо є
      ],
      cleanupOutdatedCaches: true, //Видаляє старі кеші, які більше не потрібні
      globIgnores: ["**/node_modules/**/*", "sw.js", "workbox-*.js"], //	Файли, які не треба кешувати
    },
    // devOptions: {
    //   enabled: true, // Увімкнення SW в дев-режимі
    //   type: "module", // Якщо твій SW використовує ES-модулі
    // },
  },
  runtimeConfig: {
    public: {
      // автоматично підтягнеться з NUXT_PUBLIC_SITE_URL
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "https://example.com",
    },
    // підтягнеться з NUXT_SITE_NAME, доступне лише на сервері
    siteName: process.env.NUXT_SITE_NAME || "Default Site Name",
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
  },
  nitro: {
    preset: "node-server", //"node-server" — серверний режим (SSR) | "static"— повністю статичний сайт (SSG)
    prerender: {
      // Вкажи тут усі маршрути, які потрібно обов’язково зберегти як HTML
      routes: [
        // "/", // index.html
        // "/about", // about/index.html
      ],
    },

  },
  experimental: {
    defaults: {
      nuxtLink: {
        trailingSlash: "append", // "append" або "remove" — маршрут без /
      },
    },
  },
  routeRules: {
    "/.well-known/**": { redirect: "/" }, // або return 404
  },
  vite: {
    server: {
      watch: {
        usePolling: true, // додаткове слідкування за файлам,для оновлення сторінки
      },
    },
  },
  devServer: {
    host: "0.0.0.0", // дозволяє доступ з інших пристроїв у мережі
    port: 3000,
  },
})
