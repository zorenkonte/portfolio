# Renzo Bringino — Portfolio

A personal portfolio site in plain HTML, CSS, and JavaScript. No framework, no build step, no
dependencies to install.

Design is a hand-written port of [SikandarJODD/portfolio-template](https://github.com/SikandarJODD/portfolio-template)
(itself a SvelteKit port of dillionverma's magic-ui portfolio), rebuilt without SvelteKit or
Tailwind so it can be served as static files.

## Open it

Double-click `index.html`. That's the whole workflow — no `npm install`, no dev server.

## Edit it

**All content lives in `js/data.js`.** Change the `window.DATA` object and refresh the browser.

| What you want to change | Where |
| --- | --- |
| Name, title, hero text, About paragraph | `DATA.name`, `DATA.description`, `DATA.summaryHtml` |
| Jobs | `DATA.work` — newest first |
| School | `DATA.education` |
| Skill chips | `DATA.skills` |
| Project cards | `DATA.projects` |
| Awards timeline | `DATA.awards` |
| Dock links / socials | `DATA.navbar`, `DATA.contact.social` |

Notes:

- Fields ending in `Html` (`summaryHtml`, `descriptionHtml`) accept markup — use `<ul><li>` for
  bullets. Every other field is inserted as plain text.
- **Profile photo:** the hero currently uses `assets/avatar.svg`, a DiceBear
  [Notionists](https://www.dicebear.com/styles/notionists/) avatar by Zoish (CC0 1.0, no attribution
  required), saved locally so the page makes no request to dicebear.com. To try a different face:

  ```sh
  curl -o assets/avatar.svg "https://api.dicebear.com/10.x/notionists/svg?seed=YOUR-SEED"
  ```

  To use a real photo instead, drop it in `assets/` and point `DATA.avatarUrl` at it. Setting
  `avatarUrl` to `''` falls back to your `RB` initials.
- **Company/school logos:** live in `assets/logos/`; set `logoUrl` on a `work` or `education` entry.
  Empty means a first-letter avatar.
- **Project screenshots:** live in `assets/projects/`; set `image` on a project. Empty means a
  lettered gradient tile. Cards crop to a 160px-tall strip anchored to the top of the image, so
  screenshots that lead with a header or nav read best. Downscale to ~900px wide before committing
  (`sips -Z 900 assets/projects/shot.png`) — full-size screenshots are needlessly heavy.
- Colours are the CSS custom properties at the top of `css/styles.css`, in light and dark pairs.

### Add a blog post

1. Copy `blog/hello-world.html` to `blog/your-slug.html` and rewrite the content.
2. Add an entry to `window.POSTS` at the bottom of `js/data.js`:

   ```js
   { title: 'Your title', slug: 'your-slug', date: '2026-08-15', summary: 'One line.' }
   ```

## Deploy it

Push to GitHub, then in the repo go to **Settings → Pages → Source: Deploy from a branch**, pick
`main` and `/ (root)`, and save. The site is live at `https://zorenkonte.github.io/portfolio/` a
minute or two later.

Things to know if you edit the file structure:

- **Keep every path relative.** `href="css/styles.css"`, never `href="/css/styles.css"`. Pages
  serves this repo from the `/portfolio/` subpath, so a leading slash resolves to the wrong place
  and 404s — even though it works fine when you open the file locally.
- Pages is **case-sensitive** but macOS is not, so `Assets/Github.svg` will work on your machine and
  break in production. Keep filenames lowercase.
- `.nojekyll` stops GitHub from running Jekyll over the files. Leave it in place.
- `.gitignore` excludes `*.pdf`, so the résumé isn't published. Anything committed to a Pages branch
  is publicly downloadable whether or not the site links to it — if you want a "Download résumé"
  button, remove that line knowingly.
- Adding a custom domain later needs no code change.

## Layout

```
index.html              Single-page portfolio; sections are empty shells filled by main.js
blog.html               Post index, rendered from window.POSTS
blog/hello-world.html   A post
css/styles.css          Design tokens (light/dark) + all component styles
js/data.js              ← your content
js/main.js              Rendering + dock magnification, scroll reveal, theme, expandable cards
assets/                 Favicon, avatar, social icons, logos/, projects/
```

`main.js` serves all three page types and skips whatever isn't present, so blog pages get the dock
and theme toggle without needing their own script.

## Credit

Design based on [portfolio-template](https://github.com/SikandarJODD/portfolio-template) by
Sikandar Bhide (MIT), which in turn is based on [dillionverma/portfolio](https://github.com/dillionverma/portfolio).
Social icons are from that template.
