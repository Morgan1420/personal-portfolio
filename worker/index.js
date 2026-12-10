// Worker entry: /api/contact goes to the handler, everything else is the static site.
import { handleContact } from './contact.js'

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return new Response(JSON.stringify({ ok: false, error: 'method_not_allowed' }), {
          status: 405,
          headers: { Allow: 'POST', 'Content-Type': 'application/json' },
        })
      }
      return handleContact(request, env)
    }

    if (pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ ok: false, error: 'not_found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    return env.ASSETS.fetch(request)
  },
}
