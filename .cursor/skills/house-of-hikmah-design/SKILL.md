---
name: house-of-hikmah-design
description: Apply the House of Hikmah cinematic editorial design system, Bengali typography, color tokens, and anti-slop rules. Use when changing UI, layout, components, or visual presentation of the official website.
---

# House of Hikmah design

Read `DESIGN.md` before changing UI.

## Brand

Independent Bengali educational media initiative. The site is a digital home for published films, short lessons, and reading notes. Public copy follows `docs/EDITORIAL_STYLE_GUIDE.md`.

## Visual identity

- Dark earth surfaces for discovery
- Cream paper surfaces for reading
- Gold only for primary actions and focus
- Framed YouTube stills; do not overlay a second headline on title-card thumbnails

## Bengali typography

- `lang="bn"` on the document
- Noto Serif Bengali for headings
- Noto Sans Bengali for body and navigation
- Arabic quotations use Noto Naskh Arabic with `lang="ar"` and `dir="rtl"`

## Components

- Header, footer, media rail, media card, video facade, markdown body
- Client components only for search, menu, carousel, gallery, and click-to-load video

## Layout

- Homepage: featured still + discovery rails + one editorial paper section + studio notes
- Watch page: full-width player, episode details, sources, scripture references, related work
- Library and policies: paper reading layout

## Responsive

Inspect 1440, 1280, 1024, 768, 390, and 360. Mobile navigation must remain usable.

## Accessibility

Skip link, visible focus, keyboard rails, labelled controls, reduced motion.

## Anti-slop

No purple gradients, glow orbs, glass dashboards, fake stats, or invented credits.

## Image treatment

Keep published thumbnails intact. Crop only with `object-fit: cover` inside the established ratios.

## Motion

Subtle hover scale and carousel movement only.

## Review procedure

1. Build the static export
2. Inspect the rendered pages in a browser
3. Check empty and missing optional content
4. Confirm no draft content appears
