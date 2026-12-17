# PHONE_PART1.md — phone layout, part 1: navbar, menu, hero, About

The phone version is being designed section by section. This part covers everything **down to and including About**. Experience, Projects, Achievements, Skills, Gallery, Contact and the footer keep their current responsive behaviour until later parts arrive — don't redesign them now.

Visual references (port values and behaviour, not the prototype's template syntax):
- `docs/design-reference/PhoneHome.dc.html` — the phone home page, 390px wide. Only the navbar, HERO and ABOUT blocks belong to this task; everything below `<!-- EXPERIENCE` is a draft for later.
- `docs/design-reference/PhoneMenu.dc.html` — the menu, opened.
- `assets/hero-ifest-pitch.jpg` — the hero photo (773×962, me on stage at iFest).

Tokens as in `DESIGN.md`: cream `#F6F5F0`, ink `#142019`, accent `#1E4D3A`, line `#DEE2DA`, tint `#E6EEE8`, muted `#4A564E`, body grey `#3E4A42`; Bricolage Grotesque / Inter / JetBrains Mono.

## 0. Where "phone" starts

Use the project's existing small-screen breakpoint (the earlier specs use **≤ 700px**). Everything here is the **same components** with phone styles — no separate mobile pages or routes. Desktop stays exactly as it is (including its hero), unless a rule below says otherwise. Test at 360, 390 and 430px wide, plus 700/701px around the breakpoint.

## 1. Navbar (phone)

- Sticky, `top: 0`, height **60px**, `z-index` above the page content but below the pop-ups/menu/notice.
- **Frosted glass:** `background: rgba(246,245,240,0.58)`, `backdrop-filter: blur(16px) saturate(1.4)` (+ `-webkit-` prefix), bottom border `1px solid rgba(20,32,25,0.10)`. Whatever scrolls under it (the hero photo first) shows through blurred. Fallback when `backdrop-filter` isn't supported (`@supports not`): `rgba(246,245,240,0.94)`.
- Content: padding `0 12px 0 20px`, space-between.
  - Left: link to top (`aria-label="Jan Moran Ricardo, back to top"`, min-height 44): 34px **JM** tile (radius 10, accent bg, cream text 15) + "Jan Moran" (15/600, ink).
  - Right: **only the menu button** — 44px circle, 1.5px ink border, white bg, two-line icon (20px, lines at y 8 and 16), `aria-label="Open menu"`, `aria-expanded`, `aria-controls`.
- **No language selector in the phone navbar** (it lives in the menu). The section links are hidden on phone too (they're in the menu).

## 2. Menu (phone) — keep exactly as designed

Full-screen sheet over the page (cream `#F6F5F0`), opened by the menu button.

- Top bar (60px, bottom border `#DEE2DA`): same JM + "Jan Moran" on the left; **close** button on the right: 44px circle, **ink fill**, cream × icon, `aria-label="Close menu"`.
- `<nav aria-label="Sections">`, padding `12px 20px 0`: list of the 7 sections (About, Experience, Projects, Achievements, Skills, Gallery, Contact). Each row: link, min-height 56, bottom border `#DEE2DA`, baseline-aligned: number "01"… (mono 12, muted, 22px wide) + name (Bricolage 700, **30px**, lh 1.1, -0.01em). The **section currently in view is accent-coloured** (reuse the desktop scroll-spy if there is one).
- Bottom block (padding `18px 20px 28px`, gap 16):
  - **Language buttons:** `role="group" aria-label="Language"`, grid of 5 equal columns, gap 6. Each: min-height 52, radius 12, code (mono 14/700) over level (mono 10, 80% opacity) — EN C1, CA Native, ES Native, DE A2, LT A1, in the same order as the desktop menu, data from `languages.json`. Selected: accent fill, cream text, `aria-pressed="true"`; others white with `#DEE2DA` border.
  - **Contact me** (accent fill, cream) and **Download CV** (1.5px ink outline) side by side, 2 equal columns, gap 10, min-height 52, pill, 16/600.
- Behaviour:
  - Opens with a quick fade/slide (≤ 250ms; none with reduced motion). Page scroll locked while open.
  - Focus moves into the menu (to the close button), Tab is trapped, Esc closes, focus returns to the menu button.
  - Tapping a section link closes the menu and scrolls to that section (account for the 60px sticky bar: `scroll-margin-top`).
  - Tapping a language switches the site language and closes the menu; for DE/LT the language notice from prompt 08 then appears as usual.
  - Contact me closes the menu and scrolls to Contact; Download CV downloads the CV (same file as desktop).

## 3. Hero (phone) — photo hero (experimental: I may revert it later, so keep it easy to switch back)

- Section height: **full screen, starting under the navbar**: `height: 100svh` (fallback `100vh`), `min-height: 560px`, with `margin-top: -60px` (so the photo slides under the frosted navbar). Background ink `#142019` while the photo loads.
- Photo: `assets/hero-ifest-pitch.jpg` as a full-bleed `<img>` (`position:absolute; inset:0; width/height 100%; object-fit: cover; object-position: 50% 20%`), `alt="Jan Moran pitching on stage at iFest"`, `loading="eager"`, `fetchpriority="high"`, explicit width/height. Optimise it (WebP/AVIF + JPEG fallback) without changing the crop. Make the object-position a single constant/token so I can tweak it.
- Overlay for legibility: `linear-gradient(to bottom, rgba(20,32,25,0) 38%, rgba(20,32,25,.55) 62%, rgba(20,32,25,.92) 100%)`, `aria-hidden`.
- Content pinned to the bottom (padding `0 20px 36px`, gap 24):
  - `<h1>` "Jan Moran" / "Ricardo" — Bricolage 700, **60px**, lh .95, -0.03em; "Jan Moran" cream `#F6F5F0`, "Ricardo" light green **`#9BE3B4`** (the usual accent is too dark on the photo).
  - Two buttons, 2 equal columns, gap 10, min-height 52, pill, 16/600, 18px icons (same icons as desktop):
    - **Contact me** — cream fill `#F6F5F0`, ink text → scrolls to Contact.
    - **Download CV** — transparent `rgba(20,32,25,.25)` fill, `1.5px solid rgba(246,245,240,.8)` border, cream text → downloads the CV.
- **Removed on phone (for now):** eyebrow line, summary paragraph, social icon buttons, the separate portrait card and the "Open to opportunities" badge. Hide them on phone only — keep them in the code/desktop so they can come back.
- Desktop hero: unchanged.

## 4. About (phone)

Section: padding `48px 20px`, white background, column, gap 18.

1. Label "01 — About me" (mono 12, accent, uppercase, 0.06em) and `<h2>` "Dual engineer / & entrepreneur" (Bricolage, **38px**, lh 1, -0.02em, with the line break).
2. **One short paragraph** (16px, lh 1.65, `#3E4A42`): a **separate phone text**. Add a `phone` (or `short`) field next to the About text in the content/translation files and show it on phone only; desktop keeps its two paragraphs. For now its value is this placeholder (I'll write the real text later):
   `[Short phone version of the About text — who you are, what you build and what drives you, in three or four lines. About as long as the first paragraph on desktop, around 50 words.]`
   If the phone field is empty for a language, fall back to the first desktop paragraph.
3. **Education card** (margin-top 6, 1px `#DEE2DA` border, radius 18, overflow hidden):
   - Header "EDUCATION · DUAL DEGREE" (mono 11, muted, uppercase, padding `14px 16px 6px`).
   - One row per degree (Telecommunications Engineering, Computer Engineering): full-width `<button>`, min-height 64, padding `10px 16px`, top border `#EEF0EA`; degree name (16/600) over "UAB · 2021 – 2026" (13, muted); accent "→" on the right. Tapping opens that degree's **education pop-up** (prompt 06; as a bottom sheet on phone).
4. **Languages card** (cream `#F6F5F0` bg, radius 18, padding 16, gap 12):
   - Header "LANGUAGES" (mono 11, muted, uppercase).
   - One row of equal-width tiles (flex: 1 each, gap 6): **CA ES EN** · **DE LT**, with the "·" separator (`#A9B3AA`, 700, `aria-hidden`) between the groups. Each tile is a `<button>` (min-height 56, radius 12): code (mono 15) over the level (mono 10).
     - Strong group (Native/C1): white bg, `#DEE2DA` border, code 700 ink, level in accent.
     - Other group: transparent bg and border, muted text, code 400.
     - `aria-label` like "Catalan, native" / "German, A2".
   - Tapping a tile shows the same language card as desktop (prompt 08 pop-over), kept inside the viewport.
   - **No** "This site is available in every language I speak" line and no divider on phone.

## 5. Accessibility & checks

- Every tap target ≥ 44px; real `<button>`/`<a>` elements; visible focus rings.
- Text over the photo stays ≥ 4.5:1 thanks to the gradient — check with a real screenshot at 360px and 430px.
- Reduced motion: no menu animation.
- No horizontal scrolling anywhere at 360px.
