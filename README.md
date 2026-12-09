# iliescua.github.io

Source for [iliescua.github.io](https://iliescua.github.io), the personal site of Andrew Iliescu, a senior
software engineer who works across the stack, from React interfaces down to hardware.

The site is static HTML built with [Astro](https://astro.build). React runs only where the page responds
to you: the theme switch, the contour lines behind the hero, the stack layer picker, the copy email
buttons, and the visit log in the corner. There is no analytics, no cookies, and nothing loaded from
another site. The [How this site is built](https://iliescua.github.io/colophon) page covers the details.

## Run it locally

You need Node 22.23.4 or later, the minimum Astro 7 supports. The deploy workflow uses Node 24.

```bash
npm install
npm run dev        # local site at http://localhost:4321, reloads as you edit
npm run build      # type-checks with astro check, then builds into dist/
npm run preview    # serves dist/ to check the production build
```

## Where things live

```
src/
├── pages/            each file is a URL: index.astro is /, work/nimtrace.astro is /work/nimtrace
├── layouts/          the page shell (Base) and the case study template (CaseStudy)
├── components/       .astro files render to plain HTML; .tsx files are the React parts
├── data/             site details, projects and stack layers, as typed TypeScript
├── lib/              logic with no UI: contour maths, theme, visit log, keyboard model
├── scripts/          the browser script that feeds page and section events to the visit log
└── styles/global.css theme colours and all styles
public/               copied as-is to the site root (favicon, résumé)
```

## Editing content

| To change | Edit |
| --- | --- |
| Email, GitHub, LinkedIn and résumé links | `src/data/site.ts` |
| Selected and earlier work | `src/data/work.ts` |
| The six layers in "All the way down" | `src/data/layers.ts` |
| Hero, experience, about and contact text | `src/pages/index.astro` |
| Case studies | `src/pages/work/nimtrace.astro`, `src/pages/work/groundwork.astro` |
| Résumé | add the PDF as `public/resume.pdf` |

Text in square brackets and shown in pink is a placeholder still waiting for real content.

Colours are defined once for both themes in `src/styles/global.css`, using `light-dark()`. Change a
value there and it applies everywhere that colour is used.

## Deploying

The site deploys to GitHub Pages with the workflow in `.github/workflows/deploy.yml`.

1. In the repository's Settings > Pages, set Source to GitHub Actions. This is needed once.
2. In the Actions tab, open **Deploy to GitHub Pages** and choose **Run workflow**.

The workflow builds the site with the same `npm run build`, so a type error stops the deploy before
anything is published. Deploys run only when started by hand; to deploy on every push to `main`, add a
`push` trigger to the workflow.
