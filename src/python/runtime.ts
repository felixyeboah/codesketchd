import interpreter from 'pyodide/pyodide.mjs?url'
import glue from 'pyodide/pyodide.asm.mjs?url'
import binary from 'pyodide/pyodide.asm.wasm?url'
import library from 'pyodide/python_stdlib.zip?url'
import lock from 'pyodide/pyodide-lock.json?url'
import worker from './runner.js?raw'

type Output={text:string,problem:boolean}
let runtime:Promise<Blob[]>|undefined

// Only fixed, bundled URLs are fetched here. No lesson or editor text goes in a URL.
function assets(){
  return runtime??=Promise.all([interpreter,glue,binary,library,lock].map(async url=>{
    const response=await fetch(url,{signal:AbortSignal.timeout(20000)})
    if(!response.ok)throw new Error('Missing Python runtime')
    return response.blob()
  })).catch(error=>{runtime=undefined;throw error})
}

export async function runPython(source:string,signal:AbortSignal){
  signal.throwIfAborted()
  const files=await assets()
  signal.throwIfAborted()
  return new Promise<Output>((resolve,reject)=>{
    // The opaque-origin frame owns a single disposable worker. Routing through it
    // keeps the worker off the course origin, even for code importing Python's js module.
    const frame=document.createElement('iframe')
    frame.hidden=true
    frame.sandbox.add('allow-scripts')
    frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src 'none'">
      <script>
        onmessage = event => {
          if (event.source !== parent) return
          onmessage = null
          const { worker, files, source } = event.data
          const port = event.ports[0]
          const task = new Worker(URL.createObjectURL(new Blob([worker], {type:'text/javascript'})))
          const stop = () => task.terminate()
          addEventListener('pagehide',stop,{once:true})
          port.onmessage = stop
          task.onerror = () => { stop(); port.postMessage(null) }
          task.onmessage = e => { stop(); port.postMessage(e.data) }
          task.postMessage({files, source})
        }
      </script>`
    const {port1,port2}=new MessageChannel()
    function dispose(){
      signal.removeEventListener('abort',cancel)
      port1.close()
      frame.remove()
    }
    function cancel(){port1.postMessage(null);dispose();reject(signal.reason)}
    signal.addEventListener('abort',cancel,{once:true})
    port1.onmessage=({data})=>{
      dispose()
      if(typeof data?.text!=='string'||typeof data.problem!=='boolean')return reject(new Error('Python did not start'))
      resolve({text:data.text.slice(0,32000),problem:data.problem})
    }
    frame.onload=()=>frame.contentWindow?.postMessage({worker,files,source},'*',[port2])
    document.body.append(frame)
  })
}
