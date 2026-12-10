# CONTACT_SETUP.md — contact form backend

How the contact form reaches Jan's inbox, what is already set up, what to check when it goes live, and how to test it locally.
Spec: `docs/CONTACT_SECTION.md` §4.

## How it works

```
Browser (ContactForm.vue + Turnstile widget)
  └─ POST /api/contact  { concept, email, message, website, turnstileToken }
       └─ Worker "personal-portfolio" (worker/index.js → worker/contact.js)
            1. Content-Type JSON · Origin = janmoran.dev / jan-moran.com (± www) or the request's own origin · body ≤ 20 KB
            2. honeypot "website" filled → 200, nothing sent
            3. validation (concept 1–120, message 10–5000, email optional)
            4. Turnstile siteverify with TURNSTILE_SECRET_KEY
            5. env.SEND_EMAIL.send(...)  From portfolio@janmoran.dev → To jan.moran.r@gmail.com
               Reply-To = the visitor's email (if given) · Subject "[Portfolio] {concept}" · plain text
       ← 200 { ok:true } · 400 invalid input · 403 origin/Turnstile · 500 send failed
```

Everything else (the site itself) is served from `dist/` exactly as before: only `/api/*` runs Worker code (`run_worker_first`).

| Name | Kind | Where it lives |
|---|---|---|
| `SEND_EMAIL` | Send Email binding, only to `jan.moran.r@gmail.com`, only from `portfolio@janmoran.dev` | `wrangler.jsonc` |
| `ASSETS` | Static assets binding (`dist/`) | `wrangler.jsonc` |
| `TURNSTILE_SECRET_KEY` | Secret | Dashboard → Worker → Settings → Variables and Secrets. Never in the repo. |
| `VITE_TURNSTILE_SITE_KEY` | Public key, baked into the front-end at build time | Dashboard → Worker → Settings → Build → Variables |

## 1. Already done (dashboard, by Jan)

- [x] Email Routing enabled on janmoran.dev; `jan.moran.r@gmail.com` verified as a destination.
- [x] Email Sending onboarded for janmoran.dev (top level), status Enabled, DNS configured. Free plan → only verified destinations can receive, which is all we need.
- [x] Turnstile widget (Managed) for janmoran.dev and jan-moran.com.
- [x] Secret `TURNSTILE_SECRET_KEY` on the Worker `personal-portfolio`.
- [x] Build variable `VITE_TURNSTILE_SITE_KEY` on the Worker.

## 2. Before pushing to `main` (look, don't change)

This branch adds the first `wrangler.jsonc` to the repo. From now on Workers Builds reads the Worker's runtime settings from that file.

