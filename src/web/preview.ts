import {htmlLanguage} from '@codemirror/lang-html'

const baseStyle = `<style>:where(html,body){margin:0;padding:0;box-sizing:border-box}:where(body){font-family:system-ui,-apple-system,sans-serif;color:#182028;background:#fffef9;padding:16px;line-height:1.5}:where(img){max-width:100%;height:auto}:where(a){color:#5b3cd6}</style>`

export function buildPreviewDoc(source: string): string {
  const trimmed = source.trim()
  if (/<!doctype|<html[\s>]/i.test(trimmed)) {
    if (/<head[\s>]/i.test(trimmed)) return trimmed.replace(/<head([^>]*)>/i, `<head$1>${baseStyle}`)
    if (/<body[\s>]/i.test(trimmed)) return trimmed.replace(/<body([^>]*)>/i, `${baseStyle}<body$1>`)
    return baseStyle + trimmed
  }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">${baseStyle}</head><body>${source}</body></html>`
}

export function inspectHtmlCss(source: string): {ok: boolean, problem?: string} {
  // Check for unclosed CSS braces inside <style> blocks first for a clearer error message.
  for (const match of source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    const css = match[1]
    const opens = (css.match(/\{/g) ?? []).length
    const closes = (css.match(/\}/g) ?? []).length
    if (opens !== closes) {
      return {ok: false, problem: 'CSS rule has an unclosed brace `{ }`. Every opening brace needs a matching `}`.'}
    }
  }
  const tree = htmlLanguage.parser.parse(source)
  let problem: string | undefined
  tree.iterate({
    enter(node) {
      if (problem) return false
      if (node.name === 'MismatchedCloseTag') {
        const line = source.slice(0, node.from).split('\n').length
        problem = `Line ${line}: mismatched closing tag ${source.slice(node.from, node.to)}. Close the innermost open element first.`
        return false
      }
      if (node.type.isError) {
        const line = source.slice(0, node.from).split('\n').length
        const snippet = source.slice(node.from, Math.min(source.length, node.to + 18)).trim()
        problem = `Line ${line}: check the syntax near ${snippet || 'the end of this block'}.`
        return false
      }
    }
  })
  if (problem) return {ok: false, problem}
  return {ok: true}
}
