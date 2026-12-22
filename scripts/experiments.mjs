// Run only repository-authored examples. Browser edits never reach this script.
import {pythonExperiments} from '../src/python/course.ts'
import {webExperiments} from '../src/web/course.ts'
import {jsExperiments} from '../src/js/course.ts'
import {tsExperiments} from '../src/ts/course.ts'
import {csharpExperiments} from '../src/csharp/course.ts'
import {cppExperiments} from '../src/cpp/course.ts'
import {zigExperiments} from '../src/zig/course.ts'
import {runCSharp,runCpp,runZig} from './compilers.mjs'
import {inspectHtmlCss} from '../src/web/inspect.ts'
import {languages} from '../src/languages.ts'
import {experiment} from '../src/depth/pack.ts'
import '../src/depth/catalog.ts' // registers every language's study notes
import {mkdtempSync,writeFileSync,readFileSync,rmSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'

const tsc=resolve('node_modules/.bin/tsc')
const root=mkdtempSync(join(tmpdir(),'codesketch-'))
const update=process.argv.includes('--write')
const outputs={go:{},rust:{}}
const target='src/depth/results.json'
// One language with a flag such as --rust, or every language without one.
const flags={'--go':'go','--rust':'rust','--python':'python','--web':'html-css','--js':'javascript','--ts':'typescript','--csharp':'csharp','--cpp':'cpp','--zig':'zig'}
const only=flags[process.argv.find(arg=>flags[arg])]??null
try {
  for(const [language,{lessons,file}] of Object.entries(languages)){
    if(only && language!==only)continue
    const options={cwd:root,encoding:'utf8',timeout:60000,env:{...process.env,GOWORK:'off',GOPROXY:'off',CGO_ENABLED:'0'}}
    for(const l of lessons){
      const {code}=experiment(l,language)
      assert.notEqual(code,l.code,l.title)
      if(language==='html-css'){
        const res=inspectHtmlCss(code)
        assert(res.ok,l.id+' '+res.problem)
        assert(webExperiments[l.id][3].trim(),l.id)
        continue
      }
      writeFileSync(join(root,file),code)
      if(language==='javascript'){
        const output=execFileSync(process.execPath,[file],options).replace(/\n$/,'')
        assert.equal(output,jsExperiments[l.id][3],l.id)
        continue
      }
      if(language==='typescript'){
        execFileSync(tsc,['--noEmit','--strict','--target','es2022','--module','esnext','--skipLibCheck',file],options)
        const output=execFileSync(process.execPath,['--experimental-strip-types',file],options).replace(/\n$/,'')
        assert.equal(output,tsExperiments[l.id][3],l.id)
        continue
      }
      if(language==='csharp'){
        const res=await runCSharp(code,AbortSignal.timeout(30000))
        assert(!res.problem,l.id+' '+res.text)
        assert.equal(res.text.replace(/\n$/,''),csharpExperiments[l.id][3],l.id)
        continue
      }
      if(language==='cpp'){
        const res=await runCpp(code,AbortSignal.timeout(30000))
        assert(!res.problem,l.id+' '+res.text)
        assert.equal(res.text.replace(/\n$/,''),cppExperiments[l.id][3],l.id)
        continue
      }
      if(language==='zig'){
        const res=await runZig(code,AbortSignal.timeout(30000))
        assert(!res.problem,l.id+' '+res.text)
        assert.equal(res.text.replace(/\n$/,''),zigExperiments[l.id][3],l.id)
        continue
      }
      if(language==='python'){
        const output=execFileSync('python3',['-I',file],options).replace(/\n$/,'')
        assert.equal(output,pythonExperiments[l.id][3],l.id)
        continue
      }
      try {
        if(language==='go')execFileSync('go',['build','-o','lesson',file],options)
        else execFileSync('rustc',['--edition=2024',file,'-o','lesson'],options)
        const output=execFileSync(join(root,'lesson'),[],options).replace(/\n$/,'')
        if(l.experiment)assert.equal(output,l.experiment[3],l.id)
        else outputs[language][l.id]=output
        if(update)console.log(language,l.id,JSON.stringify(output))
      } catch {console.error(language,l.id,code);process.exitCode=1}
    }
    console.log('Checked',lessons.length,language,'experiments')
  }
  if(!process.exitCode){
    const saved=JSON.parse(readFileSync(target,'utf8'))
    if(update && !only) writeFileSync(target,JSON.stringify(outputs,null,2)+'\n')
    else for(const language of Object.keys(outputs)) if(!only || only===language) assert.deepEqual(outputs[language],saved[language])
  }
} finally {rmSync(root,{recursive:true,force:true})}
