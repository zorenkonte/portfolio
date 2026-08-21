// https://nuxt.com/docs/api/configuration/nuxt-config

// Applies the saved theme before first paint so there is no colour flash.
// Inline rather than an external file so the stylesheet cannot outrun it.
const themeScript = `(function(){
	var el = document.documentElement;
	el.classList.remove('no-js');
	el.classList.add('dark');
	try {
		if (localStorage.getItem('theme') === 'light') el.classList.remove('dark');
	} catch (e) {
		/* localStorage unavailable (private mode) */
	}
})()`;

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: ['@nuxt/content', 'reka-ui/nuxt'],

	css: ['~/assets/css/styles.css'],

	runtimeConfig: {
		public: {
			// og:url, canonical and RSS need an absolute origin. Override with
			// NUXT_PUBLIC_SITE_URL.
			siteUrl: 'https://zorenkonte.github.io'
		}
	},

	app: {
		head: {
			// `class` is owned by server/plugins/html-class.ts and the script below.
			htmlAttrs: { lang: 'en' },
			link: [
				{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
				{ rel: 'stylesheet', href: 'https://rsms.me/inter/inter.css' },
				{
					rel: 'alternate',
					type: 'application/rss+xml',
					title: 'Renzo Bringino — Blog',
					href: '/rss.xml'
				}
			],
			script: [{ innerHTML: themeScript, tagPosition: 'head' }],
			meta: [{ name: 'robots', content: 'index, follow' }]
		}
	},

	nitro: {
		prerender: {
			crawlLinks: true,
			routes: ['/', '/projects', '/blog', '/rss.xml'],
			failOnError: true
		}
	}
});
