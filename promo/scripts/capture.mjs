// Captures every screenshot the promo films, plus the on-screen position of
// each control a cursor clicks, from a running build of the site.
//
//   (cd .. && npm run build && npx vite preview)   # serves http://localhost:4173
//   node scripts/capture.mjs [base-url]
//
// Shots are 1440 px wide at 2× (2880 px). Targets are centre points in image
// pixels, written to src/shots.json for the scenes to read.
import {chromium} from 'playwright-core'
import {readdirSync, writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const base = process.argv[2] ?? 'http://localhost:4173'
const root = fileURLToPath(new URL('..', import.meta.url))
const shots = {}

// A real 2× window, not deviceScaleFactor emulation: emulation lays out the
// café's sandboxed preview frame at half width. The window is taller than
// the page area by the headless frame, so size it until the page is 1440×900.
async function launch(height) {
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH ? {executablePath: process.env.CHROME_PATH} : {}),
    args: ['--force-device-scale-factor=2', `--window-size=1440,${height}`],
  })
  const page = await (await browser.newContext({viewport: null})).newPage()
  await page.goto('about:blank')
  return {browser, page, inner: await page.evaluate(() => [innerWidth, innerHeight, devicePixelRatio])}
}
let {browser, page, inner} = await launch(900)
if (inner[1] !== 900) {
  await browser.close()
  ;({browser, page, inner} = await launch(900 + 900 - inner[1]))
}
if (inner.join() !== '1440,900,2') throw new Error('Page area is ' + inner.join('×'))
// Decline analytics so the consent bar stays out of frame.
await page.addInitScript(() => localStorage.setItem('gosketch-analytics', 'no'))
// The site's faces use font-display: optional, and the sketch canvas asks for
// Caveat only after hydration, so a cold page can draw its labels in the
// fallback. Re-register the same files with display: block, added after the
// site's faces so they win, so every shot uses the real type.
const faces = {'Caveat Variable': 'caveat', 'DM Sans Variable': 'dm-sans', 'JetBrains Mono Variable': 'jetbrains-mono'}
const assets = readdirSync(fileURLToPath(new URL('../../dist/assets', import.meta.url)))
const fontFiles = Object.entries(faces).map(([family, file]) => [family, '/assets/' + assets.find(a => a.startsWith(file + '-latin-wght-normal-'))])
await page.addInitScript(files => {
  for (const [family, url] of files) {
    const face = new FontFace(family, `url(${url})`, {weight: '100 900', display: 'block'})
    document.fonts.add(face)
    face.load()
  }
}, fontFiles)

const fonts = ['700 25px "Caveat Variable"', '400 16px "DM Sans Variable"', '400 16px "JetBrains Mono Variable"']
// The site uses font-display: optional, so a cold load can stay on the
// fallback faces. Load once to fill the cache, then reload so every face
// arrives inside the block period. Check the hand-lettered headings in the shots.
async function open(route) {
  for (let i = 0; i < 2; i++) {
    await page.goto(base + route, {waitUntil: 'networkidle'})
    await page.evaluate(f => Promise.all(f.map(x => document.fonts.load(x))), fonts)
  }
}

