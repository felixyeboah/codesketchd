// Lessons read code with small standalone parsers; the editor uses the CodeMirror language
// packages. Both must see the same program, or a lesson and its editor would colour it differently.
import test from 'node:test'
import assert from 'node:assert/strict'
import {classHighlighter, highlightTree} from '@lezer/highlight'
import {htmlLanguage} from '@codemirror/lang-html'
import {javascriptLanguage, typescriptLanguage} from '@codemirror/lang-javascript'
import {csharpLanguage} from '@replit/codemirror-lang-csharp'
import {cppLanguage} from '@codemirror/lang-cpp'
import {pythonLanguage} from '@codemirror/lang-python'
import {goLanguage} from '@codemirror/lang-go'
import {rustLanguage} from '@codemirror/lang-rust'
import {languages} from '../src/languages.ts'
import {loadParser} from '../src/parserLoader.ts'

const editor = {'html-css': htmlLanguage, javascript: javascriptLanguage, typescript: typescriptLanguage, csharp: csharpLanguage,
  cpp: cppLanguage, python: pythonLanguage, go: goLanguage, rust: rustLanguage, zig: rustLanguage}
const extra = {'html-css': ['<p style="color: red" onclick="go(1)">Hi</p><script>const a = `x`</script><style>p { color: #fff }</style><p>']}

function read(parser, code) {
  const tree = parser.parse(code), nodes = [], colours = []
  tree.iterate({enter: n => { nodes.push([n.name, n.from, n.to]) }})
  highlightTree(tree, classHighlighter, (from, to, style) => colours.push([from, to, style]))
  return {nodes, colours}
}
for (const [id, {lessons}] of Object.entries(languages)) test(`${id} reads the same in lessons and the editor`, async () => {
  const parser = await loadParser(id)
  for (const code of [...lessons.map(l => l.code), ...(extra[id] ?? [])]) {
    const ours = read(parser, code)
    assert(ours.colours.length, 'nothing coloured: ' + code)
    assert.deepEqual(ours, read(editor[id].parser, code))
  }
})
