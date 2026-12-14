import {inject} from '@vercel/analytics'
import {SITE} from './seo'

/** Counts page views on the production site only, so local and tunnel visits stay out of the numbers. */
export function startAnalytics() {
  if (location.hostname === new URL(SITE).hostname) inject({mode: 'production', framework: 'vite'})
}
