// Sends the contact form. MOCK for UI review (step 3): no network call yet.
// Add ?mock=fail to the page URL to see the failure message.

const MOCK_DELAY = 900

/** @returns {Promise<{ ok: boolean }>} */
export async function sendContact(/* { concept, email, message, website, turnstileToken } */) {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY))
  return { ok: !new URLSearchParams(window.location.search).has('mock') }
}
