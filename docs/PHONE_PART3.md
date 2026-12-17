# PHONE_PART3.md — phone layout, part 3: Projects, Achievements, Skills (and no Gallery)

Follows `PHONE_PART1.md` (navbar, menu, hero, About) and `PHONE_PART2_EXPERIENCE.md`. Phone only (≤ 700px, same breakpoint). Desktop stays exactly as it is. Contact and the footer are for the next part.

Visual references: `docs/design-reference/PhoneHome.dc.html` — search `<!-- PROJECTS`, `<!-- ACHIEVEMENTS`, `<!-- SKILLS`, `.mq` (marquee CSS), `const skillRows`, `const chip`; and `PhoneMenu.dc.html` (menu without Gallery). Both replace earlier copies. Port values and behaviour, not the prototype's template syntax. Tokens: `DESIGN.md`.

Shared pieces used below:
- **Swipe row:** `display:flex; overflow-x:auto; scroll-snap-type:x mandatory` (only where noted), side padding/scroll-padding 20px so the first card lines up with the text and the next one peeks in, hidden scrollbar, `-webkit-overflow-scrolling: touch`. Swiping must never trigger a tap.
- **Marquee row:** the list rendered twice inside a `width: max-content` flex track that animates `translateX(0 → -50%)`, linear, infinite (spacing as `margin-right` on each item, not `gap`, so the loop is seamless). The track pauses while touched/hovered and when the row is off-screen (IntersectionObserver), and doesn't move at all with `prefers-reduced-motion` (then it becomes a normal swipe row). Reuse the desktop carousel/marquee logic if possible (desktop uses one shared rAF loop — keep a single loop for all marquees). The duplicate copy is `aria-hidden` and its buttons `tabindex="-1"`.

## 1. Projects

Section: white bg, padding `48px 0`, column, gap 18. Header (padding `0 20px`, gap 14): "03 — Projects" label + `<h2>` "Things I've built" (Bricolage 38).

1. **Pinned projects — swipe row** (snap, gap 12, `align-items: stretch`): one card per pinned project, **300px wide**, radius 20, 1px `#DEE2DA`, cream bg, column: 16:9 image (cover; placeholder in accent shades) · body (padding 16, gap 8): title (Bricolage 700, 22px, lh 1.1), summary (14px, lh 1.55, `#3E4A42`), skill chips pushed to the bottom (`margin-top:auto`; tint `#E6EEE8`, accent mono 11). Equal heights across the row. Tap → project pop-up (bottom sheet).
2. **Pager dots** under the row (centred, gap 6, `aria-hidden`): one per pinned card; active = 18×6 accent pill, others 6×6 `#C9D0C7`; follows the scroll position.
3. "MORE PROJECTS" label (mono 11, muted, uppercase, margin `8px 20px 0`).
4. **More projects — automatic carousel** (marquee row, ≈38s per loop): the same non-pinned projects as the desktop carousel; cards **200px** wide, `margin-right: 12px`, radius 18, 1px `#DEE2DA`, cream bg: 4:3 image + title (15/600, padding `12px 14px 14px`). Tap → project pop-up. Pauses on touch.
5. "More on GitHub ↗" outline pill, centred (min-height 48).

## 2. Achievements

Section: dark (`#142019`), cream text, padding `48px 0`, gap 18. Header (padding `0 20px`, gap 14): "04 — Achievements" (label in `#9BE3B4`), `<h2>` "Awards & hackathons", subline "Not every lesson is on the map." (15px, 75% cream).

1. **Award cards — swipe row** (snap): 290px wide, padding 20, radius 20, gold border `#D9AE3A`, bg `rgba(217,174,58,.10)`: "★ Winner · 2025" (mono 12, `#E9C766`), event (Bricolage 700, 26px), description (14px, 80% cream). Tap → same info as the desktop pop-over, as a small bottom sheet.
2. **"Also competed in" and "Took part in"**: label (mono 11, uppercase, 60% cream, padding `0 20px`) over **one single line per group that the user swipes** (swipe row, no snap, gap 8, padding `0 20px`, **no wrapping, not animated**). Chips: `flex: 0 0 auto`, min-height 40, padding `0 14px`, pill, 13px, `white-space: nowrap`, border `rgba(246,245,240,.25)`, transparent; **won → gold** border `#D9AE3A` + bg `rgba(217,174,58,.12)` with ★. Tap → the info bottom sheet.

## 3. Skills

Section: cream, padding `48px 0`, gap 18. Header "05 — Skills" + `<h2>` "What I work with".

- **10 marquee rows** (gap 10 between rows), **alternating direction** (even rows → left, odd rows → right) like desktop, with slightly different speeds (≈34s / 40s / 46s cycling) so they don't move in lockstep.
- Fill: all skills from the Skills aggregation (same data as desktop), spread over the 10 rows, ~6 different skills per row; every skill appears about twice across the block, and the same skill should not sit in the same column on neighbouring rows. Make the distribution deterministic (no random order on each load).
- Chips: `margin-right: 8px`, padding `9px 14px`, pill, 14/500, nowrap; normal = white + `#DEE2DA` border, ink; **featured = accent fill + cream text**.
- Tap a skill → the same skill info ("Used in…") as desktop, as a small bottom sheet; tapping a use there opens the project/degree/experience pop-up.
- Under the rows: "Tap a skill to see where I used it." (13px, muted, padding `0 20px`).

## 4. Gallery — removed on phone (for now)

- Hide the Gallery section on phone.
- Remove "Gallery" from the phone menu (sections are now About, Experience, Projects, Achievements, Skills, Contact) and number the phone labels/menu 01–06 (Contact = **06**).
- Desktop keeps its Gallery and numbering for now.

## 5. Checks

- 360, 390, 430, 700/701px: no horizontal page scroll; every swipe row scrolls on its own; swiping never opens anything.
- Marquees: smooth, seamless loop, pause on touch, stop off-screen, static with reduced motion; one shared animation loop.
- All taps open the right pop-up / bottom sheet; keyboard focus never lands on the duplicate marquee copies.
- Desktop unchanged.
