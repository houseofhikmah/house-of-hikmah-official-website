# Content guide

## Add a video

Create `content/videos/<slug>/`:

- `metadata.json` (required)
- `overview.md` (required if published)
- `research.md`, `creative-notes.md`, `production.md`, `credits.json` (optional)

Put the thumbnail in `public/thumbnails/` and reference it as `/thumbnails/<file>.webp`.

Set `status` to `published` only when the YouTube ID, date, and thumbnail are verified.

## Add a Short

Create `content/shorts/<slug>/metadata.json` and optional `overview.md`. Link `relatedVideo` only to an existing video slug.

## Add a series

Add `content/series/<slug>.json`. Keep unpublished series as `draft`.

## Add a library note or Studio journal

Create a folder under `content/articles/` or `content/studio/` with `metadata.json` and `article.md`.

## Validate

```bash
npm run validate:content
npm run build
```

Do not invent missing fields. Omit optional sections instead.

Before writing public titles, overviews, articles, or production notes, follow `docs/EDITORIAL_STYLE_GUIDE.md` and `.cursor/skills/house-of-hikmah-bengali-editor/SKILL.md`. Do not paste YouTube descriptions unchanged.
