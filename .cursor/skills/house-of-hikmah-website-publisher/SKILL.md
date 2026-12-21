---
name: house-of-hikmah-website-publisher
description: Publish or update a House of Hikmah episode on the static website from a Remotion production folder. Use when adding a video, Short, metadata, research notes, or approved stills. Follow the Bengali editor skill before writing public copy. Never fabricate missing production evidence.
---

# House of Hikmah website publisher

This skill is portable. Point it at a local checkout of the website repository.

Before writing any public-facing title, overview, article, or production note, follow `.cursor/skills/house-of-hikmah-bengali-editor/SKILL.md` and `docs/EDITORIAL_STYLE_GUIDE.md`.

## Inputs

- Remotion production folder
- Website checkout path
- Optional `templates/CREATIVE_LOG.md`

## Steps

1. Inspect the production project for research, scripts, stills, and review notes.
2. Identify approved public facts only.
3. Read the approved script and human contribution records if they exist.
4. Extract references that are actually present.
5. Identify approved visual assets.
6. Run the Bengali editor skill on every public-facing sentence.
7. Create or update `content/videos/<slug>/metadata.json`. Keep the original YouTube title. Add `websiteTitle` only when a clearer display title is needed and does not misrepresent the video.
8. Set `language` to `en` for English-language videos and Shorts. Write a Bengali introduction for Bengali-speaking visitors.
9. Create or update Markdown files that have real content. Do not paste the YouTube description unchanged.
10. Copy approved optimized images into `public/thumbnails/` or `public/production/`.
11. Associate related Shorts only when those Shorts exist.
12. Run `npm run validate:content`.
13. Run `npm run build`.
14. Summarize created and updated files.
15. Prepare a Git commit only when asked.
16. Push only when explicitly authorized.

## Idempotence

Use the existing slug. Updating an episode must not create a second folder. Do not regenerate editorial overviews from raw YouTube descriptions if a reviewed overview already exists.

## Missing information

If a YouTube ID, date, thumbnail, source, or human contribution is missing, report it as missing. Do not invent it.

## Never publish

- Private notes
- API keys
- Personal details
- Unapproved assets
- Unpublished source materials
- Unreviewed AI-translated Bengali
