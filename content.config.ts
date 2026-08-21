import { defineCollection, defineContentConfig, z } from '@nuxt/content';

/*
 * Everything that used to live in window.DATA / window.POSTS.
 *
 * Rule of thumb: anything with a prose body is a `page` collection (the body is
 * parsed to an AST and rendered with <ContentRenderer>); flat records with no
 * prose are `data` collections in YAML.
 *
 * `order` is explicit rather than derived. The old site relied on array order in
 * js/data.js, and `dates` is free text ("Jul 2026 - Present", "2020 - Present"),
 * so there is nothing sortable to fall back on. Higher `order` sorts first.
 */

const linkSchema = z.object({
	type: z.string(),
	href: z.string(),
	icon: z.enum(['globe', 'github'])
});

export default defineContentConfig({
	collections: {
		profile: defineCollection({
			type: 'data',
			source: 'profile.yml',
			schema: z.object({
				name: z.string(),
				initials: z.string(),
				firstName: z.string(),
				role: z.string(),
				avatar: z.string(),
				// Hero subtitle, <meta description> and social cards, as before.
				description: z.string(),
				email: z.string(),
				skills: z.array(z.string()),
				socials: z.array(
					z.object({
						name: z.string(),
						url: z.string(),
						icon: z.string(),
						darkIcon: z.string(),
						navbar: z.boolean().default(true)
					})
				)
			})
		}),

		about: defineCollection({
			type: 'page',
			source: 'about.md'
		}),

		work: defineCollection({
			type: 'page',
			source: 'work/*.md',
			schema: z.object({
				order: z.number(),
				company: z.string(),
				role: z.string(),
				location: z.string().optional(),
				logo: z.string().optional(),
				start: z.string(),
				end: z.string(),
				subtitle: z.string().optional(),
				badges: z.array(z.string()).default([])
			})
		}),

		education: defineCollection({
			type: 'data',
			source: 'education/*.yml',
			schema: z.object({
				order: z.number(),
				school: z.string(),
				degree: z.string(),
				logo: z.string().optional(),
				start: z.string(),
				end: z.string()
			})
		}),

		projects: defineCollection({
			type: 'page',
			source: 'projects/*.md',
			schema: z.object({
				order: z.number(),
				title: z.string(),
				href: z.string().default(''),
				dates: z.string(),
				// The old data used the *absence* of these keys as the signal.
				// Defaults make that explicit so queries can be plain equality.
				featured: z.boolean().default(false),
				group: z.enum(['side', 'work']).default('side'),
				technologies: z.array(z.string()).default([]),
				// '' falls back to the lettered placeholder tile.
				image: z.string().default(''),
				links: z.array(linkSchema).default([])
			})
		}),

		awards: defineCollection({
			type: 'data',
			source: 'awards/*.yml',
			schema: z.object({
				order: z.number(),
				title: z.string(),
				issuer: z.string(),
				dates: z.string(),
				logo: z.string().optional(),
				citation: z.string()
			})
		}),

		posts: defineCollection({
			type: 'page',
			// prefix maps content/posts/foo.md onto the /blog/foo route, so
			// queryCollection('posts').path(route.path) matches directly.
			source: { include: 'posts/**/*.md', prefix: '/blog' },
			schema: z.object({
				title: z.string(),
				date: z.string(),
				summary: z.string(),
				draft: z.boolean().default(false)
			})
		})
	}
});
