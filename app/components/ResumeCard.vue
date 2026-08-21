<script setup lang="ts">
/*
 * Shared by Work, Education and Awards. Rows with no description render
 * non-expandable: no chevron, no collapsible region, disabled trigger.
 *
 * force-mount keeps the content in the DOM so its height can be measured, and
 * the height is released to `auto` once open so a resize or font swap cannot
 * clip the text.
 */
defineProps<{
	company: string;
	dates: string;
	role?: string;
	subtitle?: string;
	logo?: string;
	badges?: string[];
}>();

const slots = useSlots();
const expandable = computed(() => Boolean(slots.default));

const QUART_OUT = 'cubic-bezier(0.165, 0.84, 0.44, 1)';
const EXPAND_MS = 700;

const expanded = ref(false);
// Reka renders a component here, so unwrap to the element it owns.
const region = useTemplateRef<{ $el: HTMLElement }>('region');
let releaseTimer: ReturnType<typeof setTimeout> | undefined;

function animate(expanding: boolean) {
	const el = region.value?.$el;
	if (!el) return;

	clearTimeout(releaseTimer);

	if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
		el.style.height = expanding ? 'auto' : '0px';
		return;
	}

	el.style.transition = `height ${EXPAND_MS}ms ${QUART_OUT}`;

	if (expanding) {
		el.style.height = `${el.scrollHeight}px`;
		releaseTimer = setTimeout(() => {
			if (expanded.value) el.style.height = 'auto';
		}, EXPAND_MS);
	} else {
		// Pin the measured height first so there's a value to animate from.
		el.style.height = `${el.scrollHeight}px`;
		requestAnimationFrame(() => {
			el.style.height = '0px';
		});
	}
}

watch(expanded, animate);
onUnmounted(() => clearTimeout(releaseTimer));
</script>

<template>
	<div class="resume-card">
		<AvatarBox variant="logo" :src="logo" :label="company" />
		<CollapsibleRoot
			v-model:open="expanded"
			as="div"
			class="resume-card__body"
			:disabled="!expandable"
		>
			<!-- Phrasing content only: the description may contain a <ul>, so it is
				a sibling of the trigger rather than a child. -->
			<CollapsibleTrigger class="resume-card__trigger" :disabled="!expandable">
				<span class="resume-card__top">
					<span class="resume-card__company">
						<span>{{ company }}</span>
						<span v-if="badges?.length">
							<span v-for="text in badges" :key="text" class="badge badge--secondary">
								{{ text }}
							</span>
						</span>
						<SvgIcon v-if="expandable" name="chevron" class="resume-card__chevron" />
					</span>
					<span class="resume-card__dates">{{ dates }}</span>
				</span>
				<span v-if="role" class="resume-card__role">{{ role }}</span>
				<span v-if="subtitle" class="resume-card__subtitle">{{ subtitle }}</span>
			</CollapsibleTrigger>
			<CollapsibleContent v-if="expandable" ref="region" force-mount class="resume-card__desc">
				<div class="resume-card__desc-inner prose">
					<slot />
				</div>
			</CollapsibleContent>
		</CollapsibleRoot>
	</div>
</template>
