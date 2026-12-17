import {languages} from './languages'
import {allArchTopics, findAnyArchTopic} from './architecture/catalog'
import {dbLessons, dbTopics, findDbLesson, findDbTopic} from './databases/topics'
import {factoryModules, factoryTracks, findFactoryModule} from './factories/catalog'
import {aiModules, aiTracks, findAiModule} from './ai/catalog'
import {dsaModules, dsaTracks, findDsaModule} from './dsa/catalog'
import {securityModules, securityTracks, findSecurityModule} from './security/catalog'
import {cloudModules, cloudTracks, findCloudModule} from './cloud/catalog'
import {stages, stageTitle} from './projects/ProjectPath'
import {pad, type Entry, type Language} from './course'

// One source of truth for page metadata. The browser updates the head on
// navigation, and scripts/prerender.mjs writes the same tags into each page.
export const SITE = 'https://codesketchd.vercel.app'
export const SITE_NAME = 'CodeSketch'
export const order = ['html-css', 'javascript', 'python', 'typescript', 'csharp', 'go', 'rust', 'cpp', 'zig'] as const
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

const isLanguage = (s: string): s is Language => s === 'go' || s === 'rust' || s === 'python' || s === 'html-css' || s === 'javascript' || s === 'typescript' || s === 'csharp' || s === 'cpp' || s === 'zig'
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
  title: 'CodeSketch · Learn HTML & CSS, JS, TS, Python, C#, Go, Rust, C++ & Zig',
  heading: 'Learn to code visually',
  description: 'Learn HTML & CSS, JavaScript, TypeScript, Python, C#, Go, Rust, C++ or Zig visually. Follow animated sketches, run real code in your browser and test yourself.',
  image: '/og/codesketch.png', imageAlt: 'CodeSketch: learn HTML & CSS, JavaScript, TypeScript, Python, C#, Go, Rust, C++ or Zig with hand-drawn sketches',
  card: {eyebrow: 'HTML & CSS · JS · TS · Python · C# · Go · Rust · C++ · Zig', title: 'Learn to code with sketches', note: 'Animated lessons, runnable code and quick challenges'}
})

const stageNotes = (language: Language, name: string): Record<string, string> => language === 'html-css' ? {
  beginner: 'Set up a real HTML & CSS static website from an empty folder. Learn semantic landmarks, folder layout, Git commits and local browser previews.',
  intermediate: 'Organize CSS custom properties, dark-mode tokens, layout grids and reusable component stylesheets across multiple HTML pages.',
  advanced: 'Ship a responsive multi-page café website with CSS Grid, accessible forms, keyboard focus states and reduced-motion polish.'
} : ({
  beginner: `Set up a real ${name} project from an empty folder. Learn Git, the project layout, dependencies and how to run your first program.`,
  intermediate: `Save and look up café orders with the repository pattern. Separate business rules from storage with ${language === 'go' || language === 'typescript' || language === 'csharp' ? 'interfaces' : language === 'rust' ? 'traits' : language === 'javascript' ? 'modules and stores' : 'classes'} and add tests in ${name}.`,
  advanced: `Split the café into Menu and Orders services. Learn HTTP APIs, timeouts, retries and when microservices are worth the extra work, in ${name}.`
})

