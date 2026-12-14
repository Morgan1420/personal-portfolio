# EXPERIENCE_POPUP.md — one pop-up per experience

Visual/behaviour reference: `docs/design-reference/portfolio-v2.dc.html` — search `<!-- ===== EXPERIENCE ===== -->` (markup), `Experience pop-up view model` (logic), `xpData()` (data), `openXp(` / `goXp(`, `class="xp-hit"` (timeline click target) and `/* Experience:` (CSS). Port values and behaviour, not the prototype's template syntax. Tokens: `DESIGN.md`.

It reuses everything already built: the pop-up **shell** (`docs/PROJECT_POPUP.md`: overlay, FLIP open/close, stagger, scroll lock, focus trap, Esc, mobile bottom-sheet), the **media viewer**, the **prev/next nav** of the project pop-up, and the header/facts/body grid, section titles, project cards, skill chips and skill pop-over of the **education pop-up** (`docs/EDUCATION_POPUP.md`). Don't fork them — share components.

## 0. What it is / how it opens

One pop-up per entry of `experience.json` (today: `cvc`, `ieec`, `eye`).

**Opened from:**
- **Timeline work boxes** (Experience section): the whole box is the click target. Add a transparent full-size `<button>` on top of the box content (`position:absolute; inset:0; z-index:1; border-radius:22px`, `aria-label="Open experience: {role}, {org short}"`). It opens with FLIP from the box. Focus on it expands the box exactly like hover (same handlers as mouseenter/leave), and `:focus-visible` shows a 2px accent outline (offset 3). The floating project boxes that appear above a hovered work box keep opening their own projects. Drag-to-scroll must not start on the box (already the case for `article`/`button`).
- **Hover hint** on the expanded box: "View details →" (14/600) bottom-right (`right 22px; bottom 20px`), accent on white boxes / cream on the current (accent) box, fading in with the description (same opacity transition).
- **Skill pop-over "Used in…"** entries that are a role (§4).
- **Inside the pop-up:** prev/next buttons and the "At the same time" list switch content in place (scroll to top, re-run stagger, no FLIP).

## 1. Data

- Merge the fields from `data/experience.details.json` into the existing entries of `experience.json` (same ids). Keep ONE source of truth; role / org / start / end stay where they are.
- **Done.** `experience.details.json` was merged and deleted. Because `experience.json` already had real logos and links, `logo` and `website` were not copied: the pop-up uses `organization.logo` and `organization.url`, and `orgName` lives in `organization.fullName`.

### Schema of one `experience.json` entry

| Field | Type | Notes |
|---|---|---|
| `id` | string | unique; used in `#experience/<id>` and in projects' `experienceId` |
| `role` | string | box title and pop-up title |
| `organization` | `{ name, fullName?, short, logo?, url? }` | `short` in facts / chips; `fullName` under the pop-up title (falls back to `name`); `logo` = file in `src/assets/images/Logos/` (missing → initials tile); `url` = logo link + "Website ↗" |
| `type` | string | chip: "Internship", "Programme"… |
| `location` | string | Location fact, hidden if empty |
| `start`, `end` | `"YYYY-MM"` \| null | `end: null` = ongoing |
| `description` | string | timeline box text and first Overview paragraph |
| `tagline` | string | under the title |
| `overview` | string[] | extra Overview paragraphs |
| `tasks` | string[] | "What I did" |
| `media` | item[] | same schema as projects (`docs/PROJECT_POPUP.md` §4); `src: null` = placeholder tile |
| `skills` | string[] | the role's own skills; `[…]` skipped |
| `projectIds` | string[] | timeline project boxes (lane `projects`) |
| `relatedProjectIds` | string[] | extra projects listed in the pop-up |
- New fields: `type` (chip text: "Internship", "Programme"…), `orgName` (full name shown under the title), `location`, `website`, `logo` (null → initials tile), `tagline`, `media[]` (same schema as projects), `overview[]` (extra paragraphs), `tasks[]` ("What I did" lines), `skills[]` (role skills), `relatedProjectIds[]` (extra projects to list, e.g. BitSpace for the Erasmus programme).
- Update the experience JSON docs/template. Placeholders: `[...]` text still renders; `[...]` skills are skipped (same rule as projects).

## 2. Header (fixed)

Same block as the education pop-up (`padding: 32px 48px 26px`, bottom border, gap 14).

