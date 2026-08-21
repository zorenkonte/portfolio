<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content';

defineProps<{ project: ProjectsCollectionItem }>();
</script>

<template>
	<div class="project-card">
		<a
			class="project-card__media"
			:href="project.href || undefined"
			:target="project.href ? '_blank' : undefined"
			:rel="project.href ? 'noopener' : undefined"
		>
			<img v-if="project.image" :src="asset(project.image)" :alt="project.title">
			<!-- Stand-in for the original template's video thumbnail. -->
			<div v-else class="project-card__placeholder">
				<span>{{ project.title.charAt(0).toUpperCase() }}</span>
			</div>
		</a>
		<div class="project-card__header">
			<div class="project-card__title">{{ project.title }}</div>
			<time class="project-card__dates">{{ project.dates }}</time>
			<div class="project-card__desc prose prose--sm">
				<ContentRenderer :value="project" />
			</div>
		</div>
		<div v-if="project.technologies.length" class="project-card__tags">
			<span v-for="tech in project.technologies" :key="tech" class="badge badge--tag">
				{{ tech }}
			</span>
		</div>
		<div v-if="project.links.length" class="project-card__links">
			<a
				v-for="link in project.links"
				:key="link.href"
				:href="link.href"
				target="_blank"
				rel="noopener"
			>
				<span class="badge">
					<SvgIcon :name="link.icon" />
					{{ link.type }}
				</span>
			</a>
		</div>
	</div>
</template>
