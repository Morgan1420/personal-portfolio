Rebuild section 03 "Projects" (pinned cards + carousel).

Read first: CLAUDE.md, DESIGN.md, docs/PROJECT_POPUP.md and docs/PROJECTS_SECTION.md (the spec for this task). Visual reference: docs/design-reference/portfolio-v2.dc.html (updated prototype — search "<!-- PROJECTS -->", "Projects section: pinned cards + carousel" and "startCarousel"). Port values and behaviour, not the prototype's template syntax.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main`.

Steps — stop and show me at the end:

1. Data (PROJECTS_SECTION.md §2)
   - Add the six template-N.json files from src/assets/JSONs/projects/ (already in place) and the updated _template.json.
   - Add "pinned": 1 to rotatory-antenna-system.json, 2 to usrp-x440-tool.json, 3 to signal-processing-ui.json. Don't touch their other fields or paths.
   - Remove "bitspace" from bsproof.json's relatedProjectIds and "bsproof" from bitspace.json's (they're unrelated).
   - Support the new optional fields "pinned" and "cover", and lane "portfolio" (never shown on the timeline). Make sure the timeline still looks exactly the same.

2. Header: keep the current title row ("03 — Projects", "Things I've built", "More on GitHub") exactly as it is.

3. Pinned cards (§3): fixed-height cards; the text panel grows upward over the image on hover/focus; pin badge with the swing animation; click opens the existing project pop-up from the card (same FLIP origin as the timeline).

4. Carousel (§4): full-bleed, no labels above it, seamless loop (two copies, second one hidden from keyboard/screen readers), rAF auto-scroll at 0.45px/frame with all the pause conditions, items expand to the right on hover/focus showing title + green skills, click opens the pop-up.

5. Check
   - npm run build passes.
   - Test at 390px and 1440px: hover/focus every card, Tab through the carousel (it pauses and scrolls to the focused item), open and close pop-ups from both parts, reduced-motion mode.
   - Update DESIGN.md (Projects section → final, document pinned/carousel) and the status table in CLAUDE.md.
