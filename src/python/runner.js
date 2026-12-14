// This file is loaded as text, then run only in the isolated worker.
self.onmessage=async ({data:{files,source}})=>{
  self.onmessage=null
  const [interpreter,glue,binary,library,lock]=files
  const load=blob=>import(URL.createObjectURL(new Blob([blob],{type:'text/javascript'})))
  // Pyodide requests the wasm binary and standard library by URL during startup.
  // Supply those from the transferred blobs. The frame also forbids network access.
  const root='https://python.invalid/'
  self.fetch=async url=>{
    if(String(url)===root+'pyodide.asm.wasm')return new Response(binary,{headers:{'Content-Type':'application/wasm'}})
    if(String(url)===root+'python_stdlib.zip')return new Response(library)
    throw new Error('Network unavailable in this exercise')
  }
  // No imported scripts are needed in this worker. This also keeps the
  // runtime's classic-worker probe from requesting a blocked data URL.
  self.importScripts=()=>{throw new Error('Script loading disabled')}
  let py
  try{
    const [{loadPyodide},{default:createPyodideModule}]=await Promise.all([load(interpreter),load(glue)])
    py=await loadPyodide({indexURL:root,createPyodideModule,lockFileContents:await lock.text(),jsglobals:Object.create(null)})
  }catch(error){
    console.error('Python initialization',error)
    postMessage(null)
    return
  }
  let text=''
  let clipped=false
  function stream(){
    const decoder=new TextDecoder()
    return {write(bytes){
      const chunk=decoder.decode(bytes,{stream:true})
      const left=30000-text.length
      if(chunk.length>left)clipped=true
      text+=chunk.slice(0,left)
      return bytes.byteLength
    }}
  }
  py.setStdout(stream())
  py.setStderr(stream())
  let problem=false
  let message=''
  try{
    py.runPython(source,{filename:'main.py'})
  }catch(error){
    problem=true
    const details=String(error)
    message=details.slice(Math.max(0,details.indexOf('File "main.py"'))).slice(-1800)
  }
  try{py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()')}catch{/* The program may have closed the streams. */}
  if(clipped)text+='\nOutput limited to 30,000 characters.'
  postMessage({text:(text+message)||'Program finished with no output.',problem})
}
