/*
 * Frontmatter asset paths are plain strings, so nothing rewrites them the way
 * Vite rewrites `~/assets` imports, and they cannot stay relative — on a nested
 * route like /blog/foo a bare "assets/x.png" resolves to /blog/assets/x.png.
 */
export function asset(path?: string): string {
	if (!path) return '';
	if (/^(https?:|mailto:|tel:|data:|#|\/)/.test(path)) return path;
	return useRuntimeConfig().app.baseURL + path.replace(/^\/+/, '');
}
