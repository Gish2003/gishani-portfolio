# Portfolio of Gishani Nethmini Kirillawala

Static portfolio built with [Astro](https://astro.build) and plain CSS. It ships no client-side JavaScript and needs no backend.

Live at <https://gish2003.github.io/gishani-portfolio/>.

## Run it locally

Needs Node.js 22.12 or newer.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # type check, content check, build into dist/
npm test           # browser tests against dist/ (run build first)
```

The first time you test, run `npx playwright install chromium`.

## Update the content

| To change | Edit |
| --- | --- |
| Name, headline, intro, availability, links, skills, about | `src/data/site.ts` |
| A project | its file in `src/content/projects/` |
| Colours, type, spacing, glass | `src/styles/tokens.css` (`npm test` checks text contrast) |
| Social preview image | `public/og.png` (1200 × 630) |

A new `.md` file in `src/content/projects/` adds a card and a case-study page. The build fails if a required field is missing.

### Add the CV

1. Export a copy of your CV **without your phone number**. Anything in `public/` can be downloaded by anyone.
2. Save it as `public/Gishani_Kirillawala_CV.pdf`.
3. In `src/data/site.ts`, set `cvFile: 'Gishani_Kirillawala_CV.pdf'`.

The CV buttons then appear. The build fails if the file is missing.

### Add project screenshots

Put images in `src/assets/<project>/` and list them under `screenshots:` in the project file (see `pharmalens.md`). The first one also becomes the card image. Images are resized and compressed at build time. Check that they contain no real personal data.

## Deploy

Pushing to `main` builds, tests and publishes the site through `.github/workflows/deploy.yml`.

One-time setup: in the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.

The two certificate PDFs in `public/` were in this repository before the portfolio; they stay there so their links keep working.