1. Row: pills · close button (48px circle).
   - **Experience** — mono 12 uppercase, accent text, 1px accent outline pill.
   - **{type}** — tint chip (`#E6EEE8`, ink, mono 12, h 30).
   - **Current** — only if today is within start–end: accent-filled chip, cream text, with a 7px `#9BE3B4` dot that slowly pulses (opacity 1 → .35, 1.8s loop; none with reduced motion).
2. Identity row (gap 18, centred): **logo** — the organisation's logo at 96×80 (`object-fit: contain`, no background; 72×60 on mobile), or, with no logo, a 64px tile (radius 16, `#E6EEE8`) with the org's short code in mono 12/700 accent. *(Changed from a 64px tinted tile at Jan's request.)* · column with `h2#pop-title` = role (Bricolage, `clamp(32px, 4vw, 50px)`, lh 1.02, -0.02em) and below it `orgName` (17px `#3E4A42`) + "Website ↗" link (accent 15/600, new tab, `rel="noopener"`, underline on hover) when `website` is set.
3. Tagline (18px, lh 1.55, max 720px) — hidden if empty.
4. Facts strip (same as education): **Dates** ("Sep 2024 – Jul 2026" / "– Present" if no end), **Duration** (same formatter as the timeline), **Organisation** (short org), **Location** (only if set).

## 3. Body (scrolls)

Grid `minmax(0, 1fr) 300px`, gap 48, padding `32px 48px 48px`; single column under the shared breakpoint. Main column gap 40. Section titles: mono 12 uppercase accent, weight 400. Every block is hidden when its data is empty.

1. **Photo / video** — the shared media viewer.
2. **Overview** — first paragraph = the timeline box's short description (same text, one source), then `overview[]`. 17px, lh 1.7, `#3E4A42`.
3. **What I did** — `<ul>` of `tasks[]`, gap 10: 20px tint circle with an accent check icon + text (16px, lh 1.6).
4. **Projects** — projects whose `experienceId` is this entry (any lane) plus `relatedProjectIds`. Grid `repeat(auto-fill, minmax(240px, 1fr))`, gap 12. Card button = the education project card plus the dates line (mono 11 muted, "Feb 2024 – Jun 2024") between the title and the 2 skill chips. Opens the project pop-up in place.
5. **Prev / next** — the project pop-up's nav component (`<nav aria-label="More experience">`, two columns, top border): "← Previous · {org short}" / "{org short} · Next →" over the role title. Order = timeline order (oldest first); hide the missing side.

**Sidebar** (sticky `top: 0`, column, gap 16):
- **Skills gained** card (same as the education sidebar): groups **From the role** (`skills[]`) and **From projects** (skills of §3.4), each skill once, canonical names/aliases from `skills.json`, placeholders skipped, empty groups hidden. Chips open the shared skill pop-over.
- **At the same time** card (white, radius 20, padding `22px 14px 14px`; title Bricolage 20): rows (button, padding 8, radius 12, hover `#E6EEE8`) with a mono 10 uppercase kind, title 14/600, sub 13 muted and an accent "→":
  - **Studies** — each degree whose dates overlap this role by at least one month (strictly overlapping, not just touching) → opens that education pop-up. Sub: "UAB · dual degree".
  - **Experience** — other roles that overlap → switch to that experience.
  - **Venture** — BitSpace if it overlaps and isn't already in this role's projects → opens the BitSpace project pop-up.
- Hide the whole sidebar if both cards are empty.

## 4. Changes elsewhere

- **Skills section:** role skills count as uses. Each use = `{ xpKey, title: role, org }`; the meta line becomes e.g. "Used in 2 projects · 1 role · 1 degree" (omit zero parts, singular/plural); clicking a role use opens the experience pop-up.
- Opening/switching an experience pop-up resets the media index and closes any open info pop-over. The pop-over stays rendered outside the pop-up (as done for education).

## 5. Accessibility & motion

- Dialog semantics, focus trap, Esc and focus return as the other pop-ups (focus returns to the work box's button).
- The timeline button has a descriptive `aria-label`; the "View details →" hint is `aria-hidden`.
- Reduced motion: no FLIP/stagger, no pulsing dot.
- Mobile (≤700px): single column, sidebar below the main column (not sticky), nav buttons stack if needed.
