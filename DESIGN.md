# DESIGN.md — portfolio v2

The visual language of jan-moran.com. Tokens live in `src/styles/tokens.css`; this file explains how to use them and specifies every finished component. Exact markup for each section is in `docs/design-reference/portfolio-v2.dc.html`.

**Personality:** light, calm, engineered. A warm off-white page, near-black ink, one dark green accent used with intent, a monospace voice for labels and data. No gradients-as-decoration, no emoji, no glassy effects.

---

## 1. Foundations

### Colour

| Token | Hex | Use |
|---|---|---|
| `--color-bg` | `#F6F5F0` | Page ground, cream sections |
| `--color-surface` | `#FFFFFF` | Alternate sections, cards on cream |
| `--color-tint` | `#E6EEE8` | Pale green: pills, placeholders, selected rows |
| `--color-tint-2` | `#D6E2D9` | Second pale green (alternating fills) |
| `--color-ink` | `#142019` | Headings, primary text, outlines |
| `--color-ink-2` | `#3E4A42` | Body copy, nav links |
| `--color-muted` | `#4A564E` | Labels, captions, dates |
| `--color-accent` | `#1E4D3A` | Dark green — CTAs, highlights, green sections |
| `--color-on-accent` | `#F6F5F0` | Text on green |
| `--color-on-accent-soft` | `rgba(246,245,240,.16)` | Translucent tile on green — unused since the work boxes got real logos |
| `--color-overlay` | `rgba(20,32,25,.45)` | Pop-up backdrop |
| `--color-overlay-light` | `rgba(20,32,25,.40)` | Language notice backdrop (+ `blur(3px)`) |
| `--color-nav-glass` / `-solid` / `-line` | `rgba(246,245,240,.58)` / `.94` / `rgba(20,32,25,.10)` | Phone navbar glass, its no-blur fallback, its border |
| `--color-accent-on-photo` | `#9BE3B4` | Phone hero: "Ricardo" on the photo |
| `--color-hero-cv-bg` / `--color-hero-cv-border` | `rgba(20,32,25,.25)` / `rgba(246,245,240,.8)` | Phone hero: Download CV over the photo |
| `--color-line-soft` | `#EEF0EA` | Phone About: lines between education rows |
| `--gradient-hero-photo` (`-short`) | ink 0 → .55 → .92, from 38% (22% on short phones) | Phone hero legibility gradient |
| `--hero-photo-focus` | `50% 20%` | Phone hero photo `object-position` |
| `--color-on-accent-faint` | `rgba(246,245,240,.10)` | Phone Experience: project boxes on the current-role card |
| `--color-gold-glow` | `rgba(217,174,58,.12)` | Phone Achievements: award cards and won chips on ink |
| `--color-gold-on-dark` | `#E9C766` | Phone Achievements: gold text on ink |
| `--color-heart` | `#C2453D` | Phone footer: the ♥ |
| `--color-media-chip` | `rgba(20,32,25,.6)` | "1 / N" counter on pop-up media |
| `--color-line` | `#DEE2DA` | Borders, dividers |
| `--color-line-dashed` | `#A9B3AA` | Dashed timeline gaps |
| `--color-gold` | `#D9AE3A` | Trophy badge, borders of won items |
| `--color-gold-ink` | `#3B2A05` | Icon on the gold badge |
| `--color-gold-dark` | `#7A5C0E` | Gold text on cream |
| `--color-gold-soft` | `#F2D27A` | Gold text and icons on green |
| `--color-gold-bg` | `#F6E7B8` | Result and winning-year pills |
| `--color-gold-text` | `#5C4409` | Text on `--color-gold-bg` |
| `--color-gold-tint` | `rgba(217,174,58,.16)` | Won chip on green |
| `--color-gold-wash` | `#FBF3DC` | Won chip on cream (education Sidequests) |
| `--color-live-dot` | `#9BE3B4` | Pulsing dot on the experience pop-up's "Current" chip |
| `--color-on-accent-border` | `rgba(246,245,240,.4)` | Chip outline on green |
| `--color-on-accent-rule` | `rgba(246,245,240,.25)` | Hairline on green |
| `--color-veil` | `rgba(246,245,240,.74)` | Over an award card's blurred photo |
| `--color-on-accent-strong` | `rgba(246,245,240,.6)` | Outline button on green (LinkedIn in Contact) |
| `--color-error` | `#A4372B` | Field errors, failed send |
| `--color-placeholder` | `#6B756E` | Input placeholders (4.7:1 on white; the prototype's `#7C867F` fails 4.5:1) |

Rules:
- Green is an **accent**, not a fill for everything: CTAs, one word in a heading, the current role, and three full-bleed bands (Achievements, Contact, Footer).
- Gold means **won**, and appears only on awards and won contests.
- On green, text is `--color-on-accent`; secondary text on green uses `opacity: .85`, never a grey.
- Section backgrounds alternate cream / white with a 1px `--color-line` border between them. Green bands break the rhythm on purpose.

| Section | Background |
|---|---|
| Nav | `--color-nav-bg` (`rgba(246,245,240,.92)`) + `backdrop-filter: blur(8px)`, bottom border |
| Hero | cream |
| 01 About | white, top + bottom border |
| 02 Experience | cream (full-bleed timeline) |
| 03 Projects | white, borders (carousel full-bleed) |
| 04 Achievements | green |
| 05 Skills | cream |
| 06 Gallery | white, top border |
| 07 Contact + Footer | green |

### Typography

| Role | Font | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Hero name | Bricolage Grotesque | `--fs-hero` | 700 | .95 | -0.03em |
| Section H2 | Bricolage Grotesque | `--fs-h2` | 700 | 1.05 | -0.02em |
| About H2 | Bricolage Grotesque | `--fs-h2-about` | 700 | 1.08 | -0.02em |
| Pop-up title | Bricolage Grotesque | `--fs-popup-title`; next to a logo `--fs-popup-title-beside` (`clamp(32px,4vw,50px)`) | 700 | 1.02 | -0.02em |
| Card title | Bricolage Grotesque | 24–30px | 700 | 1.1 | -0.01em |
| Lead | Inter | 20px | 400 | 1.55 | — |
| Body | Inter | 17px | 400 | 1.6–1.7 | — |
| Small / chips | Inter | 15px | 500 | — | — |
| Section label | JetBrains Mono | 13px | 400 | — | — |
| Meta / dates | JetBrains Mono | 12px | 400 | — | 0.04–0.06em |
| Eyebrow (uppercase) | JetBrains Mono | 12px | 400 | — | 0.06–0.14em, uppercase |
| Micro (`--fs-micro`) | JetBrains Mono | 11px | 400 | — | Timeline gap labels, `[Logo]` placeholder |

Mono is the "data voice": section numbers, dates, durations, tags, codes (EN, CA…), placeholders.

### Layout & spacing

- Container: `max-width: 1200px; margin: 0 auto; padding: 0 24px`.
- Section padding: `96px` top/bottom (About uses 72px).
- **Section header pattern:** mono label `0N — Name` in accent (13px, 12px below) → H2. Optional right-aligned muted note, bottom-aligned (`flex-wrap`, `justify-content: space-between`).
- Common gaps: 8 / 10 / 12 / 14 / 16 / 20 / 24 / 32 / 40 / 48 / 56 / 64px.
- Everything wraps: use `flex-wrap` and `grid-template-columns: repeat(auto-fit, minmax(Npx, 1fr))`. No layout should need media queries except where noted.

### Radii

pill `999px` · xl `28px` (hero photo, modal) · card `22px` · md `20px` · tile `18px` (pop-up cards, carousel items) · sm `16px` · xs `14px` · lane `12px` · logo `10px` · xxs `8px` (rows inside the chip pop-over).

### Motion

- Default transition `.2–.25s ease`; box geometry `.3s ease`; entrances use `cubic-bezier(.2,.7,.2,1)`.
- Press feedback: `transform: scale(.96)` on `:active`.
- Hover styles also apply on `:focus-visible`.
- `--shadow-lift` `0 8px 20px rgba(30,77,58,.12)`: education pop-up bars and cards on hover / focus, with an accent border and `translate: 0 -2px`.
- `--shadow-lang-pop` `0 16px 36px rgba(20,32,25,.16)`: About language pop-over. `--shadow-ok-hover` `0 8px 18px rgba(30,77,58,.25)`: the language notice's primary button on hover / focus.
- `prefers-reduced-motion: reduce` → no transitions/animations; end states only.

---

## 2. Components

### Buttons

| Variant | Rest | Hover / focus |
|---|---|---|
| **Hero CTA (filled)** — "Contact me" | accent bg, on-accent text, 1.5px accent border, h 52, pad 0 26, pill | stays accent, grows to h 58 / pad 0 32, `--shadow-button-hover` |
| **Hero CTA (outline)** — "Download CV" | transparent, 1.5px ink border, ink text | becomes accent fill + on-accent text + accent border, grows like above |
| **Social circle** (GitHub, LinkedIn, YouTube) | 52×52 circle, white bg, 1.5px ink border, 20px icon | accent fill, on-accent icon, 58×58, shadow |
| **Nav "Contact"** | accent filled pill, h 44, pad 0 20 | transparent bg, accent text, inset 1.5px accent ring |
| **Light on green** (contact email) | cream bg, ink text, h 56, pill, pad 0 28, 600/17, ↗ icon | no change (it's the main action) |
| **Ghost on green** (contact LinkedIn) | transparent, cream text, 1.5px `--color-on-accent-strong` border, h 56 | cream fill, ink text |

Hero buttons: `box-sizing: border-box`, `flex-shrink: 0`. Their row has a **fixed min-height of 64px** so growing buttons never move the content above (siblings may slide sideways — intended). All buttons: `:active { transform: scale(.96) }`.

### Hover underline (nav links, language code)

A 2px accent bar drawn with `background-image` that grows left→right: `background-size: 0% 2px → 100% 2px`, `.25s ease`. No `text-decoration`.

### NavBar ✅

- Sticky, translucent cream (see table), bottom border, inner container `padding: 14px 24px`, `flex-wrap`, space-between.
- Left: Jan's logo `src/assets/jm-logo.svg` at 36×36 (decorative, `alt=""`; the same file is `public/favicon.svg`) + "Jan Moran Ricardo" (Bricolage 700, 22px, ink).
- Right (gap 4px 22px, 15px/500): About · Experience · Projects · Achievements · Skills · Gallery (hidden until the section exists) (ink-2, hover underline) · **Contact** (filled pill) · **Language picker**.
- Order of links = order of sections on the page. If sections change, update the nav.

### Language picker ✅

- Trigger: mono 14px/500 code (`EN`), small chevron (down when closed, up when open), no border, ≥44×44 target. Underline shows on hover/focus **and while open**.
- Menu: 210px wide, white, 1px line border, radius 14, `--shadow-menu`, 6px padding, opens below-right (`top: calc(100% + 10px); right: 0`); when the button is too close to the left edge (wrapped mobile nav) it opens below-left instead.
- Rows: h 44, radius 10, gap 12: code (mono 13, accent, 24px wide) + native name (Inter 15/500, flex 1) + level on the right (mono 11, muted: "Native", "C1", "A2", "A1"; "Native" is `language.native` from the page language's `ui.json`, capitalised — same in the About pop-over badge). Selected row bg `--color-tint`; others hover `--color-tint-hover`. No checkmark.
- Languages and levels come from `src/assets/JSONs/languages.json` (`docs/LANGUAGES.md`), in this order: EN English · CA Català · ES Español · DE Deutsch · LT Lietuvių.
- Choosing a language switches the site to it (`docs/TRANSLATING.md`): a language with other texts reloads the page at the same scroll position, with `?lang=<id>` in the address. The choice is remembered in `localStorage`.
- Behaviour: click toggles; choosing closes; **Esc and outside click close** (the prototype lacked outside-click — implement it). Use `aria-haspopup`, `aria-expanded`.

### Hero ✅

- Section: `min-height: clamp(620px, calc(100vh - var(--nav-height)), 960px)`, flex-wrap row, `align-items/align-content: center`, gap 64, padding `56px 24px 112px`.
- Left column (`flex: 1 1 520px`):
  - Eyebrow: 28×2px accent rule + "Telecom & Computer Engineer · Entrepreneur" (mono 14, accent, 0.04em).
  - H1: "Jan Moran" / line break / "Ricardo" in **accent**.
  - Lead (20px, ink-2, max 540px), 28px above.
  - CTA row, 40px above: Contact me · Download CV · 1×32px divider (`--color-line-strong`, margin 0 6px) · 3 social circles.
- Right column (`flex: 0 1 400px; min-width: 260px`): photo, radius 28, aspect 519/589, cover. Behind it an accent block offset `inset: 24px -24px -24px 24px`, radius 28. Floating badge bottom-left (`left:-20px; bottom:36px`): white, radius 14, `--shadow-badge`, 10px status dot + "Open to opportunities".
- Scroll cue: centred at bottom 24px — "SCROLL" (mono 12, 0.14em, muted) + down arrow, links to `#about`.

### 01 About ✅

- Label row on its own line above both columns (so the columns' tops align).
- Two columns, `align-items: flex-start`, gap 48:
  - Left (`flex: 1.5 1 480px`): H2 "Dual engineer **& entrepreneur**" (the "& entrepreneur" in accent), then two 17px/1.7 paragraphs, ink-2, max 600px.
  - Right (`flex: 1 1 360px`), stacked 12px:
    - **Education card**: cream on white, radius 20. Header row: "EDUCATION" (mono 12 uppercase muted) + "Dual degree" outline pill (accent). Two rows split by a line: 40×40 accent icon tile (radius 12; antenna icon for Telecom, monitor for Computer) + degree (17/600) + "Universitat Autònoma de Barcelona · 2021 – 2026" (14, muted). The rows are plain text, not links: the education pop-ups look odd opened from here and get redesigned in v3 (the desktop timeline's study lanes still open them).
    - **Languages card**: cream, radius 16. "LANGUAGES" label (96px column) + codes in mono 15, from `languages.json`: **CA ES EN** (Native / C1+: 700 ink) · DE LT (400 muted), separated by a `--color-line-dashed` "·". Each code is a `<button>` that switches the site to that language (`aria-label="German, A2"`, `aria-pressed` on the current one, padding 3px 7px, radius 8, an invisible 44px-tall hit area; hover/focus tint, keyboard focus adds a 2px accent ring) with a CSS pop-over above it: 224px white card, radius 14, `--shadow-lang-pop`, English name (Bricolage 19) + native name, level badge (Native: accent fill; CEFR: tint), a 6-segment A1–C2 bar and the CEFR note (the pop-over doesn't mention the switching). It shifts to stay 12px inside the viewport, with the arrow still on the chip. Mouse / keyboard: click or Enter switches. Touch: the first tap shows the pop-over, a second tap on the same chip switches, a tap elsewhere hides it. Below a 1px line: pen icon + note (12px muted) "This site is available in every language I speak".

### 02 Experience ✅

Full spec in `docs/TIMELINE.md`. Visual summary:
- Header in the normal container; the timeline itself is **full-bleed** (edge to edge).
- Lanes top→bottom: two studies bars (pale greens), BitSpace bar (white, accent border, open-ended fade), work boxes (white; the current role in accent), axis line with dates and duration pills.
- Hover on a work box → it grows upward and shows its description; its projects slide out from behind it; upper lanes fade to 18%.
- Studies bars, BitSpace bar and project boxes are clickable → open the pop-up (project or education).

### 03 Projects ✅

Full spec in `docs/PROJECTS_SECTION.md`. White section, top and bottom borders; container padding `96px 24px 0` (the carousel supplies the bottom spacing). Header: label, H2 "Things I've built", "More on GitHub ↗" on the right. Cards come from the project JSONs: `pinned` (1–3) sets the pinned order, everything else goes to the carousel, newest first. `cover` overrides the card image (default: first image in `media`); with no image, a rotating placeholder (`--color-tint` / `--color-accent` / `--color-tint-2`).

- **Pinned cards:** grid `repeat(auto-fit, minmax(300px, 1fr))`, gap 20, cream, radius 22. 16:10 image, pin badge (38px cream circle, pin rotated −35°), green skill chips (first 3), title. **The card never changes height:** an invisible copy of the text reserves the resting height, and the visible panel is anchored to the bottom.
- **Pinned hover / focus:** the panel grows upward over the image (`.35s`), showing summary + "View project →". Card lifts 4px with `--shadow-card-hover` and an accent border; image scales 1.04; badge turns accent and the pin swings to 0° (`--ease-spring`).
- **Carousel:** full-bleed, no label, edge fade 48px, rendered twice for a seamless loop (the second copy is hidden from keyboard and screen readers). Auto-scrolls 0.45px per frame; pauses on pointer over it, keyboard focus inside, touch, an open pop-up or off-screen. Never auto-scrolls with reduced motion.
- **Carousel items:** height 168, white, radius `--radius-tile`, image 224px wide. Hover / focus opens a 300px info panel to the right (title, chips, "View project →"), pushing later items; accent border and `--shadow-item-hover`. A focused item scrolls fully into view once expanded.
- **Touch (`hover: none`):** pinned summary and carousel panel always open.
- Click on either opens the project pop-up from that element.

### 04 Achievements ✅

Full spec in `docs/ACHIEVEMENTS_SECTION.md`. Full-bleed green band, padding `96px 24px`. Header: label (cream at .85), H2 "Awards & hackathons", one-liner "Not every lesson is on the map." on the right. Content comes from `achievements.json`.

- **Award cards:** grid `repeat(auto-fit, minmax(260px, 1fr))`, gap 16, cream, radius 22. Gold kicker, title 30px, 36px gold trophy badge. An invisible ghost sets the slot's height, so the grid never moves. A photo sits blurred behind the text under `--color-veil`.
- **Card hover / focus:** gold border, `--shadow-award-hover`, badge tilts (`--ease-spring`). Cards with a photo unroll to exactly twice their height over the rows below (`.5s`), with the sharp photo in the top half. `z-index` drops only after the card has collapsed. An image path that doesn't resolve counts as no photo.
- **Rows:** "Also competed in" and "Took part in", newest first, one hairline above the first row only. Fixed 168px label (above the strip at ≤640px); the chip strip scrolls sideways with a 48px right-edge fade.
- **Chips:** 15px outline pills, min height 44, years in mono 12. Hover / focus / open: cream fill, ink text. Won: gold border, `--color-gold-tint`, trophy, years in `--color-gold-soft`, which turn `--color-gold-dark` on the cream fill.
- **Pop-over:** teleported to `<body>`, 300px, radius 16, `--shadow-popover`, 12px above the chip and kept 16px inside the viewport. It flips below the chip when there's no room above, and the arrow follows the chip. Rises 6px, 180ms. Opens on mouse hover, keyboard focus or tap. Closes 140ms after the pointer leaves, and on Esc, tap outside, page scroll or its own row scrolling.
- **Keyboard:** Tab from an open chip enters the pop-over's link, then continues to the next chip.

### 05 Skills ✅

Full spec in `docs/SKILLS_SECTION.md`. Cream, padding `96px 0`. Header in the container: label, H2 "What I work with". The list merges `skills.json`, every project's `skills` and `experience.json`, through aliases and `hidden`, skipping `[…]` placeholders, sorted A→Z and dealt round-robin into 5 rows.

- **Rows:** full-bleed, 20px between chips, 64px edge fades. Rows 1, 3, 5 move left → right and rows 2, 4 right → left, at `.42 / .50 / .36 / .46 / .40` px per frame. Each set is rendered 4 times; only the first copy is reachable by keyboard and screen readers.
- **Pausing:** each row stops on its own for pointer over it, keyboard focus, touch or its chip's open pop-over. All stop while a project pop-up is open, and off-screen. No movement with reduced motion: rows are plain scrollers. They share one animation loop with the projects carousel (`useMarquee`).
- **Chips:** pills `10px 18px`, 16/500. Featured: accent fill, cream text. Others: white, ink, 1px line. Hover / focus / open: lifts 2px, `--shadow-chip-hover`, accent border. Keyboard focus adds the outline, and lifts the fade on that row.
- **Pop-over:** the same one as Achievements. Type pill ("Core skill" / "Skill"), name, "Used in N projects" or "Not linked to a project yet", note, then a line and one 44px row per project: title on the left, org + "→" on the right, `--color-tint` on hover. A row closes the pop-over and opens that project, growing from the row. A marquee scrolling doesn't close the pop-over.

### 07 Contact ✅

Full spec in `docs/CONTACT_SECTION.md`; backend and setup in `docs/CONTACT_SETUP.md`. Green, container padding `96px 24px 40px`.

- **Header:** wraps, bottom-aligned, gap 32. Left (`flex: 1 1 480px`): label `07 — Contact` (cream, .85), H2 "Let's build / something." at `--fs-contact`, line-height 1, -0.02em; lead 18px, .9 opacity, max 460px. Right: the email button above "Message me on LinkedIn", both the same width (see Buttons).
- **Form card:** 56px below, cream, radius 22, padding `clamp(24px, 4vw, 40px)`. Top row: H3 "Or write to me right here" (Bricolage 28) + mono 12 note. Fields Concept + Email in `repeat(auto-fit, minmax(260px, 1fr))`, gap 16, then Message (textarea, min 160px). Inputs: white, 1.5px `--color-line`, radius `--radius-lane`, min-height 48, 16px text, `--color-placeholder`; focus → accent border + `--shadow-focus-ring`; invalid → `--color-error` border and a 13px error line below. Hidden honeypot `website`.
- **Footer row:** min-height 73 (the Turnstile widget, 300×73), wraps; left = Turnstile (Managed, light, loaded when the form is ~600px from the viewport) + privacy note 13px muted; right = the hero-style "Send message" button with a paper plane. It grows into 6px margins it already reserves, so the row never re-wraps on hover. Sending: "Sending…", disabled, `cursor: progress`.
- **Validation (on submit):** concept required; email optional but valid; message ≥ 10 characters. Focus goes to the first invalid field; an error clears as soon as that field is edited. Submitting before Turnstile has a token shows "Please complete the security check first."
- **Success** (only after HTTP 200, `role="status"`): replaces the form in the same card, at least the form's height. 64px check circle that pops in, a ring ripple and a drawn tick; "Message sent!" (focused); text with or without the visitor's email; "What you sent" recap (concept + message clamped to 3 lines); outline "Send another message" → empty form, focus on Concept. Reduced motion: no animation, end state shown.
- **Failure** (`role="alert"`, `--color-error`): fields kept, focus back on the button, message with a `mailto:` link. Turnstile resets after every submit.

### Footer ✅

Green, container padding `0 24px 40px`. Top hairline `--color-on-accent-rule`, padding-top 24; wraps, space-between, gap 12; mono 13. Left: "© {year} Jan Moran Ricardo · with ♥ from Barcelona" (heart `role="img" aria-label="love"`). Right (`<nav aria-label="Elsewhere">`, gap 20): Email · LinkedIn · GitHub · YouTube · CV (download). Links are cream, 44px tall, thicker underline on hover/focus.

### Project pop-up ✅

Full spec, data schema and behaviour in `docs/PROJECT_POPUP.md`. Opens from a project box or the BitSpace lane. Every block renders only when its data exists.

- **Shell:** fixed overlay, `--color-overlay` + `blur(4px)`, click to close. Card `min(1100px, 100% − 48px)` × `min(840px, 100vh − 48px)`, cream, radius 28, `--shadow-modal`. Grows out of the clicked element (FLIP, `.38s`) and shrinks back on close (`.3s`); after switching project it fades and drops 12px instead. Header pieces and body fade up 10px in sequence.
- **Header (fixed):** kind pill + experience chip + 48px close button (hover: accent fill, rotate 90°), title `--fs-popup-title`, tagline 18/1.55 ink-2, facts strip with 1–4 equal columns.
- **Body (scrolls):** `minmax(0,1fr) 300px`, gap 48, or one column when there is no sidebar. Main: media viewer, Overview, How it works (cards, radius `--radius-tile`), Outcome (first card accent), prev/next. Sidebar (sticky): Built with, Links (first link ink border; hover accent fill), Projects at ORG with mini timeline. Nothing to show: dashed "on its way" note.
- **Media:** 16:9 frame, radius 20, `--color-tint` background, so the pop-up never changes height. Images near the frame's shape fill it, others show whole on pale bands; `fit` and `focus` override. Counter chip `--color-media-chip`. Only the selected item is mounted. YouTube is a thumbnail until clicked, then a `youtube-nocookie` iframe.
- **Mobile (≤700px):** full-screen sheet that slides up (`.34s`) and down (`.26s`), title 34px, one column, sidebar below and not sticky, facts 2×2, media 4:3.
- **Access:** `role="dialog"`, `aria-modal`, `aria-labelledby`; focus moves in on open and back to the trigger (or the timeline) on close; Tab trapped; Esc and browser Back close; page scroll locked; `#project/<id>` links open it directly.

### Education pop-up ✅

Full spec, data and behaviour in `docs/EDUCATION_POPUP.md`. Same shell as the project pop-up; opens from a studies bar on the timeline, from a skill pop-over, and from `#education/<id>` links.

- **Header (fixed):** pills Education (outline) · type chip · "Dual degree" chip; title, tagline; "Studied together with … →" link (44px tall, switches in place); facts Dates · Duration · Institution, + Final grade / Credits when set (shared `DetailFacts`).
- **Body:** `minmax(0,1fr) 300px`. Main: thesis bar (graduation tile, "Bachelor's thesis", title, dates hidden ≤700px, "View →"), media (empty image = green `[alt]` tile), Overview, Year by year, Internships, Projects, Sidequests. Sidebar (sticky; below the main column on mobile): "Skills gained".
- **Year by year:** horizontal scroller, 300px cards, right-edge fade, starts on the newest year. Hover / focus lifts the card and reveals the "Also that year ↓" peek without moving anything below (padding and margin swap, outer height constant). One card open at a time: jobs (accent dot), projects (green dot, open in place), contests (gold dot if won, grey otherwise). Empty: "Just the degree this year."
- **Internships:** accordion rows (40px short-name tile, role, organisation, dates, ↓). Open: description + compact project cards (48px thumb) that open in place.
- **Projects:** projects tagged with the degree in `educationIds`, thesis excluded; cards with a 64px thumb, year and the first two skills. Hidden when none are tagged.
- **Sidequests:** awards, contests and programmes during the degree as chips (won: gold border, `--color-gold-wash`, trophy); same pop-over as Achievements.
- **Skills gained:** groups From the degree / my thesis / projects / internships, each skill once; tint chips that open the skill pop-over.
- **Chip pop-over inside the pop-up:** z-index 110 (above the modal's 100); Esc closes only the pop-over first; scrolling the pop-up body or the year scroller closes it; switching content closes it.

### Language notice ✅

Spec in `docs/LANGUAGES.md` §4. Shown when switching to German or Lithuanian (the languages with a `notice` in `languages.json`) — every time, also when a page loads in one of them (a `?lang=` link or the browser language). Closing it always goes back to English, so the navbar never shows DE / LT over the English site.

- Overlay above everything (z 140): `--color-overlay-light` + `blur(3px)`, fades in .2s, click to close.
- Card `min(460px, 100%)`, cream, radius 24, padding `28px 28px 24px`, `--shadow-modal`, gap 16; enters from `translateY(14px) scale(.96)` (.32s). 48px accent tile with the code · title (Bricolage 24) + "Deutsch · A2" (mono 12, level in a tint pill) · the body in that language (17/1.6) · the English version (14/1.6 muted, top line) · one button, right-aligned, h 46, accent: "I understand, back to English" (`language.understood` in `ui.json`; hover lifts 1px, `--shadow-ok-hover`). It, Esc and the backdrop all close the notice and switch the site back to English. The `ok` / `toEnglish` texts in `languages.json` are kept but unused.
- Texts come from `languages.json` exactly as written — never translated or edited.
- Focus starts on OK, Tab is trapped, Esc closes, focus returns to the language button. Reduced motion: no animations.

### Experience pop-up ✅

Full spec, data and behaviour in `docs/EXPERIENCE_POPUP.md`. Same shell; opens from a timeline work box, from a skill pop-over's role row, from "At the same time" and prev/next, and from `#experience/<id>` links.

- **Work box:** the whole box is a transparent `<button>` (`aria-label="Open experience: {role}, {short}"`); the logo link sits above it and still opens the website. Focus expands the box like hover, with a 2px accent ring on the box (offset 3). "View details →" (14/600, bottom-right 22/20) fades in with the description: accent on white, cream on the current box. A press that drags more than 6px isn't a click. Touch: first tap expands, second opens.
- **Header:** pills Experience (outline) · type chip · Current (accent, 7px `--color-live-dot` pulsing 1 → .35 over 1.8s). Identity row: the organisation's logo, 96×80 `contain` with no background (72×60 on mobile; no logo → 64px tint tile with the short code), then the role (`--fs-popup-title-beside`), `organization.fullName` and "Website ↗" (44px target). Tagline, then facts Dates · Duration · Organisation · Location.
- **Body:** media viewer, Overview (box description + `overview[]`), What I did (20px tint check circles), Projects (shared `DetailProjectGrid` with a dates line), prev/next (shared `DetailPager`, "← Previous · CVC" / "EYE · Next →").
- **Sidebar:** Skills gained (shared `DetailSkillsCard`: From the role / From projects) and At the same time (white, radius 20; rows: mono 10 kind, 14/600 title, 13 muted sub, tint hover). Overlap is strict: sharing only the boundary month doesn't count.

### Phone (≤ 700px) — part 1: navbar, menu, hero, About ✅

Spec `docs/PHONE_PART1.md`; references `docs/design-reference/PhoneHome.dc.html` (navbar, hero, About only) and `PhoneMenu.dc.html`. Same components with `@media (max-width: 700px)` rules — desktop is unchanged (checked pixel for pixel at 1440). `--nav-height` is 60px on phone (sections scroll to just under the bar). Experience and below keep their old responsive behaviour until the next parts.

- **Navbar:** sticky, 60px including its border, frosted glass: `--color-nav-glass` + `blur(16px) saturate(1.4)`, border `--color-nav-glass-line` (`--color-nav-glass-solid` without `backdrop-filter`). Padding `0 12px 0 20px`. Left: 34px logo + "Jan Moran" (Inter 15/600; " Ricardo" hidden), `aria-label="Jan Moran Ricardo, back to top"`. Right: only the menu button — 44px circle, 1.5px ink border, white, two-line icon, `aria-expanded` / `aria-controls="phone-menu"`. Section links, Contact and the language picker are hidden.
- **Menu** (`layout/PhoneMenu.vue`, z 120 — under the language notice): full-screen cream sheet, `role="dialog"`. Top bar like the navbar with a 44px ink close button (cream ×). Sections (`<nav aria-label="Sections">`): rows ≥ 56px, bottom line, number (mono 12 muted, 22px) + name (Bricolage 700 30/1.1); numbers follow the section labels (no Gallery yet, so Contact is 07); the section in view when it opens is accent (`aria-current="location"`). Bottom: 5 language buttons (grid, gap 6, h 52, radius 12, code mono 14/700 over level mono 10 at 80%; selected = accent fill, `aria-pressed`) and Contact me (accent) / Download CV (ink outline), 2 columns, h 52, pill, 14/600 on one line. Opens with a 200ms fade + 8px slide (none with reduced motion); scroll locked; focus starts on Close, Tab trapped, Esc closes, focus back on the menu button. A section link or Contact closes it and scrolls there; a language closes it and switches (DE / LT show their notice, which returns focus to the menu button); it closes itself above 700px.
- **Hero:** full screen under the bar — `100svh` (fallback `100vh`), min 560px, `margin-top: -60px`, ink while loading. The photo fills it (`object-fit: cover`, `object-position: var(--hero-photo-focus)` = `50% 20%`, the one value to tweak); phone loads a WebP of the same photo (26 KB instead of 66), desktop keeps its JPEG. `--gradient-hero-photo` over it (`--gradient-hero-photo-short`, starting higher, on phones ≤ 720px tall). Bottom block (padding `0 20px 36px`, gap 24): name 60px, "Jan Moran" cream, "Ricardo" `--color-accent-on-photo`; two buttons, 2 columns, h 52, gap 10, text 14/600 on one line (fits "Descarrega el CV" at 360): Contact me (cream fill, ink → `#contact`) and Download CV (`--color-hero-cv-bg` fill, `--color-hero-cv-border` border, cream). No growing on hover. Eyebrow, summary, socials, divider, backdrop, badge and "Scroll" are hidden on phone only. Text contrast measured on the photo: ≥ 4.8:1 at 360–430 wide (4.48:1 for "Ricardo" on a 568px-tall screen; large text needs 3:1). This hero is experimental — every phone rule is in one `@media` block in `HeroSection.vue`.
- **About:** padding `48px 20px`, column, gap 18. Label mono 12 uppercase; title 38/1 with "& entrepreneur" on its own line, in ink. Only the first and the last of the desktop paragraphs (`about.paragraphs`), 16/1.65, 12px apart. Education: outlined card (1px line, radius 18), header "EDUCATION · DUAL DEGREE" (mono 11), rows ≥ 64px with a `--color-line-soft` top line: short degree name (16/600) over "UAB · 2021 – 2026" (13 muted); plain rows, no arrow, no pop-up (v3). Languages: cream card, radius 18, padding 16, "LANGUAGES" over one row of equal tiles (h 56, radius 12, code mono 15 over level mono 10): CA ES EN white with a line border, 700 ink, level accent · DE LT transparent, muted; tap shows the same pop-over as desktop (kept on screen), tapping again switches. No "every language I speak" line.

### Phone (≤ 700px) — part 2: Experience ✅

Spec `docs/PHONE_PART2_EXPERIENCE.md`; reference `docs/design-reference/PhoneHome.dc.html` (`<!-- EXPERIENCE`, `.xpc`). On phone `ExperienceSection` mounts `experience/ExperienceCards.vue` instead of the timeline (a `matchMedia` `v-if`: the timeline, its lanes and edge zones aren't on the page at all). Desktop unchanged (checked pixel for pixel at 1440).

- **Section:** padding `48px 20px`, column, gap 18; label mono 12 uppercase; title 38/1. A list of cards, gap 18, newest first, from `experience.json`.
- **Entry:** dates above the card (mono 12 muted, `formatRange`, "· now" for the current role). Card radius 20, 1px line border, white; accent border when open. **Current role** (`isCurrent`, today inside its dates): accent card, cream text, cream-tint chevron (`--color-on-accent-soft`), divider `--color-on-accent-rule`, project boxes `--color-on-accent-faint` with `--color-on-accent-rule` border. Its logo tile stays white so dark logos stay readable (the reference had a cream tint).
- **Top part:** full-width `<button aria-expanded aria-controls>`, padding 18, gap 10: 44px logo tile (radius 12, tint, logo `contain` with 6px padding, else the short name in mono 10) · role (Bricolage 700 20/1.1) over organisation (13, 80%) · 28px chevron circle that turns 180° when open · the timeline box's description (14/1.55, 90%). Tapping toggles; one card open at a time; all start folded.
- **Bottom part:** grid row 0fr → 1fr, .25s (none with reduced motion), `inert` while folded. 1px divider, padding `14px 0 16px`. "PROJECTS · n" (mono 11, 75%), then a swipe row (gap 10, scroll-snap, padding / scroll-padding `0 18px`, no scrollbar) of 168px project buttons — image 16:10 (`projectCover`, else tint), title 14/600, month mono 10 — newest first (`projectsOfRole`), each opening its project pop-up. "View details →" (14/600) bottom right. A transparent button fills the whole bottom part under all that (`z-index 0`; heading and "View details" `pointer-events: none`), so any other tap opens the experience pop-up; in Tab order it comes after the project buttons. No projects → no heading and no row.
- **No jump:** the tapped card's top stays put — a card folding above it folds at once, then the page is scrolled back by the difference.

### Phone (≤ 700px) — part 3: Projects, Achievements, Skills, no Gallery ✅

Spec `docs/PHONE_PART3.md`; reference `docs/design-reference/PhoneHome.dc.html`. Each section swaps its desktop body for a phone component with `isPhone` (`composables/usePhone.js`, the one shared ≤ 700px flag); headers get phone styles (label mono 12 uppercase, title 38/1, padding `48px 0`, content inset 20px). Desktop unchanged (checked pixel for pixel at 1440 against `HEAD`).

- **Swipe rows:** flex, `overflow-x: auto`, hidden scrollbar, 20px side padding / scroll-padding so the next card peeks in, `tabindex="-1"` (the buttons are the Tab stops). A native swipe never fires a tap.
- **Marquee rows:** the desktop loop (`useMarquee`: one shared rAF loop, `scrollLeft`, so they can be swiped by hand too) with a new `duration` option (seconds per set). Pause on touch (1.5s after), off-screen, while a pop-up or their chip's sheet is open; with reduced motion one copy only, a plain swipe row. Copies are `aria-hidden`, buttons `tabindex="-1"`.
- **Projects** (`project/PhoneProjects.vue`): pinned cards in a snapping row (300px, radius 20, cream, 16:9 image, title Bricolage 22, summary 14/1.55, skill chips at the bottom; equal heights); pager dots (active 18×6 accent pill, others 6×6 `--color-line-strong`) following the scroll; "MORE PROJECTS" then the carousel as a marquee (38s a loop, 200px cards, 4:3 image + title 15/600); "More on GitHub ↗" outline pill. Taps → project pop-up (on phone: the "use a computer" notice).
- **Achievements** (`achievements/PhoneAchievements.vue`): the section is ink on phone, label `--color-accent-on-photo`, subline 15px at 75%. Award cards in a snapping row (290px, padding 20, radius 20, `--color-gold` border, `--color-gold-glow` fill, "★ Winner · 2025" mono 12 `--color-gold-on-dark`, event Bricolage 26, description 14 at 80%). "Also competed in" / "Took part in": label mono 11 at 60%, then one non-wrapping, non-moving swipe line of pill chips (h 44, 13px, `--color-on-accent-rule` border; won = gold border + glow + ★). Every tap opens the shared pop-over.
- **Skills:** 10 marquee rows (`skills/PhoneSkillRow.vue`, small chips: padding `9px 14px`, 14/500, `margin-right: 8px`; featured = accent), even rows move left, odd right, 34 / 40 / 46s cycling. `phoneSkillRows` in `useSkills.js` deals every skill round-robin, deterministically (91 skills today → 9–10 a row, each once; with fewer skills each would appear twice, shifted so it never shares a column with the row next to it). "Tap a skill to see where I used it." (13 muted) below.
- **Chip pop-over on phone:** `EventPopover` becomes a bottom sheet (full width, radius `20px 20px 0 0`, max 75vh, scrolls, slides up .22s, 44px close button top-right, no arrow). Same content and closers (button, Esc, tap outside, page scroll); a use inside opens its pop-up (on phone: the notice).
- **Gallery:** not on the page yet; on phone the numbering is 01–06 — the menu and the Contact label say 06 (`contact.label` with 07 → 06), desktop keeps "07 — Contact".

### Phone (≤ 700px) — part 4: Contact and footer ✅

Spec `docs/PHONE_PART4_CONTACT.md`. Same components with phone `@media` rules; the form's behaviour (validation, Turnstile, `/api/contact`, sent / error screens) is unchanged. Desktop unchanged (whole page checked pixel for pixel at 1440 against `HEAD`).

- **Contact:** cream section (not green), padding `48px 20px`. "06 — Contact" (mono 12 uppercase accent). Heading row: "Let's build / something." (Bricolage 44/.98, "something." accent; 40px under 375px wide so it never wraps) and a 48px round accent `mailto:` button with the mail icon (`contact.emailMe`). Intro text and the big email / LinkedIn buttons hidden (LinkedIn is in the footer).
- **Form card:** white, 1px line, radius 20, padding 18, gap 14, margin-top 24. Title Bricolage 20; the "Goes straight to my inbox" note hidden. One column; labels 14/600 (hint 13 muted); inputs 48px, radius 12, 1px `--color-line-strong`, cream, **16px** (no iOS zoom); message 4 lines (124px, resizable). `inputmode` / `enterkeyhint` / `autocomplete` set. Turnstile full width (compact under 300px of room, i.e. at 360). Send: full-width pill, h 52, no growing on hover. A focused field the keyboard covers is scrolled back into view (`visualViewport`).
- **Footer:** cream, top border `--color-line`, padding `28px 20px 36px`, centred column: links (Email · LinkedIn · GitHub · YouTube · CV, 15/500 ink, 44px tall, wrap, gap `4px 18px`, underline on hover / focus) over "© 2026 Jan Moran Ricardo · with ♥ from Barcelona" (13 muted, ♥ `--color-heart`).

### Phone: pop-ups not available yet

The project / education / experience pop-ups aren't designed for phones yet. On phone (≤ 700px) `useDetailModal` shows `layout/PhoneOnlyNotice.vue` instead of opening one — from any button, from a skill / achievement chip, and for `#project/<id>`-style links (the hash is dropped). Centred card like the language notice (cream, radius 24, `--shadow-modal`, max 400px, z 130): 48px tint tile with a laptop icon, the message (`phoneNotice.body`, 17/1.6) and one full-width accent button (`phoneNotice.ok`, h 48, pill). Button, Esc and the backdrop close it; focus starts on the button and returns to what was tapped; page scroll locked. Desktop opens the pop-ups as before.

### Drafts (🟡 — will be redesigned)

- **06 Gallery**: grid `auto-fill minmax(260px,1fr)`, rows 220px, some tiles span 2; captions as white chips bottom-left.

---

## 3. Accessibility checklist

- Contrast: all text/background pairs above meet 4.5:1 — don't introduce lighter greys.
- Targets ≥44px (nav links get 10px vertical padding; dots/icons sit in 44px buttons).
- Every interactive element is a `<button>` or `<a>`; icon-only ones have `aria-label`.
- Keyboard parity for hover features: timeline is focusable and arrow-key scrollable; step buttons work on click; clickable bars/boxes are buttons.
