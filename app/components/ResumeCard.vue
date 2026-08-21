<script setup lang="ts">
/*
 * Shared by Work, Education and Awards — the same card the #tpl-resume-card
 * template produced. Rows with no description (education, awards) render as
 * non-expandable: no chevron, no collapsible region, disabled trigger.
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
const region = useTemplateRef<HTMLElement>('region');
let releaseTimer: ReturnType<typeof setTimeout> | undefined;

function toggle() {
	const el = region.value;
	if (!el) return;

	const expanding = !expanded.value;
	expanded.value = expanding;

	clearTimeout(releaseTimer);

	if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
		el.style.height = expanding ? 'auto' : '0px';
		return;
	}

	el.style.transition = `height ${EXPAND_MS}ms ${QUART_OUT}`;

	if (expanding) {
		el.style.height = `${el.scrollHeight}px`;
		// Release the fixed height once open so reflow (resize, font swap)
		// doesn't clip the content.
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

onUnmounted(() => clearTimeout(releaseTimer));
</script>

<template>
	<div class="resume-card">
		<AvatarBox variant="logo" :src="logo" :label="company" />
		<div class="resume-card__body">
			<!--
				The trigger holds only phrasing content; the description (which may
				contain a <ul>) is a sibling, not a child.
			-->
			<button
				class="resume-card__trigger"
				type="button"
				:disabled="!expandable"
				:aria-expanded="expandable ? String(expanded) : undefined"
				@click="toggle"
			>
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
			</button>
			<div v-if="expandable" ref="region" class="resume-card__desc">
				<div class="resume-card__desc-inner prose">
					<slot />
				</div>
			</div>
		</div>
	</div>
</template>
