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

/*
 * Where the site is mounted. Root locally and on a custom domain, /portfolio/
 * on GitHub project pages. Set by the deploy workflow, never committed as a
 * literal — a hardcoded value would break `pnpm dev`.
 *
 * Nuxt resolves app.baseURL from this same variable; it is read here only to
 * build the absolute hrefs below, which the head manager does not prefix.
 */
const baseURL = process.env.NUXT_APP_BASE_URL || '/';

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: ['@nuxt/content', 'reka-ui/nuxt', 'nuxt-studio'],

	/*
	 * Studio is a dev-time editor here. Its publish flow needs server routes for
	 * OAuth, and a prerendered site has nowhere to run them; left on, it also
	 * throws during `nuxt generate` because it demands a repository and auth
	 * config. Dev mode writes straight to content/ and needs none of that.
	 */
	$production: {
		studio: false
	},

	css: ['~/assets/css/styles.css'],

	content: {
		// Use node:sqlite instead of better-sqlite3. Without this, @nuxt/content
		// stops and prompts to install better-sqlite3, which in CI is an
		// interactive prompt nobody can answer, so the build just fails.
		experimental: { sqliteConnector: 'native' }
	},

	runtimeConfig: {
		public: {
			// Absolute origin *including* any base path, for og:url, canonical
			// and RSS. Set by the deploy workflow; this default is for dev.
			siteUrl: 'http://localhost:3000'
		}
	},

	app: {
		baseURL,
		head: {
			// `class` is owned by server/plugins/html-class.ts and the script below.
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
