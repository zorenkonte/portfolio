# my portfolio

Nuxt 4 + Nuxt Content. Content lives in `content/`, everything else is generated.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm generate   # static output in .output/public
```

## Editing content

| What            | Where                     |
| --------------- | ------------------------- |
| Name, bio, skills, socials | `content/profile.yml`     |
| About section   | `content/about.md`        |
| Jobs            | `content/work/*.md`       |
| Schools         | `content/education/*.yml` |
| Projects        | `content/projects/*.md`   |
| Awards          | `content/awards/*.yml`    |
| Blog posts      | `content/posts/*.md`      |

Ordering is the `order` field, highest first. On a project, `featured: true` puts it on the home
page and `group: work` files it under Work Systems instead of Side Projects. Schemas are in
`content.config.ts`, so a typo in frontmatter fails the build rather than the page.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
This needs Settings → Pages → Source set to **GitHub Actions**, not "Deploy from a branch".

The site is built for a root origin (`/`). Serving it from a project-pages subpath instead means
setting `app.baseURL` in `nuxt.config.ts` and `runtimeConfig.public.siteUrl` to match.
