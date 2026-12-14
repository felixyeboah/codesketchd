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
  const terms = language==='python'?pythonTerms:rust ? rustTerms : goTerms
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
  const parser = language==='python'?pythonLanguage.parser:rust ? rustLanguage.parser : goLanguage.parser
  parser.parse(source).iterate({enter(node) {
    const {from, to, name} = node
    if (from === to || from<last) return
    if (rust && from>last) {
      const gap=source.slice(last,from)
      const token=gap.trim()
      if (token && terms.has(token)) {
        const start=last+gap.indexOf(token)
        add(token,{from:start,to:start+token.length})
      }
      last=from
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
