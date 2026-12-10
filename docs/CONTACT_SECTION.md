# CONTACT_SECTION.md — section 07 “Contact” + footer

Visual/behaviour reference: `docs/design-reference/portfolio-v2.dc.html` — search `<!-- CONTACT -->`, `/* Contact form */` (CSS), `contactView(` (logic) and `<!-- FOOTER -->`. Port values and behaviour, not the prototype's template syntax. (The prototype's `contactPreview` tweak only previews the success screen — don't port it.) Tokens: `DESIGN.md`.

The contact section and footer share the accent green background, so the footer reads as a continuation of the section.

## 1. Header row

Container `max-width: 1200px; padding: 96px 24px 40px`. Flex row, wrap, `align-items: flex-end`, `justify-content: space-between`, gap 32.

- **Left** (`flex: 1 1 480px`): label `07 — Contact` (mono 13, .85) · H2 “Let's build<br>something.” (Bricolage, `clamp(40px, 6vw, 76px)`, lh 1, -0.02em) · lead (18px, .9, max 460px): **“Job offers, projects, collaborations, hackathon teams or just a good idea — my inbox is open.”**
- **Right:** a **column** of two buttons, same width (`align-items: stretch`, gap 12), each `min-height: 56px`, pill, padding `0 28px`, 17px/600, text left and ↗ arrow right (`justify-content: space-between`):
  1. `mailto:jan.moran.r@gmail.com` — cream background, ink text. **No hover effect.**
  2. “Message me on LinkedIn” → `https://linkedin.com/in/jan-moran` (`target="_blank" rel="noopener"`) — transparent, 1.5px `rgba(246,245,240,.6)` border, cream text; hover/focus → cream fill, ink text; `:active` scale .96.

## 2. Contact form

`<form novalidate>` card, `margin-top: 56px`, cream, ink text, radius 22, padding `clamp(24px, 4vw, 40px)`, `aria-labelledby` → its title.

