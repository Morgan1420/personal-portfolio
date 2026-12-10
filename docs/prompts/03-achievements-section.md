Rebuild section 04 "Achievements".

Read first: CLAUDE.md, DESIGN.md and docs/ACHIEVEMENTS_SECTION.md (the spec for this task). Visual reference: docs/design-reference/portfolio-v2.dc.html (updated prototype — search "<!-- ACHIEVEMENTS -->", "/* Achievements:", "Achievements (mirrors achievements.json)", "showTip" and "<!-- Achievements pop-over -->"). Port values and behaviour, not the prototype's template syntax.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main`.

Steps — stop and show me at the end:

1. Data: src/assets/JSONs/achievements.json is new (awards, contests, programs). Load it with a small composable (sorting newest first, years label, "won" flag from `results`). Image paths go in public/achievements/ — list any path that doesn't resolve; don't invent files.

2. Header: keep the current label/title; one-liner = "Not every lesson is on the map."

3. Award cards (§3): ghost + absolutely positioned card so the grid never moves; blurred photo background with cream veil; gold kicker and trophy badge; hover/focus = gold border, shadow, badge tilt; cards WITH an image unroll to exactly twice their height, over the rows below, revealing the sharp cropped photo in the top half; z-index drops only after collapsing.

4. Rows (§4): "Also competed in" (contests) and "Took part in" (programs); fixed labels, horizontally scrollable chip strips with right-edge fade; one line above the first row only; won chips in gold with a trophy icon.

5. Pop-over (§5): teleported to body, anchored above the hovered/focused/tapped chip, clamped to the viewport; optional 16:9 image header; result pill, type pill, name + years, meta, description, edition pills (winning years gold), website link; stays open while hovered; closes on leave (140ms), Esc, page scroll or its row scrolling — but not when the projects carousel scrolls.

6. Check
   - npm run build passes.
   - Test at 390px and 1440px: hover/focus every card and chip, scroll the rows, tap chips on touch, reduced-motion mode, keyboard (Tab to cards and chips, Esc closes the pop-over).
   - Update DESIGN.md (Achievements → final) and the status table in CLAUDE.md.
