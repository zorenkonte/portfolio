/*
 * Theme toggle. `<html class="dark">` is set pre-paint by the inline script in
 * nuxt.config.ts, so there is deliberately no reactive state mirroring it here:
 * reading localStorage during setup would render one thing on the server and
 * another on the client. The sun/moon crossfade is driven by CSS off `.dark`.
 */
export function useTheme() {
	function toggle() {
		const isDark = document.documentElement.classList.toggle('dark');
		try {
			localStorage.setItem('theme', isDark ? 'dark' : 'light');
		} catch {
			/* storage blocked, theme still applies for this page view */
		}
	}

	return { toggle };
}
