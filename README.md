# House of Hikmah — Official Website

Static official website for House of Hikmah, an independent Bengali Islamic educational media initiative.

The site is generated from local JSON and Markdown. It does not use a database, authentication, or a runtime backend.

## Requirements

- Node.js 22 or later (`.nvmrc` pins 22)
- npm

## Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run validate:content
npm run build
npm run preview
npm run test:e2e
npm run check
```

`npm run build` validates content, then writes a complete static export to `out/`.

`npm run preview` serves that export. Test the production site from `out/`, not only from `next dev`.

## Content

Published content lives in `content/`. Drafts are excluded from the production build.

See `docs/CONTENT_GUIDE.md`, `docs/CONTENT_IMPORT_CHECKLIST.md`, and `docs/EDITORIAL_STYLE_GUIDE.md`.

## Deployment

The owner connects this GitHub repository to Vercel. See `docs/DEPLOYMENT.md`.

No environment variables are required.

## Design

Visual rules live in `DESIGN.md` and `.cursor/skills/house-of-hikmah-design/SKILL.md`.

## Skills

Official guidance was read from:

- Anthropic `frontend-design` (`https://github.com/anthropics/skills`)
- Vercel `react-best-practices` and `web-design-guidelines` (`https://github.com/vercel-labs/agent-skills`)
- Impeccable (`https://github.com/pbakaus/impeccable`)

The `npx skills add` install was not completed in this environment. The official guidance was applied directly, and no unreviewed executable hooks were enabled.

