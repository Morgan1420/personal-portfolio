Phone layout, part 3: Projects, Achievements and Skills, and hide the Gallery on phone.

Read first: CLAUDE.md, DESIGN.md, docs/PHONE_PART1.md, docs/PHONE_PART2_EXPERIENCE.md and docs/PHONE_PART3.md (the spec for this task). Visual references: docs/design-reference/PhoneHome.dc.html (search "<!-- PROJECTS", "<!-- ACHIEVEMENTS", "<!-- SKILLS", ".mq", "const skillRows", "const chip") and docs/design-reference/PhoneMenu.dc.html — both replace the copies from earlier bundles. Port values and behaviour, not the prototype's template syntax.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main` (it auto-deploys to janmoran.dev). Don't deploy or touch any Cloudflare setting.

Scope: phone only (≤700px). Desktop must stay exactly as it is. Don't touch Contact or the footer yet.

Steps — stop and show me at the end:

1. Shared building blocks: a swipe row and a marquee row (reuse the desktop carousel/marquee code and its single animation loop; pause on touch, stop off-screen, static with reduced motion; duplicate copy hidden from screen readers and keyboard).
2. Projects (§1): pinned cards in a snapping swipe row with pager dots, "More projects" as an automatic carousel, "More on GitHub".
3. Achievements (§2): award cards swipe row; "Also competed in" and "Took part in" each on one swipeable line (no wrap, no animation), wins in gold; taps open the info as a bottom sheet.
4. Skills (§3): 10 marquee rows in alternating directions at slightly different speeds, deterministic distribution of all skills, featured chips highlighted, tap → skill info bottom sheet.
5. Gallery (§4): hidden on phone; removed from the phone menu; phone numbering 01–06 (Contact = 06).
6. Check
   - npm run build passes; no console errors.
   - 360, 390, 430, 700 and 701px: no horizontal page scroll; swipe rows and marquees behave; swiping never opens a pop-up.
   - Keyboard only and reduced motion.
   - Desktop unchanged (including its Gallery).
   - Update DESIGN.md (Phone → Projects, Achievements, Skills, Gallery hidden) and the status table in CLAUDE.md.
