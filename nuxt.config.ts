// https://nuxt.com/docs/api/configuration/nuxt-config

// Applies the saved theme before first paint so there is no colour flash.
// Inline (not an external file) so the stylesheet can't outrun it.
//
// This script is the ONLY writer of `<html class>`. Do not also declare the
// theme class in `app.head.htmlAttrs` — the head manager would reconcile the
// class list on hydration and undo what this did, flipping the theme on load.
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

const baseURL = '/portfolio/';

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: ['@nuxt/content'],

	css: ['~/assets/css/styles.css'],

	runtimeConfig: {
		public: {
			// Absolute origin, for og:url / canonical / RSS. baseURL is relative
			// and can't be used where a full URL is required.
			siteUrl: 'https://zorenkonte.github.io/portfolio'
		}
	},

	app: {
		baseURL,
		head: {
			// No `class` here on purpose. `<html class>` is owned entirely by
			// server/plugins/html-class.ts + the inline script above; if the head
			// manager also claimed it, it would reconcile the class list on
			// hydration and undo the pre-paint theme choice.
			htmlAttrs: { lang: 'en' },
			link: [
				{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` },
				{ rel: 'stylesheet', href: 'https://rsms.me/inter/inter.css' },
				{
					rel: 'alternate',
					type: 'application/rss+xml',
					title: 'Renzo Bringino — Blog',
					href: `${baseURL}rss.xml`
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
