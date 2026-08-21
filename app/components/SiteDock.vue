<script setup lang="ts">
import type { IconName } from '~/utils/icons';

/*
 * The floating dock: navigation, socials, theme toggle — plus the macOS-style
 * magnification, ported from initDock() in the old js/main.js.
 */
const props = defineProps<{
	socials: { name: string; url: string; icon: string; darkIcon: string; navbar: boolean }[];
}>();

// Site chrome rather than content, so this stays in code instead of a collection.
const NAV: { to: string; icon: IconName; label: string }[] = [
	{ to: '/', icon: 'home', label: 'Home' },
	{ to: '/blog', icon: 'notebook', label: 'Blog' },
	{ to: '/projects', icon: 'code', label: 'Projects' }
];

const navSocials = computed(() => props.socials.filter((s) => s.navbar));

const { toggle } = useTheme();

/* ------------------------------------------------------- magnification */

const DOCK_BASE = 38;
const DOCK_MAX = 60;
const DOCK_RANGE = 140;

const dock = useTemplateRef<HTMLElement>('dock');
let frame: number | null = null;
let teardown: (() => void) | undefined;

onMounted(() => {
	const root = dock.value;
	if (!root) return;

	const items = Array.from(root.querySelectorAll<HTMLElement>('.dock__item'));
	if (!items.length) return;

	// Magnification is a pointer affordance; skip it where it can't apply.
	const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
	const finePointer = window.matchMedia?.('(pointer: fine)').matches;
	if (reduced || !finePointer) return;

	const state = items.map(() => ({ current: DOCK_BASE, target: DOCK_BASE }));
	let mouseX = Infinity;

	function computeTargets() {
		items.forEach((item, i) => {
			const rect = item.getBoundingClientRect();
			const abs = Math.abs(mouseX - (rect.left + rect.width / 2));
			state[i]!.target =
				abs >= DOCK_RANGE ? DOCK_BASE : DOCK_BASE + (DOCK_MAX - DOCK_BASE) * (1 - abs / DOCK_RANGE);
		});
	}

	// Eased approach toward the target, which reads closer to the spring in the
	// original than a plain CSS width transition does.
	function tick() {
		let settled = true;
		items.forEach((item, i) => {
			const s = state[i]!;
			s.current += (s.target - s.current) * 0.2;
			if (Math.abs(s.target - s.current) > 0.1) settled = false;
			else s.current = s.target;
			item.style.width = `${s.current.toFixed(2)}px`;
		});
		frame = settled ? null : requestAnimationFrame(tick);
	}

	function start() {
		if (frame == null) frame = requestAnimationFrame(tick);
	}

	function onMove(event: MouseEvent) {
		mouseX = event.clientX;
		computeTargets();
		start();
	}

	function onLeave() {
		mouseX = Infinity;
		state.forEach((s) => (s.target = DOCK_BASE));
		start();
	}

	root.addEventListener('mousemove', onMove);
	root.addEventListener('mouseleave', onLeave);

	teardown = () => {
		root.removeEventListener('mousemove', onMove);
		root.removeEventListener('mouseleave', onLeave);
	};
});

onUnmounted(() => {
	// Without this the rAF loop outlives the component.
	if (frame != null) cancelAnimationFrame(frame);
	teardown?.();
});
</script>

<template>
	<div class="dock-wrap">
		<nav ref="dock" class="dock" aria-label="Site navigation and social links">
			<DockItem v-for="item in NAV" :key="item.to" :label="item.label">
				<NuxtLink class="dock__btn" :to="item.to" :aria-label="item.label">
					<SvgIcon :name="item.icon" />
				</NuxtLink>
			</DockItem>

			<div class="dock__separator" />

			<DockItem v-for="social in navSocials" :key="social.url" :label="social.name">
				<a
					class="dock__btn"
					:href="social.url"
					:aria-label="social.name"
					target="_blank"
					rel="noopener"
				>
					<!--
						Two images swapped by CSS rather than one whose src is rewritten
						in JS, so the right icon is already correct at first paint.
					-->
					<img class="social-icon social-icon--light" :src="asset(social.icon)" alt="">
					<img class="social-icon social-icon--dark" :src="asset(social.darkIcon)" alt="">
				</a>
			</DockItem>

			<div class="dock__separator" />

			<DockItem label="Theme">
				<button class="dock__btn" type="button" @click="toggle">
					<SvgIcon name="sun" class="theme-toggle__sun" />
					<SvgIcon name="moon" class="theme-toggle__moon" />
					<span class="sr-only">Toggle theme</span>
				</button>
			</DockItem>
		</nav>
	</div>
</template>
