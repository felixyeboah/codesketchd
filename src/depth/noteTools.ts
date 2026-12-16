import {highlightCode, classHighlighter} from '@lezer/highlight'
import {htmlLanguage} from '@codemirror/lang-html'
import {javascriptLanguage, typescriptLanguage} from '@codemirror/lang-javascript'
import {csharpLanguage} from '@replit/codemirror-lang-csharp'
import {cppLanguage} from '@codemirror/lang-cpp'
import {pythonLanguage} from '@codemirror/lang-python'
import {linesPython} from '../python/course.ts'
import {goLanguage} from '@codemirror/lang-go'
import {rustLanguage} from '@codemirror/lang-rust'
import {termPositions} from '../termPositions.ts'
import type {Entry,Language} from '../course.ts'
import {guide} from './lineGuide.ts'
import {traces} from './traces.ts'
import {linesGoFirst} from './linesGoFirst.ts'
import {linesGoLast} from './linesGoLast.ts'
import {linesRust} from './linesRust.ts'

type Piece={text:string,style:string}
export type Mark={word:string,from:number,to:number}

// Split only between tokens. The original whitespace is restored as pieces
// are placed. Long instructions use chunks to keep the game manageable.
export function puzzleParts(text:string, starts:number[]){
  const first=text.search(/\S/)
  const trimmed=text.trimStart()
  if(first<0||trimmed.startsWith('//')||trimmed.startsWith('<!--')||trimmed.startsWith('/*'))return []
  const offsets=[first,...starts.filter(i=>i>first),text.length]
  const size=Math.ceil((offsets.length-1)/8)
  const parts:string[]=[]
  for(let i=0;i<offsets.length-1;i+=size)
    parts.push(text.slice(offsets[i],offsets[i+size]??text.length))
  return parts.length>=3?parts:[]
}

export function prepare(lesson:Entry,language:Language){
  const notes=language==='html-css'||language==='javascript'||language==='typescript'||language==='csharp'||language==='cpp'||language==='zig'?{}:language==='python'?linesPython:language==='rust'?linesRust:lesson.chapter<8?linesGoFirst:linesGoLast
  const frames=guide(lesson,language,notes)
  const code=lesson.code
  const parser=language==='html-css'?htmlLanguage.parser:language==='javascript'?javascriptLanguage.parser:language==='typescript'?typescriptLanguage.parser:language==='csharp'?csharpLanguage.parser:language==='cpp'?cppLanguage.parser:language==='python'?pythonLanguage.parser:language==='rust'||language==='zig'?rustLanguage.parser:goLanguage.parser
  const tree=parser.parse(code)
  const rows:Piece[][]=[[]]
  highlightCode(code,tree,classHighlighter,(text,style)=>rows.at(-1)!.push({text,style}),()=>rows.push([]))
  const positions=termPositions(code,language)
  let offset=0
  const lines=code.split('\n').map((text,i)=>{
    const from=offset
    offset+=text.length+1
    const terms=[...positions].flatMap(([word,hits])=>{
      const spans=hits.flat().filter(p=>p.from>=from && p.from<offset)
        .map(p=>({from:p.from-from,to:p.to-from}))
      return spans.length?[{word,spans}]:[]
    }).sort((a,b)=>a.spans[0].from-b.spans[0].from)
    return {text,terms,parts:rows[i],line:i+1,from,marks:[] as Mark[],starts:[] as number[]}
  })

  // These are occurrences of a spelling, not an assertion that every use
  // resolves to the same binding. In particular, Rust allows shadowing.
  const occurrences=new Map<string,Set<number>>()
  const defined=new Set<string>()
  let i=0
  tree.iterate({enter(node){
    const literal=['String','Char','Rune','RawString','AttributeValue','StringLiteral','CharacterLiteral','VerbatimString'].includes(node.name)
    if(!literal && node.node.firstChild)return
    while(lines[i+1]?.from<=node.from)i++
    const row=lines[i]
    const token=code.slice(node.from,node.to)
    const at=node.from-row.from
    if(!token.trim())return
    if(language==='python'&&node.name==='VariableName'&&node.node.parent?.name==='AssignStatement')defined.add(token)
    if(at>=0 && at<row.text.length)row.starts.push(at)
    function mark(word:string,from:number){
      if(word==='_' || from<0 || from+word.length>row.text.length)return
      const hits=occurrences.get(word)??new Set()
      hits.add(row.line)
      occurrences.set(word,hits)
      row.marks.push({word,from,to:from+word.length})
    }
    if(literal){
      if(language==='html-css' && node.name==='AttributeValue'){
        const attr=node.node.parent?.getChild('AttributeName')
        const attrName=attr ? code.slice(attr.from,attr.to) : ''
        if(attrName==='class' || attrName==='id' || attrName==='for'){
          const inner=token.slice(1,-1)
          for(const hit of inner.matchAll(/[a-zA-Z_-][\w-]*/g)){
            defined.add(hit[0])
            mark(hit[0],at+1+hit.index)
          }
        }
        return false
      }
      if(language==='rust'&&node.node.parent?.name==='ParenthesizedTokens'){
        for(const hit of token.matchAll(/(?<!\{)\{([a-zA-Z_]\w*)(?=[:}])/g))mark(hit[1],at+hit.index+1)
      }
      if(language==='go' && token==='"fmt"' && node.node.parent?.name==='ImportSpec')mark('fmt',at+1)
      return false
    }
    if(language==='html-css'){
      if(['ClassName','IdName','VariableName'].includes(node.name)){
        defined.add(token)
        mark(token,at)
      } else if(node.name==='TagName'){
        mark(token,at)
      }
      return
    }
    if(['DefName','BoundIdentifier','VariableDefinition','TypeDefinition','ParamName'].includes(node.name))defined.add(token)
    if(['DefName','BoundIdentifier','VariableDefinition','TypeDefinition','ParamName','VariableName','Identifier','Ident','FieldName','FieldIdentifier','PropertyName','PropertyDefinition','TypeName','TypeIdentifier'].includes(node.name))
      mark(token,at)
  }})
  const repeated=[...occurrences].filter(([,hits])=>hits.size>1)
  const names=repeated.filter(([name])=>defined.has(name)&&name!=='main')
  return {frames,lines,trace:traces[language+'/'+lesson.id],names:names.length?names:repeated}
}

export type Rows=ReturnType<typeof prepare>['lines']
