import {languages} from './languages'
import {stages, stageTitle} from './projects/ProjectPath'
import {pad, type Entry, type Language} from './course'

// One source of truth for page metadata. The browser updates the head on
// navigation, and scripts/prerender.mjs writes the same tags into each page.
export const SITE = 'https://codesketchd.vercel.app'
export const SITE_NAME = 'CodeSketch'
export const order = ['html-css', 'javascript', 'python', 'typescript', 'go', 'rust'] as const
export const lessonSections = ['variables', 'memory', 'repair', 'lines', 'notes', 'inside', 'compare', 'quiz']

type Crumb = {name: string, path: string}
export type Meta = {
  path: string // canonical path
  title: string
  description: string
  heading: string
  image: string
  imageAlt: string
  index: boolean // false adds noindex
  sitemap: boolean
  crumbs: Crumb[]
  kind: 'root' | 'course' | 'chapter' | 'lesson' | 'page'
  language?: Language
  chapter?: number
  lesson?: Entry
  card: {eyebrow: string, title: string, note: string}
}

const isLanguage = (s: string): s is Language => s === 'go' || s === 'rust' || s === 'python' || s === 'html-css' || s === 'javascript' || s === 'typescript'
export const plain = (s: string) => s.replace(/[`*_]/g, '').replace(/\s+/g, ' ').trim()
export function clip(s: string, max = 158) {
  s = plain(s)
  if (s.length <= max) return s
  const cut = s.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…'
}

export const url = (path: string) => SITE + path
const suffix = (name: string) => ' · Learn ' + name + ' · ' + SITE_NAME
const root = (): Meta => ({
  path: '/', kind: 'root', index: true, sitemap: true, crumbs: [],
  title: 'CodeSketch · Learn HTML & CSS, JavaScript, TypeScript, Python, Go & Rust',
  heading: 'Learn to code visually',
  description: 'Learn HTML & CSS, JavaScript, TypeScript, Python, Go or Rust visually. Follow animated sketches, run real code in your browser and test yourself.',
  image: '/og/codesketch.png', imageAlt: 'CodeSketch: learn HTML & CSS, JavaScript, TypeScript, Python, Go or Rust with hand-drawn sketches',
  card: {eyebrow: 'HTML & CSS · JS · TS · Python · Go · Rust', title: 'Learn to code with sketches', note: 'Animated lessons, runnable code and quick challenges'}
})

const stageNotes = (language: Language, name: string): Record<string, string> => language === 'html-css' ? {
  beginner: 'Set up a real HTML & CSS static website from an empty folder. Learn semantic landmarks, folder layout, Git commits and local browser previews.',
  intermediate: 'Organize CSS custom properties, dark-mode tokens, layout grids and reusable component stylesheets across multiple HTML pages.',
  advanced: 'Ship a responsive multi-page café website with CSS Grid, accessible forms, keyboard focus states and reduced-motion polish.'
} : ({
  beginner: `Set up a real ${name} project from an empty folder. Learn Git, the project layout, dependencies and how to run your first program.`,
  intermediate: `Save and look up café orders with the repository pattern. Separate business rules from storage with ${language === 'go' || language === 'typescript' ? 'interfaces' : language === 'rust' ? 'traits' : language === 'javascript' ? 'modules and stores' : 'classes'} and add tests in ${name}.`,
  advanced: `Split the café into Menu and Orders services. Learn HTTP APIs, timeouts, retries and when microservices are worth the extra work, in ${name}.`
})

// Returns null for any path the app doesn't serve, so it doubles as the 404 test.
export function pageMeta(pathname: string): Meta | null {
  const parts = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
  if (!parts.length) return root()
  const [language, page, param, section, ...extra] = parts
  if (!isLanguage(language) || extra.length) return null
  const course = languages[language]
  const {name, chapters, lessons, chapterOrder, findLesson} = course
  const home: Crumb = {name: 'Learn ' + name, path: '/' + language}
  const base = {language, index: true, sitemap: true, crumbs: [home]}
  const courseImage = '/og/' + language + '.png'
  const courseDescription = `${lessons.length} beginner-friendly ${name} lessons in ${chapters.length} chapters. Follow animated sketches, run real programs and check what you learned with quick challenges.`
  const simple = (path: string, title: string, heading: string, description: string, more: Partial<Meta> = {}): Meta => ({
    ...base, path, kind: 'page', title: title + ' · ' + SITE_NAME, heading, description,
    image: courseImage, imageAlt: 'Learn ' + name + ' on CodeSketch',
    card: {eyebrow: name, title: heading, note: description}, ...more,
    crumbs: [home, {name: heading, path}]
  })

  if (!page || page === 'path') {
    if (param) return null
    return {
      ...base, path: '/' + language, kind: 'course', crumbs: [], sitemap: !page,
      title: 'Learn ' + name + ' visually · ' + SITE_NAME,
      heading: 'Learn ' + name + ' visually',
      description: courseDescription,
      image: courseImage, imageAlt: 'Learn ' + name + ' with hand-drawn sketches on CodeSketch',
      card: {eyebrow: `${chapters.length} chapters · ${lessons.length} lessons`, title: 'Learn ' + name + ' visually', note: 'Animated sketches, runnable programs and quick challenges'}
    }
  }
  if (page === 'chapter') {
    const n = Number(param) - 1
    const c = chapters[n]
    if (!c || section || String(n + 1) !== param) return null
    const path = `/${language}/chapter/${n + 1}`
    const number = pad(chapterOrder.indexOf(n) + 1)
    return {
      ...base, path, kind: 'chapter', chapter: n,
      title: c.title + suffix(name),
      heading: c.title,
      description: clip(`${c.description} ${c.lessons.length} interactive ${name} lessons.`),
      image: `/og/${language}-chapter-${n + 1}.png`, imageAlt: `${name} chapter ${number}: ${c.title}`,
      crumbs: [home, {name: c.title, path}],
      card: {eyebrow: `${name} · Chapter ${number}`, title: c.title, note: plain(c.description)}
    }
  }
  if (page === 'lesson') {
    const l = findLesson(param ?? null)
    if (!l || (section && !lessonSections.includes(section))) return null
    const path = `/${language}/lesson/${l.id}`
    const c = chapters[l.chapter]
    return {
      ...base, path, kind: 'lesson', lesson: l, chapter: l.chapter,
      title: plain(l.title) + suffix(name),
      heading: plain(l.title),
      description: clip(l.idea),
      image: `/og/${language}-${l.id}.png`, imageAlt: `${name} lesson ${l.id}: ${plain(l.title)}`,
      crumbs: [home, {name: c.title, path: `/${language}/chapter/${l.chapter + 1}`}, {name: plain(l.title), path}],
      card: {eyebrow: `${name} · Lesson ${l.id}`, title: plain(l.title), note: plain(l.idea)}
    }
  }
  if (section && page !== 'projects') return null
  if (page === 'playground' && !param) return simple(`/${language}/playground`, name + ' playground', name + ' playground',
    `Write and run ${name} code, or open any of the ${lessons.length} lesson programs and change it to see what happens.`)
  if (page === 'reference' && !param) return simple(`/${language}/reference`, name + ' glossary', name + ' glossary',
    `Plain-language explanations of ${name} keywords, symbols and ideas, linked to the lessons that use them.`)
  if ((page === 'bookmarks' || page === 'progress') && !param) {
    const label = page === 'bookmarks' ? 'Bookmarks' : 'My progress'
    return simple(`/${language}/${page}`, label + ' · ' + name, label, `Your saved ${name} lessons and progress on CodeSketch.`, {index: false, sitemap: false})
  }
  if (page === 'projects') {
    const stage = stages.find(s => s.id === (param ?? 'beginner'))
    if (!stage || (section && (stage.id !== 'advanced' || !['api', 'build', 'failures'].includes(section)))) return null
    const path = `/${language}/projects` + (stage.id === 'beginner' ? '' : '/' + stage.id)
    const description = stageNotes(language, name)[stage.id]
    const label = stageTitle(language, stage)
    return {
      ...simple(path, `Sketch Café: ${label} in ${name}`, `Sketch Café: ${label}`, description),
      image: `/og/${language}-cafe-${stage.id}.png`, imageAlt: `Sketch Café ${stage.level.toLowerCase()} ${name} project: ${label}`,
      card: {eyebrow: `${name} project · ${stage.level}`, title: 'Sketch Café: ' + label, note: description}
    }
  }
  return null
}

// Every indexable page, in sitemap order.
export function allPaths() {
  const paths = ['/']
  for (const language of order) {
    const {chapterOrder, chapterLessons} = languages[language]
    paths.push('/' + language)
    for (const n of chapterOrder) {
      paths.push(`/${language}/chapter/${n + 1}`)
      for (const l of chapterLessons(n)) paths.push(`/${language}/lesson/${l.id}`)
    }
    paths.push(...['playground', 'reference', 'projects', ...stages.slice(1).map(s => 'projects/' + s.id)].map(p => `/${language}/${p}`))
  }
  return paths
}
export const privatePaths = () => order.flatMap(l => [`/${l}/bookmarks`, `/${l}/progress`, `/${l}/path`])

function graph(m: Meta) {
  const page = url(m.path)
  const nodes: Record<string, unknown>[] = []
  const siteNode = {'@type': 'WebSite', '@id': SITE + '/#website', name: SITE_NAME, url: SITE + '/', inLanguage: 'en'}
  if (m.kind === 'root') nodes.push({...siteNode, description: m.description})
  const language = m.language && languages[m.language]
  const courseRef = language && {'@type': 'Course', '@id': url('/' + m.language) + '#course', name: 'Learn ' + language.name, url: url('/' + m.language)}
  if (m.kind === 'course' && courseRef) nodes.push({
    ...courseRef, description: m.description, inLanguage: 'en', isAccessibleForFree: true,
    educationalLevel: 'Beginner', teaches: language.name + ' programming',
    provider: {'@type': 'Organization', name: SITE_NAME, url: SITE + '/'},
    numberOfLessons: language.lessons.length
  })
  if (m.kind === 'lesson' && m.lesson && courseRef) nodes.push({
    '@type': 'LearningResource', '@id': page + '#lesson', name: m.heading, description: m.description, url: page,
    learningResourceType: 'Lesson', educationalLevel: 'Beginner', isAccessibleForFree: true, inLanguage: 'en',
    image: url(m.image), teaches: plain(language.chapters[m.lesson.chapter].title), isPartOf: courseRef
  })
  if (m.kind === 'chapter' && language && m.chapter !== undefined) nodes.push({
    '@type': 'ItemList', name: m.heading, url: page,
    itemListElement: language.chapterLessons(m.chapter).map((l, i) => ({'@type': 'ListItem', position: i + 1, name: plain(l.title), url: url(`/${m.language}/lesson/${l.id}`)}))
  })
  if (m.crumbs.length) nodes.push({
    '@type': 'BreadcrumbList',
    itemListElement: [{name: SITE_NAME, path: '/'}, ...m.crumbs].map((c, i) => ({'@type': 'ListItem', position: i + 1, name: c.name, item: url(c.path)}))
  })
  return {'@context': 'https://schema.org', '@graph': nodes}
}

// [attribute, key, content] triples, shared by the static head and the client updater.
export function tags(m: Meta): [string, string, string][] {
  const image = url(m.image)
  return [
    ['name', 'description', m.description],
    ['name', 'robots', m.index ? 'index, follow, max-image-preview:large' : 'noindex, follow'],
    ['property', 'og:type', m.kind === 'lesson' ? 'article' : 'website'],
    ['property', 'og:site_name', SITE_NAME],
    ['property', 'og:locale', 'en_US'],
    ['property', 'og:title', m.title],
    ['property', 'og:description', m.description],
    ['property', 'og:url', url(m.path)],
    ['property', 'og:image', image],
    ['property', 'og:image:type', 'image/png'],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', m.imageAlt],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', m.title],
    ['name', 'twitter:description', m.description],
    ['name', 'twitter:image', image],
    ['name', 'twitter:image:alt', m.imageAlt],
  ]
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const jsonLd = (m: Meta) => JSON.stringify(graph(m)).replace(/</g, '\\u003c')

export function headHtml(m: Meta) {
  return [
    `<title>${esc(m.title)}</title>`,
    ...(m.path === '/404' ? [] : [`<link rel="canonical" href="${url(m.path)}" />`]),
    ...tags(m).map(([attr, key, content]) => `<meta ${attr}="${key}" content="${esc(content)}" />`),
    `<script type="application/ld+json">${jsonLd(m)}</script>`
  ].join('\n    ')
}

// Readable markup for crawlers and link previews that skip JavaScript.
// React replaces it on the first render.
export function bodyHtml(m: Meta) {
  const link = (path: string, text: string) => `<a href="${path}">${esc(text)}</a>`
  const list = (items: string[]) => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`
  const out: string[] = []
  if (m.crumbs.length) out.push(`<nav aria-label="Breadcrumb">${[link('/', SITE_NAME), ...m.crumbs.slice(0, -1).map(c => link(c.path, c.name))].join(' / ')}</nav>`)
  out.push(`<h1>${esc(m.heading)}</h1>`, `<p>${esc(m.description)}</p>`)
  const course = m.language && languages[m.language]
  if (m.kind === 'root') out.push(list(order.map(l => link('/' + l, `Learn ${languages[l].name}: ${languages[l].lessons.length} lessons`))))
  if (m.kind === 'course' && course) out.push(list(course.chapterOrder.map(n => link(`/${m.language}/chapter/${n + 1}`, `Chapter ${pad(course.chapterOrder.indexOf(n) + 1)}: ${course.chapters[n].title}`))))
  if (m.kind === 'chapter' && course && m.chapter !== undefined) out.push(list(course.chapterLessons(m.chapter).map(l => link(`/${m.language}/lesson/${l.id}`, `${l.id} ${plain(l.title)}`))))
  if (m.kind === 'lesson' && course && m.lesson) {
    const l = m.lesson, i = course.lessons.indexOf(l)
    const prev = course.lessons[i - 1], next = course.lessons[i + 1]
    out.push(`<pre><code>${esc(l.code)}</code></pre>`, `<p>${esc(plain(l.task))}</p>`)
    out.push(`<nav aria-label="Lessons">${[prev && link(`/${m.language}/lesson/${prev.id}`, 'Previous: ' + plain(prev.title)), next && link(`/${m.language}/lesson/${next.id}`, 'Next: ' + plain(next.title))].filter(Boolean).join(' · ')}</nav>`)
  }
  return `<div class="wrap narrow subpage prerendered">${out.join('')}</div>`
}

// Client-side: keep the head in step with the current route.
export function applyMeta(m: Meta) {
  document.title = m.title
  const head = document.head
  let canonical = head.querySelector<HTMLLinkElement>('link[rel=canonical]')
  if (m.path === '/404') canonical?.remove()
  else {
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; head.append(canonical) }
    canonical.href = url(m.path)
  }
  for (const [attr, key, content] of tags(m)) {
    let el = head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); head.append(el) }
    el.content = content
  }
  let ld = head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]')
  if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; head.append(ld) }
  ld.textContent = jsonLd(m)
}

export const notFound: Meta = {
  ...root(), path: '/404', kind: 'page', index: false, sitemap: false,
  title: 'Page not found · ' + SITE_NAME, heading: 'Page not found',
  description: 'This page doesn’t exist. Pick HTML & CSS, JavaScript, TypeScript, Python, Go or Rust to keep learning.'
}
