// Short, original mono sounds. Each note has a start time, length, pitch
// sweep and level. A little pitch wobble gives the longer sweeps a bounce.
type Note = [atMs:number, lengthMs:number, fromHz:number, toHz:number, level:number, wobble?:number]
export const sounds = {
  tap:     [[0,54,590,340,.10],[0,24,1140,890,.04]],
  pop:     [[0,82,360,920,.12],[0,40,710,1460,.03]],
  pluck:   [[0,100,695,630,.10],[0,46,1440,1240,.035]],
  bubble:  [[0,70,1050,460,.09],[32,62,440,870,.07]],
  line:    [[0,95,420,530,.11],[18,54,870,1050,.04]],
  run:     [[0,96,265,540,.115],[54,110,480,790,.095],[114,148,790,990,.085,.035]],
  rewind:  [[0,115,880,275,.10],[65,120,435,180,.115,.19]],
  copy:    [[0,54,770,610,.10],[55,65,970,805,.095]],
  slide:   [[0,96,320,630,.10,.07]],
  back:    [[0,90,615,310,.10]],
  speed:   [[0,104,380,1130,.105,.15]],
  chime:   [[0,135,660,655,.095],[63,159,990,985,.075]],
  win:     [[0,138,530,523,.10],[60,146,670,659,.09],[120,200,790,784,.09]],
  retry:   [[0,110,420,310,.10],[72,138,340,245,.105,.095]],
  finish:  [[0,136,523,523,.09],[62,155,659,659,.085],[124,160,784,784,.08],[186,215,1050,1046,.07]],
  go:      [[0,90,415,870,.10],[69,124,605,1100,.085,.07]],
  rust:    [[0,63,350,235,.12],[45,57,660,415,.09],[96,100,525,770,.10]],
  python:  [[0,169,360,850,.10,.24],[111,121,960,580,.075]],
  'html-css': [[0,92,460,690,.10],[58,108,690,920,.09,.08],[118,136,920,1160,.08]]
} satisfies Record<string,Note[]>
export type Sound=keyof typeof sounds
export const sampleRate=24000

export function renderSound(name:Sound){
  const notes:Note[]=sounds[name]
  const length=Math.max(...notes.map(([at,duration])=>at+duration))
  const samples=new Float32Array(length*sampleRate/1000)
  for(const [at,duration,from,to,level,wobble=0] of notes){
    const start=at*sampleRate/1000
    const size=duration*sampleRate/1000
    let phase=0
    for(let i=0;i<size;i++){
      const t=i/size
      const pitch=from*Math.pow(to/from,1-(1-t)**3)
      phase+=2*Math.PI*pitch*(1+wobble*Math.sin(t*4*Math.PI)*(1-t))/sampleRate
      // A rounded attack and a tail that reaches zero avoid speaker clicks.
      const envelope=Math.min(1,i/(sampleRate*.003))*(1-t)**2
      samples[start+i]+=level*envelope*(Math.sin(phase)+.13*Math.sin(2*phase))
    }
  }
  return samples
}

let context:AudioContext|undefined
const buffers=new Map<Sound,AudioBuffer>()
const playing=new Set<AudioBufferSourceNode>()
const pitches=[1,1.122,.944,1.189,1.059,.891]
let pitch=0

export function silence(){
  for(const source of playing)source.stop()
  playing.clear()
}

export function play(name:Sound){
  // Create and resume audio only in response to a user gesture. A browser
  // that blocks audio must still let the original click do its job.
  try{
    if(!context || context.state==='closed'){
      context=new AudioContext({latencyHint:'interactive'})
      buffers.clear()
    }
    if(context.state!=='running')void context.resume().catch(()=>{})
    let buffer=buffers.get(name)
    if(!buffer){
      const samples=renderSound(name)
      buffer=context.createBuffer(1,samples.length,sampleRate)
      buffer.copyToChannel(samples,0)
      buffers.set(name,buffer)
    }
    // Bound the mix even if someone drums on the same button.
    if(playing.size>=4){
      const oldest=playing.values().next().value!
      oldest.stop()
      playing.delete(oldest)
    }
    const voice=context.createBufferSource()
    voice.buffer=buffer
    voice.playbackRate.value=pitches[pitch]
    pitch=(pitch+1)%pitches.length
    voice.connect(context.destination)
    voice.onended=()=>{playing.delete(voice);voice.disconnect()}
    playing.add(voice)
    voice.start()
  }catch{ /* Sound is optional on devices without Web Audio. */ }
}
