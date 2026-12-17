Phone layout, part 2: the Experience section as foldable cards.

Read first: CLAUDE.md, DESIGN.md, docs/PHONE_PART1.md (done in prompt 09) and docs/PHONE_PART2_EXPERIENCE.md (the spec for this task). Visual reference: docs/design-reference/PhoneHome.dc.html (search "<!-- EXPERIENCE", "const jobs", "openJob" and ".xpc"; it replaces the older copy from the part-1 bundle). Port values and behaviour, not the prototype's template syntax.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main` (it auto-deploys to janmoran.dev). Don't deploy or touch any Cloudflare setting.

Prompt 07 (experience pop-ups) must be done first: the cards open those pop-ups. If it isn't, tell me before starting.

Scope: phone only (≤700px). The desktop horizontal timeline must stay exactly as it is. Don't touch Projects and the sections below.

Steps — stop and show me at the end:

1. Hide the horizontal timeline (lanes, legend) on phone and render the experience list instead, newest first, from the same experience data.
2. Card top part (§2.1): logo, role, org, chevron, description; toggles open/closed, one card open at a time, current role in accent.
3. Bottom part (§2.2): divider, "Projects · n", swipeable 168px project boxes that open the project pop-ups, "View details →", and the full-area button so any other tap below the line opens the experience pop-up. Animate the fold without jumping the page.
4. Check
   - npm run build passes; no console errors.
   - 360, 390, 430, 700 and 701px: no horizontal page scroll; the project rows swipe; swiping never opens a pop-up.
   - Every card: fold/unfold, project box → project pop-up, elsewhere below the line → experience pop-up; keyboard only; reduced motion.
   - Desktop timeline unchanged.
   - Update DESIGN.md (Phone → Experience) and the status table in CLAUDE.md.
