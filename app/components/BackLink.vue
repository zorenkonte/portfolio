<script setup lang="ts">
defineProps<{ to: string }>();
</script>

<template>
	<NuxtLink class="back-link" :to="to">
		<!-- Rotated 180° by .back-link svg, so this is the same chevron as elsewhere. -->
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path d="m9 18 6-6-6-6" />
		</svg>
		<slot />
	</NuxtLink>
</template>
