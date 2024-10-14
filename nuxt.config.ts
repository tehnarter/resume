// https://nuxt.com/docs/api/configuration/nuxt-config

// nuxt.config.ts

export default defineNuxtConfig({
	app: {
		head: {
			title: 'Resume', // Заголовок вашого додатка
			meta: [
				{ charset: 'utf-8' },
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
				{
					hid: 'description',
					name: 'description',
					content: 'Resume application',
				},
			],
			link: [
				// Налаштування фавікони
				{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
				// Додаткові іконки для різних розмірів і платформ
				// { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
				// { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
				// { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
				// { rel: 'manifest', href: '/site.webmanifest' }
			],
			script: [
				// Додаткові скрипти, якщо потрібно
			],
		},
	},
	ssr: true,
	devtools: { enabled: false },
	css: ['~/assets/styles/style.scss'],
	modules: ['nuxt-swiper', '@nuxtjs/i18n'],
	i18n: {
		langDir: 'locales',
		strategy: 'prefix_except_default',

		locales: [
			{
				code: 'ua',
				iso: 'ua-UA',
				name: 'Ukraine',
				file: 'ua.json',
			},
			{
				code: 'en',
				iso: 'en-US',
				name: 'English',
				file: 'en.json',
			},
			{
				code: 'pl',
				iso: 'pl-PL',
				name: 'Poland',
				file: 'pl.json',
			},
		],
		defaultLocale: 'ua',
		vueI18n: "fallbackLocale: 'ua'",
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
})
