/*
 * `<html class>` is set here rather than through app.head.htmlAttrs so the head
 * manager never owns it. If it did, it would reconcile the class list on
 * hydration and undo the pre-paint theme choice, flipping the theme on load.
 */
export default defineNitroPlugin((nitroApp) => {
	nitroApp.hooks.hook('render:html', (html) => {
		html.htmlAttrs.push('class="dark no-js"');
	});
});