- [ ] **Workers Builds → Build settings.** Build command should be `npm run build`; deploy command plain `npx wrangler deploy`. If the deploy command has extra flags (e.g. `--assets ./dist`, `--name …`), remove them — the file now says that.
- [ ] **Worker name** is exactly `personal-portfolio` (the build fails if it doesn't match `name` in `wrangler.jsonc`).
- [ ] **Note whether `workers.dev` / Preview URLs are on or off** (Worker → Settings → Domains & Routes). The config doesn't set them, so Wrangler's defaults apply; if they flip after the deploy, switch them back in the dashboard or ask me to pin them in `wrangler.jsonc`.
- [ ] **Non-production builds.** Once `wrangler.jsonc` is on `version2`, pushes to `version2` stop failing with "Missing entry-point" and instead upload a *preview version* (not live). Turn non-production builds off if you don't want that.

## 3. After pushing to `main`

- [ ] The build log lists the bindings `env.SEND_EMAIL (jan.moran.r@gmail.com - senders: portfolio@janmoran.dev)` and `env.ASSETS`, and the deploy succeeds.
- [ ] Worker → Settings → Domains & Routes still shows janmoran.dev and jan-moran.com. Variables and Secrets still shows `TURNSTILE_SECRET_KEY`.
- [ ] Open **https://janmoran.dev/#contact**: the Turnstile box shows a green tick, *without* the red "For testing only" strip (that strip means the build used the test key → `VITE_TURNSTILE_SITE_KEY` wasn't available at build time).
- [ ] Send a message **with** your email → "Message sent!". In Gmail (check Spam too): From "Portfolio contact <portfolio@janmoran.dev>", Subject `[Portfolio] …`, and *Reply* goes to the address you typed. If it landed in Spam, mark it "Not spam".
- [ ] Send one **without** an email → arrives; Reply goes to portfolio@janmoran.dev.
- [ ] Repeat once from **https://jan-moran.com/#contact**.
- [ ] Logs: Worker → Observability → Logs. Failures are logged as `contact: …` with the reason only (never the message text).

## 4. Local development and testing

One-time:

```bash
npm install
cp .dev.vars.example .dev.vars    # Turnstile test secret (always passes); .dev.vars is git-ignored
```

**Full stack** (built site + Worker on http://localhost:8787):

```bash
npm run dev:worker     # vite build --mode development && wrangler dev
```

**Or with hot reload:** `npm run dev` (http://localhost:5173) in one terminal and `npx wrangler dev` in another — Vite proxies `/api` to :8787. (`wrangler dev` needs a `dist/` folder; run `npm run build` once if it's missing.)

Locally nothing is really sent: `wrangler dev` simulates the `SEND_EMAIL` binding and prints `send_email binding called with MessageBuilder` plus the path of a `.txt` file under `.wrangler/tmp/email/` with the email's text.

Without `VITE_TURNSTILE_SITE_KEY`, non-production builds use Cloudflare's test key, so the widget passes by itself and shows a red "For testing only" strip.

### Test keys (Cloudflare docs: Turnstile → Testing)

| Key | Value | Effect |
|---|---|---|
| Site key | `1x00000000000000000000AA` | always passes (default in dev) |
| Site key | `2x00000000000000000000AB` | always fails |
| Site key | `3x00000000000000000000FF` | forces an interactive challenge |
| Secret | `1x0000000000000000000000000000000AA` | always passes (in `.dev.vars.example`) |
| Secret | `2x0000000000000000000000000000000AA` | always fails → 403 |
| Secret | `3x0000000000000000000000000000000AA` | "token already spent" → 403 |

Test keys only work with each other: the real secret rejects test tokens, and test secrets reject real ones.

### What to try

| Case | How | Expected |
|---|---|---|
| Success, with email | fill all three fields | "Message sent!" with your email; simulated email in the terminal |
| Success, no email | leave Email empty | the "you didn't leave an email" text |
| Validation | empty concept, bad email, short message | messages under the fields, focus on the first |
| Too fast | submit before the box shows the tick | "Please complete the security check first." |
| Honeypot | DevTools: give the hidden `website` input a value, submit | instant fake success, no request to `/api/contact` |
| Turnstile fails | `npx wrangler dev --var TURNSTILE_SECRET_KEY:2x0000000000000000000000000000000AA` | error message under the button, fields kept; widget resets |
| Server error | stop `wrangler dev` (on :5173 with the proxy) and submit | error message under the button |
| API directly | `curl -X POST localhost:8787/api/contact -H 'Content-Type: application/json' -H 'Origin: http://localhost:8787' -d '{"concept":"x","message":"short"}'` | `400 {"ok":false,"error":"invalid_message"}` |

## 5. Troubleshooting

| Symptom | Likely cause |
|---|---|
| Every send → error message; log `send failed E_SENDER_NOT_VERIFIED` / `E_SENDER_DOMAIN_NOT_CONFIGURED` | janmoran.dev's Email Sending isn't ready, or the From address differs from `portfolio@janmoran.dev` |
| Log `E_RECIPIENT_NOT_ALLOWED` / `E_RECIPIENT_PLAN_RESTRICTED` | `jan.moran.r@gmail.com` isn't a verified destination any more |
| 403, log `turnstile rejected [...]` | wrong/missing secret, or the widget's site key and secret don't belong together |
| 403, log `turnstile hostname mismatch` | the page was served from a host not listed on the Turnstile widget |
| 403 `forbidden_origin` | form posted from another site (or an `http://` URL of the real domains) |
| 403, log `TURNSTILE_SECRET_KEY is not set` | the secret is missing on the Worker |
| Widget shows the red "For testing only" strip in production | `VITE_TURNSTILE_SITE_KEY` wasn't set as a *build* variable when the build ran |
| "The security check couldn't load…" | the visitor's browser blocked challenges.cloudflare.com (ad-blocker, offline) |
