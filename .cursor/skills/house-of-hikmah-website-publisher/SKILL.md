---
name: house-of-hikmah-website-publisher
description: Publish or update a House of Hikmah episode on the static website from a Remotion production folder. Use when adding a video, Short, metadata, research notes, or approved stills. Never fabricate missing production evidence.
---

# House of Hikmah website publisher

This skill is portable. Point it at a local checkout of the website repository.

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
6. Create or update `content/videos/<slug>/metadata.json`.
7. Create or update Markdown files that have real content.
8. Copy approved optimized images into `public/thumbnails/` or `public/production/`.
9. Associate related Shorts only when those Shorts exist.
10. Run `npm run validate:content`.
11. Run `npm run build`.
12. Summarize created and updated files.
13. Prepare a Git commit only when asked.
14. Push only when explicitly authorized.

## Idempotence

Use the existing slug. Updating an episode must not create a second folder.

## Missing information

If a YouTube ID, date, thumbnail, source, or human contribution is missing, report it as missing. Do not invent it.

## Never publish

- Private notes
- API keys
- Personal details
- Unapproved assets
- Unpublished source materials
