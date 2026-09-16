# Ahmed Yousef Flutter Portfolio — Phase 1

## Goal
Build a polished, responsive developer portfolio at `/` with animated sections and dedicated project pages at `/projects/:slug`. All visible portfolio content will come from centralized typed data so Phase 2 can replace static reads with Lovable Cloud queries without redesigning the pages.

## Experience and visual direction
- Use the requested near-black canvas, restrained blue-to-purple accents, Inter typography, translucent sticky navigation, subtle mesh/particle movement, and crisp glass surfaces.
- Preserve the reference’s editorial rhythm: bold introduction, generous section spacing, media-led project cards, numbered project-story sections, and strong previous/next navigation—without copying its text or assets.
- Use purposeful motion for section reveals, staggered grids, card lift/glow, image zoom, the rotating role line, mobile drawer, and page transitions; honor reduced-motion preferences.
- Support mobile, tablet, and desktop layouts, keyboard focus, semantic headings, accessible labels, and Arabic-ready `dir`/language state. Phase 1 displays English content while the EN/AR control visibly marks Arabic as prepared.

## Content architecture
- Create `src/data/portfolio.ts` with exported TypeScript types and all supplied personal details, socials, skill groups, eight projects, statistics, languages, timeline entries, navigation labels, and footer/contact copy.
- Extend the project type with the detail-page fields required by the brief: problem, solution, and labeled screenshots, while retaining every requested base field.
- Add static-data hooks for profile, projects, and skills. Components consume hooks/data only; portfolio copy is not embedded inside page components.
- Add a placeholder `submitContact()` service that validates the local form boundary, resolves without persistence, and is clearly marked for Phase 2 replacement.

## Pages and components
- Build a shared site shell with sticky navigation, desktop links, mobile drawer, language control, CV action, social links, footer, smooth section navigation, and global toast host.
- Build `/` as the single scrolling portfolio requested: Hero, About, Skills, filterable Featured Projects, Experience timeline, and Contact.
- Build `/projects/$slug` with back navigation, title/tagline, cover, source/demo actions, numbered Overview/Problem/Solution/Features/Screenshots/Video sections, and previous/next projects.
- Add a graceful project-not-found state and unique metadata for the home and project routes.
- Use the existing TanStack Router because it is fixed by this project, while preserving the exact public URL behavior requested.

## Images and placeholders
- Create the requested public image directory structure for profile, about, every project cover, and sample labeled screenshot paths.
- Use an image wrapper that displays a designed fallback and `IMAGE PLACEHOLDER` marker when an asset is missing, rather than exposing broken-image icons.
- Log one concise development-only checklist of expected upload paths.
- Keep `/cv.pdf` as the expected download path; the interface will fail gracefully until the real file is added.

## Phase 2 preparation
- Add a commented `src/lib/supabase.ts` scaffold with no active import, key, or connection.
- Add `src/types/database.ts` describing the planned table rows and documenting the supplied future schema.
- Keep reads behind hooks and contact submission behind a service boundary so future database queries replace implementations rather than page markup.
- No backend or database will be enabled in Phase 1.

## Technical implementation
- Add Motion for React and `react-icons`; use Lucide for interface controls and branded icon components for technologies/social networks.
- Expand semantic design tokens and reusable button variants in the global design system; avoid hardcoded visual colors in page markup.
- Split the portfolio into focused reusable components such as section heading, motion reveal, image placeholder, tech icon, project card, navigation, and footer.
- Keep all routes compatible with server rendering and use client-only state only for filters, menu, typewriter text, and form feedback.

## Verification
- Confirm the generated route tree includes `/` and `/projects/$slug` and that every internal link resolves.
- Verify filtering, mobile menu, anchor navigation, project prev/next links, contact success toast, video embed, missing-image fallbacks, and unknown-project behavior.
- Inspect the home and project pages at desktop and mobile widths for overflow, overlap, image framing, readable contrast, and motion behavior.
- Check current build diagnostics and browser console before completion.

## Assumptions
- Supplied copy is authoritative; concise project-specific problem/solution/features will be written from each repository description where details were not supplied.
- Placeholder timeline company details remain clearly editable as requested.
- Footer year uses 2025 exactly as specified.
- Arabic translations and persistent contact delivery are intentionally deferred to later phases.
