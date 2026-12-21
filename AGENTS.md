# House of Hikmah website — agent notes

This is a static Next.js App Router site. Keep it static.

## Hard constraints

- `output: "export"`
- No database, auth, API routes, Server Actions, CMS, or runtime content fetching
- Content comes from `content/` JSON and Markdown
- Do not invent team members, YouTube IDs, dates, scholarly claims, audience numbers, or production evidence
- Drafts stay unpublished unless `HOH_INCLUDE_DRAFTS=1` is set for local preview

## Where things live

- Pages: `app/`
- UI: `components/`
- Content loading and validation: `lib/content/`, `lib/validation/`
- Public copy is Bengali. Technical docs may stay in English.

## Design

Follow `DESIGN.md` and `.cursor/skills/house-of-hikmah-design/SKILL.md`.
Do not restyle the site while adding a video or article.

## Editorial language

Public-facing copy must follow `docs/EDITORIAL_STYLE_GUIDE.md` and `.cursor/skills/house-of-hikmah-bengali-editor/SKILL.md`.

Write for ordinary Bengali-speaking visitors. Keep production transparency available, but present it as a creative journey rather than an audit report.

## Publishing a video

Use `.cursor/skills/house-of-hikmah-website-publisher/SKILL.md`.
Run the Bengali editor skill before preparing new public-facing content.
Never fabricate missing production records. Report them as missing.

## Checks

```bash
npm run check
npm run test:e2e
```

`npm run build` must produce `out/`.
