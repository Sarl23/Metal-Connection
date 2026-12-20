# Mental Conexión

Landing page for **Ariadna Castaño Lamprea, Mgtr.** — clinical neuropsychologist and integral psychotherapist (psychonutrition, neurodevelopment).

## Stack

- [Astro 5](https://astro.build) (static output) + TypeScript
- Tailwind CSS 4
- Content Collections (Markdown) for services
- ESLint, Prettier, Husky, lint-staged, commitlint (Conventional Commits)

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + static build into dist/
npm run lint
npm run format
```

## Adding a service

Create a Markdown file in `src/content/services/`. The file name becomes the URL (`/servicios/<file-name>/`) and the service shows up on the home page automatically.

```md
---
title: Service name
order: 5 # position in the list
summary: One or two sentences shown on the home page.
audience: Who it is for
format: How it is delivered
includes:
  - First item
  - Second item
draft: false # true hides it from the site
---

Long description in Markdown.
```

## Editing content

| What                                       | Where                   |
| ------------------------------------------ | ----------------------- |
| Name, roles, social links, WhatsApp, email | `src/data/site.ts`      |
| Experience and education                   | `src/data/career.ts`    |
| Services                                   | `src/content/services/` |
| Colors and fonts                           | `src/styles/global.css` |

Setting `whatsapp` or `email` in `src/data/site.ts` adds those channels to the contact section.

## Branches and deploy

- `master`: production. Pushing to it runs `.github/workflows/deploy.yml`, which publishes to GitHub Pages (enable it in **Settings → Pages → Source: GitHub Actions**).
- `dev`: integration branch; feature PRs target `dev`.
