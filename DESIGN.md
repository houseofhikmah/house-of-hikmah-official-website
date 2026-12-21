# House of Hikmah design specification

## Positioning

House of Hikmah is an independent Bengali educational media studio. The site should feel cinematic, warm, intellectual, and trustworthy.

Primary line: গবেষণা। চিন্তা। সৃজনশীলতা। জ্ঞান।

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

## Typography

- Headings: Noto Serif Bengali
- Body and navigation: Noto Sans Bengali
- Latin support: Newsreader
- Arabic passages: Noto Naskh Arabic, `lang="ar"` and `dir="rtl"`
- Document language: `bn`

Body line-height is about 1.8. Headings stay compact enough for Bengali conjuncts.

## Spacing, grid, radius

- Wide wrap: 1360px
- Reading wrap: 1180px
- Reading measure: 42rem
- Section spacing: `clamp(3.5rem, 8vw, 7rem)`
- Radius: 2px / 6px. Most media stays square-cornered.

## Breakpoints

Use the existing Tailwind breakpoints. Inspect 1440, 1280, 1024, 768, 390, and 360.

## Image ratios

- Long videos and series stills: 16:9
- Shorts: 9:16
- Hero uses the published thumbnail as a framed still, because those images already contain title lettering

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

## Components

- `SiteHeader` / `SiteFooter` / `MobileNav`
- `MediaRail` / `MediaCard`
- `VideoFacade` click-to-load YouTube
- `MarkdownBody` for articles and notes
- Paper surfaces for library, studio articles, and policies

## Anti-slop

Do not add generic AI visual patterns listed in the project brief. Empty optional sections stay omitted.
