import {whyRustStart} from './whyRustStart.ts'
import {whyRustMiddle} from './whyRustMiddle.ts'
import {whyRustEnd} from './whyRustEnd.ts'

export const whyRust: Record<string,[string,string]> = {
  ...whyRustStart, ...whyRustMiddle, ...whyRustEnd,
}
