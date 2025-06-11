// https://nuxt.com/docs/api/configuration/nuxt-config

// nuxt.config.ts

export default defineNuxtConfig({
	ssr: true,
	devtools: { enabled: false },
	css: ['~/assets/styles/style.scss'],

	app: {
		head: {
			title: 'Resume', // Заголовок вашого додатка
			meta: [
				{ charset: 'utf-8' }, // Кодування символів
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' }, // Налаштування вікна перегляду для мобільних пристроїв
				{
					hid: 'description',
					name: 'description',
					content: 'Resume application', // Опис вашого додатка, що з'являється у результатах пошуку
				},
				// Open Graph meta tags
				{ property: 'og:title', content: 'My Resume' }, // Заголовок для соціальних мереж
				{ property: 'og:description', content: 'Frontend Developer' }, // Опис для соціальних мереж
				{ property: 'og:image', content: 'web-dev.jpg' }, // Зображення для попереднього перегляду
				{ property: 'og:url', content: 'https://resume-cv.pp.ua' }, // URL-адреса вашого контенту
			],
			link: [
				// Налаштування фавікони
				{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }, // Налаштування фавікони
				// Додаткові іконки для різних розмірів і платформ
				// { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
				// { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
				// { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
				// { rel: 'manifest', href: '/site.webmanifest' }
			],
			script: [
				{ src: 'https://telegram.org/js/telegram-web-app.js' },
				// Додаткові скрипти, якщо потрібно
			],
		},
	},

	modules: ['nuxt-swiper', '@nuxtjs/i18n', '@vite-pwa/nuxt'],

	pwa: {
		registerType: 'autoUpdate', //Aвтоматичне оновлення PWA при виході нової версії.
		manifest: {
			name: ' My Resume',
			short_name: 'Resume',
			description: 'My resume-cv pwa-app-nuxt',
			display: 'standalone',
			theme_color: '#d3e3fd',
			background_color: '#fff',
			icons: [
				{
					src: 'icon-192x192.png',
					sizes: '192x192',
					type: 'image/png',
				},
				{
					src: 'icon-512x512.png',
					sizes: '512x512',
					type: 'image/png',
				},
			],
			screenshots: [
				{
					src: 'pwa-app.jpg',
					type: 'image/jpg',
					sizes: '540x720',
					form_factor: 'narrow',
					label: 'Application',
				},
				{
					src: 'pwa-web_app.jpg',
					type: 'image/jpg',
					sizes: '720x540',
					form_factor: 'wide',
					label: 'WEBApplication',
				},
			],
		},
		workbox: {
			navigateFallback: './',
			skipWaiting: true, // Примусове оновлення Service Worker
			clientsClaim: true, // Примусове захоплення сторінок новим Service Worker
		},
		// devOptions: {
		// 	enabled: true, // Вмикати тільки в режимі розробки
		// 	type: 'module', // Визначте тип модуля, якщо потрібно
		// },
	},

	i18n: {
		langDir: 'locales',
		strategy: 'prefix_except_default',

		locales: [
			{
				code: 'ua',
				language: 'uk',
				name: 'Ukraine',
				file: 'ua.json',
			},
			{
				code: 'en',
				language: 'en',
				name: 'English',
				file: 'en.json',
			},
			{
				code: 'pl',
				language: 'pl',
				name: 'Poland',
				file: 'pl.json',
			},
		],
		defaultLocale: 'ua',
		vueI18n: "fallbackLocale: 'ua' ",
	},

	swiper: {
		// Swiper options
		//--------------------
		prefix: 'Swiper',
		styleLang: 'css',

		modules: [
			'autoplay',
			'navigation',
			'pagination',
			'effect-fade',
			'parallax',
		],
	},
	vite: {
		server: {
			watch: {
				usePolling: true,
			},
		},
	},
})
