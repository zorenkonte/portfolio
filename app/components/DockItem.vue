<script setup lang="ts">
/*
 * One dock cell plus its tooltip. The 300 ms delay before showing keeps the
 * label from flashing as the pointer sweeps across the dock.
 */
defineProps<{ label: string }>();

const open = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

function show() {
	clearTimeout(timer);
	timer = setTimeout(() => (open.value = true), 300);
}

function hide() {
	clearTimeout(timer);
	open.value = false;
}

onUnmounted(() => clearTimeout(timer));
</script>

<template>
	<!-- focusin/focusout so keyboard users get the label too. -->
	<div
		class="dock__item"
		:data-tooltip-open="open ? 'true' : undefined"
		@mouseenter="show"
		@mouseleave="hide"
		@focusin="show"
		@focusout="hide"
	>
		<slot />
		<div class="tooltip">{{ label }}</div>
	</div>
</template>
