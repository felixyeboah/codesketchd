import { htmlLanguage } from '@codemirror/lang-html'
import { javascriptLanguage, typescriptLanguage } from '@codemirror/lang-javascript'
import { csharpLanguage } from '@replit/codemirror-lang-csharp'
import { cppLanguage } from '@codemirror/lang-cpp'
import { terms as webTerms } from './web/terms.ts'
import { terms as jsTerms } from './js/terms.ts'
import { terms as tsTerms } from './ts/terms.ts'
import { terms as csharpTerms } from './csharp/terms.ts'
import { terms as cppTerms } from './cpp/terms.ts'
import { terms as zigTerms } from './zig/terms.ts'
import { pythonLanguage } from '@codemirror/lang-python'
import { terms as pythonTerms } from './python/terms.ts'
import { goLanguage } from '@codemirror/lang-go'
import { rustLanguage } from '@codemirror/lang-rust'
import { terms as goTerms } from './terms.ts'
import { terms as rustTerms } from './rust/terms.ts'
import type { Language } from './course.ts'

export type Span = { from: number, to: number }
export type Occurrence = Span[]
export type Positions = Map<string, Occurrence[]>

const pairs = new Map([['(', ')'], ['[', ']'], ['{', '}']])

// Use editor offsets throughout, so Unicode and multiline input agree with CodeMirror.
// A pair is one occurrence with two marks, even when its contents span several lines.
export function termPositions(source: string, language:Language='go'): Positions {
  const rust = language==='rust'
  const web = language==='html-css'
  const js = language==='javascript'
  const ts = language==='typescript'
  const cs = language==='csharp'
  const cpp = language==='cpp'
  const zig = language==='zig'
  const terms = web ? webTerms : js ? jsTerms : ts ? tsTerms : cs ? csharpTerms : cpp ? cppTerms : zig ? zigTerms : language==='python' ? pythonTerms : rust ? rustTerms : goTerms
  const positions: Positions = new Map()
  const open = new Map<string, Occurrence[]>()
  function add(term: string, ...spans: Span[]) {
    const hits = positions.get(term) ?? []
    hits.push(spans)
    positions.set(term, hits)
    return spans
  }
  // The Rust grammar omits some punctuation between named nodes, including
  // method dots and range operators. Only inspect gaps outside literals.
  let last=0
  const parser = web ? htmlLanguage.parser : js ? javascriptLanguage.parser : ts ? typescriptLanguage.parser : cs ? csharpLanguage.parser : cpp ? cppLanguage.parser : language==='python' ? pythonLanguage.parser : rust || zig ? rustLanguage.parser : goLanguage.parser
  parser.parse(source).iterate({enter(node) {
    const {from, to, name} = node
    if (from === to || from<last) return
    if (web) {
      if (name === 'Text') { last = to; return false }
      if (name === 'DoctypeDecl') {
        last = to
        if (terms.has('<!DOCTYPE html>')) add('<!DOCTYPE html>', {from, to})
        return false
      }
      if (name === 'Comment') {
        last = to
        if (source.startsWith('<!--', from) && source.endsWith('-->', to)) {
          add('<!-- -->', {from, to: from + 4}, {from: to - 3, to})
        } else if (source.startsWith('/*', from) && source.endsWith('*/', to)) {
          add('/* */', {from, to: from + 2}, {from: to - 2, to})
        }
        return false
      }
      if (name === 'AttributeValue') {
        last = to
        const quote = source[from]
        if ((quote === '"' || quote === "'") && to > from + 1 && source[to - 1] === quote && terms.has(quote + quote)) {
          add(quote + quote, {from, to: from + 1}, {from: to - 1, to})
        }
        return false
      }
      if (node.node.firstChild) return
      last = to
      const value = source.slice(from, to)
      if (name === 'StartTag' && node.node.parent?.name === 'OpenTag') {
        const stack = open.get('>') ?? []
        stack.push(add('<>', {from, to}))
        open.set('>', stack)
        return
      }
      if (name === 'EndTag' && node.node.parent?.name === 'OpenTag') {
        open.get('>')?.pop()?.push({from, to})
        return
      }
      if (name === 'StartCloseTag' && terms.has('</')) {
        add('</', {from, to})
        return
      }
      if (name === 'ColorLiteral') {
        if (source[from] === '#' && terms.has('#')) add('#', {from, to: from + 1})
        return
      }
      if (name === 'ClassName' || name === 'IdName' || name === 'VariableName' || name === 'NumberLiteral') return
      const close = pairs.get(value)
      if (close && terms.has(value + close)) {
        const stack = open.get(close) ?? []
        stack.push(add(value + close, {from, to}))
        open.set(close, stack)
      } else if (open.has(value)) {
        open.get(value)?.pop()?.push({from, to})
      } else if (terms.has(value)) {
        add(value, {from, to})
      }
      return
    }
    if ((rust || zig) && from>last) {
      const gap=source.slice(last,from)
      const token=gap.trim()
      if (token && terms.has(token)) {
        const start=last+gap.indexOf(token)
        add(token,{from:start,to:start+token.length})
      }
      last=from
    }
    if ((js || ts) && name === 'TemplateString') {
      last = to
      if (source[from] === '`' && to > from + 1 && source[to - 1] === '`') {
        add('``', {from, to: from + 1}, {from: to - 1, to})
      }
      return false
    }
    if (cs && name === 'InterpolatedRegularString') {
      last = to
      if (source.startsWith('$"', from) && to > from + 2 && source[to - 1] === '"') {
        add('$""', {from, to: from + 2}, {from: to - 1, to})
      }
      return false
    }
    if (cs && (name === 'StringLiteral' || name === 'CharacterLiteral' || name === 'VerbatimString')) {
      last = to
      const startQuote = source[from] === '@' ? from + 1 : from
      const quote = source[startQuote]
      if ((quote === '"' || quote === "'") && to > startQuote + 1 && source[to - 1] === quote) {
        add(quote + quote, {from: startQuote, to: startQuote + 1}, {from: to - 1, to})
      }
      return false
    }
    if (name === 'String' || name === 'Char' || name === 'Rune' || name === 'RawString') {
      last=to
      // Byte strings in Rust and raw strings in Python start with a prefix.
      // Select the actual delimiters so the highlighter leaves the prefix alone.
      const prefix=source.slice(from,to).match(/^[rubf]+(?=["'])/i)?.[0].length??0
      const startQuote=from+prefix
      const quote = source[startQuote]
      if (rust && name==='RawString') {
        const start=source.indexOf('"',from)
        const end=source.lastIndexOf('"',to-1)
        if (start>=from && end>start) add('""',{from:start,to:start+1},{from:end,to:end+1})
        return false
      }
      const ends = add(quote + quote, {from:startQuote, to:startQuote+1})
      if (to > startQuote + 1 && source[to - 1] === quote) {
        ends.push({from: to - 1, to})
        if (!rust && node.node.parent?.name === 'ImportSpec' && source.slice(from + 1, to - 1) === 'fmt') {
          add('fmt', {from: from + 1, to: to - 1})
        }
      }
      return false
    }
    if (node.node.firstChild) return
    last=to
    if (language==='python' && name==='Comment'){
      add('#',{from,to:from+1})
      return false
    }
    if (name === 'LineComment') {
      add('//', {from, to: from + 2})
      return false
    }
    if (name === 'BlockComment') {
      const ends = add('/* */', {from, to: from + 2})
      if (source.slice(to - 2, to) === '*/') ends.push({from: to - 2, to})
      return false
    }
    const value = source.slice(from,to)
    if (rust && source[to]==='!' && terms.has(value+'!')) {
      add(value+'!', {from,to:to+1})
      last=to+1
      return
    }
    // Local bindings like first and count are distinct from .first() and .count().
    if (rust && (value==='count' || value==='first') && source[from-1]!=='.') return
    const close = pairs.get(value)
    if (close) {
      const stack = open.get(close) ?? []
      stack.push(add(value + close, {from, to}))
      open.set(close, stack)
    } else if (open.has(value)) {
      open.get(value)?.pop()?.push({from, to})
    } else if (terms.has(value)) {
      add(value, {from, to})
    }
  }})
  return positions
}
