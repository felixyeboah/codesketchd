import {useEffect} from 'react'
import {Volume2,VolumeX} from 'lucide-react'
import {useProgress} from './progress'
import {play,silence,sounds,type Sound} from './sounds'

const codeSounds:Sound[]=['pop','pluck','bubble','wood','boing','line']
let codeIndex=0
function clickSound(event:MouseEvent){
  const target=event.target
  if(!event.isTrusted || !(target instanceof Element))return
  const control=target.closest('button,a[href],summary,[role="option"],[role="button"],input[type="range"]')
  if(control?.matches(':disabled,[aria-disabled="true"],.sound-toggle'))return
  const sound=control?.getAttribute('data-sound')
  if(sound && Object.hasOwn(sounds,sound))return play(sound as Sound)
  if(target.closest('.cm-content,.cm-gutters,.project-code pre,.source-strip,.detail-strip,.edits,code') ||
    control?.matches('[data-line],.terms button,.anatomy li button,.case-options button,.follow-name button,.scoreboard .dotted button')){
    if(!control && !window.getSelection()?.isCollapsed)return
    play(codeSounds[codeIndex])
    codeIndex=(codeIndex+1)%codeSounds.length
    return
  }
  if(!control)return
  if(control.matches('.story-tabs button,.timeline-years button,.filter-pill'))return play('flip')
  if(control.matches('.pick-chip,.gain-card,.use-card'))return play('unlock')
  if(control.matches('.run,.preview,.primary,.walk-play:has(.lucide-play),.round:has(.lucide-play)'))return play('run')
  if(control.matches('.reset,.back,.previous') || control.querySelector('.lucide-rotate-ccw,.lucide-undo-2'))return play('rewind')
  if(control.matches('.save,.solution,[download]'))return play('chime')
  if(control.matches('.speed,.walk-speed'))return play('speed')
  if(control.matches('.timeline button,.drawing-steps button,.score-steps button,.lesson-tabs button,input[type="range"]'))return play('line')
  if(control.querySelector('.lucide-copy'))return play('copy')
  if(control.querySelector('.lucide-chevron-left,.lucide-arrow-left,.lucide-minus,.lucide-pause'))return play('back')
  if(control.matches('a,summary,[aria-expanded],[role="option"]') || control.querySelector('.lucide-chevron-right,.lucide-arrow-right,.lucide-plus'))return play('slide')
  play('tap')
}

export function SoundButton(){
  const {soundOn,setSoundOn}=useProgress()
  useEffect(()=>{
    if(!soundOn)return
    // Capture once, including nested icons, CodeMirror and portaled controls.
    document.addEventListener('click',clickSound,true)
    return ()=>document.removeEventListener('click',clickSound,true)
  },[soundOn])
  return <button className="icon-btn sound-toggle" aria-label="Sound effects" aria-pressed={soundOn}
    title={soundOn?'Mute sound effects':'Turn on sound effects'} onClick={()=>{
      if(soundOn)silence()
      else play('chime')
      setSoundOn(!soundOn)
    }}>{soundOn?<Volume2/>:<VolumeX/>}</button>
}
