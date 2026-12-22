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

export default defineConfig({
  // The prerender step reads this to link each page's lazy styles and scripts in its HTML.
  build: {manifest: true},
  plugins: [courseOutline(), {
    name: 'course-routes',
    configureServer: server => { server.middlewares.use(courseRoutes()) },
    configurePreviewServer: server => { server.middlewares.use(courseRoutes(resolve(server.config.root, server.config.build.outDir))) },
  }],
})
