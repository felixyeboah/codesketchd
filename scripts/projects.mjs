// Build and exercise exactly the contents of each downloadable workshop.
import {createServer} from 'vite'
import {unzipSync} from 'fflate'
import {execFileSync,spawn} from 'node:child_process'
import {once} from 'node:events'
import {mkdirSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,dirname,resolve} from 'node:path'
import {setTimeout as sleep} from 'node:timers/promises'
import assert from 'node:assert/strict'

const tsc = resolve('node_modules/.bin/tsc')
const only = process.argv.includes('--js-ts') ? ['javascript','typescript'] : ['go','rust','python','javascript','typescript']
const root = mkdtempSync(join(tmpdir(),'codesketch-'))
const vite = await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'})
const url = 'http://127.0.0.1:8080/orders'
async function start(cmd,args,port,cwd) {
  const child = spawn(cmd,args,{cwd,stdio:'inherit'})
  for(let i=0;i<100;i++){
    await sleep(50)
    if(child.exitCode!==null)throw Error('Failed to start '+cmd+' '+args.join(' ')+' on port '+port)
    try {
      await fetch('http://127.0.0.1:'+port+'/ready',{signal:AbortSignal.timeout(500)})
      return child
    } catch {}
  }
  child.kill()
  throw Error('Timed out waiting for '+cmd+' '+args.join(' '))
}
async function stop(child){
  if(!child || child.exitCode!==null || child.signalCode!==null)return
  const ended=once(child,'exit')
  child.kill()
  await ended
}
async function order(status,body,quantity,id) {
  const reply=await fetch(id?url+'/'+id:url,{method:id?'GET':'POST',body:quantity,signal:AbortSignal.timeout(4000)})
  if(status===201)assert.equal(reply.headers.get('location'),'/orders/'+body.split(' ')[1].slice(0,-1))
  assert.equal(reply.status,status)
  assert.equal((await reply.text()).trim(),body)
}
try {
  const {send}=await vite.ssrLoadModule('/src/projects/api.ts')
  const {archive,projectFiles}=await vite.ssrLoadModule('/src/projects/files.ts')
  for(const lang of only){
    const python=lang==='python', js=lang==='javascript', ts=lang==='typescript'
    const handler=projectFiles(lang)[js?'src/orders.mjs':ts?'src/orders.ts':python?'cafe/orders.py':lang==='go'?'cmd/orders/main.go':'src/bin/orders.rs']
    const simulation=[
      [false,3,true,201,'Order 1: 750 cents'],
      [false,0,false,400,'Send 1 to 5 cups'],
      [false,2,false,503,'Menu unavailable'],
      [true,1,false,200,'Order 1: 750 cents'],
      [true,2,true,404,'Order not found'],
      [false,1,true,201,'Order 2: 250 cents'],
    ]
    let receipts=[]
    for(const [read,digit,online,status,body] of simulation){
      const result=send({read,digit,online},receipts)
      assert.equal(result.status,status)
      assert.equal(result.body,body)
      for(const step of result.trace)assert(handler.includes(step[lang]),lang+' missing source for '+step.title)
      receipts=result.rows
    }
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
    if(js){
      assert(files['cafe-javascript/board.html'],'Missing cafe-javascript/board.html')
      run(process.execPath,'--test','tests/orders.test.mjs')
    }else if(ts){
      run(tsc,'--ignoreConfig','--noEmit','--strict','--target','es2022','--module','nodenext','--moduleResolution','nodenext','--allowImportingTsExtensions','--skipLibCheck','src/cafe.ts','src/sale.ts','src/memory.ts')
      run(process.execPath,'--experimental-strip-types','--test','tests/orders.test.ts')
    }else if(python){
      assert(files['cafe-python/orders.csv'],'Missing cafe-python/orders.csv')
      assert(files['cafe-python/cafe/report.py'],'Missing cafe-python/cafe/report.py')
      run('python3','-m','unittest','discover','-s','tests','-v')
      const reportOut=JSON.parse(run('python3','-m','cafe.report'))
      assert.equal(reportOut.orders,5)
      assert.equal(reportOut.top_drink.name,'tea')
    }else if(lang==='go'){
      run('go','test','./...')
      run('go','build','-o','bin/','./cmd/...')
    }else{
      assert(files['cafe-rust/src/bin/batch.rs'],'Missing cafe-rust/src/bin/batch.rs')
      run('cargo','test','--locked','--quiet')
      run('cargo','build','--locked','--bins','--quiet')
    }
    const cliOut=js?run(process.execPath,'src/cafe.mjs'):ts?run(process.execPath,'--experimental-strip-types','src/cafe.ts'):python?run('python3','-m','cafe'):run(join(bin,'cafe'))
    assert.equal(cliOut.trim(),'2 teas for 500 cents')
    const launch=(name,port)=>js?start(process.execPath,['src/'+name+'.mjs'],port,cwd):ts?start(process.execPath,['--experimental-strip-types','src/'+name+'.ts'],port,cwd):python?start('python3',['-m','cafe.'+name],port,cwd):start(join(bin,name),[],port,cwd)
    let menu,orders
    try{
      menu=await launch('menu',8081)
      orders=await launch('orders',8080)
      await order(201,'Order 1: 500 cents')
      await stop(menu)
      await order(503,'Menu unavailable')
      await order(200,'Order 1: 500 cents',undefined,1)
      for(const value of ['0','6','-1','20','2x','a']){
        await order(400,'Send 1 to 5 cups',value)
      }
      await order(404,'Order not found',undefined,2)
      menu=await launch('menu',8081)
      await order(201,'Order 2: 500 cents')
      for(const n of [1,2,3,4,5]){
        const receipt='Order '+(n+2)+': '+n*250+' cents'
        await order(201,receipt,String(n))
        await order(200,receipt,undefined,n+2)
      }
      console.log(lang, Object.keys(files).length, 'files, CLI, tests, API traces and HTTP 200/201/400/404/503 passed')
    }finally{
      await stop(orders)
      await stop(menu)
    }
  }
  const webFiles=unzipSync(archive('html-css'))
  for(const name of ['README.md','.gitignore','index.html','menu.html','styles/tokens.css','styles/layout.css','styles/components.css']){
    assert(webFiles['cafe-html-css/'+name],'Missing cafe-html-css/'+name)
  }
  const {inspectHtmlCss}=await vite.ssrLoadModule('/src/web/inspect.ts')
  for(const page of ['index.html','menu.html']){
    const html=new TextDecoder().decode(webFiles['cafe-html-css/'+page])
    const res=inspectHtmlCss(html)
    assert(res.ok,page+' '+res.problem)
  }
  console.log('html-css',Object.keys(webFiles).length,'static site files packaged and checked')
  const csFiles=unzipSync(archive('csharp'))
  for(const name of ['README.md','.gitignore','Cafe.csproj','src/Program.cs','src/Sale.cs','src/MemoryRepo.cs','src/Tests.cs','src/MenuService.cs','src/OrdersService.cs']){
    assert(csFiles['cafe-csharp/'+name],'Missing cafe-csharp/'+name)
  }
  const csHandler=projectFiles('csharp')['src/OrdersService.cs']
  let csReceipts=[]
  for(const [read,digit,online,status,body] of [
    [false,3,true,201,'Order 1: 750 cents'],
    [false,0,false,400,'Send 1 to 5 cups'],
    [false,2,false,503,'Menu unavailable'],
    [true,1,false,200,'Order 1: 750 cents'],
    [true,2,true,404,'Order not found'],
    [false,1,true,201,'Order 2: 250 cents'],
  ]){
    const result=send({read,digit,online},csReceipts)
    assert.equal(result.status,status)
    assert.equal(result.body,body)
    for(const step of result.trace)assert(csHandler.includes(step.csharp),'csharp missing source for '+step.title)
    csReceipts=result.rows
  }
  console.log('csharp',Object.keys(csFiles).length,'files and API traces checked')
  const cppFiles=unzipSync(archive('cpp'))
  for(const name of ['README.md','.gitignore','CMakeLists.txt','src/main.cpp','src/bench.cpp','src/sale.hpp','src/memory_repo.hpp','src/tests.hpp','src/menu_service.hpp','src/orders_service.hpp']){
    assert(cppFiles['cafe-cpp/'+name],'Missing cafe-cpp/'+name)
  }
  console.log('cpp',Object.keys(cppFiles).length,'files packaged and checked')
  const zigFiles=unzipSync(archive('zig'))
  for(const name of ['README.md','.gitignore','build.zig','src/main.zig','src/arena_batch.zig','src/sale.zig','src/memory_repo.zig','src/tests.zig','src/menu_service.zig','src/orders_service.zig']){
    assert(zigFiles['cafe-zig/'+name],'Missing cafe-zig/'+name)
  }
  console.log('zig',Object.keys(zigFiles).length,'files packaged and checked')
}finally{
  await vite.close()
  rmSync(root,{recursive:true,force:true})
}
