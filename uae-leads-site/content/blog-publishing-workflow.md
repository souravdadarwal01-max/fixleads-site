# FixLeads Studio blog publishing workflow

## Correct application directory

Repository: `souravdadarwal01-max/fixleads-site`. The live Next.js application and blog source are in `uae-leads-site/`.

- Vercel project: `fixleads-site`
- Git production branch: `main`
- Application root: `uae-leads-site`
- Blog routes: `uae-leads-site/app/blog/<slug>/page.js`
- Blog index: `uae-leads-site/app/blog/page.js`
- Sitemap: `uae-leads-site/app/sitemap.js`
- Public images: `uae-leads-site/public/`

Do not search for blog source files at repository-root `app/blog`; that is not the active blog source. Keep Vercel's Root Directory set to `uae-leads-site` so these routes and assets are included in deployments. Confirm the setting in Project Settings before changing it.

## Reusable thumbnail generation

Thumbnails are local, version-controlled SVG files with a 1200×630 canvas. They avoid fragile third-party image URLs and can be generated reproducibly without external services or API keys.

From `uae-leads-site/` run:

```bash
npm run thumbnail:ac-amc
npm run thumbnail:cleaning
```

To add a new visual, add a reviewed preset to `scripts/generate-blog-thumbnail.mjs`, generate the asset, inspect it at desktop and mobile card sizes, and commit both the preset and generated SVG. Do not use external stock-photo URLs as permanent article thumbnails.

## Before committing a blog

1. Inspect the article inventory and confirm the slug and search intent are distinct.
2. Create or update the article route, metadata, canonical, Article schema and internal links.
3. Generate a topic-specific thumbnail and reference the same local asset in the article hero, Open Graph and Twitter metadata.
4. Add the post to `app/blog/page.js` and its canonical URL to `app/sitemap.js`.
5. Run the matching `npm run check:blog:<preset>` command.
6. Run `npm run build` from this directory.
7. Review the diff, commit only intended files, then verify the Vercel deployment and live URL.
8. Check the live sitemap and robots directives. Use Search Console URL Inspection for indexing status; sitemap inclusion is not proof of indexing.

## Guardrails

- Keep all existing public URLs stable.
- Do not invent reviews, credentials, prices, service areas, response times or ranking guarantees.
- Do not represent illustrative SVG artwork as a real customer project or completed cleaning/maintenance job.
- Do not claim a page is indexed unless Search Console confirms it.
