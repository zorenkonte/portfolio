<script setup lang="ts">
/*
 * The reveal is decoration, not content: if the observer is unavailable or
 * motion is unwelcome, show the element immediately.
 */
withDefaults(defineProps<{ delay?: number; fullHeight?: boolean }>(), {
	delay: 0.04,
	fullHeight: false
});

const root = useTemplateRef<HTMLElement>('root');
const visible = ref(false);
let observer: IntersectionObserver | undefined;

onMounted(() => {
	const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
	if (reduced || !('IntersectionObserver' in window)) {
		visible.value = true;
		return;
	}

	observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				visible.value = true;
				observer?.unobserve(entry.target);
			}
		},
		{ rootMargin: '-20px' }
	);

	if (root.value) observer.observe(root.value);
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
	<div
		ref="root"
		class="blur-fade"
		:class="{ 'is-visible': visible }"
		:style="{ '--delay': `${delay}s`, height: fullHeight ? '100%' : undefined }"
	>
		<slot />
	</div>
</template>
