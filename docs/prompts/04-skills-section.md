Rebuild section 05 "Skills".

Read first: CLAUDE.md, DESIGN.md, docs/ACHIEVEMENTS_SECTION.md (for the pop-over you'll reuse) and docs/SKILLS_SECTION.md (the spec for this task). Visual reference: docs/design-reference/portfolio-v2.dc.html (updated prototype — search "<!-- SKILLS -->", "/* Skills marquee */", "Skills: everything from projects", "Skills marquee rows" and "tip.hasUses"). Port values and behaviour, not the prototype's template syntax.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main`.

Steps — stop and show me at the end:

1. Data: add src/assets/JSONs/skills.json. Build useSkills(): merge skills.json + every project's skills + experience.json skills, apply aliases/hidden, skip "[…]" placeholders, dedupe, collect the projects that use each skill, sort A→Z, deal into 5 rows round-robin.

2. Section: keep the header ("05 — Skills", "What I work with"); remove the old two cards; add the 5 full-bleed marquee rows (§2–§3): rows 1/3/5 move left→right, 2/4 right→left, per-row speeds, seamless 4× loop, per-row pause (hover/focus/touch), global pause while a pop-up is open or the section is off-screen, reduced-motion = static. If useful, extract a shared useMarquee() and move the projects carousel onto it too — without changing how the carousel behaves.

3. Pop-over (§4): reuse the Achievements pop-over; add the "Used in N projects" meta, optional note, and the clickable list of projects that opens the project pop-up.

4. Check
   - npm run build passes.
   - Test at 390px and 1440px: rows move in the right directions, hovering one row pauses only that row, Tab through chips, pop-over opens/closes correctly, clicking a project in the pop-over opens the project pop-up, reduced-motion mode.
   - Update DESIGN.md (Skills → final) and the status table in CLAUDE.md.
