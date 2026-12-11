# EDUCATION_POPUP.md — the two education pop-ups

Visual/behaviour reference: `docs/design-reference/portfolio-v2.dc.html` — search `<!-- ===== EDUCATION ===== -->` (markup), `/* Education pop-up */` (CSS), `Education pop-up view model` (logic), `eduData()` (data) and `openEdu(`. Port values and behaviour, not the prototype's template syntax. Tokens: `DESIGN.md`. The pop-up **shell** (overlay, card size, FLIP open/close, stagger, scroll lock, focus trap, Esc, mobile bottom-sheet) is the one already built for the project pop-up (`docs/PROJECT_POPUP.md`) — reuse it, don't fork it.

## 0. What it is

Two separate pop-ups, one per degree (**Telecommunications Engineering**, **Computer Engineering**). They were studied together as a dual degree at UAB; that is shown with a pill and a link that switches to the other pop-up in place.

**Opened from:**
- the two studies bars in the Experience timeline (each opens its own degree, FLIP from the bar);
- the skill pop-over's "Used in…" list (Skills section and the pop-up sidebar) when a use is a degree;
- the "Studied together with … →" link inside the other education pop-up (switches content in place: scroll to top, re-run stagger, no FLIP).

## 1. Data

- New file `education.json` (provided in `data/`). Put it next to the other content JSONs (check where `projects_education.json` / per-project JSONs live; if education entries already exist there, merge into ONE source of truth and tell me what you did).
- Fields: `id`, `degree`, `type` (chip text), `institution`, `start`/`end` (`YYYY-MM`, end null = ongoing), `grade`/`credits` (null = hidden), `pairId`, `tagline`, `media[]` (same schema as projects), `overview[]` (paragraphs), `years[]` (one per academic year, oldest first: `{ line, subjects[] }`), `thesisProjectId`, `internshipIds[]` (experience keys), `skills[]` ("From the degree" chips), `links[]` (unused for now).
- Projects get a new optional field **`educationIds: string[]`** (e.g. `["telecom"]`, `["telecom","computer"]`). Add it to the project template/example JSON and the project JSON docs. Don't tag real projects yourself — leave them for me; list which projects exist so I can tag them.
- Placeholders: a string that is entirely `[...]` counts as a placeholder **for skills** (skip it) but text placeholders still render (so I can see where text goes) — same rule as projects.

## 2. Header (fixed, does not scroll)

Same header block as the project pop-up (`padding: 32px 48px 26px`, bottom border `--color-line`, gap 14).

1. Row: pills on the left, close button (48px circle) on the right.
   - **Education** — mono 12 uppercase, accent text, 1px accent outline pill.
   - **{type}** e.g. "Bachelor's degree" — tint chip (`#E6EEE8`, ink, mono 12, h 30).
   - **Dual degree** — same tint chip, with a small two-overlapping-circles icon (13px). Only if `pairId` resolves.
2. Title `h2#pop-title` = degree (Bricolage, `clamp(34px, 4.2vw, 54px)`, lh 1.02, -0.02em).
3. Tagline (18px, lh 1.55, `#3E4A42`, max 720px) — hidden if empty.
4. Pair link (button, accent, 15/600, link icon) **"Studied together with {other degree} →"**; hover/focus underlines the text. Switches pop-up in place (§0).
5. Facts strip (`<dl>`, same style as project facts: 1px gaps on line colour, radius 16, white cells, mono 11 uppercase labels, 15/600 values), equal columns: **Dates** ("Sep 2021 – Jul 2026"), **Duration** (computed, same formatter as the timeline: "4 yrs 10 mos"), **Institution**, then **Final grade** and **Credits** only when set.

## 3. Body (scrolls)

Grid `minmax(0, 1fr) 300px`, gap 48, padding `32px 48px 48px`; single column under the same breakpoint as the project pop-up. Main column = flex column, gap 40. Section titles: mono 12 uppercase accent, weight 400.

### 3.1 Bachelor's thesis bar
Slim full-width button (≈ facts-strip height: min-h 68, padding 12/18, radius 16, 1px line, white): 40px accent tile with a graduation-cap icon · mono 11 uppercase "BACHELOR'S THESIS" over the thesis project title (16/600, one line, ellipsis) · dates (mono 12 muted, hidden ≤700px) · "View →" (accent 14/600). Opens the thesis project pop-up (`thesisProjectId`) in place. Hover/focus: accent border, `translate: 0 -2px`, shadow `0 8px 20px rgba(30,77,58,.12)`.

### 3.2 Photo / video
Exactly the project pop-up media viewer (16:9, radius 20, thumbnails + "1 / N" counter when >1, placeholder tile when `src` is null, captions). Reuse the component.

### 3.3 Overview
Section "Overview"; paragraphs 17px, lh 1.7, `#3E4A42`.

### 3.4 Year by year
Section "Year by year". Horizontal scroller (`<ol>`, `overflow-x: auto`, gap 12, `align-items: flex-start`, padding `6px 40px 6px 2px`, scroll-snap proximity, right edge fades out with a 40px mask, focusable with a visible focus ring, `aria-label="Year by year, scrollable"`). **On open (and on switching degree) scroll it to the end** so the latest year is in view; order stays oldest → newest.

