import test from 'node:test'
import assert from 'node:assert/strict'
import {languages} from '../src/languages.ts'
import {guide} from '../src/depth/lineGuide.ts'
import {linesGoFirst} from '../src/depth/linesGoFirst.ts'
import {linesGoLast} from '../src/depth/linesGoLast.ts'
import {linesPython} from '../src/python/course.ts'
import {linesRust} from '../src/depth/linesRust.ts'
import {traces} from '../src/depth/traces.ts'

function checkNote(note,where){
  assert.equal(note.length,3,where)
  for(const part of note)assert(part.trim(),where)
  assert.equal(note[0].split('`').length%2,1,where+' has unpaired inline code')
}

for(const [lang,course] of Object.entries(languages)){
  test(lang+' explanations cover every nonblank line in the original program',()=>{
    for(const lesson of course.lessons){
      const notes=lang==='python'?linesPython:lang==='rust'?linesRust:lesson.chapter<8?linesGoFirst:linesGoLast
      const frames=guide(lesson,lang,notes)
      const expected=lesson.code.split('\n').flatMap((line,i)=>line.trim()?[i+1]:[])
      assert.deepEqual(frames.map(f=>f.line),expected,lesson.id+' '+lesson.title)
      for(const {line,note} of frames)checkNote(note,lesson.id+' line '+line)
      assert.equal(frames.at(-1).note[2],lesson.output,lesson.id)
    }
  })
}
for(const [key,frames] of Object.entries(traces)){
  test(key+' trace visits real lines and finishes with the expected output',()=>{
    const [lang,id]=key.split('/')
    const lesson=languages[lang].findLesson(id)
    const lines=lesson.code.split('\n')
    for(const {line,note} of frames){
      assert(lines[line-1]?.trim(),key+' line '+line)
      checkNote(note,key+' line '+line)
    }
    assert.equal(frames.at(-1).note[2],lesson.output)
  })
}

import {prepare,puzzleParts} from '../src/depth/noteTools.ts'
import {reasonFor} from '../src/depth/reasons.ts'
import '../src/depth/catalog.ts' // registers every language's study notes
import {loadParser} from '../src/parserLoader.ts'
import {languageIds} from '../src/route.ts'
await Promise.all(languageIds.map(loadParser))

for(const [lang,course] of Object.entries(languages)){
  test(lang+' line notes include reasoning and an edit, with accurate source and puzzle pieces',()=>{
    for(const lesson of course.lessons){
      const {frames,lines,names}=prepare(lesson,lang)
      let puzzles=0
      for(const {line,note} of frames){
        const row=lines[line-1]
        const key=lesson.id+' line '+line
        const reason=reasonFor(lesson,lang,line)
        assert(reason,key)
        const [why,change]=reason
        assert.notEqual(why,note[0],key)
        assert.notEqual(why,change,key)
        for(const part of [why,change]){
          assert(part.trim(),key)
          assert.equal(part.split('`').length%2,1,key+' has unpaired inline code')
        }
        const pieces=puzzleParts(row.text,row.starts)
        if(pieces.length){
          assert(pieces.length>=3&&pieces.length<=8,key)
          assert(pieces.every(piece=>piece.trim()),key)
          assert.equal(pieces.join(''),row.text.trimStart(),key)
          puzzles++
        }
        for(const mark of row.marks){
          assert.equal(row.text.slice(mark.from,mark.to),mark.word,key)
        }
      }
      assert(puzzles>0,lesson.id)
      for(const [word,hits] of names){
        assert(hits.size>1,word)
        for(const line of hits)assert(lines[line-1].marks.some(m=>m.word===word),word)
      }
    }
  })
}

test('name filters include Rust format captures, skip comments and preserve separate Go reads',()=>{
  const names=(lang,id)=>new Map(prepare(languages[lang].findLesson(id),lang).names)
  assert.deepEqual([...names('go','2.1').get('score')],[6,7,8,9])
  assert.deepEqual([...names('rust','2.1').get('stars')],[2,3])
  assert.deepEqual([...names('go','1.4').get('fmt')],[3,7])
})
