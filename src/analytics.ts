import {inject} from '@vercel/analytics'
import type {PostHog} from 'posthog-js'
import {SITE} from './seo'
import {parseRoute} from './course'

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

const missing = !TOKEN ? 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN' : !HOST ? 'VITE_PUBLIC_POSTHOG_HOST' : undefined
const missingMessage = `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`

/** Whether there is anything to ask about. Depends on the build's settings only: the prerender
 *  runs as a dev build, so anything that differs between dev and production breaks hydration. */
export const canAsk = !missing
if (import.meta.env.DEV && missing && typeof window !== 'undefined') console.error(missingMessage)

let client: PostHog | undefined
let loading: Promise<void> | undefined

const LANGUAGES = ['go', 'rust', 'python', 'html-css', 'javascript', 'typescript']
/** Where the learner is, read from the address when each event is sent, so it can never lag a navigation. */
function where(): Props {
  const {language, page, param} = parseRoute(location.pathname)
  if (!LANGUAGES.includes(location.pathname.split('/')[1])) return {page: location.pathname === '/' ? 'languages' : 'not-found'}
  return {language, page, lesson: page === 'lesson' ? param : undefined}
}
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

/** Records a learning action. A no-op until the learner allows analytics. */
export function track(event: string, props: Props = {}) {
  if (import.meta.env.DEV) console.debug('[analytics]', event, {...where(), ...props})
  if (client) client.capture(event, props)
  else if (loading) queue.push([event, props])
}

function loadPostHog() {
  if (!TOKEN || !HOST || !production()) return
  loading ??= import('posthog-js').then(({default: posthog}) => {
    posthog.init(TOKEN, {
      api_host: HOST,
      defaults: '2026-05-30',
      persistence: 'localStorage', // the browser ID lives beside the progress it describes; no cookies
      capture_exceptions: true,
      // No feature flags here, and without this, opting out still sends the fresh ID to /flags.
      advanced_disable_flags: true,
      // Clicks, page views and the events below only. Pinned here so a project setting
      // can't start recording screens (and the code learners type) without a new prompt.
      disable_session_recording: true,
      disable_surveys: true,
      disable_web_experiments: true,
      disable_product_tours: true,
      disable_conversations: true,
      enable_heatmaps: false,
      capture_dead_clicks: false,
      before_send: event => {
        if (event) event.properties = {...event.properties, ...where()}
        return event
      },
    })
    // PostHog remembers an earlier opt-out; this only runs once the learner has said yes again.
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing()
    client = posthog
    for (const [event, props] of queue.splice(0)) posthog.capture(event, props)
  }, () => { loading = undefined })
}
