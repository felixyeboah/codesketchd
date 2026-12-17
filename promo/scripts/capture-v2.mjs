import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright-core'

const promoRoot = fileURLToPath(new URL('..', import.meta.url))
const repoRoot = path.resolve(promoRoot, '..')
const distDir = path.join(repoRoot, 'dist')
const outDir = path.join(promoRoot, 'public/shots-v2')
fs.mkdirSync(outDir, {recursive: true})

const CHROME = process.env.CHROME_PATH || '/Users/nanayaw/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.mp4': 'video/mp4',
  '.wasm': 'application/wasm',
  '.zip': 'application/zip',
}

const server = http.createServer((req, res) => {
  const clean = decodeURIComponent((req.url || '/').split('?')[0])
  let file = path.join(distDir, clean === '/' ? 'index.html' : clean)
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) file += '.html'
  if (!fs.existsSync(file)) { res.writeHead(404); res.end('Not found'); return }
  res.writeHead(200, {'Content-Type': MIME[path.extname(file)] || 'application/octet-stream'})
  fs.createReadStream(file).pipe(res)
})
await new Promise(r => server.listen(0, '127.0.0.1', r))
const BASE = `http://127.0.0.1:${server.address().port}`

const assets = fs.readdirSync(path.join(distDir, 'assets'))
const faces = {'Caveat Variable': 'caveat', 'DM Sans Variable': 'dm-sans', 'JetBrains Mono Variable': 'jetbrains-mono'}
const fontFiles = Object.entries(faces).map(([family, file]) => [
  family,
  '/assets/' + assets.find(a => a.startsWith(file + '-latin-wght-normal-')),
])
const fontChecks = ['700 25px "Caveat Variable"', '400 16px "DM Sans Variable"', '700 16px "DM Sans Variable"', '400 16px "JetBrains Mono Variable"']

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
})

async function makePage(dark = false) {
  const ctx = await browser.newContext({viewport: {width: 1440, height: 900}, deviceScaleFactor: 2})
  const page = await ctx.newPage()
  await page.addInitScript(({files, isDark}) => {
    localStorage.setItem('gosketch-analytics', 'no')
    localStorage.setItem('gosketch-theme', isDark ? 'dark' : 'light')
    // Seed realistic progress for the Progress Hub shot
    localStorage.setItem('gosketch-arch-done', JSON.stringify(['request-journey', 'scaling', 'databases', 'caching', 'queues', 'resilience', 'backend-api-auth', 'frontend-rendering']))
    localStorage.setItem('gosketch-db-lessons-done', JSON.stringify(['sql/1.1', 'sql/1.2', 'sql/1.3', 'sql/1.4', 'postgresql/2.1', 'postgresql/2.2', 'postgresql/2.3', 'sqlite/3.1', 'sqlite/3.2', 'mongodb/4.1']))
    localStorage.setItem('gosketch-factory-done', JSON.stringify(['foundations-assembly-line', 'golden-paths-idp', 'sandboxes-digital-twins', 'verification-holdouts']))
    localStorage.setItem('gosketch-ai-done', JSON.stringify(['tokens-context-kv', 'context-engineering', 'structured-outputs', 'hybrid-rag-reranking', 'tool-calling-mcp']))
    localStorage.setItem('gosketch-dsa-done', JSON.stringify(['big-o-complexity', 'arrays-two-pointers', 'hash-maps-stacks-queues', 'linked-lists-lru']))
    localStorage.setItem('gosketch-security-done', JSON.stringify(['hashing-passwords-hmac', 'https-tls-certificates', 'sessions-cookies-jwt', 'injection-sqli-ssrf']))
    localStorage.setItem('gosketch-cloud-done', JSON.stringify(['tcp-ip-packets-congestion', 'linux-containers-docker', 'kubernetes-pods-services', 'deploys-probes-autoscaling']))
    localStorage.setItem('gosketch-practice-v1', JSON.stringify({
      missedIds: ['scenario:architecture:0', 'scenario:databases:0'],
      masteredIds: Array.from({length: 42}, (_, i) => `m-${i}`),
      history: [{id: '1', date: '2026-12-17T12:00:00Z', mode: 'timed15', pillars: ['architecture', 'databases', 'factories', 'ai', 'dsa', 'security', 'cloud'], correct: 13, total: 15, durationSec: 612}],
      byPillar: {
        architecture: {attempts: 8, correct: 7},
        databases: {attempts: 8, correct: 7},
        factories: {attempts: 6, correct: 6},
        ai: {attempts: 6, correct: 5},
        dsa: {attempts: 6, correct: 5},
        security: {attempts: 6, correct: 6},
        cloud: {attempts: 6, correct: 6},
      },
    }))
    for (const [family, url] of files) {
      const face = new FontFace(family, `url(${url})`, {weight: '100 900', display: 'block'})
      document.fonts.add(face)
      face.load()
    }
  }, {files: fontFiles, isDark: dark})
  return {ctx, page}
}

