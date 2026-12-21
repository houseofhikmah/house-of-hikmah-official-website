# QA report

Date: 21 December 2026  
Environment: macOS, Node 26.3.0 locally, documented support Node 22+, static export served at `http://127.0.0.1:4173`

## Independent visual review

This pass treated the previous implementation as found work. Desktop and mobile pages were opened in a real browser, then recaptured after refinement.

Baseline screenshots: `docs/qa/review-initial/`  
Final screenshots: `docs/qa/review-final/`

### Findings before refinement

**P0**
- Letterboxed Shorts thumbnails were used as landscape series artwork, so `সংক্ষিপ্ত শিক্ষা` showed a vertical poster floating in a wide YouTube frame.
- Sparse homepage rails left one or two cards in a wide empty field, which read as unfinished.

**P1**
- The homepage hero was a marketing split with unused dark space, and the featured film repeated immediately in the latest rail.
- The header used glass blur, a muddy full lockup, and tracked all-caps English.
- Watch playback used an oversized player that pushed the episode title below the fold.
- Media cards depended on title-card stills, so titles repeated under already-lettered artwork. Shorts source frames remain weak because the published YouTube thumbnails are letterboxed or typographic.
- Explore filters read as a generic dashboard toolbar.
- Search for `রজব` returned most of the catalog, including unrelated films.
- Studio used an even two-column card pair.
- A single-episode series still rendered as one small card in a wide empty rail.
- The Shorts-only series page led with an empty long-video section.

**P2**
- No current-page state in navigation.
- Footer and paper pages were serviceable but generic.
- Research lists still show full source URLs from the published records.
- Blockquotes used a 2px side stripe.

**P3**
- Duration chips and hover scale were acceptable streaming conventions, not identity.

### What changed

- Cropped the brand symbol and set a solid header with current-page indication.
- Led the mobile hero with the featured still, and used the 1280px published thumbnail.
- Removed the featured film from সর্বশেষ প্রকাশনা.
- Converted short collections to static rows.
- Rendered a one-episode series as an editorial feature using the published still, title, subtitle, and overview.
- Cropped Shorts and letterboxed series art to the center 9:16 poster.
- Placed letterboxed series artwork beside the series title so the name stays visible on small screens.
- Led the Shorts-only series with published Shorts.
- Tightened the watch player so title and metadata remain in the first viewport.
- Gave studio an asymmetric editorial pair.
- Removed glass, glow, and the blockquote side stripe.
- Tightened search so a query such as `রজব` returns the matching published titles.

### Remaining limits

- Many Shorts thumbnails are published YouTube frames with small type on black. The site crops them honestly and does not invent replacement artwork.
- The homepage hero remains a split composition because the published stills already contain title lettering.
- Some older films still carry English public titles because that is how they were published.
- Source lists remain the published URLs. No new scholarly claims were added.
- Production domain is unset, so canonical URLs and the sitemap stay empty.

## Viewports inspected

1440, 1280, 1024, 768, 390, 360.

Screenshots: `docs/qa/screenshots/`, `docs/qa/review-initial/`, `docs/qa/review-final/`

## Automated tests

`npm run check` passed: content validation, lint, typecheck, and static export.

`npm run test:e2e` against the static export: 12 passed.

Covered routes, draft 404, search, series filter, video facade, related Shorts, markdown, mobile menu, keyboard carousel control, overflow, console errors, and axe on the homepage.

`npm run build` produced `out/`.

## Lighthouse

Homepage, static export, Playwright Chromium, from the first delivery (`docs/qa/lighthouse-home.json`):

- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 2.6 s
- CLS: 0

These are local lab scores from that earlier run. They were not re-measured in this visual pass.

## Limitations

- Production domain is unset, so canonical URLs and the sitemap stay empty.
- YouTube playback depends on the network and was not fully verified inside the embed.
- Messages from Makkah and Salman al-Farisi remain draft.
- Some older videos have English public titles because that is how they were published.
- Creative Passport records are absent because no verified `credits.json` files were supplied.
- Skills CLI installation was not completed; official skill guidance was read directly and applied.