// Put an element's top at viewport y, with no smooth scrolling.
async function scrollTo(locator, y) {
  await locator.evaluate((e, y) => window.scrollTo({top: e.getBoundingClientRect().top + window.scrollY - y, behavior: 'instant'}), y)
  await page.waitForTimeout(400)
}
// Centre of a locator in image pixels, relative to the viewport or the page.
// A target is a locator, or a function returning a viewport point.
async function centre(target, inPage = false) {
  let r
  if (typeof target === 'function') r = await target()
  else {
    await target.waitFor({state: 'visible'})
    r = await target.evaluate(e => {
      const b = e.getBoundingClientRect()
      return [b.x + b.width / 2, b.y + b.height / 2]
    })
  }
  const dy = inPage ? await page.evaluate(() => window.scrollY) : 0
  return [Math.round(r[0] * 2), Math.round((r[1] + dy) * 2)]
}
// Centre of the first occurrence of a word inside an element's text.
const word = (locator, text) => () => locator.evaluate((e, text) => {
  const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT)
  for (let n; (n = walker.nextNode());) {
    const i = n.data.indexOf(text)
    if (i < 0) continue
    const range = document.createRange()
    range.setStart(n, i); range.setEnd(n, i + text.length)
    const b = range.getBoundingClientRect()
    return [b.x + b.width / 2, b.y + b.height / 2]
  }
  throw new Error('No ' + text)
}, text)
async function snap(name, targets = {}, clip) {
  await page.mouse.move(1439, 899) // no hover states in frame
  await page.waitForTimeout(500)
  await page.screenshot({path: `${root}public/shots/${name}.png`, ...(clip ? {clip, fullPage: true} : {})})
  const t = {}
  for (const [k, loc] of Object.entries(targets)) {
    const [x, y] = await centre(loc, !!clip)
    t[k] = [x, y - (clip ? clip.y * 2 : 0)]
  }
  shots[name] = {w: 2880, h: clip ? clip.height * 2 : 1800, t}
  console.log('✓', name, JSON.stringify(t))
}
const button = (name, scope = page) => scope.getByRole('button', {name, exact: true}).first()

// 1 · Picker: all 9 languages across the three tiers, as one tall image.
await open('/')
{
  const courses = ['HTML & CSS', 'JavaScript', 'Python', 'TypeScript', 'C#', 'Go', 'Rust', 'C++', 'Zig']
  const targets = Object.fromEntries(courses.map(c => [c, page.getByText('Learn ' + c, {exact: true})]))
  const bottom = await page.getByRole('link', {name: 'Learn Zig', exact: true}).evaluate(e => e.getBoundingClientRect().bottom + window.scrollY)
  await snap('picker', targets, {x: 0, y: 0, width: 1440, height: Math.ceil(bottom + 60)})
}

// 2 · Learning journey modal: two clicks build the recommended path.
{
  await open('/')
  await page.locator('.start-nudge button').click()
  await page.waitForSelector('.planner-modal')
  const code = page.locator('.journey-option', {hasText: 'I already code'}).first()
  await snap('steps1', {code})
  await code.click()
  await page.waitForSelector('.planner-goal-grid')
  const web = page.locator('.journey-option', {hasText: 'Web servers & APIs'}).first()
  await snap('steps2', {web})
  await web.click()
  await page.waitForSelector('.journey-steps')
  const save = page.locator('.save-plan-btn').first()
  const start = page.locator('.journey-step a.step-cta').first()
  await snap('steps3', {save, start})
  await page.keyboard.press('Escape')
}

// 3 · A lesson's drawing, finished and paused.
await open('/javascript/lesson/1.2')
{
  const sketch = page.locator('.sketch').first()
  await scrollTo(sketch, 150)
  await sketch.locator('.player .round').click()
  await sketch.locator('.player button[aria-label^="Step 3"]').click()
  await page.waitForTimeout(3500)
  const d = n => sketch.locator(`button[aria-label^="Show drawing ${n}"]`)
  await snap('sketch', {d1: d(1), d2: d(2), d3: d(3)})
}

// 4 · Tap a word in C#, read it, run it.
await open('/csharp/lesson/1.2')
{
  const editor = page.locator('.editor-area').first()
  await scrollTo(editor, 120)
  const explain = editor.locator('.explain-toggle')
  // Wait for the real editor to replace the static stand-in.
  await editor.locator('.cm-editor .cm-line span').first().waitFor()
  const run = editor.locator('button.run')
  const tap = word(editor.locator('.cm-editor .cm-line:visible').nth(4), 'Console')
  await snap('code1', {explain, word: tap, run})
  await explain.click()
  await page.waitForTimeout(500)
  await snap('code2', {explain, word: tap, run})
  const [x, y] = await tap()
  await page.mouse.click(x, y)
  await page.waitForTimeout(500)
  await snap('code3', {explain, word: tap, run})
  await run.click()
  await editor.locator('.output').getByText(/Ran successfully/).waitFor({timeout: 60000})
  await snap('code4', {explain, word: tap, run, ok: editor.locator('.output').getByText(/Ran successfully/)})
}

