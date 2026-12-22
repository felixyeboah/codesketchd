// Opens the production build in Chromium: every kind of page hydrates cleanly, courses load
// when visited, progress is kept, and a missing file recovers. Run after `npm run build`.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {preview} from 'vite'

const server = await preview({preview: {port: 0, host: '127.0.0.1'}, logLevel: 'error'})
const base = `http://127.0.0.1:${server.httpServer.address().port}`
const browser = await chromium.launch()

async function open({progress, width = 1280, height = 800} = {}) {
  const context = await browser.newContext({viewport: {width, height}, reducedMotion: 'reduce'})
  if (progress) await context.addInitScript(saved => {
    for (const [key, value] of Object.entries(saved)) localStorage.getItem(key) ?? localStorage.setItem(key, JSON.stringify(value))
  }, progress)
  const page = await context.newPage()
  page.setDefaultTimeout(8000)
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  return {page, errors, close: () => context.close()}
}
// React marks the nodes it owns, so this waits for the built page to become interactive.
const ready = page => page.waitForFunction(() => {
  const el = document.querySelector('#root h1')
  return el && Object.keys(el).some(k => k.startsWith('__reactFiber'))
})

const saved = {
  'gosketch-done': ['1.1', '1.2'], 'gosketch-last': '1.3', 'gosketch-saved': ['2.1'], 'gosketch-dark': true,
  'gosketch-zig-done': ['1.1'], 'gosketch-python-done': ['1.1', '2.1'], 'gosketch-python-last': '2.2',
}
const routes = ['/', '/go', '/go/path', '/go/chapter/2', '/go/lesson/1.1', '/go/lesson/5.5/memory', '/go/playground', '/go/reference',
  '/go/bookmarks', '/go/progress', '/go/projects', '/rust/lesson/9.1', '/python/lesson/2.1', '/html-css/lesson/7.1', '/javascript/lesson/5.3',
  '/typescript/lesson/1.1', '/csharp/lesson/2.1', '/cpp/chapter/1', '/zig/lesson/2.1', '/zig', '/architecture', '/databases', '/databases/sql/1.1',
  '/factories', '/ai-engineering', '/ai-engineering/llm-evals-observability', '/dsa', '/security', '/cloud', '/git', '/git/staging', '/git/pull-requests', '/practice', '/progress']

const checks = routes.flatMap(route => [
  [`${route} first visit, phone`, async () => {
    const {page, errors, close} = await open({width: 360})
    await page.goto(base + route); await ready(page)
    assert.equal(await page.locator('h1').first().isVisible(), true)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    assert(overflow <= 0, `scrolls sideways by ${overflow}px`)
    assert.deepEqual(errors, []); await close()
  }],
  [`${route} returning learner`, async () => {
    const {page, errors, close} = await open({progress: saved})
    await page.goto(base + route); await ready(page)
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark')
    assert.deepEqual(errors, []); await close()
  }],
])

checks.push(['moving between courses, search and back', async () => {
  const {page, errors, close} = await open()
  await page.goto(base + '/git'); await ready(page)
  await page.keyboard.press('ControlOrMeta+k')
  await page.getByLabel('Search lessons and modules').fill('zig comptime')
  await page.locator('.cmd-item').first().click()
  await page.waitForURL(/\/zig/)
  await page.locator('h1').first().waitFor()
  await page.goto(base + '/'); await ready(page)
  await page.locator('a[href="/rust"]').first().click()
  await page.getByRole('heading', {level: 1, name: /Rust/}).waitFor()
  await page.locator('a[href="/rust/chapter/1"]').first().click()
  await page.locator('a[href="/rust/lesson/1.1"]').first().click()
  await page.locator('.study h1').waitFor()
  await page.goBack(); await page.locator('.chapter-banner h1').waitFor()
  assert.deepEqual(errors, []); await close()
}])

checks.push(['a completed lesson is remembered', async () => {
  const {page, errors, close} = await open()
  await page.goto(base + '/zig/lesson/1.1'); await ready(page)
  await page.locator('button.complete').click()
  await page.reload(); await ready(page)
  await page.locator('button.complete[aria-pressed=true]').waitFor()
  assert.deepEqual(errors, []); await close()
}])

checks.push(['the editor loads as it comes near, and a click lands in the code', async () => {
  const {page, errors, close} = await open()
  const files = []
  page.on('request', r => { if (/CodeView/.test(r.url())) files.push(r.url()) })
  await page.goto(base + '/csharp/lesson/2.1'); await ready(page)
  const lastEditor = page.locator('.repair .editor, .editor').last()
  await lastEditor.scrollIntoViewIfNeeded()
  await lastEditor.locator('.cm-editor:not(.cm-static)').waitFor()
  assert.equal(files.length, 1)
  assert.equal(await lastEditor.locator('.cm-static').isVisible(), false)
  const first = page.locator('.editor').first()
  await first.scrollIntoViewIfNeeded()
  await first.locator('.cm-content[contenteditable=true]').click()
  await page.keyboard.type('// hi')
  assert.match(await first.locator('.cm-content[contenteditable=true]').innerText(), /\/\/ hi/)
  assert.deepEqual(errors, []); await close()
}])

