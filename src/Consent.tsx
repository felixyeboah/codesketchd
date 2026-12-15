import {BarChart3} from 'lucide-react'
import {useEffect} from 'react'
import {canAsk, onConsentChange, readConsent, setConsent, type Consent} from './analytics'
import {useBrowserValue} from './browserState'
import {Labels} from './Labels'

// The learner's answer is read before paint and never rendered at build time, so the
// prompt floats over the page instead of pushing it: it can appear without moving anything.
function useConsent() {
  const [consent, set] = useBrowserValue<Consent | undefined>(readConsent, undefined)
  useEffect(() => onConsentChange(() => set(readConsent())), [set])
  return [consent, setConsent] as const
}

export function ConsentPrompt() {
  const [consent, choose] = useConsent()
  if (!canAsk || consent !== null) return null
  return <div className="consent" role="region" aria-label="Usage stats">
    <BarChart3 size={18} aria-hidden="true"/>
    <p>Share anonymous usage stats to help us improve?</p>
    <button className="consent-no" onClick={() => choose(false)}>No thanks</button>
    <button className="consent-yes" onClick={() => choose(true)}>Allow</button>
  </div>
}

/** Footer switch, so the answer can change later. Always rendered, at its widest label's width. */
export function ConsentSwitch() {
  const [consent, choose] = useConsent()
  if (!canAsk) return null
  const on = consent === 'yes'
  // ph-no-capture: PostHog's click capture sees this click before it opts out, so it must skip it.
  return <button className="consent-switch ph-no-capture" aria-pressed={on} onClick={() => choose(!on)}>
    <BarChart3 size={16} aria-hidden="true"/><Labels current={on ? 'Usage stats on' : 'Usage stats off'} all={['Usage stats on', 'Usage stats off']}/>
  </button>
}
