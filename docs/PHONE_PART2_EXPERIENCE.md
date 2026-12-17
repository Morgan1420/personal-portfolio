# PHONE_PART2_EXPERIENCE.md — phone layout, part 2: Experience

Follows `docs/PHONE_PART1.md` (navbar, menu, hero, About). This part replaces the horizontal timeline **on phone only** (≤ 700px, the same breakpoint) with a list of foldable experience cards. Desktop keeps the horizontal timeline exactly as it is. Projects, Achievements, Skills, Gallery, Contact and the footer are still for later parts.

Visual reference: `docs/design-reference/PhoneHome.dc.html` — search `<!-- EXPERIENCE` (markup), `const jobs` / `openJob` (logic) and `.xpc` (CSS). The IEEC card starts unfolded there only to show both states. Port values and behaviour, not the prototype's template syntax. Tokens: `DESIGN.md`.

## 1. Section

- Padding `48px 20px`, cream background, column, gap 18.
- Label "02 — Experience" (mono 12, accent, uppercase, 0.06em) and `<h2>` "Where I've worked" (Bricolage, 38px, lh 1, -0.02em).
- **No** Studies / BitSpace lanes or legend on phone, and no horizontal timeline (hide it on phone; the data stays the same).
- Card list: column, gap 18, margin-top 4. One entry per experience from `experience.json`, **newest first**.

## 2. One entry

- Above the card: the dates (mono 12, `#4A564E`): "Sep 2024 – Jul 2026", with "· now" for the current role. Use the same date formatter as the timeline/pop-ups.
- Card: radius 20, 1px border, `overflow: hidden`.
  - Normal: white bg, ink text, border `#DEE2DA`; **open**: border becomes accent.
  - **Current role** (today within its dates — same rule as the desktop "latest" box): accent bg, cream text, accent border. Its inner elements use cream tints (below).

### 2.1 Top part — always visible, folds/unfolds

A full-width `<button aria-expanded aria-controls>` (padding 18, column, gap 10, transparent bg, inherits colour):
- Row (gap 12, centred):
  - **Logo** tile 44×44, radius 12 (logo image `contain`, or the org's short code in mono 10). Bg `#E6EEE8` / accent text — current role: `rgba(246,245,240,.16)` / cream.
  - **Role** (Bricolage 700, 20px, lh 1.1) over **org** (13px, 80% opacity), flex 1.
  - **Chevron** in a 28px circle (same tint as the logo tile), 16px down-chevron, `aria-hidden`; rotates 180° when open (`.25s`, none with reduced motion).
- **Description** (14px, lh 1.55, 90% opacity): the same short description as the desktop timeline box.
- Nothing else when folded: no project chips, no "View details".

Tapping it toggles the card. **Only one card open at a time**: opening one folds the others. All cards start folded on the real site.

### 2.2 Bottom part — only when unfolded

Below a 1px divider (`#DEE2DA`; current role `rgba(246,245,240,.25)`), padding `14px 0 16px`, `position: relative`:

1. **Whole-area link to the experience pop-up:** an absolutely positioned transparent `<button>` filling the bottom part (`inset: 0; z-index: 0`), `aria-label="Open experience details: {role}"`. It opens the **experience pop-up** (prompt 07; bottom sheet on phone). Everything visible in the bottom part sits above it (`z-index: 1`), and the non-interactive bits (the heading and "View details →") use `pointer-events: none`, so tapping anywhere that isn't a project box opens the pop-up.
2. Heading "PROJECTS · {n}" (mono 11, uppercase, 0.06em, 75% opacity), padding `0 18px 10px`.
3. **Projects row:** horizontal swipe row (gap 10, `overflow-x: auto`, `scroll-snap-type: x mandatory`, padding/scroll-padding `0 18px`, hidden scrollbar). Projects of that experience (`experienceId`, plus `relatedProjectIds` as in the pop-up), newest first. Each is a `<button>` (`aria-label="Open project: {title}"`), **168px wide**, radius 14, 1px border, `overflow: hidden`, column:
   - image area 16:10 (project cover → first image → tint placeholder);
   - title (14/600, lh 1.25) and date (mono 10, 75% opacity), padding `10px 12px 12px`, gap 4.
   - Colours: bg `#F6F5F0`, border `#DEE2DA`, image placeholder `#E6EEE8` — current role: bg `rgba(246,245,240,.10)`, border `rgba(246,245,240,.25)`, placeholder `rgba(246,245,240,.16)`, cream text.
   - Tapping opens that **project pop-up** (not the experience pop-up). Swiping the row must not trigger a tap.
   - With no projects, leave out the heading and the row; the bottom part then only shows "View details →".
4. **"View details →"** (14/600), right-aligned, padding `14px 18px 0`.

Folding: tapping the top part again closes the bottom part. Animate the height open/closed (≈ .25s ease; none with reduced motion) without moving the page under the finger (keep the card's top where it is).

## 3. Accessibility

- Top part: real button with `aria-expanded`, controlling the bottom part's id.
- The full-area pop-up button is reachable by keyboard after the project buttons; give it a visible focus ring (inset outline on the bottom part).
- Tap targets ≥ 44px; project boxes are 168px wide.
- Pop-ups opened from here return focus to the button that opened them.

## 4. Checks

- 360, 390, 430 and 700/701px: no horizontal page scroll; the projects row scrolls on its own.
- Each card: fold/unfold; one open at a time; project box → project pop-up; anywhere else below the line → experience pop-up.
- The current role's card readable in both states.
- Desktop timeline unchanged.
