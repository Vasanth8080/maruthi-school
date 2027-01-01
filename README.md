# Maruthi Matriculation Higher Secondary School

Standalone website for **Maruthi Matriculation Higher Secondary School**, Manivizhundhan South, Attur, Salem, Tamil Nadu 636121 — part of [Maruthi Institutions](https://maruthiinstitutions.org).

## Stack

- **Astro 7** (static output, directory format, trailing slashes)
- **TypeScript** (`astro/tsconfigs/strict`)
- **Plain CSS** with design tokens (`src/styles/global.css`) and local `@fontsource-variable/inter` + `@fontsource-variable/source-serif-4`

## Commands

```bash
npm install
npm run dev      # local development server
npm run check    # astro check + TypeScript typecheck
npm run build    # production build + responsive image generation
npm run preview  # preview dist/
```

## Staged central Content Desk reader

The school still builds from its existing approved bundle unless the server runtime
`MARUTHI_CONTENT_API_URL` is configured. Configure it only on the separate preview
environment after the central Worker is prepared (an HTTPS origin, not an endpoint,
with no credentials or path). No GitHub commit or rebuild is needed for an
approved publication, edit or withdrawal. The public website never uses a CMS
credential. The Worker must expose the approved public endpoints at `/api/v1/articles`,
`/api/v1/leadership`, `/api/v1/notices` and `/api/v1/media/{assetId}`.

The homepage, About, Activities & Sports, news, notices and dynamic content
sitemap use on-demand rendering (no ISR); all other current pages stay static.
The reader scopes each list to School, checks the institution on details,
validates approved status, media origin and safe URLs, and does not merge
the static fallback when the central API is configured. Successful empty lists and
withdrawn/unknown 404s remain empty/missing (no stale copy). An outage keeps the
unrelated homepage/about/activity content available, omits the editorial modules,
and returns a 503 on dedicated editorial pages and the content sitemap. No
client-side hydration is needed to read content. News and notice detail URLs and
the sitemap use the existing school canonical domain.

Before switching on the API, backfill and reconcile the current approved school
principal and its portrait/message, including the existing About page's separate
historical Principal's Desk copy; the connected About page will show only the
current approved principal's message and identity. Verify the approved principal
message with the office. Never import private evidence or unpublished records.
No production environment, DNS, live site or storage change is included here.

For local tests only, `http://127.0.0.1` / `localhost` HTTP fixture origins are
allowed in development. Production runtime accepts HTTPS origins only.

### Cloudflare preview only

The separate Astro/Workers configuration keeps the existing Vercel build and
production domain unchanged. The server reads the staging CMS directly via the
HTTPS origin in `wrangler.preview.jsonc` (no credentials, no `/api/v1` suffix).
The Cloudflare build uses a preview-only service binding to the staging
Worker and permits only the School-scoped published read API paths; the normal
Vercel reader still uses ordinary HTTPS fetch.
The seven editorial routes remain SSR; non-editorial pages remain prerendered.

This preview is not a production cutover. The Workers entrypoint sets
`X-Robots-Tag: noindex, nofollow, noarchive` on every response, serves a
disallow-all robots file, and preserves the existing legacy redirects on the
preview origin. The unchanged public-site canonical domain remains in HTML.

```bash
npm ci
npm run build:cloudflare-preview
npm run deploy:cloudflare-preview
node scripts/check-cloudflare-preview.mjs
```

Deploy only to the designated Maruthi staging Cloudflare account and
`maruthi-school-preview` Worker. No DNS/routes or production deployment are
performed by these commands.
