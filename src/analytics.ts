import {inject} from '@vercel/analytics'
import type {PostHog} from 'posthog-js'
import {SITE} from './seo'

// Two layers:
// - Vercel Web Analytics counts page views for everyone, without cookies or stored IDs.
// - PostHog measures learning (who returns, how far each course gets, what people run and
//   answer) under a random browser ID. It loads only after the learner allows it, and only
//   on the production site, so local and preview visits stay out of the numbers.

type Props = Record<string, string | number | boolean | undefined>
export type Consent = 'yes' | 'no' | null

const CONSENT_KEY = 'gosketch-analytics'
const TOKEN = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN as string | undefined
const HOST = import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined
const production = () => location.hostname === new URL(SITE).hostname

/** Whether there is anything to ask about: a configured project, or a developer testing the prompt. */
export const canAsk = !!TOKEN || import.meta.env.DEV

let client: PostHog | undefined
let loading: Promise<void> | undefined
let context: Props = {}
const queue: [string, Props][] = []

export function startAnalytics() {
  if (production()) inject({mode: 'production', framework: 'vite'})
  if (readConsent() === 'yes') loadPostHog()
}

export function readConsent(): Consent {
  try {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'yes' || value === 'no' ? value : null
  } catch { return 'no' } // Storage is blocked: there is nowhere to keep an ID, so don't ask.
}

const consentListeners = new Set<() => void>()
export function onConsentChange(listener: () => void) {
  consentListeners.add(listener)
  return () => { consentListeners.delete(listener) }
}

export function setConsent(allow: boolean) {
  try { localStorage.setItem(CONSENT_KEY, allow ? 'yes' : 'no') } catch { /* Session only */ }
  consentListeners.forEach(listener => listener())
  if (allow) {
    client?.opt_in_capturing()
    loadPostHog()
  } else if (client) {
    client.reset() // forget the browser ID; first, because a reset also clears the opt-out
    client.opt_out_capturing()
  }
}

/** The page every event belongs to. App sets it on each navigation. */
export function setAnalyticsContext(next: Props) {
  context = next
  client?.register(next)
}

/** Records a learning action. A no-op until the learner allows analytics. */
export function track(event: string, props: Props = {}) {
  if (import.meta.env.DEV) console.debug('[analytics]', event, {...context, ...props})
  if (client) client.capture(event, props)
  else if (loading) queue.push([event, props])
}

function loadPostHog() {
  if (!TOKEN || !HOST) {
    const missing = !TOKEN ? 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN' : 'VITE_PUBLIC_POSTHOG_HOST'
    if (import.meta.env.DEV) throw new Error(`${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`)
    return
  }
  if (!production()) return
  loading ??= import('posthog-js').then(({default: posthog}) => {
    posthog.init(TOKEN, {
      api_host: HOST,
      defaults: '2026-05-30',
      persistence: 'localStorage', // the browser ID lives beside the progress it describes; no cookies
      capture_exceptions: true,
      // No feature flags here, and without this, opting out still sends the fresh ID to /flags.
      advanced_disable_flags: true,
    })
    // PostHog remembers an earlier opt-out; this only runs once the learner has said yes again.
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing()
    posthog.register(context)
    client = posthog
    for (const [event, props] of queue.splice(0)) posthog.capture(event, props)
  }, () => { loading = undefined })
}
