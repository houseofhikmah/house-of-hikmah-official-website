# Deployment

## Import the GitHub repository

1. Open [https://vercel.com/new](https://vercel.com/new)
2. Import the House of Hikmah website repository
3. Framework preset: Next.js
4. Production branch: `main`

## Build settings

- Install command: `npm install`
- Build command: `npm run build`
- Output: Next.js static export to `out/`
- Node.js: 22.x
- Environment variables: none required

`next.config.ts` already sets `output: "export"`. No extra static-export plugin is needed.

## Custom domain

After the domain is known:

1. Add it in the Vercel project
2. Set `productionDomain` in `content/site.json` to the full `https://` origin
3. Rebuild so canonical URLs and the sitemap use the real domain

Until then, canonical URLs stay unset.

## Verify a deployment

- `/` loads
- A watch page such as `/watch/allahs-blessing-iron/` loads
- Draft series URLs return 404
- `/sitemap.xml` is empty or domain-correct, never a guessed host

## Rollback

In the Vercel project, open Deployments and promote the last known good production deployment.

## Hosting limits

This site is static. It does not need a database, serverless functions, or paid storage. Do not change billing plans from this repository.
