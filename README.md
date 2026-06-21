# ambro.ventures

The Ambro Ventures website — built with [Astro](https://astro.build) and deployed on
**Cloudflare Pages**.

## Structure

| Path                       | What it is                                                          |
| -------------------------- | ------------------------------------------------------------------ |
| `src/pages/`               | Routes (file-based). `index`, `gpts`, `blog/`, `imprint`, `privacy` |
| `src/pages/rpg-your-life/` | The RPG Your Life app subtree — uses the scoped **Dark RPG** theme  |
| `src/content/blog/`        | Blog posts (Markdown content collection)                           |
| `src/components/`          | Shared UI (`Navbar`, `Footer`, cards, badges)                      |
| `src/layouts/`             | `BaseLayout` — head/meta, nav, footer, theme switch                |
| `src/data/`                | `site.ts` (metadata) and `gpts.ts` (GPT gallery)                   |
| `src/styles/global.css`    | Design tokens for **both** brand themes                            |
| `public/assets/`           | Static images, served at `/assets/...`                             |

### Theming

Two brand palettes live as CSS-variable sets in `global.css`:

- **Ambro Ventures** (default) — applies site-wide.
- **Dark RPG** — applied only under `/rpg-your-life/*` via `data-theme="rpg"` on the
  `<html>` element (set with `<BaseLayout theme="rpg">`). It cannot leak into the rest of
  the site. Each future app can get its own theme + route subtree the same way.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # static build → dist/
npm run preview  # preview the production build
```

## Deploy (Cloudflare Pages)

1. Create a Cloudflare Pages project and connect this repo.
2. Build command `npm run build`, output directory `dist`, production branch `master`.
3. Add the custom domains `ambro.ventures` and `www.ambro.ventures`.
4. Keep the `rpg-your-life.ambro.ventures` DNS record pointing at the Expo web build (it
   is a separate deployment from this site).

Pull requests get automatic Cloudflare preview deployments. Nothing here depends on the
repository name, so the project can later be moved to a dedicated repo by re-pointing the
Pages project.

> The legal pages (`/imprint`, `/privacy`, `/rpg-your-life/{privacy,terms}`) contain
> starter copy and should be reviewed by a qualified professional before launch.
