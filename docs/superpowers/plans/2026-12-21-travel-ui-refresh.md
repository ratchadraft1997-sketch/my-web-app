# Travel UI Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Photo-led, readable, travel-feel restyle of every page without changing data or features.

**Architecture:** Design tokens (colors, font, utilities) in `globals.css` + `layout.tsx`; existing components/pages restyled in place. No service/type changes.

**Tech Stack:** Next.js 16 (webpack), React 19, Tailwind v4 (`@theme` in CSS), lucide-react, `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-12-21-travel-ui-refresh-design.md`

## Global Constraints
- Read `node_modules/next/dist/docs/` for `next/font` and `next/image` before using them (AGENTS.md).
- Palette: forest green primary, warm cream background, amber/gold accent.
- Font: IBM Plex Sans Thai (weights 400/500/600/700) via `next/font/google`.
- Body/secondary text ≥ 13px (`text-[13px]`/`text-sm`); captions min 12px. No `text-[9px]`/`text-[10px]`/`text-[11px]` left in `src/`.
- No changes under `src/lib/` or `src/types/`.
- Verification per task: `npm run lint`, `npm test`, `npm run build` pass; visual check at 390px width.

## Review Focus
- Place with no `cover_image`/broken image → card still shows name and layout (gradient fallback bg).
- Very long Thai place names on image overlay → `line-clamp-2`, no overflow.
- Place with no rating / no category → badges omitted cleanly.
- Image credit must still appear on detail page (licensing).
- Bottom nav + sticky navigate button must not overlap content (safe-area padding).

---

### Task 1: Design tokens, font, layout chrome
**Files:** Modify `src/app/globals.css`, `src/app/layout.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/BottomNav.tsx`
- [ ] Add `@theme` tokens: `--color-forest-*` (50–950), `--color-cream` (#FBF8F1), `--color-sand` (#F3ECDD), accent amber; `--font-sans` from font variable. Define `.no-scrollbar`.
- [ ] Load IBM Plex Sans Thai in layout; body `bg-cream`; viewport: remove `maximumScale`/`userScalable`; themeColor forest-700.
- [ ] Header: transparent/blur cream, logo + no duplicate trips link (keep a search icon link to `/places`).
- [ ] BottomNav: pill active state forest, labels 12px.
- [ ] Verify lint/test/build; commit "Add travel design tokens and font".

### Task 2: PlaceCard + category/search controls
**Files:** Modify `src/components/places/PlaceCard.tsx`, `CategoryFilter.tsx`, `PlaceSearchBar.tsx`, `VibeFilter.tsx`
- [ ] PlaceCard: image 4:3 (compact 16:10), gradient overlay, name + district on image, rating badge top-right; below: hours + fee row, ≤2 vibe chips. Remove credit strip. Keep `compact` prop.
- [ ] Filters/search: larger rounded-full chips, 14px text, forest active.
- [ ] Verify; commit "Restyle place cards and filters".

### Task 3: Home page
**Files:** Modify `src/app/page.tsx`, `src/components/safety/EmergencyContacts.tsx`
- [ ] Hero: full-bleed photo (`/places/` featured image), dark gradient, headline, search link-box to `/places`.
- [ ] Order: hero → round category icons → featured places horizontal snap scroll (w-72 cards) → curated trips (first 2 `CuratedTripCard`, via `getCuratedTrips()`) → "ข้อมูลสำคัญระหว่างทาง" (gas station link + EmergencyContacts).
- [ ] Verify; commit "Rebuild home page around photos".

### Task 4: Places list + place detail
**Files:** Modify `src/app/places/page.tsx`, `src/app/places/[slug]/page.tsx`
- [ ] List: restyled header, 2-col grid on sm+.
- [ ] Detail: full-bleed hero with back button + favorite, title over image; image credit caption under hero; sticky bottom "นำทาง" button above BottomNav linking to Google Maps directions.
- [ ] Verify; commit "Restyle places list and detail".

### Task 5: Trips
**Files:** Modify `src/app/trips/page.tsx`, `src/app/trips/[id]/page.tsx`, `src/components/trips/CuratedTripCard.tsx`, `src/components/trips/TripTimeline.tsx`
- [ ] Trip card: tall photo card, duration/budget chips, stop count.
- [ ] Timeline: numbered vertical line with stop thumbnail (place cover image when resolvable via existing data on item) + navigate link.
- [ ] Verify; grep for leftover tiny text sizes; commit "Restyle trips".
