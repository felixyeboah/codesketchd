import {LRLanguage, LanguageSupport, continuedIndent, foldInside, foldNodeProp, indentNodeProp} from '@codemirror/language'
import parser from '../parsers/csharp.ts'

// Built from the lesson's parser instead of the package's own csharp(): importing both would
// tie the package's editor code to every C# lesson.
const language = LRLanguage.define({
  parser: parser.configure({props: [
    indentNodeProp.add({Delim: continuedIndent({except: /^\s*(?:case\b|default:)/})}),
    foldNodeProp.add({Delim: foldInside}),
  ]}),
  languageData: {
    commentTokens: {line: '//', block: {open: '/*', close: '*/'}},
    closeBrackets: {brackets: ['(', '[', '{', '"', "'"]},
    indentOnInput: /^\s*((\)|\]|\})$|(else|else\s+if|catch|finally|case)\b|default:)/,
  },
})
export const csharp = () => new LanguageSupport(language)
