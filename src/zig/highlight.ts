import {StreamLanguage} from '@codemirror/language'

const KEYWORDS = new Set([
  'addrspace','align','allowzero','and','anyframe','anytype','asm','async','await',
  'break','callconv','catch','comptime','const','continue','defer','else','enum',
  'errdefer','error','export','extern','fn','for','if','inline','linksection',
  'noalias','noinline','nosuspend','opaque','or','orelse','packed','pub','resume',
  'return','struct','suspend','switch','test','threadlocal','try','union','unreachable',
  'usingnamespace','var','volatile','while',
])

const ATOMS = new Set(['true', 'false', 'null', 'undefined'])

const TYPES = new Set([
  'bool','void','noreturn','type','anyerror','anyopaque','comptime_int','comptime_float',
  'usize','isize','f16','f32','f64','f80','f128','c_char','c_short','c_ushort',
  'c_int','c_uint','c_long','c_ulong','c_longlong','c_ulonglong','c_longdouble',
])

const INT_TYPE = /^[iu][1-9]\d*$/

export function zig() {
  return StreamLanguage.define({
    token(stream) {
      if (stream.eatSpace()) return null
      if (stream.match('//')) {
        stream.skipToEnd()
        return 'comment'
      }
      if (stream.match('\\\\')) {
        stream.skipToEnd()
        return 'string'
      }
      if (stream.eat('"')) {
        while (!stream.eol()) {
          const ch = stream.next()
          if (ch === '\\') stream.next()
          else if (ch === '"') break
        }
        return 'string'
      }
      if (stream.eat("'")) {
        while (!stream.eol()) {
          const ch = stream.next()
          if (ch === '\\') stream.next()
          else if (ch === "'") break
        }
        return 'string'
      }
      if (stream.match(/@[A-Za-z_]\w*/)) return 'meta'
      if (stream.match(/^0x[0-9a-fA-F_]+/) || stream.match(/^0b[01_]+/) || stream.match(/^0o[0-7_]+/) || stream.match(/^\d[\d_]*(\.[\d_]+)?([eE][+-]?[\d_]+)?/)) {
        return 'number'
      }
      if (stream.match(/^[A-Za-z_]\w*/)) {
        const word = stream.current()
        if (KEYWORDS.has(word)) return 'keyword'
        if (ATOMS.has(word)) return 'atom'
        if (TYPES.has(word) || INT_TYPE.test(word)) return 'typeName'
        return 'variableName'
      }
      if (stream.match(/^[+\-*/%=!<>&|^~?:]+/)) return 'operator'
      stream.next()
      return null
    },
  })
}
