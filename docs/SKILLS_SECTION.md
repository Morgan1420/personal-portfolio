# SKILLS_SECTION.md — section 05 “What I work with”

Visual/behaviour reference: `docs/design-reference/portfolio-v2.dc.html` — search `<!-- SKILLS -->` (markup), `/* Skills marquee */` (CSS), `Skills: everything from projects` (data), `Skills marquee rows` inside `startCarousel` (animation) and `tip.hasUses` (pop-over list). Port values and behaviour, not the prototype's template syntax. Tokens: `DESIGN.md`.

Cream section, `padding: 96px 0`. Header in the normal container (`05 — Skills`, H2 **“What I work with”** — keep present tense), `margin-bottom: 40px`. The rows below are **full-bleed**. The old “Core strengths / Also worked with” cards are removed.

## 1. Data

Sources, merged into one list:
1. `src/assets/JSONs/skills.json` → `skills[]` `{ name, featured?, aliases?[], note? }`, `hidden[]`.
2. Every `skills[]` of every project file (`src/assets/JSONs/projects/*.json`).
3. Every `skills[]` in `experience.json` (currently empty).

Rules:
- Canonical name: if a raw skill (case-insensitive, trimmed) equals a `name` or any `alias` in skills.json → use that `name`. Otherwise keep the raw text.
- Skip placeholders matching `^\[.*\]$` (e.g. `[Skill]`) and anything in `hidden` (case-insensitive).
- Dedupe case-insensitively. `featured` is true if any source marks it.
- For each skill, collect **uses**: the projects that list it — `{ key: 'project:<id>', projectId, title, org short name | "Personal" }` — the roles in `experience.json` that list it — `{ key: 'experience:<id>', experienceId, title: role, org short }` — and the degrees in `education.json` that list it — `{ key: 'education:<id>', educationId, title, 'UAB' }`. No duplicates (by `key`).
- Sort A→Z (`localeCompare(…, 'en', { sensitivity: 'base' })`).

Put this in `useSkills()` and validate in dev (warn about aliases pointing at nothing, etc.).

## 2. Rows (marquee)

- **5 rows**, gap 12 between rows. Skills are dealt **round-robin** from the sorted list (skill k → row k mod 5), so every row mixes letters and featured chips.
- Directions: **rows 1, 3, 5 move left → right; rows 2, 4 move right → left** (the projects carousel moves right → left).
- Speeds (px per frame): `[0.42, 0.50, 0.36, 0.46, 0.40]`.
- Each row is a horizontal scroller (`overflow-x: auto`, hidden scrollbar, `padding: 4px 0`) with soft edge fades: `mask-image: linear-gradient(to right, transparent, #000 64px, #000 calc(100% − 64px), transparent)`. Inner `<ul>`: flex, gap 10, `padding: 0 24px`, `width: max-content`.
- The row itself reserves `6px` above and `26px` below the chips so that the lift, focus ring and shadow aren't clipped, with negative margins keeping the same visible spacing (20px between chips).
- **Loop:** render each row's set **4 times** (copies 2–4: `aria-hidden="true"`, buttons `tabindex="-1"`). Set width = `item[n].offsetLeft − item[0].offsetLeft` (n = items per set). Keep a float position per row:
  - left → right rows decrease; when ≤ 0 add `setW`.
  - right → left rows increase; when ≥ `setW` subtract `setW`. (Not `2·setW`: at 1920px a short row can't scroll that far, and the wrap is equally seamless.)
  - Write `scrollLeft = pos` every frame. One shared `requestAnimationFrame` loop for all rows (and the projects carousel).
- **Pausing is per row:** pointer over it, keyboard focus inside it, touch on it (resumes 1.5s after release), or its chip's pop-over being open. All rows pause while a project pop-up is open and when the section is off-screen (`IntersectionObserver`). On resume, continue from the current `scrollLeft`.
- `prefers-reduced-motion`: no movement — rows are plain horizontal scrollers.

## 3. Chips

- `<li>` containing a `<button>`: pill, padding `10px 18px`, 16px/500, `white-space: nowrap`.
  - Featured: accent background, cream text, accent border.
  - Others: white, ink text, 1px `--color-line` border.
- Hover / `:focus-visible` / open: `translate: 0 -2px`, shadow `0 8px 18px rgba(20,32,25,.12)`, border → accent.
- `:focus-visible` also has the accent outline (a featured chip's border is already accent), and removes the fade on that row, which could otherwise cover the focused chip.

## 4. Skill pop-over

Reuse the Achievements pop-over component (`EventPopover`, teleported, anchored above the chip, clamped to the viewport, same open/close rules: hover/focus opens, click/tap toggles, 140ms close delay, stays open while hovered, closes on Esc / page scroll — **not** on marquee or carousel scrolling).

Content:
1. Type pill: `Core skill` (featured) or `Skill`.
2. Name (Bricolage 20).
3. Meta (mono 12 muted): `Used in N project(s) · R role(s) · M degree(s)` (a zero part is left out); if no uses and no note → `Not linked to a project yet`; if no uses but a note → nothing.
4. Note (14/1.5 ink-2), when present.
5. **Uses list** (when N > 0): a 1px line above, then one button per project — full-width row, min-height 44, radius 8, title 14/600 left, org (mono 11 muted) + “→” right, hover/focus background `--color-tint`. Click → close the pop-over and open that project's (or degree's, or role's) pop-up (FLIP from the clicked row); inside an open pop-up it switches the content in place. When the project closes, focus returns to the chip.

Scrolling a row by hand moves the pop-over with its chip. On the keyboard, Tab from an open chip goes through its project rows, then on to the next chip.

## 5. Suggested components

```
src/components/sections/SkillsSection.vue
src/components/skills/SkillMarqueeRow.vue      # one row: items, direction, speed, pause state
src/components/skills/SkillChip.vue
src/composables/useSkills.js                    # merge, aliases, uses, rows
src/composables/useMarquee.js                   # shared rAF loop used by skills rows + projects carousel
```
EventPopover (from Achievements) reads an optional `uses` list from the item, and is mounted once in `App.vue` for both sections.
