# Remotion integration

The website publisher skill can live in this repository and be copied into a Remotion project.

## Local checkout

Keep a local clone of this website, for example:

```text
/Users/ahsanaasim/Documents/HoH/official-website
```

In the Remotion project, set a local path to that checkout. Do not require an API.

## What the Remotion project may update

- `content/videos/<slug>/`
- `content/shorts/<slug>/`
- `public/thumbnails/`
- `public/production/` for approved stills only

## Workflow

1. Read the Remotion production folder
2. Collect only approved public facts
3. Create or update the matching slug; do not create duplicates
4. Run `npm run validate:content` and `npm run build` in the website checkout
5. Commit only when asked
6. Push only when explicitly authorized

If a field is missing, report it as missing. Do not invent it.
