# Dental clinic website

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Start

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run check        # lint, typecheck and production build
```

## How this project was scaffolded

```bash
npx create-next-app@16.4.6 dental-clinic --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes
cd dental-clinic
npm install zod server-only @fontsource-variable/figtree @fontsource-variable/bricolage-grotesque
```

## Folder structure

```text
src/
├── app/                  Routes only: compose features, set metadata
│   ├── page.tsx          Landing page
│   ├── services/         List and [slug] detail
│   ├── blog/             List and [slug] article
│   ├── about/
│   ├── contact/
│   ├── layout.tsx        Header, footer, skip link
│   ├── globals.css       Tailwind import and design tokens
│   ├── fonts.ts
│   ├── error.tsx, not-found.tsx
│   └── sitemap.ts, robots.ts
├── features/             One folder per business area
│   ├── home/components/
│   ├── services/         components/, data/, queries.ts, types.ts
│   ├── blog/             components/, data/, queries.ts, types.ts
│   ├── about/            components/, data/
│   └── contact/          components/, actions.ts, schema.ts, types.ts, deliver-enquiry.ts
├── components/
│   ├── ui/               Small primitives (button styles, container, form field)
│   ├── layout/           Header, navigation, footer
│   └── shared/           Sections used by several pages
├── config/               Clinic details and navigation
└── lib/                  Framework-independent helpers
```

## Rules to keep it tidy

- `app/` stays thin. Business UI and data live in `features/`.
- Move something to `components/` only when more than one area uses it.
- Server Components by default. Add `"use client"` to the smallest part that needs state or browser APIs.
- Import files directly; no `index.ts` barrel files.
- Pages read data through `queries.ts`, so a CMS can replace the local files later.
- Validate on the server in every Server Action.
- Every input has a label; errors are linked to their field.
- Add `hooks/` or `tests/` when you have something to put in them.

## Next.js 16 notes

`cacheComponents` and `partialPrefetching` are enabled (the create-next-app default).

- Cache async data with `"use cache"` and `cacheLife()`, or stream it inside `<Suspense>`.
- `params` is a promise; this project awaits it inside `<Suspense>`.
- Don't call `new Date()` or `Math.random()` while prerendering (see `copyright.tsx`).
- Because detail pages stream, an unknown slug shows the not-found page but can return HTTP 200 with `noindex`.
- Bundled docs: `node_modules/next/dist/docs/`.

## Before launch

- [ ] Replace placeholders in `src/config/site.ts`
- [ ] Have a dentist confirm services and review health articles
- [ ] Add real team details in `features/about/data/team.ts`
- [ ] Connect `features/contact/deliver-enquiry.ts` (**the form fails in production until you do**)
- [ ] Add rate limiting to the contact action
- [ ] Add a privacy notice; enquiries can contain health information
- [ ] Set `NEXT_PUBLIC_SITE_URL`
- [ ] Add photos with `next/image`
