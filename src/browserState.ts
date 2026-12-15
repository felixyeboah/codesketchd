import {useEffect, useLayoutEffect, useState, type DependencyList} from 'react'

// Pages are rendered at build time, where there is no storage and no media query.
// Every component starts from the same default the built HTML used, then reads the
// browser's value in a layout effect, which re-renders before the first paint. The
// page adopts the built markup without a mismatch, and no default is ever painted
// over a saved value during client navigation.
export const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function useBrowserValue<T>(read: () => T, fallback: T, deps: DependencyList = []) {
  const [value, set] = useState(fallback)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useBeforePaint(() => { set(read()) }, deps)
  return [value, set] as const
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// The page the browser opened owns its own scroll: the reader may already have moved, and
// a built page scrolls to its section while parsing. Effects that scroll on navigation
// skip the first page unless it is still at the top. App clears `first` when it handles
// a navigation, not in an effect, so lazy parts that hydrate late still see the first page.
export const firstPage = {first: true}
export const ownsScroll = () => !firstPage.first || !scrollY
