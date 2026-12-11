# LANGUAGES.md — language levels, About pop-overs and the "my German/Lithuanian is limited" notice

Visual/behaviour reference: `docs/design-reference/portfolio-v2.dc.html` — search `Choose language` (navbar menu), `lang-chip` / `lang-pop` (About box + CSS), `langData` / `aboutLang` / `ABOUT_ORDER` (logic), `<!-- Language notice` (dialog markup), `pickLang(` / `closeLangNotice(` and `.ln-card` (CSS). Port values and behaviour, not the prototype's template syntax. Tokens: `DESIGN.md`.

## 1. Data — one source of truth

`data/languages.json` (in this bundle) holds every language with its native name, English name and level (`Native` or CEFR A1–C2), the About order, the CEFR descriptions and the notice texts. Put it next to the other content JSONs and make **both** the navbar menu and the About box read from it (remove any hard-coded language lists/levels). If the site already has an i18n config listing the languages, keep that for routing/translations and take only names/levels/notice from this file — tell me what you did.

Current levels: Catalan Native · Spanish Native · English C1 · **German A2** · Lithuanian A1.
Order — menu: EN, CA, ES, DE, LT · About: CA, ES, EN, DE, LT.

## 2. Navbar language menu

- Each option: code (mono 13, accent, 24px wide) · native name (flex 1) · **level on the right** (mono 11, `#4A564E`): "Native", "C1", "A2", "A1". Native is written out (not "N", not blank).
- Menu width 168 → **210px** so the levels fit. Everything else unchanged (selected row tint, hover, 44px rows).

## 3. About → "Languages" box

- Row of language codes split in two groups with a separator: **CA ES EN · DE LT**.
  - Strong group = Native or C1+: weight 700, ink. Other group: weight 400, `#4A564E`.
  - Separator: "·" (weight 700, `#A9B3AA`, 0 4px padding), `aria-hidden`.
  - Row: flex wrap, `align-items: baseline`, gap `4px 6px`, mono 15.
- Each code is a focusable chip (`tabindex=0`, `aria-label="German, A2"` / `"Catalan, native"`; padding `3px 7px`, radius 8). Hover/focus: background `#E6EEE8`; focus-visible adds a 2px accent ring.
- **Pop-over** above the chip (pure CSS hover/focus, no JS state; `aria-hidden` since the label already says it): 224px card, white, 1px line border, radius 14, padding `14px 16px 16px`, shadow `0 16px 36px rgba(20,32,25,.16)`, arrow at the bottom centre, `bottom: calc(100% + 12px)`, centred on the chip.
  - Row: English name (Bricolage 19) with the native name under it (13 muted) · level badge on the right (mono 11/700 pill; **Native → accent fill + cream text**, CEFR → tint `#E6EEE8` + accent text).
  - CEFR bar: 6 segments A1…C2 (grid of 6, gap 4; 6px tall, radius 3) with tiny labels (mono 9) below; filled = accent (label accent), empty = `#DEE2DA` (label `#A9B3AA`). Native fills all six.
  - Description line (13px `#3E4A42`): from `cefrNotes` (e.g. "Mother tongue", "Advanced", "Elementary", "Beginner").
  - Animation: from `opacity 0; translate(-50%, 6px) scale(.96)` to visible, `.18s` opacity / `.22s cubic-bezier(.2,.8,.2,1)` transform, origin bottom centre; `visibility` delayed on hide so it can't be hovered while invisible. Reduced motion: no transition.
  - Make sure no ancestor clips it (`overflow`), and on mobile keep it inside the viewport (clamp the horizontal position or align to the chip's left/right edge near the screen edges). Touch: tapping a chip focuses it and shows the pop-over; tapping elsewhere hides it.

## 4. Language notice (DE, LT)

When the visitor switches **to a language that has a `notice`** (German, Lithuanian) a small dialog appears — **once per visit per language** (remember it in sessionStorage, wrapped in try/catch). If the page loads already in German/Lithuanian (URL or saved preference), show it then too, still once per visit. Switching to EN/CA/ES never shows it.

- Overlay: fixed, `z-index` above everything (incl. pop-ups), backdrop `rgba(20,32,25,.40)` + `blur(3px)`, fades in .2s. Clicking it closes the dialog.
- Card: `role="dialog" aria-modal="true" aria-labelledby`, `width: min(460px, 100%)`, cream `#F6F5F0`, radius 24, padding `28px 28px 24px`, shadow `0 30px 80px rgba(20,32,25,.30)`, gap 16; enters with `translateY(14px) scale(.96) → none` + fade, `.32s cubic-bezier(.2,.8,.2,1)`.
  1. Header row: 48px accent tile with the code ("DE", mono 15/700, cream) · title (Bricolage 24, from `notice.title`) with "Deutsch · [A2]" under it (mono 12 muted, level in a tint pill).
  2. Body in that language (17px, lh 1.6, `lang="de"`/`"lt"`) — **exactly** `notice.body`.
  3. English version (14px, lh 1.6, muted, top border, `lang="en"`) — `noticeEnglish` with `{language}` / `{level}` filled ("German", "A2").
  4. Buttons, right-aligned, gap 10, h 46, pill, 15/600: secondary outline **"Auf Englisch lesen" / "Skaityti angliškai"** (1.5px ink border; hover → ink fill, cream text) switches the site to English and closes; primary accent **"Verstanden" / "Supratau"** closes and stays (hover lifts 1px + soft shadow).
- Focus goes to the primary button on open; Tab is trapped inside; Esc closes; focus returns to the language button in the navbar. Reduced motion: no animations.
- The site switches language immediately (behind the dialog); the dialog only informs.
- These texts are mine and deliberately simple — **don't run them through a translator or rewrite them**. The dialog's own strings (title, buttons) live in `languages.json`, not in the general translation files, so they always show in the language being switched to.