async function open(page, route) {
  await page.goto(BASE + route, {waitUntil: 'networkidle'})
  await page.evaluate(f => Promise.all(f.map(x => document.fonts.load(x))), fontChecks)
  await page.waitForTimeout(250)
}

async function snap(page, name) {
  const dest = path.join(outDir, `${name}.png`)
  await page.screenshot({path: dest, fullPage: false})
  console.log('saved', name)
}

try {
  // Light mode shots
  const {ctx: lCtx, page} = await makePage(false)

  // 1. Picker hero + languages
  await open(page, '/')
  await snap(page, 'picker-top')
  await page.evaluate(() => window.scrollTo(0, 560))
  await page.waitForTimeout(200)
  await snap(page, 'picker-langs')

  // 2. Learning Journey modal Step 2 & Step 3
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.click('.start-nudge button')
  await page.waitForSelector('.planner-modal')
  await page.click('.journey-option:has-text("Brand new to coding")')
  await page.waitForSelector('.planner-goal-grid')
  await page.waitForTimeout(250)
  await snap(page, 'journey-step2')
  await page.click('.journey-option:has-text("Websites & visual UI")')
  await page.waitForSelector('.journey-steps')
  await page.waitForTimeout(250)
  await snap(page, 'journey-step3')
  await page.keyboard.press('Escape')

  // 3. Interactive lesson (Python 1.1)
  await open(page, '/python/lesson/1.1')
  await snap(page, 'lesson-python')
  const runBtn = page.locator('button.run').first()
  if (await runBtn.isVisible().catch(() => false)) {
    await runBtn.scrollIntoViewIfNeeded()
    await page.waitForTimeout(250)
    await snap(page, 'lesson-code')
  } else {
    await page.evaluate(() => window.scrollTo(0, 520))
    await page.waitForTimeout(200)
    await snap(page, 'lesson-code')
  }

  // 4. All 7 engineering pillars
  const pillars = [
    ['/architecture', 'pillar-arch'],
    ['/databases', 'pillar-db'],
    ['/factories', 'pillar-factories'],
    ['/ai-engineering', 'pillar-ai'],
    ['/dsa', 'pillar-dsa'],
    ['/security', 'pillar-security'],
    ['/cloud', 'pillar-cloud'],
  ]
  for (const [route, name] of pillars) {
    await open(page, route)
    await snap(page, name)
  }

  // 5. Tailored Python capstone + Progress Hub
  await open(page, '/python/projects/advanced')
  await snap(page, 'capstone-python')
  await open(page, '/progress')
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(250)
  await snap(page, 'progress-hub')
  await page.locator('.hub-share-box').scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)
  await snap(page, 'progress-card')

  await lCtx.close()

  // Dark mode shots (Act 6 contrast beat!)
  const {ctx: dCtx, page: dPage} = await makePage(true)
  await open(dPage, '/practice')
  await dPage.evaluate(() => { document.documentElement.dataset.theme = 'dark' })
  await dPage.waitForTimeout(200)
  await snap(dPage, 'practice-dark')

  // Command palette in dark mode
  await dPage.keyboard.press('Meta+k')
  await dPage.waitForSelector('.cmd-modal')
  await dPage.waitForTimeout(200)
  await snap(dPage, 'cmd-dark')
  await dPage.keyboard.press('Escape')

  // Active Practice Arena scenario drill (dark mode)
  await dPage.click('button:has-text("Drill Scenarios")')
  await dPage.waitForSelector('.practice-drill-page')
  await dPage.locator('.practice-card .arch-choice').nth(1).click()
  await dPage.waitForSelector('.practice-explain')
  await dPage.waitForTimeout(250)
  await snap(dPage, 'practice-drill-dark')

  await dCtx.close()
  console.log('All v2 shots captured cleanly!')
} finally {
  await browser.close()
  server.close()
}
