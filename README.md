# Sayani Ghosh — Portfolio

Portfolio website of **Sayani Ghosh**, a graphic and visual designer based in Kolkata. It shows ten projects (108 pieces): e-commerce listings, social campaigns, logos and brand identities, print, one app UI and personal illustration.

**Live site:** https://adm04.github.io/sayani-portfolio-website/

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero slideshow, intro, featured projects, services, about, brands, contact |
| `/works/` | All ten projects |
| `/works/<project>/` | Project gallery with a full-screen image viewer (arrow keys, Esc) |

The CV is downloadable from the menu and the footer.

## Built with

Next.js 16 (static export), React 19, TypeScript, CSS Modules, [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling. The Switzer typeface is self-hosted.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # lint + typecheck + build
```

`npm run build` writes the static site to `out/`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). The workflow sets `NEXT_PUBLIC_BASE_PATH=/sayani-portfolio-website` so asset links work under the repo subpath.

## Editing content

- Text, projects, clients and experience: `src/components/sites/sayani/data.ts`
- Image list per project: `src/components/sites/sayani/manifest.json`
- Images: `public/sites/sayani/work/<project>/` (full size) and `.../thumb/`
