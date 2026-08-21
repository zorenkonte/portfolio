<script setup lang="ts">
/*
 * Not Reka's Avatar: that one resolves the image on the client and ships it
 * `display: none` from the server, so logos would be missing from the
 * prerendered HTML and absent entirely without JS.
 */
const props = defineProps<{
	src?: string;
	label?: string;
	/** Overrides the derived first letter — the hero uses initials ("RB"). */
	fallback?: string;
	variant?: 'lg' | 'logo';
}>();

const failed = ref(false);
const text = computed(() => props.fallback ?? (props.label || '?').charAt(0).toUpperCase());
</script>

<template>
	<div class="avatar" :class="variant && `avatar--${variant}`">
		<img v-if="src && !failed" :src="asset(src)" :alt="label || ''" @error="failed = true">
		<span v-else class="avatar__fallback">{{ text }}</span>
	</div>
</template>
