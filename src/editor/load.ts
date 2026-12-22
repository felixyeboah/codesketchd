import type {ComponentType} from 'react'
import type {Extension} from '@uiw/react-codemirror'
import type {Language} from '../route'
import {loadParser} from '../parserLoader'
import type {CodeViewProps} from './CodeView'

export type {EditorHandle} from './CodeView'
export type LoadedEditor = {CodeView: ComponentType<CodeViewProps>, support: Extension}

// Only types may be imported from the editor packages here: this file is part of every lesson.
const supports: Record<Language, () => Promise<Extension>> = {
  python: () => import('@codemirror/lang-python').then(m => m.python()),
  go: () => import('@codemirror/lang-go').then(m => m.go()),
  rust: () => import('@codemirror/lang-rust').then(m => m.rust()),
  'html-css': () => import('@codemirror/lang-html').then(m => m.html()),
  javascript: () => import('@codemirror/lang-javascript').then(m => m.javascript()),
  typescript: () => import('@codemirror/lang-javascript').then(m => m.javascript({typescript: true})),
  csharp: () => import('./csharp').then(m => m.csharp()),
  cpp: () => import('@codemirror/lang-cpp').then(m => m.cpp()),
  zig: () => import('../zig/highlight').then(m => m.zig()),
}
const loaded: Partial<Record<Language, LoadedEditor>> = {}
const pending: Partial<Record<Language, Promise<LoadedEditor>>> = {}

/** The editor, when an earlier one on this visit already fetched it. */
export const editorFor = (language: Language) => loaded[language]
export function loadEditor(language: Language) {
  return pending[language] ??= Promise.all([import('./CodeView'), supports[language](), loadParser(language)])
    .then(([view, support]) => loaded[language] = {CodeView: view.default, support},
      error => { delete pending[language]; throw error })
}
