// POST /api/contact — validates the contact form, checks Turnstile and emails Jan
// through the SEND_EMAIL binding (Cloudflare Email Service). See docs/CONTACT_SETUP.md.
//
// Request:  { concept, email, message, website, turnstileToken }  (JSON)
// Response: 200 { ok: true } · 400 { ok: false, error } · 403 { ok: false, error } · 500 { ok: false, error }

const FROM = { name: 'Portfolio contact', email: 'portfolio@janmoran.dev' }
const TO = 'jan.moran.r@gmail.com'

/** Hosts the site is served from. The request's own origin is also accepted (localhost, previews). */
const ALLOWED_HOSTS = ['janmoran.dev', 'www.janmoran.dev', 'jan-moran.com', 'www.jan-moran.com']

const MAX_BODY_BYTES = 20 * 1024
const LIMITS = { concept: 120, email: 254, message: 5000, messageMin: 10, token: 2048 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ // same rule as the form
const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })

/** Removes CR/LF (and other control characters) so a value can't add mail headers. */
const oneLine = (value) => value.replace(/[\r\n\t\u0000-\u001f\u007f]+/g, ' ').trim()

function isAllowedOrigin(origin, requestUrl) {
  if (!origin) return false
  let url
  try {
    url = new URL(origin)
  } catch {
    return false
  }
  if (url.origin === new URL(requestUrl).origin) return true
  return url.protocol === 'https:' && ALLOWED_HOSTS.includes(url.hostname)
}

/** Returns the cleaned fields, or { error } naming the first invalid one. */
function validate(data) {
  const str = (v) => (typeof v === 'string' ? v : '')
  const concept = oneLine(str(data.concept))
  const email = oneLine(str(data.email))
  const message = str(data.message).replace(/\r\n?/g, '\n').trim()
  const token = str(data.turnstileToken)

  if (!concept || concept.length > LIMITS.concept) return { error: 'invalid_concept' }
  if (email && (email.length > LIMITS.email || !EMAIL_RE.test(email))) return { error: 'invalid_email' }
  if (message.length < LIMITS.messageMin || message.length > LIMITS.message) return { error: 'invalid_message' }
  if (!token || token.length > LIMITS.token) return { error: 'missing_turnstile' }
  return { concept, email, message, token }
}

async function verifyTurnstile({ token, secret, ip, requestUrl }) {
  if (!secret) {
    console.error('contact: TURNSTILE_SECRET_KEY is not set')
    return false
  }
  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
    })
    const outcome = await res.json()
    if (!outcome.success) {
      console.warn('contact: turnstile rejected', outcome['error-codes'])
      return false
    }
    // Cloudflare's test secrets always report hostname "example.com", so only check real ones.
    const isTestSecret = secret.startsWith('1x0000')
    const host = new URL(requestUrl).hostname
    if (!isTestSecret && outcome.hostname !== host && !ALLOWED_HOSTS.includes(outcome.hostname)) {
      console.warn('contact: turnstile hostname mismatch', outcome.hostname)
      return false
    }
    return true
  } catch (err) {
    console.error('contact: turnstile check failed', err?.message)
    return false
  }
}

function buildText({ concept, email, message, page }) {
  return [
    `Concept: ${concept}`,
    `Email:   ${email || 'not provided'}`,
    `Date:    ${new Date().toISOString()}`,
    `Page:    ${page || 'unknown'}`,
    '',
    'Message:',
    message,
    '',
    '—',
    'Sent from the contact form on janmoran.dev',
  ].join('\n')
}

export async function handleContact(request, env) {
  const type = request.headers.get('Content-Type') || ''
  if (!type.toLowerCase().startsWith('application/json')) return json(400, { ok: false, error: 'bad_content_type' })

  const origin = request.headers.get('Origin')
  if (!isAllowedOrigin(origin, request.url)) return json(403, { ok: false, error: 'forbidden_origin' })

  const declared = Number(request.headers.get('Content-Length') || 0)
  if (declared > MAX_BODY_BYTES) return json(400, { ok: false, error: 'too_large' })
  const raw = await request.text()
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return json(400, { ok: false, error: 'too_large' })

  let data
  try {
    data = JSON.parse(raw)
  } catch {
    return json(400, { ok: false, error: 'bad_json' })
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return json(400, { ok: false, error: 'bad_json' })

  // Honeypot: bots fill the hidden "website" field. Pretend it worked, send nothing.
  if (typeof data.website === 'string' && data.website.trim()) return json(200, { ok: true })

  const fields = validate(data)
  if (fields.error) return json(400, { ok: false, error: fields.error })

  const human = await verifyTurnstile({
    token: fields.token,
    secret: env.TURNSTILE_SECRET_KEY,
    ip: request.headers.get('CF-Connecting-IP'),
    requestUrl: request.url,
  })
  if (!human) return json(403, { ok: false, error: 'turnstile_failed' })

  try {
    await env.SEND_EMAIL.send({
      from: FROM,
      to: TO,
      ...(fields.email ? { replyTo: fields.email } : {}),
      subject: `[Portfolio] ${fields.concept}`,
      text: buildText({ ...fields, page: request.headers.get('Referer') || origin }),
    })
  } catch (err) {
    // Log the reason only — never the visitor's message or any secret.
    console.error('contact: send failed', err?.code || err?.name, err?.message)
    return json(500, { ok: false, error: 'send_failed' })
  }

  return json(200, { ok: true })
}
