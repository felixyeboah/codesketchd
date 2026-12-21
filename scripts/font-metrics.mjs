// Prints the size-adjust and ascent/descent overrides that make a local font take the
// same space as each web font. The "… Fallback" faces at the top of src/style.css use
// these numbers; rerun after changing a font. macOS paths: run on a Mac.
// usage: node scripts/font-metrics.mjs
import {createCanvas, GlobalFonts} from '@napi-rs/canvas'

const web = 'node_modules/@fontsource-variable/'
const system = '/System/Library/Fonts/'
const pairs = [
  ['Source Sans 3', web + 'source-sans-3/files/source-sans-3-latin-wght-normal.woff2', 'Arial', system + 'Supplemental/Arial.ttf'],
  ['DM Sans', web + 'dm-sans/files/dm-sans-latin-wght-normal.woff2', 'Arial', system + 'Supplemental/Arial.ttf'],
  ['JetBrains Mono', web + 'jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2', 'Menlo', system + 'Menlo.ttc'],
  ['Caveat', web + 'caveat/files/caveat-latin-wght-normal.woff2', 'Arial', system + 'Supplemental/Arial.ttf'],
]
const sample = 'A program is a set of instructions for a computer. Learn Go, visually: run real code in your browser, 0123456789 fmt.Println("Hello") {}[]();'
const ctx = createCanvas(10, 10).getContext('2d')
const measure = family => {
  ctx.font = '100px "' + family + '"'
  const m = ctx.measureText(sample)
  return {width: m.width, ascent: m.fontBoundingBoxAscent, descent: m.fontBoundingBoxDescent}
}
for (const [name, file, local, localFile] of pairs) {
  GlobalFonts.registerFromPath(file, name + ' web')
  GlobalFonts.registerFromPath(localFile, local + ' local')
  const w = measure(name + ' web'), l = measure(local + ' local')
  const size = w.width / l.width
  const pct = n => (n * 100).toFixed(2) + '%'
  console.log(`${name} Fallback (${local}): size-adjust:${pct(size)};ascent-override:${pct(w.ascent / 100 / size)};descent-override:${pct(w.descent / 100 / size)};line-gap-override:0%`)
}