1. Top row (wrap, space-between, baseline): H3 **“Or write to me right here”** (Bricolage 28) · note (mono 12 muted) **“Goes straight to my inbox · I usually reply within a few days”**.
2. Fields grid `repeat(auto-fit, minmax(260px, 1fr))`, gap 16:
   - **Concept** — required, `maxlength="120"`, placeholder “Job offer, project idea, collab…”. Becomes the email subject.
   - **Email** — optional; label suffix “(optional — if you'd like a reply)” in muted 400; `type="email" autocomplete="email"`.
3. **Message** — required, textarea, `min-height: 160px`, `resize: vertical`, placeholder “Tell me what you have in mind…”, `maxlength="5000"`.
4. Hidden **honeypot** field `website` (off-screen, `tabindex="-1"`, `autocomplete="off"`, `aria-hidden` wrapper).
5. Footer row (wrap, space-between, gap 16, **`min-height: 64px`** so the hovered button never changes the card height): left = Turnstile widget + note **“Your email is optional and only used to reply to you.”** (13px muted); right = submit button **“Send message”** with paper-plane icon — the hero button style (accent pill, h 52, hover → h 58 / wider + shadow, border-box). While sending: label “Sending…”, `disabled`, `cursor: progress`.

**Inputs:** label 14/600 above; input h 48 (textarea taller), radius 12, 1.5px `--color-line` border, white, 16px; focus → accent border + `0 0 0 3px rgba(30,77,58,.16)` ring.

**Validation (client, on submit):** concept empty → “Give it a short title.” · email present but invalid → “That email doesn't look right — or leave it empty.” · message < 10 chars → “A little more detail, please (10+ characters).” Errors: border + text `#A4372B` (13px) under the field, `aria-invalid`, `aria-describedby`; focus the first invalid field. The server validates again.

## 3. Success screen

Replaces the form content **inside the same card**; the card keeps the height the form had (measure `offsetHeight` on submit → `min-height`), content centred. `role="status"`.

- 72px accent circle with a check: pops in (scale .5→1, `.45s cubic-bezier(.34,1.56,.64,1)`); a 2px accent ring ripples out once (scale 1→1.9, fade, `.9s`, delay .25s); the tick draws (`stroke-dashoffset` 1→0, `pathLength="1"`, .35s, delay .3s).
- Then fade-up (10px, .4s) in sequence (.35s / .45s / .55s / .65s delays):
  - H3 **“Message sent!”** (Bricolage `clamp(30px, 3.4vw, 40px)`).
  - With email: “Thanks for reaching out. I'll get back to you at **{email}** as soon as I can.” Without: “Thanks for writing — it's in my inbox. You didn't leave an email, so I won't be able to reply, but I'll read every word.”
  - **“What you sent”** card (white, 1px line, radius 16, max 520px, left-aligned): mono 11 uppercase label, concept 16/600, message 14px clamped to 3 lines.
  - Outline button “Send another message” → back to an empty form.
- Show it **only after the server confirms** (HTTP 200). On failure: keep the form filled, show under the button (role="alert", `#A4372B`): “Something went wrong — your message wasn't sent. Please try again or email me at jan.moran.r@gmail.com.” Honeypot filled → fake success, nothing sent.
- Reduced motion: no animations.

## 4. Sending the email — Cloudflare (no third parties)

The site is on Cloudflare (`main` auto-deploys). The form POSTs JSON to **`/api/contact`**, handled by Cloudflare code that emails Jan via Cloudflare Email Service / Email Routing's `send_email` binding. On the Workers Free plan sending is limited to **verified destination addresses** — fine here, every message goes to Jan.

**Request** `POST /api/contact` `{ concept, email, message, website, turnstileToken }`.

**Handler:**
1. Accept only POST + `application/json`, body ≤ 20 KB; reject other origins. The site is served from **janmoran.dev** (canonical) and **jan-moran.com**, so `Origin` must be one of `https://janmoran.dev`, `https://www.janmoran.dev`, `https://jan-moran.com`, `https://www.jan-moran.com`, or the request's own origin (local dev, previews).
2. If `website` is non-empty → return 200 without sending.
3. Verify Turnstile: POST `secret` + `response` (+ `remoteip` = `CF-Connecting-IP`) to `https://challenges.cloudflare.com/turnstile/v0/siteverify`; reject when `success` is false.
4. Validate: concept 1–120 chars, message 10–5000 chars, email optional but valid if present. Strip CR/LF from concept and email (header injection).
5. Send: **From** `Portfolio contact <portfolio@janmoran.dev>` (an address on the onboarded domain), **To** `jan.moran.r@gmail.com`, **Reply-To** the visitor's email if given, **Subject** `[Portfolio] {concept}`, plain-text body with concept, email (or “not provided”), message, date and page URL.
6. Return `{ ok: true }` (200), or 400 `{ ok:false, error }` for invalid input, 403 for failed Turnstile/origin, 500 when sending fails (log the error, never echo secrets).

**Implementation notes for Claude Code:**
- The site is a **Worker with static assets** (Worker `personal-portfolio`, deployed by Workers Builds from `main`). The endpoint lives in that same Worker: `wrangler.jsonc` → `main: worker/index.js`, `assets.run_worker_first: ["/api/*"]`; the handler is `worker/contact.js`. No separate Worker, no route of its own — it runs on every domain the Worker is served on.
- Follow the current docs for the sending API (`env.<BINDING>.send(...)`); the API has changed over time, so don't rely on memory.
- Config: binding `SEND_EMAIL` restricted with `destination_address = "jan.moran.r@gmail.com"` (or an allowlist) and `allowed_sender_addresses = ["portfolio@janmoran.dev"]`. Secret: `TURNSTILE_SECRET_KEY`. Public var: `VITE_TURNSTILE_SITE_KEY` for the front-end.
- Front-end: load Turnstile's script (`https://challenges.cloudflare.com/turnstile/v0/api.js`) only when the contact section is near the viewport; render the widget in “managed” mode in the footer row; reset it after each submit. In dev (no site key), use Cloudflare's documented test keys.
- **Never deploy or change Cloudflare settings yourself.** Deploying a Worker or changing DNS/email settings affects production. Prepare the code, config and a step-by-step checklist, and hand it to Jan.

**Jan's one-time dashboard steps** (done — the full checklist is `docs/CONTACT_SETUP.md`):
1. Cloudflare → the domain → Email (Email Routing/Service) → enable it and add the DNS records it proposes.
2. Add and verify `jan.moran.r@gmail.com` as a destination address (click the link Cloudflare emails).
3. Turnstile → Add widget for the domain → copy the **site key** (public) and the **secret key** (private). Store the secret only as a Worker/Pages secret (`wrangler secret put TURNSTILE_SECRET_KEY` or the dashboard) — never in the repo or in chat.
4. Deploy (whatever the chosen setup requires), then send a test message from the live site.

## 5. Footer

Same accent background; container padding `0 24px 40px`; top hairline `rgba(246,245,240,.25)`, padding-top 24; flex wrap, space-between, gap 12; mono 13.

- Left: **“© {current year} Jan Moran Ricardo · with ♥ from Barcelona”** (the heart: `role="img" aria-label="love"`).
- Right, plain text links (cream), gap 20, in this order: **Email** (`mailto:`), **LinkedIn**, **GitHub** (`https://github.com/Morgan1420`), **YouTube** (channel URL — ask Jan if it's not in the repo yet), **CV** (the CV PDF, `download`). No jan-moran.com link.

## 6. Accessibility

Real `<label>`s for every field; errors announced via `aria-describedby`; success `role="status"`, failure `role="alert"`; focus moves to the success heading after sending and back to the Concept field after “Send another message”; all targets ≥ 44px; hover styles also on `:focus-visible`.

## 7. Suggested components

```
src/components/sections/ContactSection.vue
src/components/contact/ContactForm.vue        # fields, validation, submit, success/failure states
src/components/contact/TurnstileWidget.vue    # lazy script load, render, reset, token
src/components/layout/SiteFooter.vue
worker/index.js  worker/contact.js  wrangler.jsonc   # /api/contact in the site's Worker
docs/CONTACT_SETUP.md                          # Jan's checklist (generated by Claude Code)
```
