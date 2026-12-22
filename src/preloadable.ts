import {createElement, lazy, type ComponentProps, type ComponentType} from 'react'

// A lazy component that can be fetched ahead of time and, once fetched, renders directly.
// Built pages load their parts before hydrating, so hydration covers the whole page in one
// pass. A part left behind a Suspense boundary would wait dehydrated, and the first state
// update to reach it (a saved setting, the visited lesson) would swap the page for its
// fallback and back.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function preloadable<M extends {default: ComponentType<any>}>(load: () => Promise<M>) {
  type P = ComponentProps<M['default']>
  let loaded: ComponentType<P> | undefined
  let pending: Promise<M> | undefined
  const preload = () => pending ??= load().then(module => { loaded = module.default; return module },
    error => { pending = undefined; throw error }) // a failed fetch may be tried again
  const Lazy = lazy(preload) as unknown as ComponentType<P>
  const Part = (props: P) => createElement(loaded ?? Lazy, props)
  return Object.assign(Part, {preload})
}