// Returns null for any path the app doesn't serve, so it doubles as the 404 test.
export function pageMeta(pathname: string): Meta | null {
  const parts = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
  if (!parts.length) return root()
  if (parts[0] === 'architecture') {
    if (parts.length === 1 || (parts.length === 2 && (parts[1] === 'backend' || parts[1] === 'frontend'))) {
      const sub = parts[1]
      const label = sub === 'backend' ? 'Backend System Design' : sub === 'frontend' ? 'Frontend System Design' : 'Systems Architecture & System Design'
      const path = sub ? '/architecture/' + sub : '/architecture'
      return {
        path, kind: 'page', index: true, sitemap: true,
        crumbs: sub ? [{name: 'Systems Architecture', path: '/architecture'}, {name: label, path}] : [{name: 'Systems Architecture', path: '/architecture'}],
        title: label + ' · ' + SITE_NAME,
        heading: label,
        description: 'Learn Systems Architecture, Backend System Design, and Frontend System Design visually with analogies, trade-offs, and interactive simulators.',
        image: '/og/architecture.png', imageAlt: label + ' on CodeSketch',
        card: {eyebrow: '14 visual modules · Core, Backend & Frontend', title: label, note: 'Load Balancers, APIs, Caching, Queues, SSR & Core Web Vitals'},
      }
    }
    const topic = parts.length === 2 ? findAnyArchTopic(parts[1]) : undefined
    if (!topic) return null
    return {
      path: '/architecture/' + topic.id, kind: 'page', index: true, sitemap: true,
      crumbs: [{name: 'Systems Architecture', path: '/architecture'}, {name: topic.shortTitle, path: '/architecture/' + topic.id}],
      title: topic.title + ' · Systems Architecture · ' + SITE_NAME,
      heading: topic.title,
      description: clip(topic.subtitle + ' ' + topic.summary),
      image: '/og/architecture.png', imageAlt: topic.title + ' — Systems Architecture on CodeSketch',
      card: {eyebrow: `${topic.tierLabel} · Module ${topic.step}`, title: topic.shortTitle, note: topic.subtitle},
    }
  }
  if (parts[0] === 'progress' && parts.length === 1) {
    return {
      path: '/progress', kind: 'page', index: false, sitemap: false,
      crumbs: [{name: 'My Progress', path: '/progress'}],
      title: 'My Progress Hub · ' + SITE_NAME,
      heading: 'Your CodeSketch Progress',
      description: 'View your unified CodeSketch progress across all 9 languages and engineering tracks, export a JSON backup, or download a shareable card.',
      image: '/og/codesketch.png', imageAlt: 'CodeSketch Unified Progress Hub',
      card: {eyebrow: 'Unified Progress Hub', title: 'My CodeSketch Progress', note: 'Backup, restore, and share your learning card'},
    }
  }
  if (parts[0] === 'practice' && parts.length === 1) {
    return {
      path: '/practice', kind: 'page', index: true, sitemap: true,
      crumbs: [{name: 'Practice Arena', path: '/practice'}],
      title: 'Mock Interview & Drill Arena · ' + SITE_NAME,
      heading: 'Mock Interview & Drill Arena',
      description: 'Timed mock interviews, production scenarios, and weak-spot drills across Architecture, Databases, Factories, AI, DSA, Security, and Cloud.',
      image: '/og/practice.png', imageAlt: 'CodeSketch Mock Interview and Drill Arena across 7 engineering pillars',
      card: {eyebrow: '195 questions · 7 engineering pillars', title: 'Mock Interview & Drill Arena', note: 'Quick 10, Timed 15-min Mock, Production Scenarios & Weak-Spot Review'},
    }
  }
  if (parts[0] === 'cloud') {
    if (parts.length === 1 || (parts.length === 2 && cloudTracks.some(t => t.id === parts[1]))) {
      const track = parts[1] ? cloudTracks.find(t => t.id === parts[1]) : undefined
      const label = track ? `${track.title} · Cloud & Networking` : 'Cloud, Containers & Networking, Visually'
      const path = track ? '/cloud/' + track.id : '/cloud'
      return {
        path, kind: 'page', index: true, sitemap: true,
        crumbs: track ? [{name: 'Cloud & K8s', path: '/cloud'}, {name: track.title, path}] : [{name: 'Cloud & K8s', path: '/cloud'}],
        title: label + ' · ' + SITE_NAME,
        heading: label,
        description: 'Learn Cloud, Containers & Networking visually: TCP/IP, DNS & Anycast, HTTP/3 (QUIC), Docker layers, Kubernetes, Terraform IaC, and OTel SLOs.',
        image: '/og/cloud.png', imageAlt: label + ' on CodeSketch',
        card: {eyebrow: '9 visual modules · 9 interactive infra labs', title: label, note: 'TCP, DNS, HTTP/3, Docker, Kubernetes, Terraform & OTel SLOs'},
      }
    }
    const mod = parts.length === 2 ? findCloudModule(parts[1]) : undefined
    if (!mod) return null
    return {
      path: '/cloud/' + mod.id, kind: 'page', index: true, sitemap: true,
      crumbs: [{name: 'Cloud & K8s', path: '/cloud'}, {name: mod.shortTitle, path: '/cloud/' + mod.id}],
      title: mod.title + ' · Cloud & K8s · ' + SITE_NAME,
      heading: mod.title,
      description: clip(mod.subtitle + ' ' + mod.summary),
      image: '/og/cloud.png', imageAlt: mod.title + ' — Cloud & Networking on CodeSketch',
      card: {eyebrow: `${mod.trackLabel} · Module ${mod.step}`, title: mod.shortTitle, note: mod.subtitle},
    }
  }
  if (parts[0] === 'security') {
    if (parts.length === 1 || (parts.length === 2 && securityTracks.some(t => t.id === parts[1]))) {
      const track = parts[1] ? securityTracks.find(t => t.id === parts[1]) : undefined
      const label = track ? `${track.title} · Web Security & Crypto` : 'Web Security & Cryptography, Visually'
      const path = track ? '/security/' + track.id : '/security'
      return {
        path, kind: 'page', index: true, sitemap: true,
        crumbs: track ? [{name: 'Security & Crypto', path: '/security'}, {name: track.title, path}] : [{name: 'Security & Crypto', path: '/security'}],
        title: label + ' · ' + SITE_NAME,
        heading: label,
        description: 'Learn Web Security & Cryptography visually: Argon2id, AES-GCM, TLS 1.3, OAuth 2.1 + PKCE, Passkeys, XSS/CSRF/CSP, SQLi, SSRF, and IDOR.',
        image: '/og/security.png', imageAlt: label + ' on CodeSketch',
        card: {eyebrow: '9 visual modules · 9 attack-vs-defense labs', title: label, note: 'TLS 1.3, Passkeys, Strict CSP, Parameterized SQL, SSRF & OIDC'},
      }
    }
    const mod = parts.length === 2 ? findSecurityModule(parts[1]) : undefined
    if (!mod) return null
    return {
      path: '/security/' + mod.id, kind: 'page', index: true, sitemap: true,
      crumbs: [{name: 'Security & Crypto', path: '/security'}, {name: mod.shortTitle, path: '/security/' + mod.id}],
      title: mod.title + ' · Security & Crypto · ' + SITE_NAME,
      heading: mod.title,
      description: clip(mod.subtitle + ' ' + mod.summary),
      image: '/og/security.png', imageAlt: mod.title + ' — Web Security on CodeSketch',
      card: {eyebrow: `${mod.trackLabel} · Module ${mod.step}`, title: mod.shortTitle, note: mod.subtitle},
    }
  }
  if (parts[0] === 'dsa') {
    if (parts.length === 1 || (parts.length === 2 && dsaTracks.some(t => t.id === parts[1]))) {
      const track = parts[1] ? dsaTracks.find(t => t.id === parts[1]) : undefined
      const label = track ? `${track.title} · Visual DSA` : 'Data Structures & Algorithms, Visually'
      const path = track ? '/dsa/' + track.id : '/dsa'
      return {
        path, kind: 'page', index: true, sitemap: true,
        crumbs: track ? [{name: 'Visual DSA', path: '/dsa'}, {name: track.title, path}] : [{name: 'Visual DSA', path: '/dsa'}],
        title: label + ' · ' + SITE_NAME,
        heading: label,
        description: 'Master Data Structures & Algorithms visually with 9 interactive steppers and 5-language code (Python, TypeScript, Go, Rust, C++).',
        image: '/og/dsa.png', imageAlt: label + ' on CodeSketch',
        card: {eyebrow: '9 visual modules · Interactive steppers & 5 langs', title: label, note: 'Sliding Windows, LRU, BSTs, Heaps, Dijkstra & Dynamic Programming'},
      }
    }
    const mod = parts.length === 2 ? findDsaModule(parts[1]) : undefined
    if (!mod) return null
    return {
      path: '/dsa/' + mod.id, kind: 'page', index: true, sitemap: true,
      crumbs: [{name: 'Visual DSA', path: '/dsa'}, {name: mod.shortTitle, path: '/dsa/' + mod.id}],
      title: mod.title + ' · Visual DSA · ' + SITE_NAME,
      heading: mod.title,
      description: clip(mod.subtitle + ' ' + mod.summary),
      image: '/og/dsa.png', imageAlt: mod.title + ' — Visual DSA on CodeSketch',
      card: {eyebrow: `${mod.trackLabel} · Module ${mod.step}`, title: mod.shortTitle, note: mod.subtitle},
    }
  }
  if (parts[0] === 'ai-engineering') {
    if (parts.length === 1 || (parts.length === 2 && aiTracks.some(t => t.id === parts[1]))) {
      const track = parts[1] ? aiTracks.find(t => t.id === parts[1]) : undefined
      const label = track ? `${track.title} · AI Engineering` : 'AI Engineering & LLM Systems'
      const path = track ? '/ai-engineering/' + track.id : '/ai-engineering'
      return {
        path, kind: 'page', index: true, sitemap: true,
        crumbs: track ? [{name: 'AI Engineering', path: '/ai-engineering'}, {name: track.title, path}] : [{name: 'AI Engineering', path: '/ai-engineering'}],
        title: label + ' · ' + SITE_NAME,
        heading: label,
        description: 'Learn AI Engineering visually: tokens & KV caches, structured JSON schemas, hybrid RAG + reranking, MCP tool calling, bounded agents, and CI evals.',
        image: '/og/ai-engineering.png', imageAlt: label + ' on CodeSketch',
        card: {eyebrow: '9 deep modules · Context, RAG, MCP & Evals', title: label, note: 'KV Cache, Hybrid Search, MCP Tools, Bounded Agents & Guardrails'},
      }
    }
    const mod = parts.length === 2 ? findAiModule(parts[1]) : undefined
    if (!mod) return null
    return {
      path: '/ai-engineering/' + mod.id, kind: 'page', index: true, sitemap: true,
      crumbs: [{name: 'AI Engineering', path: '/ai-engineering'}, {name: mod.shortTitle, path: '/ai-engineering/' + mod.id}],
      title: mod.title + ' · AI Engineering · ' + SITE_NAME,
      heading: mod.title,
      description: clip(mod.subtitle + ' ' + mod.summary),
      image: '/og/ai-engineering.png', imageAlt: mod.title + ' — AI Engineering on CodeSketch',
      card: {eyebrow: `${mod.trackLabel} · Module ${mod.step}`, title: mod.shortTitle, note: mod.subtitle},
    }
  }
  if (parts[0] === 'factories') {
    if (parts.length === 1 || (parts.length === 2 && factoryTracks.some(t => t.id === parts[1]))) {
      const track = parts[1] ? factoryTracks.find(t => t.id === parts[1]) : undefined
      const label = track ? `${track.title} · Software Factories` : 'Software Factories'
      const path = track ? '/factories/' + track.id : '/factories'
      return {
        path, kind: 'page', index: true, sitemap: true,
        crumbs: track ? [{name: 'Software Factories', path: '/factories'}, {name: track.title, path}] : [{name: 'Software Factories', path: '/factories'}],
        title: label + ' · ' + SITE_NAME,
        heading: label,
        description: 'Learn Software Factories visually: CI/CD Golden Paths, spec-driven AI agent pipelines, Digital Twin sandboxes, holdout evals, and fleet security.',
        image: '/og/factories.png', imageAlt: label + ' on CodeSketch',
        card: {eyebrow: '9 deep modules · CI/CD, AI Agents & Trust', title: label, note: 'Golden Paths, Digital Twins, Light vs. Dark Factories & Holdouts'},
      }
    }
    const mod = parts.length === 2 ? findFactoryModule(parts[1]) : undefined
    if (!mod) return null
    return {
      path: '/factories/' + mod.id, kind: 'page', index: true, sitemap: true,
      crumbs: [{name: 'Software Factories', path: '/factories'}, {name: mod.shortTitle, path: '/factories/' + mod.id}],
      title: mod.title + ' · Software Factories · ' + SITE_NAME,
      heading: mod.title,
      description: clip(mod.subtitle + ' ' + mod.summary),
      image: '/og/factories.png', imageAlt: mod.title + ' — Software Factories on CodeSketch',
      card: {eyebrow: `${mod.trackLabel} · Module ${mod.step}`, title: mod.shortTitle, note: mod.subtitle},
    }
  }
  if (parts[0] === 'databases') {
    if (parts.length === 1) {
      return {
        path: '/databases', kind: 'page', index: true, sitemap: true,
        crumbs: [{name: 'Databases', path: '/databases'}],
        title: 'Databases: SQL, PostgreSQL, SQLite & MongoDB · ' + SITE_NAME,
        heading: 'Learn Databases visually',
        description: 'Master SQL, PostgreSQL, SQLite, and MongoDB through 24 lessons with worked tables, query practice, bug hunts, and case studies.',
        image: '/og/databases.png', imageAlt: 'Databases guide: SQL, PostgreSQL, SQLite and MongoDB on CodeSketch',
        card: {eyebrow: 'Relational & Non-Relational · 24 lessons', title: 'Databases visually', note: 'SQL, PostgreSQL, SQLite & MongoDB with live labs'},
      }
    }
    const db = findDbTopic(parts[1])
    if (!db) return null
    if (parts.length === 2) {
      return {
        path: '/databases/' + db.id, kind: 'page', index: true, sitemap: true,
        crumbs: [{name: 'Databases', path: '/databases'}, {name: db.name, path: '/databases/' + db.id}],
        title: db.name + ' Course · Databases · ' + SITE_NAME,
        heading: 'Learn ' + db.name + ' in Depth',
        description: clip(db.tagline + ' ' + db.summary),
        image: '/og/databases.png', imageAlt: db.name + ' course on CodeSketch',
        card: {eyebrow: `${db.categoryLabel} · 6 deep lessons`, title: db.name, note: db.tagline},
      }
    }
    const lesson = parts.length === 3 ? findDbLesson(db.id, parts[2]) : undefined
    if (!lesson) return null
    return {
      path: `/databases/${db.id}/${lesson.id}`, kind: 'page', index: true, sitemap: true,
      crumbs: [{name: 'Databases', path: '/databases'}, {name: db.name, path: '/databases/' + db.id}, {name: lesson.title, path: `/databases/${db.id}/${lesson.id}`}],
      title: `${lesson.title} · ${db.name} · ${SITE_NAME}`,
      heading: lesson.title,
      description: clip(lesson.subtitle + ' ' + lesson.analogy),
      image: '/og/databases.png', imageAlt: `${db.name} lesson ${lesson.id}: ${lesson.title}`,
      card: {eyebrow: `${db.name} · Lesson ${lesson.id}`, title: lesson.title, note: lesson.subtitle},
    }
  }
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
  const paths = [
    '/',
    '/architecture', '/architecture/backend', '/architecture/frontend',
    ...allArchTopics.map(t => '/architecture/' + t.id),
    '/databases',
    ...dbTopics.flatMap(d => ['/databases/' + d.id, ...dbLessons[d.id].map(l => `/databases/${d.id}/${l.id}`)]),
    '/factories',
    ...factoryTracks.map(t => '/factories/' + t.id),
    ...factoryModules.map(m => '/factories/' + m.id),
    '/ai-engineering',
    ...aiTracks.map(t => '/ai-engineering/' + t.id),
    ...aiModules.map(m => '/ai-engineering/' + m.id),
    '/dsa',
    ...dsaTracks.map(t => '/dsa/' + t.id),
    ...dsaModules.map(m => '/dsa/' + m.id),
    '/security',
    ...securityTracks.map(t => '/security/' + t.id),
    ...securityModules.map(m => '/security/' + m.id),
    '/cloud',
    ...cloudTracks.map(t => '/cloud/' + t.id),
    ...cloudModules.map(m => '/cloud/' + m.id),
    '/practice',
  ]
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
export const privatePaths = () => ['/progress', ...order.flatMap(l => [`/${l}/bookmarks`, `/${l}/progress`, `/${l}/path`])]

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
  description: 'This page doesn’t exist. Pick HTML & CSS, JavaScript, TypeScript, Python, C#, Go, Rust, C++ or Zig to keep learning.'
}
