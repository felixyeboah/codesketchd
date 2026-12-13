import { goLanguage } from '@codemirror/lang-go'
import { terms } from './terms.ts'

export type Span = { from: number, to: number }
export type Occurrence = Span[]
export type Positions = Map<string, Occurrence[]>

const pairs = new Map([['(', ')'], ['[', ']'], ['{', '}']])

// Use editor offsets throughout, so Unicode and multiline input agree with CodeMirror.
// A pair is one occurrence with two marks, even when its contents span several lines.
export function termPositions(source: string): Positions {
  const positions: Positions = new Map()
  const open = new Map<string, Occurrence[]>()
  function add(term: string, ...spans: Span[]) {
    const hits = positions.get(term) ?? []
    hits.push(spans)
    positions.set(term, hits)
    return spans
  }
  goLanguage.parser.parse(source).iterate({enter(node) {
    const {from, to, name} = node
    if (from === to) return
    if (name === 'String' || name === 'Rune' || name === 'RawString') {
      const quote = source[from]
      const ends = add(quote + quote, {from, to: from + 1})
      if (to > from + 1 && source[to - 1] === quote) {
        ends.push({from: to - 1, to})
        if (node.node.parent?.name === 'ImportSpec' && source.slice(from + 1, to - 1) === 'fmt') {
          add('fmt', {from: from + 1, to: to - 1})
        }
      }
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
    if (node.node.firstChild) return
    const value = source.slice(from,to)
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
