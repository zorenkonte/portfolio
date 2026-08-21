<script setup lang="ts">
const BLUR_FADE_DELAY = 0.04;

const { data: profile } = await useAsyncData('profile', () => queryCollection('profile').first());
const { data: about } = await useAsyncData('about', () => queryCollection('about').first());
const { data: work } = await useAsyncData('work', () =>
	queryCollection('work').order('order', 'DESC').all()
);
const { data: education } = await useAsyncData('education', () =>
	queryCollection('education').order('order', 'DESC').all()
);
const { data: awards } = await useAsyncData('awards', () =>
	queryCollection('awards').order('order', 'DESC').all()
);
const { data: featured } = await useAsyncData('projects-featured', () =>
	queryCollection('projects').where('featured', '=', true).order('order', 'DESC').all()
);
// Straight from the data so the link text can't drift out of date.
const { data: projectCount } = await useAsyncData('projects-count', () =>
	queryCollection('projects').count()
);

const linkedIn = computed(() => profile.value?.socials.find((s) => s.name === 'LinkedIn'));

useSeoMeta({ title: '', ogTitle: () => profile.value?.name });
</script>

<template>
	<main v-if="profile" class="main">
		<!-- ============================ Hero ============================ -->
		<section id="hero">
			<div class="hero-row">
				<div class="hero-text">
					<BlurFade><h1 class="hero-title">Hi, I'm {{ profile.firstName }} 👋</h1></BlurFade>
					<BlurFade><p class="hero-subtitle">{{ profile.description }}</p></BlurFade>
				</div>
				<BlurFade>
					<AvatarBox
						variant="lg"
						:src="profile.avatar"
						:label="profile.name"
						:fallback="profile.initials"
					/>
				</BlurFade>
			</div>
		</section>

		<!-- ============================ About =========================== -->
		<section id="about">
			<div class="section-stack">
				<BlurFade><h2 class="section-title">About</h2></BlurFade>
				<BlurFade>
					<div class="prose">
						<ContentRenderer v-if="about" :value="about" />
					</div>
				</BlurFade>
			</div>
		</section>

		<!-- ======================= Work experience ====================== -->
		<section id="work">
			<div class="section-stack">
				<BlurFade><h2 class="section-title">Work Experience</h2></BlurFade>
				<div class="resume-list">
					<BlurFade
						v-for="(job, index) in work"
						:key="job.id"
						:delay="BLUR_FADE_DELAY * 1.2 + index * 0.05"
					>
						<ResumeCard
							:company="job.company"
							:role="job.role"
							:subtitle="job.subtitle"
							:logo="job.logo"
							:badges="job.badges"
							:dates="`${job.start} - ${job.end}`"
						>
							<ContentRenderer :value="job" />
						</ResumeCard>
					</BlurFade>
				</div>
			</div>
		</section>

		<!-- ========================= Education ========================== -->
		<section id="education">
			<div class="section-stack">
				<BlurFade><h2 class="section-title">Education</h2></BlurFade>
				<div class="resume-list">
					<!-- No description, so these render non-expandable. -->
					<BlurFade
						v-for="(edu, index) in education"
						:key="edu.id"
						:delay="BLUR_FADE_DELAY * 1.2 + index * 0.05"
					>
						<ResumeCard
							:company="edu.school"
							:role="edu.degree"
							:logo="edu.logo"
							:dates="`${edu.start} - ${edu.end}`"
						/>
					</BlurFade>
				</div>
			</div>
		</section>

		<!-- =========================== Skills ========================== -->
		<section id="skills">
			<div class="section-stack">
				<BlurFade><h2 class="section-title">Skills</h2></BlurFade>
				<div class="skill-list">
					<BlurFade
						v-for="(skill, index) in profile.skills"
						:key="skill"
						:delay="BLUR_FADE_DELAY * index + 0.002"
					>
						<span class="badge">{{ skill }}</span>
					</BlurFade>
				</div>
			</div>
		</section>

		<!-- ========================== Projects ========================= -->
		<section id="projects">
			<div class="section-wide">
				<BlurFade>
					<div class="section-heading">
						<div class="eyebrow">My Projects</div>
						<h2>Check out my latest work</h2>
						<p>
							Some I ship in the open. Others are systems whole departments run on. Here are a few
							of my favourites.
						</p>
					</div>
				</BlurFade>
				<ProjectGrid :projects="featured ?? []" />
				<BlurFade>
					<div class="section-link">
						<NuxtLink to="/projects">
							View all {{ projectCount }} projects
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="m9 18 6-6-6-6" />
							</svg>
						</NuxtLink>
					</div>
				</BlurFade>
			</div>
		</section>

		<!-- =========================== Awards ========================== -->
		<section id="awards">
			<div class="section-stack">
				<BlurFade><h2 class="section-title">Awards</h2></BlurFade>
				<div class="resume-list">
					<!--
						Awards reuse the resume card so one award doesn't read as a section
						that failed to load. The citation goes in the subtitle slot rather
						than behind a click, since it is one sentence.
					-->
					<BlurFade
						v-for="(award, index) in awards"
						:key="award.id"
						:delay="BLUR_FADE_DELAY * 1.2 + index * 0.05"
					>
						<ResumeCard
							:company="award.title"
							:role="award.issuer"
							:subtitle="award.citation"
							:logo="award.logo"
							:dates="award.dates"
						/>
					</BlurFade>
				</div>
			</div>
		</section>

		<!-- ========================== Contact ========================== -->
		<section id="contact">
			<BlurFade>
				<div class="contact-inner">
					<div class="eyebrow">Contact</div>
					<h2 class="contact-title">Get in Touch</h2>
					<p>
						Want to chat? Send me an
						<a class="link-accent" :href="`mailto:${profile.email}`">email</a>
						or reach out on
						<a class="link-accent" :href="linkedIn?.url" target="_blank" rel="noopener">LinkedIn</a>
						and I'll get back to you as soon as I can.
					</p>
				</div>
			</BlurFade>
		</section>
	</main>
</template>
