import {existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {defineConfig, runnerImport, type Connect, type Plugin} from 'vite'
import {languageIds, sectionIds} from './src/route.ts'

// Lesson paths contain dots (/go/lesson/1.2), which Vite's history fallback
// treats as files. Serve a course route's prerendered page when one exists,
// otherwise the app shell.
const courseRoutes = (dir?: string): Connect.NextHandleFunction => (req, _res, next) => {
  const path = (req.url?.split('?')[0] ?? '').replace(/\/$/, '')
  const first = path.split('/')[1]
  if (first === 'progress' || ([...languageIds, ...sectionIds] as string[]).includes(first))
    req.url = dir && existsSync(dir + path + '.html') ? path + '.html' : '/index.html'
  next()
}

// `virtual:outline`: every course's titles, summaries and counts, worked out from the real
// catalogs so it can't go stale. Pages use it instead of importing lessons they don't show.
const courseOutline = (): Plugin => ({
  name: 'course-outline',
  resolveId: id => id === 'virtual:outline' ? '\0virtual:outline' : undefined,
  async load(id) {
    if (id !== '\0virtual:outline') return
    const {module, dependencies} = await runnerImport<typeof import('./src/outline/source')>(
      resolve(import.meta.dirname, 'src/outline/source.ts'), {configFile: false, logLevel: 'error'})
    for (const file of dependencies) this.addWatchFile(resolve(import.meta.dirname, file))
    return `export default JSON.parse(${JSON.stringify(JSON.stringify(module.outline))})`
  },
})

// The C# package ships its parser and its editor language in one file, which would tie the whole
// editor to every C# lesson. Keep the parser; src/editor/csharp.ts builds the editor language.
const csharpParserOnly = (): Plugin => ({
  name: 'csharp-parser-only',
  apply: 'build',
  transform(code, id) {
    if (!/@replit\/codemirror-lang-csharp\/dist\/index\.js$/.test(id)) return
    const end = code.indexOf('const csharpLanguage')
    const trimmed = code.slice(0, end).replace(/^import .*'@codemirror\/language';\n/m, '')
    if (end < 0 || trimmed.includes('@codemirror') || !trimmed.includes('const parser =')) this.error('The C# parser package changed. Update csharpParserOnly in vite.config.ts')
    return {code: trimmed + 'export {parser}\n', map: null}
  },
})

export default defineConfig({
  // The prerender step reads this to link each page's lazy styles and scripts in its HTML.
  build: {manifest: true},
  plugins: [courseOutline(), csharpParserOnly(), {
    name: 'course-routes',
    configureServer: server => { server.middlewares.use(courseRoutes()) },
    configurePreviewServer: server => { server.middlewares.use(courseRoutes(resolve(server.config.root, server.config.build.outDir))) },
  }],
})
