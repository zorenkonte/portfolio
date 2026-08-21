/*
 * Resolves an asset path stored in content frontmatter ("assets/logos/x.png")
 * against the app's base URL.
 *
 * Frontmatter values are plain strings, so nothing rewrites them the way Vite
 * rewrites `~/assets` imports. They also can't stay relative: on a nested route
 * like /blog/foo a bare "assets/x.png" would resolve to /blog/assets/x.png.
 */
export function asset(path?: string): string {
	if (!path) return '';
	// Already resolvable on its own.
	if (/^(https?:|mailto:|tel:|data:|#|\/)/.test(path)) return path;
	return useRuntimeConfig().app.baseURL + path.replace(/^\/+/, '');
}
