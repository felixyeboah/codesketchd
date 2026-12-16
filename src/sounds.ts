// Short, tactile, playful synthesized sounds. Each note specifies start time,
// duration, pitch glide, level, optional pitch wobble, and acoustic timbre.
type Timbre = 'sine' | 'wood' | 'bell' | 'boing' | 'sparkle'
type Note = [atMs:number, lengthMs:number, fromHz:number, toHz:number, level:number, wobble?:number, timbre?:Timbre]

export const sounds = {
  // Crisp tactile UI clicks
  tap:        [[0,46,640,380,.10,0,'wood'],[0,20,1280,960,.035,0,'sine']],
  flip:       [[0,44,440,780,.095,0,'wood'],[26,52,780,1040,.065,0,'sine']],
  unlock:     [[0,68,523,659,.095,0,'wood'],[46,96,784,1046,.085,0,'bell']],

  // Playful rotating code-click palette
  pop:        [[0,76,340,980,.12,0,'wood'],[0,34,760,1520,.035,0,'sine']],
  pluck:      [[0,92,740,660,.105,0,'wood'],[0,42,1480,1280,.04,0,'bell']],
  bubble:     [[0,66,980,440,.09,.08,'sine'],[34,72,460,1040,.085,.06,'wood']],
  wood:       [[0,62,480,390,.115,0,'wood'],[18,48,720,640,.05,0,'wood']],
  boing:      [[0,124,290,620,.105,.28,'boing'],[44,96,520,420,.06,.18,'sine']],
  line:       [[0,84,440,587,.10,0,'wood'],[22,52,880,1174,.045,0,'bell']],

  // Editor & navigation actions
  run:        [[0,84,330,523,.105,0,'wood'],[52,96,523,784,.095,0,'bell'],[108,136,784,1046,.085,.04,'sparkle']],
  rewind:     [[0,96,860,310,.10,.08,'boing'],[58,118,440,185,.11,.20,'boing']],
  copy:       [[0,48,784,659,.10,0,'wood'],[48,64,1046,880,.09,0,'bell']],
  slide:      [[0,88,350,680,.095,.07,'wood']],
  back:       [[0,82,620,330,.095,0,'wood']],
  speed:      [[0,96,420,1220,.10,.16,'sparkle']],

  // Rewards & feedback
  chime:      [[0,125,659,659,.09,0,'bell'],[58,155,988,988,.08,0,'sparkle']],
  win:        [[0,110,523,523,.09,0,'wood'],[54,128,659,659,.085,0,'bell'],[112,188,784,1046,.09,0,'sparkle']],
  retry:      [[0,108,410,295,.105,.12,'boing'],[72,142,320,210,.11,.16,'boing']],
  finish:     [[0,115,523,523,.085,0,'wood'],[55,130,659,659,.085,0,'bell'],[110,145,784,784,.08,0,'bell'],[168,210,1046,1046,.08,0,'sparkle']],

  // Signature language motifs
  go:         [[0,84,440,880,.10,0,'wood'],[64,120,659,1174,.085,.06,'bell']],
  rust:       [[0,56,370,245,.115,0,'wood'],[42,58,698,440,.09,0,'wood'],[92,115,587,880,.095,0,'bell']],
  python:     [[0,152,350,820,.10,.26,'boing'],[102,118,920,560,.08,.12,'sine']],
  'html-css': [[0,88,523,659,.09,0,'wood'],[56,104,659,784,.085,0,'bell'],[114,148,784,1046,.085,.04,'sparkle']],
  javascript: [[0,76,587,784,.10,.14,'boing'],[52,112,784,1174,.09,.08,'wood']],
  typescript: [[0,92,392,523,.095,0,'bell'],[66,134,523,784,.09,0,'bell']],
  csharp:     [[0,80,554,659,.10,0,'wood'],[54,108,740,880,.09,0,'bell'],[106,142,1109,1109,.08,.04,'sparkle']],
  cpp:        [[0,70,294,440,.11,0,'wood'],[50,92,440,587,.095,0,'bell'],[98,136,587,880,.085,.03,'bell']],
  zig:        [[0,58,659,988,.105,.06,'sparkle'],[44,74,523,1046,.095,0,'wood'],[92,118,1046,1318,.085,.05,'sparkle']],
} satisfies Record<string, Note[]>

