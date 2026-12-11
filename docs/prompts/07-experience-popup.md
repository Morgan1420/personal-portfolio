Build the experience pop-ups (one per entry of experience.json), opened by clicking the work boxes in the timeline.

Read first: CLAUDE.md, DESIGN.md, docs/PROJECT_POPUP.md, docs/EDUCATION_POPUP.md (components you'll reuse) and docs/EXPERIENCE_POPUP.md (the spec for this task). Visual reference: docs/design-reference/portfolio-v2.dc.html (search "<!-- ===== EXPERIENCE ===== -->", "Experience pop-up view model", "xpData()", "openXp(", "xp-hit" and "/* Experience:"). Port values and behaviour, not the prototype's template syntax. The new fields are in data/experience.details.json in this bundle.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main` (it auto-deploys to janmoran.dev). Don't deploy or touch any Cloudflare setting.

If the education pop-up (prompt 06) isn't finished yet, finish it first: this task reuses its components.

Steps — stop and show me after step 2 and at the end:

1. Data (§1): merge experience.details.json into the existing experience.json entries (one source of truth), update the docs/template.

2. Timeline (§0): full-box click target on each work box (keyboard focus expands the box like hover), "View details →" hint, opens the pop-up with FLIP. Pop-up header (§2) with Experience / type / Current pills, logo tile, role, org + website link, tagline and facts.

3. Body (§3): media viewer, Overview, What I did, Projects (with dates), prev/next nav; sidebar with Skills gained and At the same time (strict overlap rule), all switching in place.

4. Skills section (§4): roles count as uses ("Used in 2 projects · 1 role · 1 degree") and open the experience pop-up.

5. Check
   - npm run build passes; no console errors.
   - Open each experience from the timeline with the mouse and with the keyboard (Tab to the box, Enter); drag-scrolling the timeline still works and never opens a pop-up.
   - Walk prev/next through all experiences; open a degree, BitSpace and a project from inside; open a role from a skill pop-over.
   - Test at 390px and 1440px, keyboard only, reduced motion.
   - Update DESIGN.md (Experience pop-up → final) and the status table in CLAUDE.md.
