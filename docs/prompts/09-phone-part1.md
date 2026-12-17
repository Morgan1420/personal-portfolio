Phone layout, part 1: navbar, menu, hero and About.

Read first: CLAUDE.md, DESIGN.md and docs/PHONE_PART1.md (the spec for this task). Visual references: docs/design-reference/PhoneHome.dc.html (only the navbar, HERO and ABOUT blocks — the rest is a draft for later parts) and docs/design-reference/PhoneMenu.dc.html. The hero photo is assets/hero-ifest-pitch.jpg in this bundle. Port values and behaviour, not the prototype's template syntax.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main` (it auto-deploys to janmoran.dev). Don't deploy or touch any Cloudflare setting.

Scope: phone styles only (the existing small-screen breakpoint, ≤700px). Desktop must look exactly the same as before — compare it before and after. Don't touch Experience and the sections below it yet.

Steps — stop and show me after step 2 and at the end:

1. Look at how the navbar, hero and About are built now and at the current breakpoint/responsive setup; tell me in a few lines how you'll fit the phone styles in.

2. Navbar + menu (§1, §2): frosted sticky 60px bar with only the menu button; full-screen menu with numbered section links, language buttons with levels, Contact me / Download CV; focus trap, Esc, scroll lock, close-and-scroll on link tap, language switch closes the menu (DE/LT notice still appears).

3. Hero (§3): full-screen photo under the frosted navbar, gradient, name and the two buttons; hide the other hero items on phone only (keep them in the code). Optimise the image without changing the crop.

4. About (§4): separate short phone text (placeholder for now, field in the content/translation files with fallback), education card with rows that open the education pop-ups, languages card with levels and no footer line.

5. Check
   - npm run build passes; no console errors.
   - 360, 390, 430, 700 and 701px wide: no horizontal scroll, nothing cut off, text on the photo readable.
   - Menu: keyboard only, Esc, every link, every language (DE/LT notice), Contact and CV.
   - Desktop unchanged.
   - Update DESIGN.md (a "Phone" section for navbar, menu, hero, About) and the status table in CLAUDE.md.
