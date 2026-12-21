# Travel UI refresh — short design

**Intent:** Make the Nakhon Nayok trip web app look beautiful and travel-oriented. Primary use: planning *before* the trip (browsing at home on a phone) → lead with imagery and inspiration.

**Goals:** photo-led visuals, readable type, a clear home flow (inspire → browse → plan → practical info).
**Non-goals:** no new features, no data/service changes, no backend changes.
**Anti-goals:** losing existing info (emergency contacts, gas stations, image credits, fees/hours); breaking mobile layout.

## Approaches
1. **Restyle in place (picked):** new design tokens + font in globals/layout, rework existing components/pages. Cheapest, keeps all data flows.
2. Add a UI library (shadcn etc.) — rejected: heavy, not needed for a visual refresh.
3. Full page rewrite — rejected: risks data/logic regressions.

## Decisions
- Palette: deep forest green primary, warm cream background, amber/gold accent.
- Font: Thai font via `next/font/google` (IBM Plex Sans Thai); body text ≥13–14px.
- Home: full-width photo hero with search, round category icons, horizontal large featured cards, curated trips, then a "ข้อมูลสำคัญระหว่างทาง" block (gas stations + emergency contacts).
- Place card: image-dominant, name over gradient; district / rating / hours below; image credit moved to detail page.
- Place detail: full-bleed hero, sticky "นำทาง" button.
- Trips: timeline with stop thumbnails.
- Fixes: define `no-scrollbar`, re-enable zoom, remove duplicate header link.

## Left to builder
Exact spacing, shades, icon choices.
