<script setup lang="ts">
import { ICONS, type IconName } from '~/utils/icons';

defineProps<{ name: IconName }>();
</script>

<template>
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
		v-html="ICONS[name]"
	/>
</template>
