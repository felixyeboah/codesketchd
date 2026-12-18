// Export the first guided sketch as a silent 24 fps lesson, or check the
// storyboard and sample the drawings at the end of every beat.
import {createCanvas, GlobalFonts} from '@napi-rs/canvas'
import {goCourse} from '../src/course.ts'
import {rustCourse} from '../src/rust/course.ts'
import {pythonCourse} from '../src/python/course.ts'
import {webCourse} from '../src/web/course.ts'
import {jsCourse} from '../src/js/course.ts'
import {tsCourse} from '../src/ts/course.ts'
import {csharpCourse} from '../src/csharp/course.ts'
import {cppCourse} from '../src/cpp/course.ts'
import {zigCourse} from '../src/zig/course.ts'
const web = process.argv.includes('--web')
const js = process.argv.includes('--js')
const ts = process.argv.includes('--ts')
const csharp = process.argv.includes('--csharp')
const cpp = process.argv.includes('--cpp')
const zig = process.argv.includes('--zig')
const python = process.argv.includes('--python')
const rust = process.argv.includes('--rust')
const {lessons} = web ? webCourse : js ? jsCourse : ts ? tsCourse : csharp ? csharpCourse : cpp ? cppCourse : zig ? zigCourse : python ? pythonCourse : rust ? rustCourse : goCourse
import {draw, duration} from '../src/drawing.ts'
import {boards} from '../src/boards.ts'
import {mkdirSync, writeFileSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'

for (const [file,name] of [['caveat','Caveat Variable'],['dm-sans','DM Sans Variable']]) {
  const folder='node_modules/@fontsource-variable/'+file+'/files/'
  assert(GlobalFonts.registerFromPath(folder+file+'-latin-wght-normal.woff2',name))
}
const paper = createCanvas(1200,420), ink=paper.getContext('2d')
const output='media'
mkdirSync(output,{recursive:true})
if(process.argv.includes('--check')){
  const sheet=createCanvas(1500,Math.ceil(lessons.length/5)*118)
  const page=sheet.getContext('2d')
  const focused=createCanvas(600,480), focusedInk=focused.getContext('2d')
  page.fillStyle='#fffefa'
  page.fillRect(0,0,sheet.width,sheet.height)
  for (const [idx,l] of lessons.entries()) {
    assert.equal((l.board ?? boards[l.id]).length, 3)
    const period=duration(l)
    for(let step=0;step<3;step++){
      draw(ink,l,step*period+.9)
      draw(ink,l,(step+1)*period-.01)
      const {data}=ink.getImageData(step*400,0,400,420)
      assert(data.some((v,i)=>i%4===3&&v>250), l.id+' step '+step)
      draw(focusedInk,l,step*period+4,step)
      const pixels=focusedInk.getImageData(0,0,600,480).data
      assert(pixels.some((v,i)=>i%4===3&&v>250), l.id+' focused step '+step)
    }
    const x=(idx%5)*300, y=Math.floor(idx/5)*118
    page.drawImage(paper,x,y,300,105)
    page.fillStyle='#9c9c9c'
    page.fillRect(x,y+109,300,1)
    page.font='11px "DM Sans Variable"'
    page.fillText(l.id,x+4,y+12)
  }
  writeFileSync(output+(web?'/web-storyboards.png':js?'/js-storyboards.png':ts?'/ts-storyboards.png':csharp?'/csharp-storyboards.png':cpp?'/cpp-storyboards.png':zig?'/zig-storyboards.png':python?'/python-storyboards.png':rust?'/rust-storyboards.png':'/storyboards.png'),sheet.toBuffer('image/png'))
  console.log('Checked and sampled '+lessons.length+' sketches')
} else {
  const lesson=lessons[0], beat=duration(lesson), fps=24
  const film=createCanvas(1280,720), ctx=film.getContext('2d')
  const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1280x720','-r',String(fps),'-i','-','-vcodec','libx264','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',output+'/how-go-works.mp4'],{stdio:['pipe','inherit','inherit']})
  const closed=once(ff,'close')
  for(let frame=0;frame<beat*3*fps;frame++){
    const time=frame/fps, step=Math.floor(time/beat)
    ctx.fillStyle='#fffefa'
    ctx.fillRect(0,0,1280,720)
    ctx.fillStyle='#182028'
    ctx.font='bold 41px "DM Sans Variable"'
    ctx.fillText('How Go works',64,70)
    ctx.font='bold 28px "DM Sans Variable"'
    ctx.fillText('GoSketch',1080,66)
    draw(ink,lesson,time)
    ctx.drawImage(paper,40,83)
    ctx.fillStyle='#00afcf'
    ctx.fillRect(65,514,1150*(time/(beat*3)),6)
    ctx.fillStyle='#182028'
    ctx.font='30px "DM Sans Variable"'
    let line='', y=575
    for(const word of lesson.steps[step].replaceAll('`','').replace('Try changing the greeting below.','Try writing a different greeting.').split(' ')){
      const next=line+' '+word
      if(ctx.measureText(next).width>1140){ctx.fillText(line,65,y);line=word;y+=43}
      else line=next.trimStart()
    }
    assert(y<703)
    ctx.fillText(line,65,y)
    if(!ff.stdin.write(film.data()))await once(ff.stdin,'drain')
  }
  ff.stdin.end()
  assert.equal((await closed)[0],0)
  console.log('Exported '+(beat*3)+'s of animation')
}
