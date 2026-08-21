/*
 * Shared so app.vue and the pages resolve the same useAsyncData entry. Two
 * call sites passing separate handlers under one key is an error in Nuxt.
 */
export function useProfile() {
	return useAsyncData('profile', () => queryCollection('profile').first());
}
