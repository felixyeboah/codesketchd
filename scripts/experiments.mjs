// Run only repository-authored examples. Browser edits never reach this script.
import {pythonExperiments} from '../src/python/course.ts'
import {webExperiments} from '../src/web/course.ts'
import {inspectHtmlCss} from '../src/web/preview.ts'
import {languages} from '../src/languages.ts'
import {experiment} from '../src/depth/experiments.ts'
import {mkdtempSync,writeFileSync,readFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'

const root=mkdtempSync(join(tmpdir(),'codesketch-'))
const update=process.argv.includes('--write')
const outputs={go:{},rust:{}}
const target='src/depth/results.json'
try {
  for(const [language,{lessons,file}] of Object.entries(languages)){
    if(process.argv.includes('--python') && language!=='python')continue
    if(process.argv.includes('--web') && language!=='html-css')continue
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
  if(!process.exitCode && !process.argv.includes('--python') && !process.argv.includes('--web')){
    if(update) writeFileSync(target,JSON.stringify(outputs,null,2)+'\n')
    else assert.deepEqual(outputs,JSON.parse(readFileSync(target,'utf8')))
  }
} finally {rmSync(root,{recursive:true,force:true})}
