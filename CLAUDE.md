# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server on localhost:3000
npm run build    # Production build (also validates types)
npm run lint     # ESLint (flat config, eslint.config.mjs)
```

No test framework is configured.

## Architecture

Next.js 16 App Router project (React 19). All source lives under `src/`.

**Routing:**
- `/` — Landing hero page (`src/app/page.tsx`)
- `/seniors` — Grid of 12 senior cards (`src/app/seniors/page.tsx` → `SeniorGrid` component)
- `/seniors/[slug]` — Password-gated personal farewell card (server component loads profile, `FarewellCardGate` client component handles unlock + flipbook UI)
- `/last-page` — Shared closing page with a group image
- `/api/verify` — POST endpoint for password verification (slug + password)
- `/api/content-images/[folder]/[...path]` — Serves images from repo-root `images/` directory (not `public/`)

**Data flow:**
- `src/lib/seniors.ts` is the central data source. It holds the 12 senior profiles (name, slug, password, avatar URL, note, photos). Passwords are stripped from the exported `seniors` array; `verifySeniorPassword()` is used only by the API route.
- Notes are loaded at build/request time from `notes/<slug>/note.txt` (with inline fallbacks).
- Photos are discovered from disk at build time by `src/lib/repoImages.ts`: first checks `images/<Name>/` (served via the content-images API route), then `public/images/<Name>/` (served as static files). Folder matching is case-insensitive. Subdirectories are walked recursively.
- `src/lib/cardCollage.ts` interleaves note paragraphs and photos into a scrapbook-style collage, chunked into spreads for the flipbook.

**Key component:**
- `src/components/FarewellCardGate.tsx` — Client component that handles password entry, then renders an open-book flipbook with animated page flips (CSS 3D transforms, 560ms flip duration). Content is split across left/right panes per spread.

**Styling:** Single `globals.css` file with CSS custom properties. Purple-pink-white theme. No CSS modules are used beyond the unused `page.module.css`. Responsive breakpoints at 640px and 960px.

**External services:** DiceBear API for cartoon avatars (SVG, allowed in `next.config.ts`). Path alias `@/*` maps to `src/*`.

## Content editing

- **Passwords:** Change in `src/lib/seniors.ts` (current pattern: `<Name>@123`)
- **Notes:** Edit `notes/<slug>/note.txt` (one file per senior)
- **Photos:** Drop images into `images/<Name>/` (preferred) or `public/images/<Name>/`. Supported: jpg, jpeg, png, webp, gif. Subdirectories are auto-walked.
- **Theme images:** `public/themes-images/` (home-bg.jpeg, password-page.jpeg, last-common-page.jpeg)
