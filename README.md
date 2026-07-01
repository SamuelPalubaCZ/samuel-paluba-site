# Samuel Paluba Site

Personal blog and portfolio for Samuel Paluba, built with Astro, EmDash, and Cloudflare Workers.

## What is included

- Astro site using server output and the Cloudflare adapter
- EmDash CMS with editable pages, posts, projects, menus, and settings
- Blog routes at `/blog` and `/blog/:slug`
- Portfolio routes at `/work` and `/work/:slug`
- AI-readable routes at `/llms.txt` and `/ai-profile.json`
- RSS feed at `/rss.xml`
- Sitemap at `/sitemap.xml`
- Cloudflare bindings for D1, R2, Images, assets, sessions, and the EmDash worker loader

## Local development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run typecheck
npm run build
npx wrangler deploy --dry-run
```

## Deployment

Authenticate Wrangler, then deploy:

```bash
npx wrangler login
npm run deploy
```

The Cloudflare deployment uses `wrangler.jsonc` with:

- Worker: `samuel-paluba-site`
- D1 binding: `DB`
- R2 binding: `MEDIA`

After the first deployment, open `/_emdash/admin` to complete EmDash setup and manage content.
