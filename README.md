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

### Base path

Where the site is mounted comes from the environment, so dev and each host can differ:

| | `NUXT_APP_BASE_URL` | `NUXT_PUBLIC_SITE_URL` |
| --- | --- | --- |
| `pnpm dev` / `pnpm generate` | unset → `/` | unset → `http://localhost:3000` |
| GitHub Pages (set in the workflow) | `/portfolio/` | `https://zorenkonte.github.io/portfolio` |
| Cloudflare Pages on a domain | unset | `https://yourdomain.com` |

Nothing is hardcoded — a literal base path in `nuxt.config.ts` would break local dev.
