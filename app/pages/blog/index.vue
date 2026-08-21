<script setup lang="ts">
const BLUR_FADE_DELAY = 0.04;

const { data: posts } = await useAsyncData('posts', () =>
	queryCollection('posts').where('draft', '=', false).order('date', 'DESC').all()
);

const description = 'Writing by Renzo Bringino on web development.';

useSeoMeta({ title: 'Blog', ogTitle: 'Blog · Renzo Bringino', description, ogDescription: description });
</script>

<template>
	<main class="main">
		<section>
			<BlurFade><h1 class="blog-title">Blog</h1></BlurFade>
			<ul class="post-list">
				<li v-if="!posts?.length" class="post-list__meta">No posts yet.</li>
				<li v-for="(post, index) in posts" v-else :key="post.path">
					<BlurFade :delay="BLUR_FADE_DELAY * 2 + index * 0.05">
						<NuxtLink :to="post.path">
							<p class="post-list__title">{{ post.title }}</p>
							<p class="post-list__meta">{{ formatDate(post.date) }}</p>
							<p v-if="post.summary" class="post-list__summary">{{ post.summary }}</p>
						</NuxtLink>
					</BlurFade>
				</li>
			</ul>
		</section>
	</main>
</template>
