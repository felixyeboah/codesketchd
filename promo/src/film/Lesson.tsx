import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion'
import {Cursor, kf, pressAt, track} from '../lib'

// Coordinates in a 640-unit wide view of each high-resolution capture.
type Point=[number,number,number]
function Shot({image,camera,path,clicks}:{image:string,camera:[number,number,number,number][],path:Point[],clicks:number[]}){
  const f=useCurrentFrame()
  const zoom=kf(f,camera.map(p=>p[0]),camera.map(p=>p[3]))
  const focus=track(f,camera.map(([t,x,y])=>[t,x,y]))
  const cursor=track(f,path)
  const left=960-focus.x*zoom,top=540-focus.y*zoom
  const editor=['seven','eleven','changed','selected','code'].includes(image)
  const mark=image==='seven'?65:image==='eleven'?112:Infinity
  return <AbsoluteFill>
    <Img src={staticFile('film/'+image+'.png')} style={{position:'absolute',width:640*zoom,left,top,
      clipPath:editor?'inset(0 0 11% 0 round 0 0 20px 20px)':undefined,
      filter:'drop-shadow(0 20px 30px rgba(39,29,14,.09))'}}/>
    {f>=mark && <svg width={112*zoom} height={14*zoom} viewBox="0 0 112 14"
      style={{position:'absolute',left:left+16*zoom,top:top+202*zoom}}>
      <path d="M4 9 Q48 3 103 6" stroke="#ffd04f" strokeWidth="4" strokeLinecap="round"
        pathLength={1} strokeDasharray="1" strokeDashoffset={1-kf(f,[mark,mark+18],[0,1])} fill="none"/>
    </svg>}
    <Cursor lang="javascript" x={left+cursor.x*zoom} y={top+cursor.y*zoom} scale={1.12}
      opacity={kf(f,[4,16],[0,1])} press={Math.max(...clicks.map(t=>pressAt(f,t)))}/>
  </AbsoluteFill>
}

export function Choose(){
  return <Shot image="picker" camera={[[0,320,153,2.38],[35,320,153,2.76],[79,320,217,4.64],[105,320,225,4.78]]}
    path={[[0,608,180],[38,342,126],[80,360,277],[102,355,276]]} clicks={[86]}/>
}

export function Sketch(){
  const f=useCurrentFrame()
  return <Shot image={f<72?'draw1':f<121?'draw2':'draw3'}
    camera={[[0,320,204,2.2],[15,320,204,2.34],[44,162,152,4.28],[60,162,152,4.28],
      [87,320,152,4.28],[105,320,152,4.28],[136,478,152,4.28],[151,478,152,4.28],[181,320,204,2.36]]}
    path={[[0,32,248],[30,163,179],[48,163,179],[71,369,179],[98,369,179],[120,574,179],[147,574,179],[182,487,218]]}
    clicks={[27,71,120]}/>
}

export function Editor({edit=false}:{edit?:boolean}){
  const f=useCurrentFrame()
  if(edit) return <Shot image={f<26?'seven':f<48?'selected':f<90?'changed':'eleven'}
    camera={[[0,316,126,2.66],[25,244,74,6.5],[56,244,74,6.5],[81,320,113,2.67],
      [99,320,126,2.67],[126,191,131,4.8],[150,188,131,4.88]]}
    path={[[0,376,130],[24,240,82],[30,248,82],[54,257,90],[81,579,28],[92,579,28],[126,128,202],[150,126,202]]}
    clicks={[25,85]}/>
  return <Shot image={f<41?'code':'seven'} camera={[[0,320,91,2.54],[34,338,93,2.74],[48,320,130,2.72],[78,191,131,4.8],[105,188,131,4.88]]}
    path={[[0,249,91],[32,578,29],[43,578,29],[79,121,201],[105,117,201]]} clicks={[36]}/>
}