export type Sound = keyof typeof sounds
export const sampleRate = 24000

function wave(phase: number, t: number, timbre: Timbre): number {
  switch (timbre) {
    case 'wood':
      return Math.sin(phase) + .24 * Math.sin(2.75 * phase) * Math.exp(-t * 9) + .12 * Math.sin(4 * phase) * Math.exp(-t * 14)
    case 'bell':
      return Math.sin(phase) + .28 * Math.sin(2.76 * phase) * (1 - t) + .14 * Math.sin(5.4 * phase) * Math.exp(-t * 7)
    case 'boing':
      return Math.sin(phase) + .22 * Math.sin(2 * phase) + .10 * Math.sin(3 * phase) * (1 - t)
    case 'sparkle':
      return Math.sin(phase) + .22 * Math.sin(2 * phase) + .16 * Math.sin(3 * phase) * (1 - t)
    default:
      return Math.sin(phase) + .13 * Math.sin(2 * phase)
  }
}

export function renderSound(name: Sound) {
  const notes: Note[] = sounds[name]
  const length = Math.max(...notes.map(([at, duration]) => at + duration))
  const samples = new Float32Array(length * sampleRate / 1000)
  for (const [at, duration, from, to, level, wobble = 0, timbre = 'sine'] of notes) {
    const start = Math.floor(at * sampleRate / 1000)
    const size = Math.floor(duration * sampleRate / 1000)
    let phase = 0
    for (let i = 0; i < size; i++) {
      const t = i / size
      const pitch = from * Math.pow(to / from, 1 - (1 - t) ** 3)
      phase += 2 * Math.PI * pitch * (1 + wobble * Math.sin(t * 4 * Math.PI) * (1 - t)) / sampleRate
      // Rounded attack and smooth zero tail prevent clicks.
      const envelope = Math.min(1, i / (sampleRate * .003)) * (1 - t) ** 2
      samples[start + i] += level * envelope * wave(phase, t, timbre)
    }
  }
  return samples
}

let context: AudioContext | undefined
const buffers = new Map<Sound, AudioBuffer>()
const playing = new Set<AudioBufferSourceNode>()
const pitches = [1, 1.09, .95, 1.15, 1.04, .91]
let pitch = 0

export function silence() {
  for (const source of playing) source.stop()
  playing.clear()
}

export function play(name: Sound) {
  // Create and resume audio only in response to a user gesture. A browser
  // that blocks audio must still let the original click do its job.
  try {
    if (!context || context.state === 'closed') {
      context = new AudioContext({latencyHint: 'interactive'})
      buffers.clear()
    }
    if (context.state !== 'running') void context.resume().catch(() => {})
    let buffer = buffers.get(name)
    if (!buffer) {
      const samples = renderSound(name)
      buffer = context.createBuffer(1, samples.length, sampleRate)
      buffer.copyToChannel(samples, 0)
      buffers.set(name, buffer)
    }
    // Bound the mix even if someone drums on the same button.
    if (playing.size >= 4) {
      const oldest = playing.values().next().value!
      oldest.stop()
      playing.delete(oldest)
    }
    const voice = context.createBufferSource()
    voice.buffer = buffer
    voice.playbackRate.value = pitches[pitch]
    pitch = (pitch + 1) % pitches.length
    voice.connect(context.destination)
    voice.onended = () => { playing.delete(voice); voice.disconnect() }
    playing.add(voice)
    voice.start()
  } catch { /* Sound is optional on devices without Web Audio. */ }
}
