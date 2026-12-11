# PROJECTS_SECTION.md — section 03 “Things I've built”

Visual/behaviour reference: `docs/design-reference/portfolio-v2.dc.html` — search for `<!-- PROJECTS -->` (markup), the `/* Projects: pinned cards */` and `/* Projects: carousel */` CSS blocks, `Projects section: pinned cards + carousel` (data mapping) and `startCarousel` (auto-scroll). Port values and behaviour, not the prototype's template syntax. Tokens: `DESIGN.md`. Clicking any card opens the existing project pop-up (`docs/PROJECT_POPUP.md`) using the same FLIP-from-the-clicked-element open.

The section has three parts.

## 1. Header — unchanged

Mono label `03 — Projects`, H2 “Things I've built”, “More on GitHub ↗” link on the right. Keep exactly as implemented now. The section is white with top/bottom borders; container padding is now `96px 24px 0` (the carousel supplies the bottom spacing).

## 2. Data

All cards come from the project files (`src/assets/JSONs/projects/*.json`, `_`-prefixed files ignored).

| Field | Use |
|---|---|
| `pinned` | `1`, `2` or `3` → shown as a pinned card in that order (max 3). Absent → carousel. |
| `cover` | optional card image. Fallback: first `media` item with `type: "image"`. No image → placeholder (see below). |
| `lane: "portfolio"` | new value: project appears only in this section (not on the timeline). Timeline keeps using only `projects` / `venture`. |
| `skills` | first 3 shown as green chips |
| `summary` (fallback `tagline`) | shown on pinned-card hover |

Carousel order: all non-pinned projects, newest `start` first; projects without `start` go last (in file order).

Set now: `rotatory-antenna-system` → `"pinned": 1`, `usrp-x440-tool` → `2`, `signal-processing-ui` → `3`. The six `template-N.json` placeholders were later replaced by `sumo-robot`, `connect-4-support` and `musical-model`; `mobile-connection-fgc` and `saved-by-the-bell` were added the same way (all fields `[placeholders]`). Remove `bitspace` from `bsproof.relatedProjectIds` and vice versa — they are unrelated.

**Placeholder images** (no cover/image): card image area filled with a rotating colour — `--color-tint`, `--color-accent`, `--color-tint-2` (text `--color-muted` / `--color-on-accent` / `--color-ink-2`) — with a centred mono 13px label `[Project image]` (carousel: `[Image]` + the title, 12px).

## 3. Pinned cards

- Grid `repeat(auto-fit, minmax(300px, 1fr))`, gap 20, `align-items: start`.
- Each card is one `<button>` (`aria-label="Open project: <title>"`), cream bg, 1px line border, radius 22, `overflow: hidden`, `position: relative`, column layout:
  1. **Image** 16:10, `object-fit: cover` (respect the image's `focus` → `object-position` if set).
  2. **Pin badge** top-left (`top/left: 14px`): 38px cream circle, `0 6px 16px rgba(20,32,25,.18)`, accent pushpin icon (filled, 18px) rotated **−35°**. `aria-hidden`.
  3. **Text area** (padding `22px 24px 24px`, gap 12): skill chips (mono 12, accent text on `--color-tint`, pill, padding `4px 10px`, gap 6) → title (Bricolage 700, 26px, lh 1.15).
- **The card never changes height.** Implement the text area as two layers:
  - an invisible copy of chips + title in normal flow (`visibility: hidden; aria-hidden`) that reserves the resting height;
  - the visible **panel**, `position: absolute; left: 0; right: 0; bottom: 0`, cream bg, containing chips + title + the **summary block** (summary 16px/1.6 ink-2, then “View project →” 15/600 accent, 14px above).
  - The summary block is collapsed at rest: `display: grid; grid-template-rows: 0fr; opacity: 0; margin-top: -12px` (cancels the panel gap) with an inner `min-height: 0; overflow: hidden` wrapper.
- **Hover / `:focus-visible`:**
  - Summary block → `grid-template-rows: 1fr; opacity: 1; margin-top: 0` (`.35s cubic-bezier(.2,.7,.2,1)`, opacity `.3s` with `.08s` delay) — the panel grows **upward over the image**.
  - Panel gets `box-shadow: 0 -12px 28px rgba(20,32,25,.10)`.
  - Card: `translate: 0 -4px`, `box-shadow: 0 18px 40px rgba(20,32,25,.12)`, border → accent. Image `scale(1.04)` (`.5s`).
  - Pin badge → accent bg, cream icon, `translateY(2px) scale(1.06)`; icon rotates to `0deg`. Both use a springy `cubic-bezier(.34,1.56,.64,1)`, `.35s`.
- Click → open the project pop-up from this card.
- Touch (`@media (hover: none)`): summary always expanded.

## 4. Carousel

- Full-bleed (outside the 1200px container), `margin-top: 40px`, scroller padding `10px 0 96px`. **No label or helper text above it.**
- Scroller: `overflow-x: auto`, hidden scrollbar, `role="region" aria-label="More projects, scrollable"`, edge fade `mask-image: linear-gradient(to right, transparent, #000 48px, #000 calc(100% − 48px), transparent)`. Inner row: flex, gap 14, padding `0 48px`, `align-items: center`.
- **Infinite loop:** render the item list twice; the second copy has `tabindex="-1"` and `aria-hidden="true"`.
- **Auto-scroll:** `requestAnimationFrame`, **0.45px per frame**, on `scrollLeft` (keep a float position; wrap by subtracting the width of one set = `item[n].offsetLeft − item[0].offsetLeft`). Pause while: pointer over the carousel, focus inside it, touch on it, a pop-up is open, or the section is off-screen (`IntersectionObserver`). On resume, continue from the current `scrollLeft` (the user may have scrolled manually). `prefers-reduced-motion`: no auto-scroll at all.
- **Item** (`<button>`, `aria-label="Open project: <title>"`): height 168, white, 1px line border, radius 18, `overflow: hidden`, flex row:
  - image area 224px wide, full height, cover;
  - **info panel** — width `0`, opacity 0 at rest. Inner content fixed at 300px wide (so text doesn't reflow while animating), padding `0 24px`, centred column, gap 12: title (Bricolage 700, 22px), skill chips (as above), “View project →” (14/600 accent).
- **Hover / `:focus-visible`:** info panel → `width: 300px; opacity: 1` (`width .38s cubic-bezier(.2,.7,.2,1)`, opacity `.25s` with `.14s` delay). The item grows **to the right**, pushing the following items. Border → accent, `box-shadow: 0 12px 28px rgba(20,32,25,.12)`, focus ring 2px accent offset 3px.
- Click → open the project pop-up from this item.
- Touch (`@media (hover: none)`): info panel always open.

## 5. Accessibility

- Cards and items are real `<button>`s; inner content uses `<span>`s (no headings/`<p>` inside buttons).
- All hover effects also apply on `:focus-visible`; tabbing through the carousel pauses it and scrolls the focused item into view natively.
- Reduced motion: no transitions, no auto-scroll, no pin swing (colour change only).

## 6. Suggested components

```
src/components/sections/ProjectsSection.vue
src/components/project/PinnedProjectCard.vue
src/components/project/ProjectCarousel.vue     # loop, auto-scroll, pause logic
src/components/project/ProjectCarouselItem.vue
src/components/ui/icons/PinIcon.vue
```
Reuse `useProjects()` (lookups, cover resolution) and `useDetailModal().open(id, originEl)`.
