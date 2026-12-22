import assert from 'node:assert/strict'
import {readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync} from 'node:fs'
import {dirname} from 'node:path'
import {execSync} from 'node:child_process'
import {gzipSync} from 'node:zlib'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {prerenderToNodeStream} from 'react-dom/static'
import {createServer} from 'vite'
import {createCanvas, GlobalFonts, loadImage} from '@napi-rs/canvas'

// Writes one HTML file per route with its own head, plus the sitemap, robots
// file, icons and 1200×630 social cards. Runs after `vite build`.
const out = 'dist'
const ENTRY_BUDGET = 250 * 1024 // compressed JavaScript every page downloads
const vite = await createServer({server: {middlewareMode: true, hmr: false, watch: null}, appType: 'custom', optimizeDeps: {noDiscovery: true}, logLevel: 'error'})
try {
  const seo = await vite.ssrLoadModule('/src/seo.ts')
  const {languages} = await vite.ssrLoadModule('/src/languages.ts')
  const {stages} = await vite.ssrLoadModule('/src/projects/ProjectPath.tsx')
  const {ChapterArt, paper} = await vite.ssrLoadModule('/src/ChapterArt.tsx')
  const art = {
    go: (await vite.ssrLoadModule('/src/Illustration.tsx')).default,
    rust: (await vite.ssrLoadModule('/src/Crab.tsx')).default,
    python: (await vite.ssrLoadModule('/src/PythonArt.tsx')).default,
    'html-css': (await vite.ssrLoadModule('/src/WebArt.tsx')).default,
    javascript: (await vite.ssrLoadModule('/src/JsArt.tsx')).default,
    typescript: (await vite.ssrLoadModule('/src/TsArt.tsx')).default,
    csharp: (await vite.ssrLoadModule('/src/CSharpArt.tsx')).default,
    cpp: (await vite.ssrLoadModule('/src/CppArt.tsx')).default,
    zig: (await vite.ssrLoadModule('/src/ZigArt.tsx')).default,
    arch: (await vite.ssrLoadModule('/src/architecture/ArchHeroArt.tsx')).default,
    db: (await vite.ssrLoadModule('/src/databases/DbArt.tsx')).DbHeroArt,
    factory: (await vite.ssrLoadModule('/src/factories/FactoryArt.tsx')).FactoryHeroArt,
    ai: (await vite.ssrLoadModule('/src/ai/AiArt.tsx')).AiHeroArt,
    dsa: (await vite.ssrLoadModule('/src/dsa/DsaArt.tsx')).DsaHeroArt,
    security: (await vite.ssrLoadModule('/src/security/SecurityArt.tsx')).SecurityHeroArt,
    git: (await vite.ssrLoadModule('/src/git/CafeArt.tsx')).CafeArt,
    cloud: (await vite.ssrLoadModule('/src/cloud/CloudArt.tsx')).CloudHeroArt,
    practice: (await vite.ssrLoadModule('/src/practice/PracticeArt.tsx')).PracticeHeroArt,
  }
  const {SITE, pageMeta, allPaths, privatePaths, headHtml, notFound} = seo
  const {App, preloadParts} = await vite.ssrLoadModule('/src/main.tsx')
  // The page body is the app itself, rendered for this URL with lazy parts resolved,
  // so the browser adopts it as is and nothing on screen is replaced when scripts load.
  const render = async path => {
    await preloadParts(path)
    const {prelude} = await prerenderToNodeStream(createElement(App, {url: path}), {
      // Large sections would otherwise ship as a fallback plus a script that swaps them in later.
      progressiveChunkSize: Infinity,
      onError: e => { throw e },
    })
    let html = ''
    for await (const chunk of prelude) html += chunk
    return html
  }

  // Pages
  // Keep the untouched shell from `vite build` so this script can run again on its own.
  const shell = 'node_modules/.cache/codesketch-shell.html'
  const head = /<!-- seo -->[\s\S]*?<!-- \/seo -->/
  const built = readFileSync(out + '/index.html', 'utf8')
  if (head.test(built)) { mkdirSync(dirname(shell), {recursive: true}); writeFileSync(shell, built) }
  const template = readFileSync(shell, 'utf8')
  const body = '<div id="root"></div>'
  assert.match(template, head, 'index.html lost its seo markers')
  assert(template.includes(body))
  assert(template.includes('<html lang="en">') && template.includes('href="/notebook.svg" type="image/svg+xml"'), 'index.html changed its <html> tag or icon link')
  // Lazy parts are already rendered into the page, so their styles must be in its head
  // (not fetched later by their script) and their scripts preloaded for hydration.
  // Kept beside the shell copy so this script can run again on its own; not deployed.
  const manifestCache = 'node_modules/.cache/codesketch-manifest.json'
  if (existsSync(out + '/.vite/manifest.json')) writeFileSync(manifestCache, readFileSync(out + '/.vite/manifest.json'))
  const manifest = JSON.parse(readFileSync(manifestCache, 'utf8'))
  const chunkTags = (key, seen = new Set()) => {
    const chunk = manifest[key]
    if (!chunk || chunk.isEntry || seen.has(key)) return []
    seen.add(key)
    return [...(chunk.imports ?? []).flatMap(k => chunkTags(k, seen)),
      ...(chunk.css ?? []).map(f => `<link rel="stylesheet" crossorigin href="/${f}">`),
      `<link rel="modulepreload" crossorigin href="/${chunk.file}">`]
  }
  const {parseRoute} = await vite.ssrLoadModule('/src/course.ts')
  // The same parts preloadParts() waits for, by their manifest names.
  const views = {
    architecture: 'src/architecture/Architecture.tsx', databases: 'src/databases/Databases.tsx', factories: 'src/factories/Factories.tsx',
    'ai-engineering': 'src/ai/AiEngineering.tsx', dsa: 'src/dsa/Dsa.tsx', security: 'src/security/Security.tsx',
    git: 'src/git/GitCourse.tsx', cloud: 'src/cloud/Cloud.tsx', practice: 'src/practice/Practice.tsx', 'progress-hub': 'src/ProgressHub.tsx',
  }
  const lazyParts = path => {
    const {language, page} = parseRoute(path)
    if (path === '/' || path === '/404') return []
    if (views[page]) return [views[page]]
    const course = `src/courses/${language}.ts`
    if (page === 'playground') return [course, 'src/Study.tsx', 'src/ExamplePicker.tsx']
    if (page === 'lesson') return [course, `src/depth/packs/${language}.ts`, `src/parsers/${language === 'zig' ? 'rust' : language}.ts`, 'src/Study.tsx']
    if (page === 'projects') return [course, 'src/projects/Projects.tsx']
    return [course]
  }

  // Saved progress is keyed by lesson, so the light outline must list exactly the real lessons in order.
  const {default: outline} = await vite.ssrLoadModule('virtual:outline')
  for (const [id, course] of Object.entries(languages)) {
    assert.deepEqual(outline.languages[id].lessons.map(l => l.id), course.lessons.map(l => l.id), `Outline of ${id} differs from its lessons`)
  }

  // Lessons load when they're opened. Fail the build if any reach the bundle every page downloads.
  const bundle = (key, seen = new Set()) => {
    if (!seen.has(key)) { seen.add(key); for (const k of manifest[key].imports ?? []) bundle(k, seen) }
    return seen
  }
  const source = keys => [...keys].map(k => readFileSync(out + '/' + manifest[k].file, 'utf8')).join('\n')
  const entryJs = source(bundle('index.html'))
  const entrySize = gzipSync(entryJs).length
  for (const [id, course] of Object.entries(languages)) {
    // The longest stretch of plain words in the quiz explanations reads the same after minifying.
    const sample = course.lessons.flatMap(l => l.why.match(/[A-Za-z ,]{30,}/g) ?? []).sort((a, b) => b.length - a.length)[0]
    assert(source(bundle(`src/courses/${id}.ts`)).includes(sample), `The ${id} chunk is missing its lessons`)
    assert(!entryJs.includes(sample), `The main bundle contains ${id} lessons. Import them through courseLoader.ts`)
  }
  assert(entrySize < ENTRY_BUDGET, `Main bundle is ${Math.round(entrySize / 1024)} KB compressed; the budget is ${ENTRY_BUDGET / 1024} KB`)
  for (const path of ['/go/lesson/1.1', '/git', '/architecture', '/practice', '/progress']) {
    for (const key of lazyParts(path)) assert(manifest[key], `${key} is not a separate chunk`)
  }

  // The code editor is fetched when a learner scrolls near it, never as part of opening a lesson.
  const editorMark = 'cm-lineWrapping'
  assert(source(bundle('src/editor/CodeView.tsx')).includes(editorMark), 'The editor chunk no longer contains its marker')
  for (const id of Object.keys(languages)) {
    const lesson = new Set(['index.html', ...lazyParts(`/${id}/lesson/1.1`)].flatMap(key => [...bundle(key)]))
    assert(!source(lesson).includes(editorMark), `Opening a ${id} lesson downloads the code editor. Import it through editor/load.ts`)
  }

  // Body text font: fetched alongside the stylesheet instead of after it is parsed.
  const bodyFont = readdirSync(out + '/assets').find(f => /^source-sans-3-latin-wght-normal-.*\.woff2$/.test(f))
  assert(bodyFont, 'Source Sans 3 latin font missing from the build')
  // A preload can still arrive after first paint. Check the emitted CSS, including build transforms.
  const entryCss = manifest['index.html'].css.map(file => readFileSync(out + '/' + file, 'utf8')).join('\n')
  const bodyFace = entryCss.match(/@font-face\s*\{[^}]*\}/g)?.find(face => face.includes(bodyFont))
  assert(bodyFace && /font-display\s*:\s*swap\b/.test(bodyFace), 'Source Sans 3 must replace the fallback even on slow connections')
  const fontTag = `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${bodyFont}">`
  // What App sets on <html> after it starts, written into the page so styles that depend
  // on it (course colours, hero sizes) apply from the first paint instead of at hydration.
  const shellFor = path => {
    const {language, page} = parseRoute(path)
    if (page === 'languages') return template
    return template.replace('<html lang="en">', `<html lang="en" data-language="${language}">`)
      .replace('href="/notebook.svg" type="image/svg+xml"', `href="${languages[language].mascot}" type="image/svg+xml"`)
  }
  // The learning path and lesson deep links (/go/lesson/1.1/quiz, served this page by a rewrite)
  // open scrolled to their part: scroll while parsing instead of jumping at hydration.
  const {lessonSections} = await vite.ssrLoadModule('/src/course.ts')
  const scrollTo = path => {
    const {page} = parseRoute(path)
    if (page === 'path') return `<script>document.getElementById('path')?.scrollIntoView()</script>`
    if (page === 'lesson') return `<script>{const s=location.pathname.split('/')[4];${JSON.stringify(lessonSections)}.includes(s)&&document.getElementById(s)?.scrollIntoView()}</script>`
    return ''
  }
  const page = async (m, path = m.path) => {
    const tags = [fontTag, ...new Set(lazyParts(path).flatMap(k => chunkTags(k)))].join('\n    ')
    const rendered = await render(path)
    // After the main stylesheet, where the browser would append them, so the cascade is unchanged.
    // Replacement functions avoid interpreting `$&` (e.g. C# `$&quot;`) as special replace tokens.
    return shellFor(path).replace(head, () => headHtml(m)).replace('</head>', () => (tags ? '  ' + tags + '\n  ' : '') + '</head>')
      .replace(body, () => `<div id="root" data-path="${path}">${rendered}</div>${scrollTo(path)}`)
  }
  const file = path => out + (path === '/' ? '/index.html' : path + '.html')
  const write = (name, text) => { mkdirSync(dirname(name), {recursive: true}); writeFileSync(name, text) }

  const indexed = allPaths()
  // Deep links into Go's advanced microservices café open a different tab, so they get their own page.
  const cafeParts = ['go'].flatMap(l => ['api', 'build', 'failures'].map(p => `/${l}/projects/advanced/${p}`))
  const extra = [...privatePaths(), ...Object.keys(languages).map(l => `/${l}/projects/beginner`), ...cafeParts]
  const titles = new Map()
  for (const path of [...indexed, ...extra]) {
    const m = pageMeta(path)
    assert(m, 'No metadata for ' + path)
    if (indexed.includes(path)) {
      assert.equal(m.path, path, 'Indexed page must be its own canonical: ' + path)
      assert(!titles.has(m.title), 'Duplicate title: ' + m.title)
      titles.set(m.title, path)
      assert(m.description.length >= 50 && m.description.length <= 160, `Description length ${m.description.length}: ${path}`)
    }
    write(file(path), await page(m, path))
  }
  write(out + '/404.html', await page(notFound, '/404'))
  rmSync(out + '/.vite', {recursive: true, force: true})

  // Sitemap and robots
  // Hosted builds may not have Git history; fall back to the build date.
  let lastmod = ''
  try { lastmod = execSync('git log -1 --format=%cs', {stdio: ['ignore', 'pipe', 'ignore']}).toString().trim() } catch { /* no repository */ }
  lastmod ||= new Date().toISOString().slice(0, 10)
  const sitemap = indexed.map(p => `  <url><loc>${seo.url(p)}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')
  write(out + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`)
  write(out + '/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

  // Fonts for cards
  const fonts = 'node_modules/@fontsource-variable/'
  for (const [name, path] of [['DM Sans', 'dm-sans/files/dm-sans-latin-wght-normal.woff2'], ['Caveat', 'caveat/files/caveat-latin-wght-normal.woff2'], ['Caveat Variable', 'caveat/files/caveat-latin-wght-normal.woff2'], ['JetBrains Mono', 'jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2']])
    assert(GlobalFonts.registerFromPath(fonts + path, name), 'Font ' + name)

  const svgImage = (element, width, height) => {
    const markup = renderToStaticMarkup(element)
      .replace('<svg', `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}"`)
    return loadImage(Buffer.from(markup))
  }
  const ink = '#182028', muted = '#49515a', bg = '#fffef9'
  const accent = {go: '#007d99', rust: '#b6431b', python: '#007658', 'html-css': '#5b3cd6', javascript: '#995c00', typescript: '#1d57c9', csharp: '#7c24a8', cpp: '#1d4f9c', zig: '#9e5f06', all: '#007d99'}
  const notebook = await loadImage(readFileSync('public/notebook.svg'))
  const mascots = Object.fromEntries(await Promise.all(Object.entries(languages).map(async ([l, {mascot}]) => [l, await loadImage(readFileSync('public' + mascot))])))

  function lines(ctx, text, width, max) {
    const words = text.split(' '), rows = []
    let row = ''
    for (const w of words) {
      const next = row ? row + ' ' + w : w
      if (ctx.measureText(next).width > width && row) { rows.push(row); row = w } else row = next
    }
    if (row) rows.push(row)
    if (rows.length > max) {
      rows.length = max
      let last = rows[max - 1]
      while (ctx.measureText(last + '…').width > width) last = last.replace(/\s*\S+$/, '')
      rows[max - 1] = last.replace(/[,;:.]$/, '') + '…'
    }
    return rows
  }

  async function card(m, name) {
    const canvas = createCanvas(1200, 630), ctx = canvas.getContext('2d')
    const language = m.language ?? 'all'
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1200, 630)
    ctx.fillStyle = '#e6e6de'
    for (let x = 10; x < 1200; x += 24) for (let y = 10; y < 630; y += 24) { ctx.beginPath(); ctx.arc(x, y, 1.3, 0, 7); ctx.fill() }

    // Right-hand art
    const textWidth = 600
    if (m.kind === 'lesson') {
      const code = languages[language].findLesson(m.lesson.id).code.replace(/\n+$/, '').split('\n').slice(0, 12)
      const height = Math.max(190, 92 + code.length * 29)
      const top = 315 - height / 2
      ctx.save(); ctx.translate(745, top); ctx.rotate(-0.03)
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = ink; ctx.lineWidth = 3
      ctx.beginPath(); ctx.roundRect(0, 0, 410, height, 22); ctx.fill(); ctx.stroke()
      ctx.fillStyle = '#ffd04f'; ctx.beginPath(); ctx.roundRect(22, 22, 80, 14, 7); ctx.fill()
      ctx.font = '500 19px "JetBrains Mono"'; ctx.fillStyle = ink
      code.forEach((row, i) => {
        let text = row.replace(/\t/g, '  ')
        while (ctx.measureText(text).width > 366 && text.length) text = text.slice(0, -1)
        ctx.fillText(text, 22, 82 + i * 29)
      })
      ctx.restore()
      ctx.drawImage(mascots[language], 1065, Math.min(500, top + height - 70), 115, 115)
    } else if (m.kind === 'chapter') {
      ctx.fillStyle = paper[m.chapter % paper.length]; ctx.strokeStyle = ink; ctx.lineWidth = 3
      ctx.beginPath(); ctx.roundRect(720, 105, 420, 420, 34); ctx.fill(); ctx.stroke()
      ctx.drawImage(await svgImage(createElement(ChapterArt, {index: m.chapter, language}), 380, 288), 740, 171, 380, 288)
    } else if (m.kind === 'root') {
      const scenes = await Promise.all(['html-css', 'javascript', 'python', 'typescript', 'csharp', 'go', 'rust', 'cpp', 'zig'].map(l => svgImage(createElement(art[l]), 640, 420)))
      const coords = [
        [672, 58, 160, 105], [844, 58, 160, 105], [1016, 58, 160, 105],
        [672, 212, 160, 105], [844, 212, 160, 105], [1016, 212, 160, 105],
        [672, 366, 160, 105], [844, 366, 160, 105], [1016, 366, 160, 105],
      ]
      scenes.forEach((img, i) => ctx.drawImage(img, coords[i][0], coords[i][1], coords[i][2], coords[i][3]))
    } else if (m.path.startsWith('/architecture')) {
      ctx.drawImage(await svgImage(createElement(art.arch), 680, 440), 650, 118, 540, 350)
    } else if (m.path.startsWith('/databases')) {
      ctx.drawImage(await svgImage(createElement(art.db), 680, 440), 650, 118, 540, 350)
    } else if (m.path.startsWith('/factories')) {
      ctx.drawImage(await svgImage(createElement(art.factory), 680, 440), 650, 118, 540, 350)
    } else if (m.path.startsWith('/ai-engineering')) {
      ctx.drawImage(await svgImage(createElement(art.ai), 680, 440), 650, 118, 540, 350)
    } else if (m.path.startsWith('/dsa')) {
      ctx.drawImage(await svgImage(createElement(art.dsa), 680, 440), 650, 118, 540, 350)
    } else if (m.path.startsWith('/security')) {
      ctx.drawImage(await svgImage(createElement(art.security), 680, 440), 650, 118, 540, 350)
    } else if (m.path.startsWith('/git')) {
      ctx.drawImage(await svgImage(createElement(art.git), 560, 320), 650, 150, 532, 304)
    } else if (m.path.startsWith('/cloud')) {
      ctx.drawImage(await svgImage(createElement(art.cloud), 680, 440), 650, 118, 540, 350)
    } else if (m.path.startsWith('/practice')) {
      ctx.drawImage(await svgImage(createElement(art.practice), 680, 440), 650, 118, 540, 350)
    } else {
      ctx.drawImage(await svgImage(createElement(art[language]), 640, 420), 660, 125, 540, 355)
    }

    // Text
    ctx.textBaseline = 'alphabetic'
    let y = 128
    ctx.font = '700 28px "DM Sans"'; ctx.fillStyle = accent[language]
    ctx.fillText(m.card.eyebrow, 72, y)
    let size = 74, title
    for (; size >= 50; size -= 4) {
      ctx.font = `700 ${size}px "DM Sans"`
      title = lines(ctx, m.card.title, textWidth, 3)
      if (!title.at(-1).endsWith('…') && title.length <= (size > 62 ? 2 : 3)) break
    }
    ctx.fillStyle = ink; ctx.letterSpacing = '-1.5px'
    y += 34
    for (const row of title) { y += size * 1.08; ctx.fillText(row, 70, y) }
    ctx.letterSpacing = '0px'
    ctx.font = '400 28px "DM Sans"'; ctx.fillStyle = muted
    y += 26
    for (const row of lines(ctx, m.card.note, textWidth, title.length > 2 ? 2 : 3)) { y += 40; ctx.fillText(row, 72, y) }

    ctx.drawImage(notebook, 66, 522, 52, 52)
    ctx.font = '700 32px "DM Sans"'; ctx.fillStyle = ink
    ctx.fillText('CodeSketch', 128, 560)
    write(out + m.image, canvas.toBuffer('image/png'))
  }

  const cards = new Set()
  for (const path of indexed) {
    const m = pageMeta(path)
    if (cards.has(m.image)) continue
    cards.add(m.image)
    await card(m)
  }

  // Icons and manifest
  for (const size of [180, 192, 512]) {
    const canvas = createCanvas(size, size), ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffd04f'; ctx.fillRect(0, 0, size, size)
    const pad = size * 0.14
    ctx.drawImage(await loadImage(Buffer.from(readFileSync('public/notebook.svg', 'utf8').replace('<svg', `<svg width="${size}" height="${size}"`))), pad, pad, size - pad * 2, size - pad * 2)
    write(out + (size === 180 ? '/apple-touch-icon.png' : `/icon-${size}.png`), canvas.toBuffer('image/png'))
  }
  write(out + '/site.webmanifest', JSON.stringify({
    name: 'CodeSketch', short_name: 'CodeSketch', description: pageMeta('/').description,
    start_url: '/', display: 'standalone', background_color: bg, theme_color: bg,
    icons: [{src: '/icon-192.png', sizes: '192x192', type: 'image/png'}, {src: '/icon-512.png', sizes: '512x512', type: 'image/png'}, {src: '/notebook.svg', sizes: 'any', type: 'image/svg+xml'}]
  }, null, 2) + '\n')

  console.log(`Prerendered ${indexed.length + extra.length + 1} pages (${indexed.length} in sitemap) and ${cards.size} social cards`)
} finally {
  await vite.close()
}
