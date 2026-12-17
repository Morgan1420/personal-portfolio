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
- [ ] Sumo Robot, Connect 4 Support, Musical Model, Mobile Connection FGC and Saved by the Bell are all `[placeholders]` (dates, text, photo, skills, link, lane `portfolio`, no `experienceId` / `educationIds` yet). Their assets go in `public/projects/<id>/`. The BitSpace and BSProof cards have no images yet.

## Video

- [ ] `../videos-to-upload/AntenaFailedTest.mp4` is waiting to go on YouTube (it stays out of the repo).

## Deployment

- [ ] **Share image.** `index.html` has canonical + Open Graph tags but no `og:image`; pick an image (1200×630 is the usual size) and it can be added, with `twitter:card` switched to `summary_large_image`.

- [ ] **First deploy with `wrangler.jsonc`.** Go through `docs/CONTACT_SETUP.md` §2 before pushing to `main` (build/deploy commands, Worker name, workers.dev/preview toggles) and §3 after.
- [ ] **Non-production builds of `version2`.** With `wrangler.jsonc` on the branch, they stop failing with "Missing entry-point" and start uploading preview versions instead (not live). Turn them off in the dashboard if you don't want that.

## Contact section

- [ ] **New wording to approve.** Not in the spec: "Please complete the security check first." (submit before Turnstile is ready) and "The security check couldn't load, so the form can't be sent right now. Please email me at …" (script blocked).
- [ ] **Success screen can be ~10px taller than the form** with a long message and an email (528 → 538px at 1440). Tighten the success spacing if you want them identical.
- [ ] **Spam folder.** The first real emails may land in Gmail's spam; mark them "Not spam".

## NavBar

- [ ] **Gallery link hidden.** The section isn't on the page yet, so the link is commented out in `NavBar.vue`. Restore it together with `GallerySection`.
- [ ] **No mobile layout — visible on launch.** At 390px the nav links wrap onto three lines and cover the top of the page (the nav has no breakpoint or menu). Not part of the contact work — needs its own design decision (e.g. a menu button under ~900px).

## Education pop-up

- [ ] **Tag projects with `educationIds`.** The Projects grid stays hidden until a project lists a degree id (`telecom`, `computer`). Candidates: `cloud-segmentation`, `signal-processing-ui`, `bsproof`, `bitspace` (the theses are shown in their own bar and are left out of the grid anyway).
- [ ] **Fill the placeholders in `education.json`:** taglines, overview, the per-year `line` / `subjects`, media photo, final grade, credits.
- [ ] **Hover on a moving skills row (Skills section).** In headless Firefox a real mouse hover on a scrolling row doesn't open the pop-over (it does with the rows paused or with reduced motion, and the committed code behaves the same). Check by eye in a real browser.

## Experience pop-up

- [ ] **Fill the placeholders in `experience.json`:** taglines, `overview`, `tasks`, the photo for each role (`media`), IEEC's `location` (`[City]`), and IEEC's role skills (empty for now).

## Languages

- [ ] **Write the Catalan and Spanish texts** (Jan) in `src/locales/ca/` and `src/locales/es/` — see `docs/TRANSLATING.md`; `npm run i18n` shows what's left. Until then those files hold English, so a Catalan / Spanish browser gets the English text with `<html lang="ca">`: finish them (or remove the folder) before merging to `main`.
- [ ] **German / Lithuanian notices** (Jan): kept as they are for now; the notice has one button ("I understand, back to English") and closing it any way goes back to English. When DE / LT get translated, revisit the texts, the button, and "This site is available in every language I speak" in About (`about.languagesNote`).
- [ ] **Spanish CV** (Jan): drop `src/assets/CV_JanMoran_Es.pdf` in — it's picked up automatically; until then the Spanish site links to the English CV.
- [ ] **Skill names** aren't translated (they link projects to the Skills section). If Catalan / Spanish names are wanted, add a display name per language.
- [ ] **Typo?** About, second paragraph: "how to think think like an entrepreneur" (`about.paragraphs` in `src/locales/en/ui.json`).
- [ ] **Mobile navbar.** At 390px the nav wraps and the language button sits on the left; its menu now opens to the right there so it stays on screen. The wrapping itself is the open mobile-nav item.
