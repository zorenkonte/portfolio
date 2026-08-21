<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content';

defineProps<{ projects: ProjectsCollectionItem[] }>();

const BLUR_FADE_DELAY = 0.04;
</script>

<template>
	<div class="project-grid">
		<BlurFade
			v-for="(project, index) in projects"
			:key="project.id"
			full-height
			:delay="BLUR_FADE_DELAY * 1.5 + index * 0.05"
		>
			<ProjectCard :project="project" />
		</BlurFade>
	</div>
</template>
