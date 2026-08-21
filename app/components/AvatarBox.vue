<script setup lang="ts">
/*
 * Image when there is one, otherwise a letter. Falls back to the letter if the
 * image fails to load, same as fillAvatar() did in the old js/main.js.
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
		<img
			v-if="src && !failed"
			:src="asset(src)"
			:alt="label || ''"
			@error="failed = true"
		>
		<span v-else class="avatar__fallback">{{ text }}</span>
	</div>
</template>
