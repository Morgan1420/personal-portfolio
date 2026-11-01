# TODO.md — open questions and pending decisions

Things waiting on Jan. Remove an entry once it's decided, and record the outcome in the relevant spec.

## Projects section

- [ ] **Long card text at narrow widths.** Around 1024px wide (cards ~308px), hovering the Rotatory Antenna card makes the panel fill the whole card: the chips get cut at the top and the pin covers some of them. Slightly over at 700px and 360px too; fine from 1100px up.
  - Option A (recommended): shorten that project's `summary` in its JSON. Keeps the design as specified.
  - Option B: limit summaries to 4 lines in the code. Protects against future long ones, but can cut the text off.
- [ ] **Pinned cards on touch.** The panels are always open, as specified, so a card shows only a thin strip of its image. Look at this in the phone pass.
- [ ] **Check by eye.** How the pin swing, panel growth and carousel loop feel with a real pointer, and on a real phone. Timings and end states are tested; the feel isn't.

## Content still missing

- [ ] `[finish this sentence…]` in `src/assets/JSONs/projects/usrp-x440-tool.json`.
- [ ] Projects 1–6 are templates (`projects/template-*.json`), and the BitSpace and BSProof cards have no images yet.

## Video

- [ ] `../videos-to-upload/AntenaFailedTest.mp4` is waiting to go on YouTube (it stays out of the repo).

## Deployment

- [ ] Cloudflare's non-production builds of `version2` show a red ✗ ("Missing entry-point to Worker script or to assets directory"). It's harmless. Either turn those builds off in the dashboard, or ask for a `wrangler.jsonc`.
