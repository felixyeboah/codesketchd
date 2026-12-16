import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {languages} from '../src/languages.ts'
import {pythonExperiments} from '../src/python/course.ts'
import {inspectHtmlCss} from '../src/web/preview.ts'
import {runCSharp} from '../src/csharp/runtime.ts'
import {runCpp} from '../src/cpp/runtime.ts'
import {runZig} from '../src/zig/runtime.ts'
import {cases} from '../src/depth/cases.ts'
import {variableStories} from '../src/depth/variables.ts'
import {labs} from '../src/depth/labs.ts'
import {workshops,readings,chapterLab} from '../src/depth/catalog.ts'
import {readFileSync} from 'node:fs'
const results=JSON.parse(readFileSync('src/depth/results.json','utf8'))
const tsc=resolve('node_modules/.bin/tsc')
const only=process.argv.includes('--python')?'python':process.argv.includes('--web')?'html-css':process.argv.includes('--js')?'javascript':process.argv.includes('--ts')?'typescript':process.argv.includes('--csharp')?'csharp':process.argv.includes('--cpp')?'cpp':process.argv.includes('--zig')?'zig':null

// Compile only checked-in lesson sources. Intentionally broken snippets must fail.
const root=mkdtempSync(join(tmpdir(),'codesketch-'))
const options={cwd:root,encoding:'utf8',timeout:60000,env:{...process.env,GOWORK:'off',GOPROXY:'off',CGO_ENABLED:'0'}}
try{
  for(const [language,{file,lessons,chapters,findLesson}] of Object.entries(languages)){
    if(only && language!==only)continue
    for(const l of lessons){
      assert.equal(readings[language][l.id].length,5)
      for(const t of readings[language][l.id]) assert(t.trim() && t.split('`').length%2===1,l.id)
      assert.equal(typeof (l.experiment?.[3]??(language==='python'?pythonExperiments[l.id][3]:results[language][l.id])),'string')
    }
    for(const n of chapters.keys())assert(findLesson(chapterLab(language,n+1)))
    const samples=[]
    if(!process.argv.includes('--cases')){
      const story=variableStories[language]
      samples.push(story.broken,story.fixed,story.types,story.names,story.last)
      samples.push(...Object.values(labs[language]??{}))
      for(const [id,w] of Object.entries(workshops[language])){
        assert(findLesson(id))
        samples.push({code:w.broken,diagnostic:w.diagnostic},{code:w.fixed,output:w.output})
      }
    }
    for(const index of chapters.keys()){
      const example=cases[language][index+1]
      assert(example,language+' '+(index+1))
      const [first,second]=example.versions
      assert.notEqual(first.code,second.code,example.title)
      for(const version of example.versions){
        assert(version.why.trim() && version.why.split('`').length%2===1,example.title)
        samples.push(version)
      }
    }
    for(const {code,diagnostic,output} of samples){
      if(language==='html-css'){
        const res=inspectHtmlCss(code)
        if(diagnostic)assert(!res.ok && res.problem?.toLowerCase().includes(diagnostic.toLowerCase()),diagnostic+' vs '+res.problem)
        else assert(res.ok,res.problem+' '+code)
        continue
      }
      writeFileSync(join(root,file),code)
      if(language==='javascript'){
        const run=spawnSync(process.execPath,[file],options)
        const text=(run.stdout||'')+(run.stderr||'')
        if(diagnostic)assert(run.status>0 && text.includes(diagnostic),diagnostic+' vs '+text)
        else{
          assert.equal(run.status,0,run.stderr)
          if(output!==undefined)assert.equal(run.stdout.trimEnd(),output,code)
        }
        continue
      }
      if(language==='typescript'){
        const compiled=spawnSync(tsc,['--noEmit','--strict','--target','es2022','--module','esnext','--skipLibCheck',file],options)
        const text=(compiled.stdout||'')+(compiled.stderr||'')
        if(diagnostic){
          assert(compiled.status>0 && text.includes(diagnostic),diagnostic+' vs '+text)
        }else{
          assert.equal(compiled.status,0,text)
          const run=spawnSync(process.execPath,['--experimental-strip-types',file],options)
          assert.equal(run.status,0,run.stderr)
          if(output!==undefined)assert.equal(run.stdout.trimEnd(),output,code)
        }
        continue
      }
      if(language==='csharp' || language==='cpp' || language==='zig'){
        const res=language==='csharp'?await runCSharp(code,AbortSignal.timeout(30000)):language==='cpp'?await runCpp(code,AbortSignal.timeout(30000)):await runZig(code,AbortSignal.timeout(30000))
        if(diagnostic){
          assert(res.problem && res.text.includes(diagnostic),diagnostic+' vs '+res.text)
        }else{
          assert(!res.problem,res.text)
          if(output!==undefined)assert.equal(res.text.trimEnd(),output,code)
        }
        continue
      }
      if(language==='python'){
        const run=spawnSync('python3',['-I',file],options)
        if(diagnostic)assert(run.status>0 && run.stderr.includes(diagnostic),run.stderr)
        else{
          assert.equal(run.status,0,run.stderr)
          if(output!==undefined)assert.equal(run.stdout.trimEnd(),output)
        }
        continue
      }
      const compiled=language==='go'?spawnSync('go',['build','-o','lab',file],options)
        :spawnSync('rustc',['--edition=2024',file,'-o','lab'],options)
      if(diagnostic){
        assert(compiled.status>0 && compiled.stderr.includes(diagnostic),diagnostic+' '+compiled.stderr)
      }else{
        assert.equal(compiled.status,0,compiled.stderr)
        const run=spawnSync(join(root,'lab'),[],options)
        assert.equal(run.status,0,run.stderr)
        const actual=run.stdout.replace(/\n$/,'')
        if(output!==undefined)assert.equal(actual,output,code)
        else assert.match(actual,/^used 1 \/ 3[\s\S]+used 7 \/ \d+$/)
      }
    }
    console.log(language,lessons.length,'readings and',samples.length,'lab programs checked')
  }
}finally{rmSync(root,{recursive:true,force:true})}
