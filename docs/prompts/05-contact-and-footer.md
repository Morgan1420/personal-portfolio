Build section 07 "Contact" (with a working contact form) and update the footer.

Read first: CLAUDE.md, DESIGN.md and docs/CONTACT_SECTION.md (the spec for this task). Visual reference: docs/design-reference/portfolio-v2.dc.html (search "<!-- CONTACT -->", "/* Contact form */", "contactView(" and "<!-- FOOTER -->"). Port values and behaviour, not the prototype's template syntax.

Work on `version2` only (check with `git branch --show-current` first). Never push or merge to `main`. IMPORTANT: do not deploy anything, run `wrangler deploy`, or change any Cloudflare/DNS/email setting — those affect production. Prepare everything and give me a checklist instead.

Steps — stop and show me after step 3 and at the end:

1. Footer (§5): "© {year} Jan Moran Ricardo · with ♥ from Barcelona"; links Email · LinkedIn · GitHub · YouTube · CV (no jan-moran.com). Ask me for the YouTube channel URL if it isn't in the repo.

2. Contact header (§1): updated lead text; email button (no hover effect) stacked above the "Message me on LinkedIn" button.

3. Contact form UI (§2–§3): Concept (required), Email (optional), Message (required), honeypot, Turnstile placeholder slot, fixed-height footer row so the growing "Send message" button never resizes the card, client validation, "Sending…" state, success screen (same card height, check/ring/tick animation, staggered content, "What you sent" recap, "Send another message"), failure message with the email fallback. Mock the network call for now so I can review the UI.

4. Backend (§4): find out how the site is deployed on Cloudflare (Pages or Workers) and check the CURRENT Cloudflare docs for sending email with the send_email binding and for Turnstile server-side validation. Implement POST /api/contact either as a Pages Function or as a small separate Worker (whichever the docs say works with our setup), with origin check, honeypot, Turnstile verification, validation, header-injection protection, and the email format in §4. Wire the form to it and add the real Turnstile widget (lazy-loaded, test keys in dev).

5. Write docs/CONTACT_SETUP.md: my exact one-time steps in the Cloudflare dashboard (enable email for the domain, verify my Gmail as a destination, create the Turnstile widget, where to put the site key and the secret key, how to deploy, how to test), plus how to run and test everything locally.

6. Check
   - npm run build passes; local test with Cloudflare's Turnstile test keys covers: success with and without email, validation errors, honeypot, failed Turnstile, server error.
   - Test at 390px and 1440px, keyboard only, reduced motion.
   - Update DESIGN.md (Contact + footer → final) and the status table in CLAUDE.md.
