import {existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {defineConfig, type Connect} from 'vite'

// Lesson paths contain dots (/go/lesson/1.2), which Vite's history fallback
// treats as files. Serve a course route's prerendered page when one exists,
// otherwise the app shell.
const courseRoutes = (dir?: string): Connect.NextHandleFunction => (req, _res, next) => {
  const path = (req.url?.split('?')[0] ?? '').replace(/\/$/, '')
  if (/^\/(go|rust|python|html-css|javascript|typescript|csharp|cpp|zig|architecture|databases)(\/|$)/.test(path))
    req.url = dir && existsSync(dir + path + '.html') ? path + '.html' : '/index.html'
  next()
}

export default defineConfig({
  // The prerender step reads this to link each page's lazy styles and scripts in its HTML.
  build: {manifest: true},
  plugins: [{
    name: 'course-routes',
    configureServer: server => { server.middlewares.use(courseRoutes()) },
    configurePreviewServer: server => { server.middlewares.use(courseRoutes(resolve(server.config.root, server.config.build.outDir))) },
  }],
})
