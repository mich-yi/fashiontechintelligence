# Fashion Tech Intelligence — Next.js + Sanity

Migration of the approved `.dc.html` design into a production Next.js 15
(App Router) + TypeScript app with Sanity CMS as the content backend.

## What's here

```
app/[lang]/...          Homepage, articles, categories, archive, about, search
                         — localized under /en/... and /ko/...
app/studio/[[...tool]]  Embedded Sanity Studio
components/             SiteHeader, ArticleCard, PortableTextRenderer, etc.
lib/                    Sanity client/queries, design tokens, i18n helpers
sanity/                 Studio config + schemas (article, category, author, siteSettings)
seed/                   Extracted content from your 8 original articles + seed script
public/fonts/           Voire Display ExtraLight (the wordmark font)
```

Every visual value (oklch colors, font sizes, spacing, the 720px reading
column, the 2fr/1px/1fr homepage grid, hover fades, etc.) was copied directly
from the approved `.dc.html` files — see `lib/design.ts` for the token source.

## 1. Create a Sanity project

1. Go to sanity.io/manage and create a free account if you don't have one.
2. Create a new project (any name). Note the **Project ID** it gives you.
3. In that project, create a dataset called `production` (usually created by default).
4. Go to **API → Tokens** and create a token named e.g. "seed script" with
   **Editor** permissions. Copy it — you'll only see it once.

## 2. Environment variables

Copy `.env.local.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=<your project id>
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
SANITY_API_WRITE_TOKEN=<the Editor token from step 1.4>
```

**Security note:** only vars prefixed `NEXT_PUBLIC_` are sent to the browser
(the project ID and dataset — both safe, read-only identifiers). The write
token is never prefixed that way, so it's never bundled into client code — it
is read only by `seed/seed.mjs`, a Node script that runs on your machine /
CI, never in the browser or in a Next.js Client Component.

## 3. Install and seed

```bash
npm install
npm run seed
```

This creates the 5 categories, the author (Kim Eun-hie), site settings, and
all 8 articles with their full English + Korean bodies, pulled from your
original `.dc.html` files.

**About images:** the zip you sent only included the logo and the Voire
font — the actual article photos (`someone shopping for clothes.png`,
`headshot.jpeg`, `andar.jpg`, etc.) referenced in the HTML weren't in the
package. Drop them into `seed/images/` using the exact filenames referenced
in the original design, then re-run `npm run seed` — any image not found is
skipped with a warning so the rest of the seed still completes. You can also
just upload them directly in the Studio afterward.

## 4. Run it

```bash
npm run dev
```

- Site: http://localhost:3000 (redirects to `/en` or `/ko` based on your browser language)
- Studio: http://localhost:3000/studio (log in with your Sanity account)

## 5. Deploy

Any Next.js host works; Vercel is the simplest (same company as Next.js,
zero-config for App Router). Steps:

1. Push this repo to GitHub.
2. Import it in Vercel.
3. Add the same environment variables from `.env.local` in Vercel's project
   settings (Settings → Environment Variables). Mark `SANITY_API_WRITE_TOKEN`
   as needed only if you plan to run the seed script via a CI job — for a
   normal deploy the app itself doesn't need it at runtime, since editors
   publish through the embedded `/studio`, not through the seed script.
4. Deploy. `/studio` will be live at `yourdomain.com/studio` automatically.

## Editing content day-to-day

Go to `/studio`. To publish an article, an editor fills in:
- English title, Korean title
- Category (pick from the 5 existing ones, or add more)
- Featured image
- English body, Korean body (paste from Word/Docs — headings, bold, italic,
  and lists carry over automatically)

Everything else — slug, reading time, "In This Article" TOC, related
articles, prev/next, SEO description — is computed automatically. Pull
quotes are just the Blockquote paragraph style in the body editor.

## Notes on the migration

- **Language switcher**: EN/KO is stored per-article as parallel fields on
  one document (not two separate documents), so switching language on an
  article page keeps you on the same article, just as the original design's
  client-side toggle did — except now it's a real localized route
  (`/en/articles/x` ↔ `/ko/articles/x`) rather than hidden client state, so
  it's shareable and indexable in both languages.
- **Category pages**: added real indexable routes at `/[lang]/categories/[slug]`
  in addition to the filterable `/archive` view, since Next.js makes this
  free and it's better for SEO than the original's client-only chip filter.
- **No mobile breakpoints were added** — the original design has none, and
  per the handoff README this was flagged as an open question rather than
  a defect. Let me know if you'd like responsive breakpoints added; it's a
  small follow-up since everything already renders via components.
