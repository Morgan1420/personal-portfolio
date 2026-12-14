Add the language tweaks: levels in the navbar menu, the new About "Languages" box with pop-overs, German set to A2 (before Lithuanian), and the notice that appears when switching to German or Lithuanian.

Read first: CLAUDE.md, DESIGN.md and docs/LANGUAGES.md (the spec for this task). Visual reference: docs/design-reference/portfolio-v2.dc.html (search "Choose language", "lang-chip", "lang-pop", "langData", "<!-- Language notice", "pickLang(" and ".ln-card"). Port values and behaviour, not the prototype's template syntax. The data is in data/languages.json in this bundle.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main` (it auto-deploys to janmoran.dev). Don't deploy or touch any Cloudflare setting.

IMPORTANT: the German and Lithuanian notice texts are written by me at my own level on purpose. Use them exactly as they are in languages.json — don't translate, correct or rewrite them.

Steps — stop and show me at the end:

1. Data (§1): add languages.json and make the navbar menu and the About box both read from it. First look at how languages/i18n are set up now and tell me how you fitted it in.

2. Navbar menu (§2): level on the right of each option, menu 210px wide, order EN, CA, ES, DE, LT.

3. About box (§3): CA ES EN · DE LT with the separator, focusable chips, the CSS pop-over with level badge, CEFR bar and description; keep it inside the viewport on mobile and make it work with tap.

4. Language notice (§4): dialog when switching to DE or LT (once per visit per language, also on a page load that starts in DE/LT), both buttons, focus handling, Esc/backdrop, reduced motion.

5. Check
   - npm run build passes; no console errors.
   - Switch to every language from the menu: the notice appears only for DE and LT, only the first time per visit; "read in English" really switches to English.
   - Hover/focus/tap every language chip in About at 390px and 1440px; pop-overs never get cut off.
   - Keyboard only and reduced motion.
   - Update DESIGN.md (About languages, navbar menu, language notice) and the status table in CLAUDE.md.
