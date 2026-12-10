# ACHIEVEMENTS_SECTION.md — section 04 “Awards & hackathons”

Visual/behaviour reference: `docs/design-reference/portfolio-v2.dc.html` — search `<!-- ACHIEVEMENTS -->` (markup), `/* Achievements:` (CSS), `Achievements (mirrors achievements.json)` (data mapping), `showTip` / `hideTip` / `onAnyScroll` (pop-over logic) and `<!-- Achievements pop-over -->` (pop-over markup). Port values and behaviour, not the prototype's template syntax. Tokens: `DESIGN.md`.

The section keeps its current look: full-bleed **green band**, slightly shorter than other sections (padding `96px 24px`).

## 1. Data — `src/assets/JSONs/achievements.json` (one file)

```
awards[]    → the 3 cards at the top (keep exactly 3; order in file = order on page)
  id, event, date ("YYYY"|"YYYY-MM"), result ("Winner"…), description,
  image?, imageAlt?, focus? (object-position), projectId?, url?
contests[]  → chips in the “Also competed in” row
  id, name, type, location?, editions ["YYYY"…], results? {"YYYY": "Winner"},
  description?, url?, image?, imageAlt?, focus?
programs[]  → chips in the “Took part in” row
  id, name, type, location?, start?, end?, description?, url?, image?, imageAlt?, focus?
```

- Any field may be missing/null/empty → its UI part is simply not rendered.
- **Sorting (rows):** newest first. Contest key = latest edition; program key = `end` or `start`. Undated entries last.
- **Years label on chips:** unique years ascending → one year `’19`; consecutive `’22–’26`; otherwise `’22 · ’24 · ’26`. Programs use `[start, end]`.
- Image paths: same convention as projects — put files in `public/achievements/` and reference `/achievements/<file>`. Report any path that doesn't resolve; don't invent files. Replace the placeholder `/achievements/ifest-2025.jpg` only if Jan provides the photo.
- Placeholders in `[brackets]` are intentional — render them as-is.

## 2. Header

- Label `04 — Achievements` (mono 13, cream at .85), H2 “Awards & hackathons”.
- Right-aligned one-liner (15px, .85 opacity, max 360px): **“Not every lesson is on the map.”**

## 3. Award cards (gold = won)

- Grid `repeat(auto-fit, minmax(260px, 1fr))`, gap 16. Each grid cell is a `position: relative` **slot**:
  - an invisible **ghost** copy of the text (kicker, title with `padding-right: 48px`, description; `visibility: hidden; aria-hidden`) that sets the slot's resting height (grid stretch keeps all three equal);
  - the visible **card**: `position: absolute; top/left/right: 0; height: 100%`, flex column, cream, radius 22, `border: 1.5px solid transparent`, `overflow: hidden; isolation: isolate`, `tabindex="0"`, `aria-label` = “Winner, iFest, 2025. <description>”.
- **Card contents:**
  - If `image`: a **blurred background** — the image `position:absolute; z-index:-2`, oversized by 24px on every side, `object-fit: cover`, `object-position: focus`, `filter: blur(8px) saturate(1.1)` — plus a cream veil `rgba(246,245,240,.74)` (`z-index:-1`). Then a **media area** `height: 0 → 50%; overflow: hidden` holding the sharp image (`position:absolute; inset:0; object-fit: cover; object-position: focus`). At rest it has zero height, even when a neighbouring card's longer text makes this card taller than its own text.
  - Text block (`flex: 0 0 auto`, padding 28, gap 10): kicker `Winner · 2025` (mono 12, **700**, uppercase, `#7A5C0E` dark gold); title (Bricolage, 30px, lh 1.1, `padding-right: 48px`); description (15px, `--color-ink-2`).
  - **Gold trophy badge** top-right (`top/right: 22px`): 36px circle `#D9AE3A`, icon `#3B2A05` (stroke trophy, 18px), shadow `0 4px 12px rgba(122,92,14,.35)`, `aria-hidden`.
- **Hover / `:focus-visible` (all cards):** border `#D9AE3A`, shadow `0 26px 56px rgba(0,0,0,.30)`, `z-index: 5`; badge `rotate(-12deg) scale(1.1)` (`.4s cubic-bezier(.34,1.56,.64,1)`).
- **Unroll (only cards with an image):** card `height: 100% → 200%` (`.5s cubic-bezier(.2,.7,.2,1)`) — it grows downward by exactly its own height, **over** the rows below without moving anything. The media area takes the new space (top half: sharp, cropped photo); the text block ends in the bottom half. Blur + veil fade to 0 (`.35s`).
- `z-index` must drop back only after the card has collapsed: `transition: …, z-index 0s linear .5s` at rest, `z-index 0s` on hover.