checks.push(['explaining code before the editor arrives still opens the explanation', async () => {
  const {page, errors, close} = await open()
  let release
  const held = new Promise(done => { release = done })
  await page.route(/\/assets\/CodeView-/, async r => { await held; await r.continue() })
  await page.goto(base + '/go/playground'); await ready(page)
  assert.match(await page.locator('.cm-static').innerText(), /package main/)
  await page.locator('.explain-toggle').click()
  release()
  await page.locator('.explain-toggle[aria-expanded=true]').waitFor()
  assert(await page.locator('.terms button').count() > 1)
  assert(await page.locator('.term-mark').count() > 0)
  assert.deepEqual(errors, []); await close()
}])

checks.push(['without the editor file, code stays readable and runs', async () => {
  const {page, close} = await open()
  let missing = true
  await page.route(/\/assets\/CodeView-/, r => missing ? r.abort() : r.continue())
  await page.goto(base + '/javascript/playground'); await ready(page)
  await page.locator('.editor .run').click()
  await page.locator('.output.success pre').waitFor()
  assert.equal(await page.locator('.load-failure').count(), 0)
  assert.equal(await page.locator('.cm-static').isVisible(), true)
  missing = false
  await page.reload(); await ready(page)
  await page.locator('.cm-editor:not(.cm-static)').waitFor()
  await close()
}])

// A deploy removes the files an open tab points to.
for (const start of ['/architecture', '/']) for (const forever of [false, true]) {
  checks.push([`missing file from ${start}, ${forever ? 'still missing' : 'back'} after a reload`, async () => {
    const {page, close} = await open()
    let loads = 0
    page.on('request', r => { if (r.isNavigationRequest()) loads++ })
    let missing = true
    await page.route(/\/assets\/Architecture-[^/]*\.js/, r => missing ? r.abort() : r.continue())
    if (start === '/') {
      await page.goto(base + '/'); await ready(page)
      loads = 1
      if (!forever) page.on('request', r => { if (r.isNavigationRequest()) missing = false })
      await page.locator('a[href="/architecture"]').first().click()
    } else {
      if (!forever) page.on('request', () => { if (loads > 1) missing = false })
      await page.goto(base + start)
    }
    if (forever) {
      await page.getByRole('alert').getByRole('button', {name: 'Try again'}).waitFor()
      assert.equal(await page.locator('h1').first().isVisible(), true, 'the page text stays readable')
      await page.waitForTimeout(1000)
    } else {
      await page.waitForFunction(() => performance.getEntriesByType('navigation')[0].type === 'reload')
      await ready(page)
      assert.equal(await page.locator('.load-failure').count(), 0)
    }
    assert.equal(loads, 2, 'reloads exactly once')
    await close()
  }])
}

for (const [width, height] of [[1280, 720], [375, 667]]) {
  checks.push([`course menu fits a ${width}×${height} screen without scrolling`, async () => {
    const {page, errors, close} = await open({width, height, progress: saved})
    await page.goto(base + '/go'); await ready(page)
    await page.locator('.switch-course').click()
    const menu = page.locator('.switcher-menu')
    const {hidden, bottom, rows} = await menu.evaluate(el => ({
      hidden: el.scrollHeight - el.clientHeight,
      bottom: el.getBoundingClientRect().bottom,
      rows: new Set([...el.querySelectorAll('.switcher-icon')].map(icon => Math.round(icon.getBoundingClientRect().top))).size,
    }))
    assert(hidden <= 0, `${hidden}px of the menu needs scrolling`)
    assert(bottom <= height, 'the menu ends below the screen')
    assert.equal(rows, 3, 'languages line up across the three levels')
    for (const [key, name] of [['ArrowDown', 'HTML & CSS'], ['ArrowRight', 'TypeScript'], ['ArrowDown', 'C#'], ['ArrowLeft', 'JavaScript'], ['End', 'All courses']]) {
      await page.keyboard.press(key)
      assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), name, key)
    }
    await page.keyboard.press('Escape')
    assert.equal(await menu.count(), 0)
    assert.deepEqual(errors, []); await close()
  }])
}

for (const [how, reach] of [['hovering over', button => button.hover()], ['tabbing to', button => button.focus()]]) {
  checks.push([`${how} the course menu button loads the mascots once`, async () => {
    const {page, errors, close} = await open()
    const loads = []
    page.on('request', r => { if (/\/(octopus|duck|snake|owl|fox|gopher|crab|wolf|iguana)\.svg$/.test(r.url())) loads.push(new URL(r.url()).pathname) })
    await page.goto(base + '/go'); await ready(page)
    const button = page.locator('.switch-course')
    assert(!loads.includes('/crab.svg'), 'waits until someone reaches for the menu')
    await reach(button)
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(300)
    const before = loads.length
    assert.equal(new Set(loads).size, 9, 'all nine are requested before opening')
    await button.click()
    assert.equal(await page.locator('.switcher-icon img').evaluateAll(all => all.filter(i => i.complete && i.naturalWidth).length), 9)
    assert.equal(loads.length, before, 'opening requests nothing again')
    assert.deepEqual(errors, []); await close()
  }])
}

let failed = 0, passed = 0
const queue = [...checks]
await Promise.all(Array.from({length: 6}, async () => {
  // Many failures mean one shared cause: stop rather than wait for every timeout.
  for (let check; failed < 6 && (check = queue.shift());) {
    try { await check[1](); passed++ } catch (e) { failed++; console.error(`✗ ${check[0]}\n  ${String(e.message).slice(0, 600)}`) }
  }
}))
await browser.close()
await new Promise(done => server.httpServer.close(done))
console.log(`${passed} of ${checks.length} browser checks passed${queue.length ? `, ${queue.length} not run` : ''}`)
process.exit(failed ? 1 : 0)
