Build the two education pop-ups (Telecommunications Engineering and Computer Engineering).

Read first: CLAUDE.md, DESIGN.md, docs/PROJECT_POPUP.md (the pop-up shell you already built) and docs/EDUCATION_POPUP.md (the spec for this task). Visual reference: docs/design-reference/portfolio-v2.dc.html (search "<!-- ===== EDUCATION ===== -->", "/* Education pop-up */", "Education pop-up view model", "eduData()" and "openEdu("). Port values and behaviour, not the prototype's template syntax. The new content file is data/education.json in this bundle.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main` (it auto-deploys to janmoran.dev). Don't deploy or touch any Cloudflare setting.

Steps — stop and show me after step 2 and at the end:

1. Data (§1): add education.json where the other content JSONs live (if education entries already exist somewhere, merge into one source of truth and tell me). Add the optional `educationIds` field to the project template/example and docs. Don't tag real projects — list them for me instead.

2. Pop-up skeleton: reuse the project pop-up shell; header (§2) with the three pills, pair link that switches in place, facts strip; body grid with the thesis bar (§3.1), media viewer reused from the project pop-up (§3.2) and Overview (§3.3). Wire the timeline studies bars to open their own degree (§4).

3. Year by year (§3.4): scroller that starts at the latest year, cards with the hover peek WITHOUT layout shift, click-to-open list (one open at a time), computed "Also that year" items, project items open the project pop-up.

4. Internships accordion (§3.5), Projects grid (§3.6), Sidequests chips with the achievements pop-over (§3.7), sidebar "Skills gained" with grouped, deduplicated chips and the skill pop-over (§3.8).

5. Skills section + pop-over changes (§4): degrees count in "Used in…", degree uses open the education pop-up, pop-over teleported outside the pop-up so hovering chips never re-renders/resets the pop-up.

6. Check
   - npm run build passes; no console errors.
   - Open both degrees from the timeline, switch between them with the pair link, open the thesis / a project / back via the skill pop-over.
   - Hover every chip type inside the pop-up: the pop-over appears above the chip and nothing jumps or flickers.
   - Hover a year card: nothing below it moves. Test at 390px and 1440px, keyboard only, reduced motion.
   - Update DESIGN.md (Education pop-up → final) and the status table in CLAUDE.md.
