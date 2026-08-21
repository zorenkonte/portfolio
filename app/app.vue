<script setup lang="ts">
const { data: profile } = await useAsyncData('profile', () => queryCollection('profile').first());

const { siteUrl } = useRuntimeConfig().public;

// Site-wide defaults. Pages override title/description with their own useSeoMeta.
useSeoMeta({
	titleTemplate: (title) => (title ? `${title} · ${profile.value?.name}` : profile.value?.name),
	description: () => profile.value?.description,
	ogSiteName: () => profile.value?.name,
	ogType: 'website',
	ogLocale: 'en_US',
	ogUrl: siteUrl,
	twitterCard: 'summary'
});
</script>

<template>
	<div class="page">
		<NuxtPage />
	</div>
	<SiteDock :socials="profile?.socials ?? []" />
</template>
