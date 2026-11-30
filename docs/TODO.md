# TODO.md — open questions and pending decisions

Things waiting on Jan. Remove an entry once it's decided, and record the outcome in the relevant spec.

## Projects section

- [ ] **Long card text at narrow widths.** Around 1024px wide (cards ~308px), hovering the Rotatory Antenna card makes the panel fill the whole card: the chips get cut at the top and the pin covers some of them. Slightly over at 700px and 360px too; fine from 1100px up.
  - Option A (recommended): shorten that project's `summary` in its JSON. Keeps the design as specified.
  - Option B: limit summaries to 4 lines in the code. Protects against future long ones, but can cut the text off.
- [ ] **Pinned cards on touch.** The panels are always open, as specified, so a card shows only a thin strip of its image. Look at this in the phone pass.
- [ ] **Check by eye.** How the pin swing, panel growth and carousel loop feel with a real pointer, and on a real phone. Timings and end states are tested; the feel isn't.

## Achievements section

- [ ] **iFest photo missing.** `achievements.json` points to `/achievements/ifest-2025.jpg`, but `public/achievements/` doesn't exist. Until the file is there, the card behaves as if it had no photo and doesn't unroll. It's the only image path set in that file.
- [ ] **Kicker contrast over a dark photo.** `#7A5C0E` passes on plain cream, but the blurred photo under the 74% veil darkens the background: by calculation about 3:1 over a black photo. Check it with the real photo; if it's hard to read, raise the veil's opacity.
- [ ] **What should `projectId` and `url` do on an award?** They're in the schema, but the spec doesn't show them anywhere and they're all `null`, so nothing uses them yet.
- [ ] **Check by eye.** How the unroll and the pop-over rise feel with a real pointer, and on a real phone.

## Skills section

- [ ] **Near-duplicates kept apart.** `USRP X440` and `SDR`, or `Web development` and `Vue`, are separate chips because no alias joins them. Add `aliases` or `hidden` in `skills.json` to merge or drop any you'd rather not show.
- [ ] **Check by eye.** How the five speeds and directions feel together, and on a real phone. They run per frame, as specified, so a 120Hz screen moves them twice as fast as a 60Hz one, and the carousel too.

## Content still missing

- [ ] `skills.json`: MATLAB's `note` is still in `[brackets]`.
- [ ] Skills with no project yet show "Not linked to a project yet": add a `note` to the ones that should explain themselves.

- [ ] `achievements.json`: every description in `[brackets]`, the `[City]` values, AESSBot's `[Competition type]`, and the `[Acceleration program]` and `[Bootcamp]` entries.

- [ ] `[finish this sentence…]` in `src/assets/JSONs/projects/usrp-x440-tool.json`.
- [ ] Projects 1–6 are templates (`projects/template-*.json`), and the BitSpace and BSProof cards have no images yet.

## Video

- [ ] `../videos-to-upload/AntenaFailedTest.mp4` is waiting to go on YouTube (it stays out of the repo).

## Deployment

- [ ] Cloudflare's non-production builds of `version2` show a red ✗ ("Missing entry-point to Worker script or to assets directory"). It's harmless. Either turn those builds off in the dashboard, or ask for a `wrangler.jsonc`.
