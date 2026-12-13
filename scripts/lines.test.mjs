import test from 'node:test'
import assert from 'node:assert/strict'
import {languages} from '../src/languages.ts'
import {guide} from '../src/depth/lineGuide.ts'
import {linesGoFirst} from '../src/depth/linesGoFirst.ts'
import {linesGoLast} from '../src/depth/linesGoLast.ts'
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
      const notes=lang==='rust'?linesRust:lesson.chapter<8?linesGoFirst:linesGoLast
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