// 5 · TypeScript, line by line.
await open('/typescript/lesson/1.2')
{
  const walk = page.locator('section[aria-label="Line by line"]')
  await scrollTo(walk, 110)
  const pause = walk.getByRole('button', {name: 'Pause walkthrough'})
  if (await pause.count()) await pause.click()
  const next = walk.getByRole('button', {name: 'Next line step'})
  await snap('walk1', {next})
  await next.click(); await page.waitForTimeout(900)
  await snap('walk2', {next})
  await next.click(); await page.waitForTimeout(900)
  await snap('walk3', {next})
}

// 6 · Rust bug hunt: the compiler error, then the fix.
await open('/rust/lesson/2.2')
{
  const hunt = page.locator('section').filter({hasText: /^Bug hunt/}).last()
  const broken = hunt.locator('.editor-area').first()
  await scrollTo(broken, 150)
  await snap('bug0', {run: broken.locator('button.run')})
  await broken.locator('button.run').click()
  await broken.locator('.output').getByText(/error/i).first().waitFor({timeout: 60000})
  await snap('bug1', {run: broken.locator('button.run'), error: broken.locator('.output').getByText(/error\[/).first()})
  const show = hunt.getByRole('button', {name: /Show the fix/})
  const fixPoint = await centre(show)
  await show.click()
  const fixed = hunt.locator('.editor-area').nth(1)
  await scrollTo(fixed, 200)
  const fix = {toggle: hunt.getByRole('button', {name: /Hide the fix/}), run: fixed.locator('button.run')}
  await snap('bug2', fix)
  await fixed.locator('button.run').click()
  await fixed.locator('.output').getByText(/Ran successfully/).waitFor({timeout: 60000})
  await snap('bug3', {...fix, ok: fixed.locator('.output').getByText(/Ran successfully/)})
  shots.bug1.t.show = fixPoint // where "Show the fix" sat before it scrolled into the fix view
}

// 7 · Sketch Café in HTML & CSS: the live preview, then another page.
await open('/html-css/projects/beginner')
{
  const tab = button('menu.html')
  await scrollTo(page.locator('h1').first(), 150)
  await page.waitForTimeout(2500) // the preview frame fades its page in
  await snap('cafe1', {menu: tab})
  await tab.click()
  await page.waitForTimeout(2500)
  await snap('cafe2', {menu: tab})
}

// 8 · Engineering pillars showcase (Architecture, Visual DSA, Security, Cloud)
await open('/architecture')
await snap('pillar_arch')
await open('/dsa')
await snap('pillar_dsa')
await open('/security')
await snap('pillar_security')
await open('/cloud')
await snap('pillar_cloud')

// 9 · Practice Arena: open lobby, click Drill Scenarios, answer a question
await open('/practice')
{
  const drill = page.locator('button', {hasText: 'Drill Scenarios'}).first()
  await scrollTo(drill, 560)
  await snap('practice1', {drill})
  await drill.click()
  await page.waitForSelector('.practice-drill-page')
  const choice = page.locator('.practice-card .arch-choice').nth(1)
  await snap('practice2', {choice})
  await choice.click()
  await page.waitForSelector('.practice-explain')
  const next = page.locator('button', {hasText: 'Next question'}).first()
  await snap('practice3', {choice, next})
}

// 10 · The C# learning path behind the end card.
await open('/csharp/path')
await snap('path')

await browser.close()
writeFileSync(`${root}src/shots.json`, JSON.stringify(shots, null, 1) + '\n')
console.log('wrote src/shots.json')
