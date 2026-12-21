/**
 * Skill-Wanderer's newsletter service (skill-wanderer-email-and-newsletter-be). It keeps the
 * subscriber list and sends every newsletter email, including this site's welcome email.
 * That email loads its logo from this site, so keep public/email/skill-wanderer-icon.png.
 */

const TIMEOUT_MS = 5_000

export type SubscribeOutcome = 'subscribed' | 'already_subscribed' | 'invalid_email'

/**
 * Adds an address to the list, which also queues its welcome email. The site key tells the service
 * that the subscriber came from this site. Throws when the service can't be reached or refuses.
 */
export const addSubscriber = async (apiUrl: string, siteKey: string, email: string): Promise<SubscribeOutcome> => {
  const response = await fetch(`${apiUrl.replace(/\/+$/, '')}/api/v1/subscribe`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-site-key': siteKey },
    body: JSON.stringify({ email }),
    signal: AbortSignal.timeout(TIMEOUT_MS)
  })
  const body = await response.json().catch(() => null) as { status?: unknown; error?: unknown } | null

  if (body?.status === 'subscribed' || body?.status === 'already_subscribed') return body.status
  if (body?.error === 'invalid_email') return 'invalid_email'
  throw new Error(`The newsletter service answered ${response.status}`)
}
