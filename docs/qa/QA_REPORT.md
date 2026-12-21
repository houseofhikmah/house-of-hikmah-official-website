# QA report

Date: 21 December 2026  
Environment: macOS, Node 26.3.0 locally, documented support Node 22+, static export served at `http://127.0.0.1:4173`

## Visual review

Three passes were performed against the static export.

### Pass 1 — Creative direction

- Tailwind utilities were not applying in the first export. The Turbopack CSS rule was corrected and the homepage was rebuilt.
- The header mark overflowed because unlayered `img { height: auto }` overrode sizing.
- The first hero overlaid a second headline on a YouTube title-card thumbnail. The hero was changed to a split composition with a framed still.

### Pass 2 — Design craft

- Display titles were shortened by removing YouTube SEO tails.
- Rail spacing was tightened.
- Research notes were reduced to published source lines.
- Explore now separates long videos and Shorts so portrait stills are not cropped into landscape cards.

### Pass 3 — Anti-slop and production polish

- No fabricated team, awards, or statistics were added.
- Draft series remain unpublished.
- Paper editorial pages keep a reading measure and source lists.
- Empty optional sections stay omitted.

## Viewports inspected

1440, 1280, 1024, 768, 390, 360.

Screenshots: `docs/qa/screenshots/`

## Automated tests

`npm run test:e2e` against the static export: 12 passed.

Covered routes, draft 404, search, series filter, video facade, related Shorts, markdown, mobile menu, keyboard carousel control, overflow, console errors, and axe on the homepage.

## Lighthouse

Homepage, static export, Playwright Chromium:

- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 2.6 s
- CLS: 0

These are local lab scores, not production Vercel measurements.

## Limitations

- Production domain is unset, so canonical URLs and the sitemap stay empty.
- YouTube playback depends on the network and was not fully verified inside the embed.
- Messages from Makkah and Salman al-Farisi remain draft.
- Some older videos have English public titles because that is how they were published.
- Creative Passport records are absent because no verified `credits.json` files were supplied.
- Skills CLI installation was not completed; official skill guidance was read directly and applied.
