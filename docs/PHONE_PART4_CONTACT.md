# PHONE_PART4_CONTACT.md — phone layout, part 4: Contact and footer

Last phone part, after `PHONE_PART1.md`, `PHONE_PART2_EXPERIENCE.md` and `PHONE_PART3.md`. Phone only (≤ 700px, same breakpoint). Desktop stays exactly as it is.

Visual reference: `docs/design-reference/PhoneHome.dc.html` — search `<!-- CONTACT` and `<!-- FOOTER` (replaces earlier copies). Port values and behaviour, not the prototype's template syntax. The form's behaviour (fields, validation, Turnstile, Cloudflare email sending, "Message sent!" screen) stays exactly as built from `CONTACT_SECTION.md` — this part only changes the phone layout.

## 1. Contact section (phone)

Section `id="contact"`: cream, padding `48px 20px`, column, gap 16, `scroll-margin-top: 60px` (sticky navbar).

1. Label **"06 — Contact"** (mono 12, accent, uppercase, 0.06em) — phone numbering, Gallery is hidden on phone.
2. **Heading row** (flex, space-between, centred, gap 12):
   - `<h2>` "Let's build / something." (Bricolage, **44px**, lh .98, -0.02em; "something." in accent; keep the line break).
   - On the right: **one round email button** — `<a href="mailto:jan.moran.r@gmail.com">`, 48×48 circle, accent fill, cream 20px envelope icon (same icon as desktop), `aria-label="Email me: jan.moran.r@gmail.com"`, `flex: 0 0 auto`.
3. **Removed on phone:** the intro text ("Job offers, projects, collaborations…"), the big email button and the "Message me on LinkedIn" button. Hide them on phone only; desktop keeps them. (LinkedIn stays reachable from the footer.)
4. **Form card** (margin-top 8, padding 18, radius 20, white, 1px `#DEE2DA`, column, gap 14):
   - Title "Or write to me right here" (Bricolage 700, 20px).
   - Fields full width, stacked: **Concept**, **Email** (with "optional — if you'd like a reply", 13px muted), **Message** (textarea, 4 rows, vertical resize). Labels 14/600 above the field (gap 6). Inputs: min-height 48, radius 12, 1px `#C9D0C7`, padding `0 14px` (textarea `12px 14px`), cream `#F6F5F0` bg, **font-size 16px** (prevents iOS zoom on focus). Correct `type`, `autocomplete` (`email`), `inputmode` and `enterkeyhint` values.
   - Turnstile widget full width (its own box; let it size itself — use the compact/flexible size if the normal one overflows at 360px).
   - **Send message**: full-width pill, min-height 52, accent fill, cream 16/600.
   - Error messages, the privacy line and the sent screen as on desktop, stacked to fit the narrow width. Focusing a field must not hide it behind the keyboard (scroll it into view).

## 2. Footer (phone)

`<footer>`: padding `28px 20px 36px`, top border `#DEE2DA`, column, centred, gap 16.
- Links **Email · LinkedIn · GitHub · YouTube · CV** (same targets as desktop): centred, wrapping, gap `4px 18px`, each min-height 44, 15/500, ink, no underline (underline on focus/hover).
- "© 2026 Jan Moran Ricardo · with ♥ from Barcelona" (13px, muted, centred; heart `#C2453D`, `aria-label` on it as on desktop).

## 3. Checks

- 360, 390, 430, 700/701px: heading and email button fit on one row at 360px (if not, drop the heading to 40px rather than wrapping the button under it); no horizontal scroll.
- Form: real phone keyboard behaviour (no zoom on focus, fields stay visible), Turnstile fits, send/sent/error states.
- Desktop unchanged.
