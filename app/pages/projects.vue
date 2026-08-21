<script setup lang="ts">
const { data: side } = await useAsyncData('projects-side', () =>
	queryCollection('projects').where('group', '=', 'side').order('order', 'DESC').all()
);
const { data: work } = await useAsyncData('projects-work', () =>
	queryCollection('projects').where('group', '=', 'work').order('order', 'DESC').all()
);

const description = "Everything Renzo Bringino has built: side projects and production systems.";

useSeoMeta({ title: 'Projects', ogTitle: 'Projects · Renzo Bringino', description, ogDescription: description });
</script>

<template>
	<main class="main">
		<header class="page-header">
			<BlurFade><BackLink to="/">Back home</BackLink></BlurFade>
			<BlurFade><h1 class="page-title">Projects</h1></BlurFade>
			<BlurFade>
				<p class="prose">
					Everything I've built, newest first. Some are things I make for myself. The rest are
					systems people use at work every day.
				</p>
			</BlurFade>
		</header>

		<section id="side-projects">
			<div class="section-stack">
				<BlurFade><h2 class="section-title">Side Projects</h2></BlurFade>
				<ProjectGrid :projects="side ?? []" />
			</div>
		</section>

		<section id="work-systems">
			<div class="section-stack">
				<BlurFade><h2 class="section-title">Work Systems</h2></BlurFade>
				<BlurFade>
					<p class="prose">
						Built at Tigergraphics Inc. These are internal, so the links lead to sign-in pages
						rather than something you can browse.
					</p>
				</BlurFade>
				<ProjectGrid :projects="work ?? []" />
			</div>
		</section>
	</main>
</template>
