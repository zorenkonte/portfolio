<script setup lang="ts">
const route = useRoute();

const { data: post } = await useAsyncData(`post:${route.path}`, () =>
	queryCollection('posts').path(route.path).first()
);

if (!post.value) {
	throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true });
}

useSeoMeta({
	title: () => post.value!.title,
	ogTitle: () => `${post.value!.title} · Renzo Bringino`,
	description: () => post.value!.summary,
	ogDescription: () => post.value!.summary,
	ogType: 'article'
});
</script>

<template>
	<main v-if="post" class="main">
		<article>
			<BlurFade><BackLink to="/blog">Back to blog</BackLink></BlurFade>

			<BlurFade>
				<header class="post-header">
					<h1>{{ post.title }}</h1>
					<time :datetime="post.date">{{ formatDate(post.date) }}</time>
				</header>
			</BlurFade>

			<BlurFade>
				<div class="prose post-body">
					<ContentRenderer :value="post" />
				</div>
			</BlurFade>
		</article>
	</main>
</template>
