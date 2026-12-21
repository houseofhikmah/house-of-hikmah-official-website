# House of Hikmah design specification

## Positioning

House of Hikmah is an independent Bengali educational media studio. The site should feel cinematic, warm, intellectual, and trustworthy.

Primary line: জানার আনন্দে, হিকমাহর সন্ধানে।

## Color tokens

Brand:

- Cream `#FFF3DC`
- Sand `#E8C79A`
- Peach `#F3B98B`
- Gold `#F2B34D`
- Amber `#DC9143`
- Terracotta `#C47650`

Semantic:

- Primary background `#16110C`
- Secondary background `#221A14`
- Editorial background `#FFF3DC`
- Primary text `#F7EAD4`
- Secondary text `#D8C3A4`
- Muted text `#B39A7C`
- Text on paper `#2A1C12`
- Accent `#F2B34D`
- Interactive `#E8C79A`
- Border `rgba(232, 199, 154, 0.18)`
- Focus `#F2B34D`

Gold and terracotta are accents, not decoration on every element.

The header uses a solid ink surface. Do not add glass blur, glow orbs, or decorative gradients.

## Typography

- Headings: Noto Serif Bengali
- Body and navigation: Noto Sans Bengali
- Latin support: Newsreader
- Arabic passages: Noto Naskh Arabic, `lang="ar"` and `dir="rtl"`
- Document language: `bn`

Body line-height is about 1.8. Headings stay compact enough for Bengali conjuncts.

The header lockup uses the cropped arch-and-book symbol plus the Bengali name. The English name stays in sentence case.

## Spacing, grid, radius

- Wide wrap: 1360px
- Reading wrap: 1180px
- Reading measure: 42rem
- Section spacing: `clamp(3.25rem, 7vw, 6.25rem)`
- Radius: 2px / 6px. Most media stays square-cornered.

## Breakpoints

Use the existing Tailwind breakpoints. Inspect 1440, 1280, 1024, 768, 390, and 360.

On small screens the featured still leads, then the episode title and watch actions.

## Image ratios

- Long videos and series stills: 16:9
- Shorts: 9:16, cropped from the published 16:9 YouTube frame toward the center poster
- Letterboxed Shorts artwork used as series art is shown as a portrait still
- Hero uses the published 1280px thumbnail as a framed still, because those images already contain title lettering
- Do not overlay a second headline on title-card thumbnails

## Iconography

Use icons only for search, menu, and carousel controls.

## Motion

- Card image scale on hover/focus
- Carousel movement from controls, drag, or keyboard
- Respect `prefers-reduced-motion`
- No autoplay, parallax, or custom cursors

## Accessibility

Target WCAG 2.2 AA:

- Visible focus
- Skip link
- Semantic headings
- Contrast on dark and paper surfaces
- Keyboard-operable navigation, search, and rails
- Current page indicated in the main navigation

## Components

- `SiteHeader` / `SiteFooter` / `MobileNav`
- `MediaRail` / `MediaCard` / `MediaStill`
- `VideoFacade` click-to-load YouTube
- Watch details: synopsis, source chips, study sections
- `MarkdownBody` for articles and notes
- Paper surfaces for library, studio articles, and policies

Short collections of three or fewer landscape titles, or four or fewer Shorts, render as a static row. Carousel controls appear only when the rail can actually move.

A series with one published long video renders as an editorial feature: still, title, published subtitle, and the first overview line.

The featured homepage film is not repeated as the first card of নতুন যা এসেছে.

On a series page whose artwork is a letterboxed Shorts frame, the portrait still sits beside the title so the series name remains visible.

## Anti-slop

Do not add generic AI visual patterns listed in the project brief. Empty optional sections stay omitted.

Avoid glass headers, tracked all-caps English labels, decorative side stripes, and sparse carousel rails that leave a single card in a wide empty field.
