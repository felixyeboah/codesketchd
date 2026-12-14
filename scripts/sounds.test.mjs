import assert from 'node:assert/strict'
import test from 'node:test'
import {renderSound,sampleRate,sounds,play,silence} from '../src/sounds.ts'

test('the click sounds are distinct, short and fade out with room for overlapping taps',()=>{
  const seen=new Set()
  for(const name of Object.keys(sounds)){
    const samples=renderSound(name)
    assert(samples.length>0 && samples.length<sampleRate/2,name)
    assert.equal(Math.abs(samples[0]),0,name)
    assert(Math.abs(samples.at(-1))<.0001,name)
    const peak=Math.max(...samples.map(Math.abs))
    assert(peak>.04 && peak<.25,name)
    const waveform=Buffer.from(samples.buffer).toString('base64')
    assert(!seen.has(waveform),name+' duplicates an existing sound')
    seen.add(waveform)
  }
})

test('clicks are safe when Web Audio is unavailable',()=>{
  assert.doesNotThrow(()=>{play('tap');silence()})
})

test('rapid clicks reuse buffers, vary the pitch and stop immediately on mute',t=>{
  const voices=[]
  const active=new Set()
  class Context {
    state='running'
    createBuffer(){return {copyToChannel(){}}}
    createBufferSource(){
      const voice={
        playbackRate:{value:1},
        connect(){},disconnect(){},
        start(){voices.push(voice);active.add(voice)},
        stop(){active.delete(voice);voice.onended()}
      }
      return voice
    }
  }
  Object.defineProperty(globalThis,'AudioContext',{value:Context,configurable:true})
  t.after(()=>{delete globalThis.AudioContext})
  for(let i=0;i<9;i++)play('pop')
  assert.equal(voices.length,9)
  assert.equal(active.size,4)
  for(let i=1;i<voices.length;i++){
    assert.equal(voices[i].buffer,voices[0].buffer)
    assert.notEqual(voices[i].playbackRate.value,voices[i-1].playbackRate.value)
  }
  silence()
  assert.equal(active.size,0)
})
