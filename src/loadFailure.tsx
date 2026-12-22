import {Component, type ReactNode} from 'react'

// A deploy replaces the hashed files an open tab still points to, so a part requested
// afterwards can be missing. A reload fetches the current page and its current files.
const KEY = 'gosketch-reloaded'
const loadFailure = /dynamically imported module|importing a module script|unable to preload|module script failed/i

/** Call once a page is up, so a later failure on the same page may reload again. */
export function pageReady() {
  try { sessionStorage.removeItem(KEY) } catch { /* Storage blocked */ }
}

/** Reloads once per page. If that didn't help, says so instead of looping. */
export function recover(error: unknown) {
  try {
    if (sessionStorage.getItem(KEY) !== location.pathname) {
      sessionStorage.setItem(KEY, location.pathname)
      location.reload()
      return
    }
  } catch { /* Without storage a reload could loop, so go straight to the message. */ }
  reportError(error)
  showNotice()
}

// Plain DOM: this has to work when React never started. The built page stays readable behind it.
function showNotice() {
  if (document.querySelector('.load-failure')) return
  const notice = document.createElement('div')
  notice.className = 'load-failure'
  notice.setAttribute('role', 'alert')
  const text = document.createElement('p')
  text.textContent = 'Part of this page didn’t load. Check your connection.'
  const retry = document.createElement('button')
  retry.className = 'button primary'
  retry.textContent = 'Try again'
  retry.onclick = () => location.reload()
  notice.append(text, retry)
  document.body.append(notice)
}

export class LoadBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = {failed: false}
  static getDerivedStateFromError() { return {failed: true} }
  componentDidCatch(error: unknown) {
    if (loadFailure.test(String(error))) recover(error)
    else { reportError(error); showNotice() }
  }
  render() { return this.state.failed ? null : this.props.children }
}
