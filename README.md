# TCEHub — Toyota Camry Elite Hub

A mobile-first Next.js App Router front-end skeleton. All content is fictional static mock data. No auth, database queries, or submission persistence are implemented. The only route handler serves static `.ics` calendar files for events.

## Setup

Requires Node.js 20.9+ and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. No environment values are needed for local browsing. Set `NEXT_PUBLIC_SITE_URL` to your deployed HTTPS origin before building for production.

## Scripts

- `npm run dev`: development server
- `npm run build`: production build
- `npm start`: production server
- `npm run lint`: ESLint, zero warnings allowed
- `npm run typecheck`: TypeScript
- `npm run format`: Prettier
- `npm run format:check`: check formatting
- `npm run smoke`: HTTP route checks against a running production server

## Architecture

- `app/(public)`: Home, shops, generations, journals, events, galleries, guides, search, FAQ, about, contact, privacy, terms; shared navbar/footer, page transitions (`template.tsx`), loading skeleton
- `app/(admin)/admin`: separate dashboard/sidebar, five content tables, settings shell
- `components/ui`: shadcn-style Radix/CVA primitives, configured through `components.json`
- `components/motion`: animation primitives built on `motion` (aurora background, scroll reveal and stagger, tilt cards, count-up, page transition)
- `components/home`: interactive home sections (parallax hero, generation explorer, drag gallery strip)
- `components`: command palette (⌘K or /), cards, filtering, pagination, drawer, lightbox, content rendering, metadata factory, tables
- `lib/generations.ts`: per-generation reference (years, engines, owner notes)
- `lib/search.ts`: client-side search index used by the palette and `/search`
- `lib/mock-data.ts`: typed content arrays (8 shops, 6 journals, 8 events, 6 galleries, 6 guides)
- `public/images/photos`: members' photos of a silver Camry XV40 (resized, metadata stripped) and a short muted video clip; alt text lives in `lib/photos.ts`
- `app/sitemap.ts`, `app/robots.ts`: public discovery; admin excluded

`SEO()` wraps Next.js server metadata; it is not a head-tag client component. Detail routes pre-render their mock slugs and call `notFound()` for unknown records. Images use `next/image`. Type is Archivo (variable width axis: condensed for headlines, normal for body) via `next/font`. The theme is light glassmorphism: a warm off-white base, translucent blurred panels (`.glass`, `.glass-strong`, `.glass-chip`), and one signal red. Lines and tints use the `ink` colour, so a `.theme-dark` wrapper turns any block into a dark island; the hero, photo band, article headers, the "Submit a shop" card and the footer use it. Design tokens live in `app/globals.css` and `tailwind.config.ts`. All animation goes through `MotionConfig reducedMotion="user"` and a CSS reduced-motion block, so it stops for visitors who ask their OS for less motion.

## Preview behavior

Directory search, category/generation/region filters, reset, and pagination work locally. Journal tag and guide generation filters work. Event tabs use a fixed demo reference date (October 13, 2026) so upcoming/past examples remain reproducible. Gallery lightboxes support keyboard controls. Admin tables support search, sort, and pagination; Add/Edit/Delete are intentionally disabled. Contact form validates using react-hook-form + zod and explicitly reports that nothing was sent or saved. Demo shop contact actions are disabled. Each event offers a downloadable calendar file. Social links await real destinations.

Admin is an unprotected, read-only shell, as requested. Do not connect privileged mutations until a future access-control phase. Robots exclusion and noindex metadata are discovery controls, not authorization.

## Supabase later

The `.env.example` includes the requested placeholders; no Supabase SDK or client is initialized. Replace mock reads through a server-only content repository and keep existing TypeScript contracts. Store rich article content as validated structured blocks or sanitized Markdown; this skeleton renders a safe subset as plain text, not raw HTML. Map integration should replace `MapPlaceholder` and consume listing coordinates. Before exposing production data, design public read access and protected admin write access; keep the service-role key server-only. Replace the wildcard Supabase image pattern with your specific storage host at integration time.

## GitHub & Vercel

```sh
git init
git add .
git commit -m "Build TCEHub front-end skeleton"
git branch -M main
git remote add origin https://github.com/YOUR_ACCOUNT/tcehub.git
git push -u origin main
```

Create a repository in your GitHub account first. Import it into Vercel, select Next.js, use `npm run build`, and set `NEXT_PUBLIC_SITE_URL` to the intended domain. No Supabase variables are needed yet. Feature branch pushes can generate Vercel previews. No deployment or external repository write was performed while preparing this deliverable.

## Route inventory

`/`, `/shops`, `/shops/[slug]`, `/journals`, `/journals/[slug]`, `/events`, `/events/[slug]`, `/galleries`, `/galleries/[slug]`, `/guides`, `/guides/[slug]`, `/generations`, `/generations/[code]`, `/search`, `/faq`, `/about`, `/contact`, `/privacy`, `/terms`, `/events/[slug]/calendar.ics`, `/admin`, `/admin/shops`, `/admin/journals`, `/admin/events`, `/admin/galleries`, `/admin/guides`, `/admin/settings`.

See `VERIFICATION.md` for checks performed and remaining limitations.
