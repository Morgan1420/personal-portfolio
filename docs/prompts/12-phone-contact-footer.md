Phone layout, part 4 (last): Contact and footer.

Read first: CLAUDE.md, DESIGN.md, docs/CONTACT_SECTION.md (how the form works today), the earlier phone specs (docs/PHONE_PART1.md, PHONE_PART2_EXPERIENCE.md, PHONE_PART3.md) and docs/PHONE_PART4_CONTACT.md (the spec for this task). Visual reference: docs/design-reference/PhoneHome.dc.html (search "<!-- CONTACT" and "<!-- FOOTER"; it replaces the copies from earlier bundles). Port values and behaviour, not the prototype's template syntax.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main` (it auto-deploys to janmoran.dev). Don't deploy or touch any Cloudflare setting, the email binding or Turnstile keys — the form's sending logic must not change.

Scope: phone only (≤700px). Desktop must stay exactly as it is.

Steps — stop and show me at the end:

1. Contact (§1): "06 — Contact", heading with the round email button on its right, hide the intro text and the big email/LinkedIn buttons on phone, full-width form with 16px inputs, Turnstile that fits at 360px, full-width send button.
2. Footer (§2): centred, wrapping links and the copyright line.
3. Check
   - npm run build passes; no console errors.
   - 360, 390, 430, 700 and 701px: heading + email button on one row, no horizontal scroll.
   - On a real phone (or device emulation with the on-screen keyboard): no zoom on focus, fields stay visible, send / sent / error states work exactly as before. Don't send real test emails in a loop — one test message is enough.
   - Desktop unchanged.
   - Update DESIGN.md (Phone → Contact, footer) and the status table in CLAUDE.md, and mark the phone version as done.
