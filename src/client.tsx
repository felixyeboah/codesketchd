import {createRoot, hydrateRoot} from 'react-dom/client'
import {legacyPath} from './route'
import {startAnalytics} from './analytics'
import {App, preloadParts} from './main'
import {LoadBoundary, pageReady, recover} from './loadFailure'

// Shared links from the hash-routing era land on their new paths.
if (location.pathname==='/' && location.hash.length>1) history.replaceState(null,'',legacyPath(location.hash))

// Built pages already contain this route's markup: adopt it instead of replacing it,
// so nothing on screen moves when the script arrives. The dev server sends an empty root.
const root = document.getElementById('root')!
const built = root.dataset.path === location.pathname
  // Lesson section links (/lesson/1.2/quiz) are served the lesson page; only the scroll target differs.
  || (!!root.dataset.path?.includes('/lesson/') && location.pathname.startsWith(root.dataset.path + '/'))
  // Every unknown address shows the same not-found page.
  || root.dataset.path === '/404'
// Its lazy parts load first (their files are preloaded in the head), so hydration covers the
// whole page at once and no part can fall back to its loading placeholder.
const app = <LoadBoundary><App/></LoadBoundary>
preloadParts(location.pathname).then(() => {
  if (built) hydrateRoot(root, app)
  else { root.textContent = ''; createRoot(root).render(app) }
  pageReady()
}, recover)
startAnalytics()
