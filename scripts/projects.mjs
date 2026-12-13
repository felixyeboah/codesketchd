// Build and exercise exactly the contents of each downloadable workshop.
import {createServer} from 'vite'
import {unzipSync} from 'fflate'
import {execFileSync,spawn} from 'node:child_process'
import {once} from 'node:events'
import {mkdirSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,dirname} from 'node:path'
import {setTimeout as sleep} from 'node:timers/promises'
import assert from 'node:assert/strict'

const root = mkdtempSync(join(tmpdir(),'codesketch-'))
const vite = await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'})
const url = 'http://127.0.0.1:8080/orders'
async function start(path,port) {
  const child = spawn(path,{stdio:'inherit'})
  for(let i=0;i<100;i++){
    await sleep(50)
    if(child.exitCode!==null)throw Error('Failed to start '+path+' on port '+port)
    try {
      await fetch('http://127.0.0.1:'+port+'/ready',{signal:AbortSignal.timeout(500)})
      return child
    } catch {}
  }
  child.kill()
  throw Error('Timed out waiting for '+path)
}
async function stop(child){
  if(!child || child.exitCode!==null || child.signalCode!==null)return
  const ended=once(child,'exit')
  child.kill()
  await ended
}
async function order(status,body) {
  const reply=await fetch(url,{method:'POST',signal:AbortSignal.timeout(4000)})
  assert.equal(reply.status,status)
  assert.equal((await reply.text()).trim(),body)
}
try {
  const {archive}=await vite.ssrLoadModule('/src/projects/files.ts')
  for(const lang of ['go','rust']){
    const cwd=join(root,'cafe-'+lang)
    const files=unzipSync(archive(lang))
    for(const [path,content] of Object.entries(files)){
      const out=join(root,path)
      mkdirSync(dirname(out),{recursive:true})
      writeFileSync(out,content)
    }
    for(const name of ['README.md','.gitignore'])assert(files['cafe-'+lang+'/'+name])
    const run=(tool,...args)=>execFileSync(tool,args,{cwd,encoding:'utf8',env:{...process.env,CARGO_TARGET_DIR:join(cwd,'target')}})
    const bin=join(cwd,lang==='go'?'bin':'target/debug')
    if(lang==='go'){
      run('go','test','./...')
      run('go','build','-o','bin/','./cmd/...')
    }else{
      run('cargo','test','--locked','--quiet')
      run('cargo','build','--locked','--bins','--quiet')
    }
    assert.equal(run(join(bin,'cafe')).trim(),'2 teas for 500 cents')
    let menu,orders
    try{
      menu=await start(join(bin,'menu'),8081)
      orders=await start(join(bin,'orders'),8080)
      await order(201,'Order 1: 500 cents')
      await stop(menu)
      await order(503,'Menu unavailable')
      menu=await start(join(bin,'menu'),8081)
      await order(201,'Order 2: 500 cents')
      console.log(lang, Object.keys(files).length, 'files, CLI, tests and HTTP 201 → 503 → 201 passed')
    }finally{
      await stop(orders)
      await stop(menu)
    }
  }
}finally{
  await vite.close()
  rmSync(root,{recursive:true,force:true})
}
