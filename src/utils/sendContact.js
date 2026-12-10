// Sends the contact form to the Worker (worker/contact.js).

/**
 * @param {{ concept: string, email: string, message: string, website: string, turnstileToken: string }} entry
 * @returns {Promise<{ ok: boolean }>} ok only when the server confirms (HTTP 200 + { ok: true })
 */
export async function sendContact(entry) {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    })
    const data = await res.json().catch(() => null)
    return { ok: res.ok && data?.ok === true }
  } catch {
    return { ok: false } // offline, blocked, …
  }
}
