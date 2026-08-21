/*
 * Server-renders `<html class="dark no-js">`.
 *
 * This deliberately bypasses the head manager. If `app.head.htmlAttrs.class`
 * carried these, unhead would own the class list and re-apply it on hydration,
 * undoing whatever the pre-paint script in nuxt.config.ts decided — the theme
 * would visibly flip back on load for anyone using the light theme.
 *
 * Dark is the default, matching the pre-Nuxt site. `no-js` is removed by that
 * same inline script; it only survives when JS never runs, which is what the
 * `.no-js .blur-fade` fallback in styles.css is for.
 */
export default defineNitroPlugin((nitroApp) => {
	nitroApp.hooks.hook('render:html', (html) => {
		html.htmlAttrs.push('class="dark no-js"');
	});
});