## 4. Contest & program rows

- Two rows under the cards (`margin-top: 40px`): **“Also competed in”** (contests) and **“Took part in”** (programs). A 1px `rgba(246,245,240,.25)` line **above the first row only** — none between the rows. Padding: row 1 `20px 0 10px`, row 2 `10px 0 20px`.
- Each row: flex, `align-items: center`, gap `12px 32px`. **Label** fixed `flex: 0 0 168px` (mono 12 uppercase, .85) — never scrolls. **Chip strip**: `flex: 1; min-width: 0; overflow-x: auto`, hidden scrollbar, right-edge fade `mask-image: linear-gradient(to right, #000 calc(100% − 48px), transparent)`, `role="region"`, `aria-label`, `tabindex="0"` (arrow keys scroll). Inner `<ul>`: flex, gap 10, `width: max-content`, `padding-right: 48px`.
- **Chip** = `<button>`: pill, padding `8px 14px`, 1px `rgba(246,245,240,.4)` border, transparent, cream text 15px, `white-space: nowrap`; years in mono 12 at .85.
  - Hover/focus/open: cream background, ink text, cream border.
  - **Won chip** (any entry in `results`): border `#D9AE3A`, background `rgba(217,174,58,.16)`, gold trophy icon (14px, stroke `#F2D27A`, `role="img" aria-label="Winner"`) before the name, years in `#F2D27A`.
- ≤640px: label above its strip.

## 5. Chip pop-over

- Opens on chip **hover / focus**, toggles on **click/tap**. Closes 140ms after the pointer leaves the chip, unless the pointer moves onto the pop-over (it stays open so its link is clickable). Also closes on Esc, on page scroll, and when its own row scrolls — **not** on other scrollers (the projects carousel scrolls constantly; ignore it).
- Rendered **outside** the strip (the strip clips vertically): `position: fixed`, `z-index: 90`, anchored to the chip's rect: `left = chip centre` (clamped so the 300px box stays 16px inside the viewport), `top = chip.top − 12`, `transform: translate(−50%, −100%)`. Entrance: fade + 6px rise, 180ms. `role="tooltip"`, linked with `aria-describedby`.
- With no room above the chip it flips below (`top = chip.bottom + 12`). The arrow follows the chip's centre when the box is clamped.
- Hover counts for a mouse only and focus for the keyboard only: on touch a tap fires both, and they would open the pop-over just for the click to toggle it shut. A tap outside closes it.
- Scrolling within 200ms of keyboard focus is the browser revealing the chip, so the pop-over follows the chip instead of closing. A focused chip is also moved clear of the right-edge fade.
- Box: 300px wide, padding `18px 20px`, radius 16, cream, shadow `0 18px 44px rgba(0,0,0,.30)`, gap 8, plus a 14px rotated-square arrow at the bottom centre.
- Content (each part only if present):
  1. **Image** header — full width (negative margins to the edges), **16:9**, `object-fit: cover`, `object-position: focus`, top radius 16.
  2. Pills row: gold **result pill** if won (`★ Winner ’19`; bg `#F6E7B8`, border `#D9AE3A`, text `#5C4409`, mono 11/700 uppercase) + **type pill** (mono 11 uppercase, accent on `--color-tint`).
  3. Name (Bricolage 20) with years (mono 12 muted) on the right.
  4. Meta line (mono 12 muted): contests `location · N editions` (or the single year); programs `location · Jul 2026 – Jan 2027 · 6 mos`.
  5. Description (14/1.5, ink-2).
  6. Contests with ≥2 editions: small year pills; winning years in gold (same colours as the result pill).
  7. “Visit website ↗” (`target="_blank" rel="noopener"`).

## 6. Accessibility & motion

- Cards are focusable and unroll on `:focus-visible`; chips are buttons; pop-over reachable by keyboard focus. Tab from an open chip enters its link, then continues to the next chip; Shift+Tab or Esc from the link returns to the chip.
- A won chip's years and trophy turn `#7A5C0E` on the cream hover fill: `#F2D27A` would disappear on it.
- The chips are at least 44px tall, and the strip's focus ring is drawn on a wrapper because the fade masks the strip's own outline.
- Contrast: dark gold `#7A5C0E` on cream and `#5C4409` on `#F6E7B8` pass 4.5:1; keep them.
- `prefers-reduced-motion`: no transitions or pop-over animation; the unroll switches instantly.

## 7. Suggested components

```
src/components/sections/AchievementsSection.vue
src/components/achievements/AwardCard.vue
src/components/achievements/EventRow.vue
src/components/achievements/EventChip.vue
src/components/achievements/EventPopover.vue   # teleported to <body>, positioned from the chip rect
src/composables/useAchievements.js             # load, sort, years label, won flag
```