One card per academic year (Sep→Aug), count = ceil(duration / 12):
- Card: 300px wide, white, 1px line, radius 18, `overflow: hidden`.
- The card's top part is a `<button aria-expanded>` (whole width, padding 18): "Year k" (Bricolage 20/700) + "21–22" (mono 12 muted) on one row · the year's `line` (14px, lh 1.55) · `subjects` as small tint chips (mono 11, accent text) if any · the **peek row**.
- **Peek row** = "ALSO THAT YEAR" (mono 10 uppercase muted) on the left and an accent "↓" on the right, with a top border. Hidden at rest (height 0, opacity 0).
- **Hover / focus-within:** accent border, lift (`translate: 0 -2px`) + shadow, and the peek row grows to 38px and fades in. **No layout shift:** the card's outer height stays the same — at rest it has `margin-bottom: 38px` and 18px bottom padding in the button; on hover the button padding goes to 0, the peek takes 38px and the margin becomes 18px (all transitioned, .25s). Nothing below the scroller moves.
- **Click:** the card opens (only one open at a time; click again to close): border stays accent, margin 0, arrow rotates 180°, and the list appears under the peek (padding `0 12px 14px`):
  - each item = 7px dot · label (13/600, ellipsis) · sub (mono 10 muted); dot colours: work = accent, project = `#2F8F5B`, contest won = `#D9AE3A`, other contest = `#A9B3AA`;
  - project items are buttons (row hover `#E6EEE8`, radius 8) and open that project's pop-up in place; sub = "Thesis" or "Project", followed by "→";
  - no items → "Just the degree this year." (13px muted).
- **What goes in "Also that year"** (computed, academic year Y = Sep Y → Aug Y+1):
  - experience entries overlapping the window → `role` · first part of `org`;
  - projects (not the venture lane) whose start–end (or start–now if ongoing, or just start) overlaps the window;
  - contests whose edition year is Y+1 (sub = result if any, else the contest type; won if it has a result);
  - awards dated in year Y+1 (won).

### 3.5 Internships
Section "Internships". One accordion row per `internshipIds` entry (`<button aria-expanded>`, min-h 64, padding 12/18, radius 16, 1px line, white): 40px tint tile with the org's short code (mono 10/700, accent) · role (16/600) over org (14 muted, ellipsis) · dates (mono 12 muted, hidden ≤700px) · accent "↓" (rotates when open). Hover/focus: accent border (+ soft shadow on hover). Open (one at a time): body (padding `4px 18px 18px 74px`, 18px left on ≤700px) with the experience's overview text (15px, lh 1.65 — the same text as the Experience section's description) and that internship's projects as compact cards (grid `minmax(220px,1fr)`, gap 10: 48px thumb · title 14/600 · year mono 11 · "→"; cream background; hover like 3.1) that open the project pop-up.

### 3.6 Projects
Section "Projects": projects whose `educationIds` contains this degree, **thesis excluded**. Grid `repeat(auto-fill, minmax(240px, 1fr))`, gap 12. Card button: 64px thumbnail (cover → first image → tint placeholder), title 15/600, year (mono 11) + first 2 non-placeholder skills as tint chips, accent "→". Hover like 3.1. Opens the project pop-up. Section hidden if empty.

### 3.7 Sidequests
Section "Sidequests": small chips (padding 6/12, 14px, pill, white with 1px line; **won → gold** border `#D9AE3A`, bg `#FBF3DC`, trophy icon `#B8901F`, year text `#7A5C0E`), each with the year(s) in mono 11. They use **the same info pop-over as the Achievements section** (hover/focus shows, click toggles, `aria-describedby`). Content: awards dated within the degree years, contests with at least one edition within the degree years, programmes overlapping the degree dates. Newest first. Hidden if empty.

### 3.8 Sidebar — "Skills gained"
Sticky (`top: 0`) white card (radius 20, padding 22, 1px line), title "Skills gained" (Bricolage 20). Groups, in order, each with a mono 11 uppercase label and wrapping tint chips (13/500, pill, 1px border that turns accent on hover/focus):
1. **From the degree** — `education.skills`
2. **From my thesis** — thesis project skills
3. **From projects** — skills of the degree's projects (3.6)
4. **From internships** — skills of the projects linked to the internships

Each skill appears **once** (first group wins), names normalised with the same canonical names/aliases as the Skills section (`skills.json`); placeholders skipped; empty groups hidden. Hover/focus/click shows the **same skill pop-over as the Skills section** (with its "Used in…" list).

## 4. Changes elsewhere

- **Timeline:** each studies bar opens its own education pop-up (replace any placeholder/"under construction" handling).
- **Skills section:** degrees count as uses. Add `education.skills` to the aggregation; the meta line becomes e.g. "Used in 3 projects · 1 degree" (omit a part that is 0; singular/plural); a degree use in the "Used in…" list shows the degree name + "UAB" and opens the education pop-up.
- **Info pop-over (achievements/skills):** it must be rendered **outside the pop-up's DOM** (e.g. `<Teleport to="body">`, `z-index` above the pop-up overlay) and showing/hiding it must never re-mount or re-render the pop-up content in a way that resets its scroll. (In the prototype this caused a hover → scroll-jump → hide → re-show loop.) It closes when the pop-up body or the year scroller scrolls, and when the pop-up switches content.
- Opening/switching an education pop-up resets: media index, open year, open internship, open pop-over.

## 5. Accessibility & motion

- Dialog semantics as the project pop-up (`role="dialog"`, `aria-modal`, `aria-labelledby="pop-title"`, focus trap, Esc, focus returns to the opener).
- Accordions: real `<button>`s with `aria-expanded`; year and internship arrows are `aria-hidden`.
- Keyboard: every card/row/chip reachable; focus-within on a year card shows the same state as hover.
- `prefers-reduced-motion`: no transitions on cards/peek/arrows, no stagger.
- Mobile (≤700px): single column, sidebar below the main column (not sticky), dates hidden in the bars, internship body without the 74px indent; the year scroller stays horizontal (swipe).
