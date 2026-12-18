import {boards} from "./boards.ts"
import {hand} from './hand.ts'
import type {Lesson, Trio} from './types'

export function duration(l:Lesson){
  return Math.max(8,Math.ceil(Math.max(...l.steps.map(s=>s.split(' ').length))/3))
}

// A fixed camera faces the paper. Three beats draw the input, change and outcome.
// Distances are in a 600 by 210 frame. All strokes depend on clip time, including seeks.
export function draw(c:CanvasRenderingContext2D,lesson:Lesson & {chapter:number,id:string,board?:Trio},time:number,panel?:number){
  const period=duration(lesson)
  const scale=c.canvas.width/(panel===undefined?600:200)
  c.setTransform(scale,0,0,scale,0,0)
  c.clearRect(0,0,600,210)
  if(panel!==undefined)c.translate(-panel*200,0)
  c.lineJoin=c.lineCap='round'
  c.textAlign='center'
  const ink='#293c44', white='#fffdf7', blue='#b9dfe8',yellow='#f4d58a',mint='#bbdcca',coral='#eeb8a5'
  function text(s:string,x:number,y:number,size=25,maxWidth=164){
    c.font=`700 ${size}px ${hand}`
    c.fillStyle=ink
    // Fit the lettering without horizontally distorting its proportions.
    while(c.measureText(s).width>maxWidth && size>12){
      size-=.5
      c.font=`700 ${size}px ${hand}`
    }
    if(c.measureText(s).width>maxWidth){
      // Long output can use two lines inside a node instead of spilling over its edges.
      const breaks=[...s.matchAll(/ /g)].map(match=>match.index!)
      const split=breaks.sort((a,b)=>Math.max(c.measureText(s.slice(0,a)).width,c.measureText(s.slice(a+1)).width)-Math.max(c.measureText(s.slice(0,b)).width,c.measureText(s.slice(b+1)).width))[0]
      if(split!==undefined && Math.max(c.measureText(s.slice(0,split)).width,c.measureText(s.slice(split+1)).width)<=maxWidth){
        c.fillText(s.slice(0,split),x,y-7)
        c.fillText(s.slice(split+1),x,y+7)
        return
      }
      while(c.measureText(s).width>maxWidth && size>4){
        size-=.5
        c.font=`700 ${size}px ${hand}`
      }
    }
    c.fillText(s,x,y,maxWidth)
  }
  function line(points:number[],fill='',width=2.2){
    c.beginPath()
    c.moveTo(points[0],points[1])
    for(let j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    c.lineWidth=width;c.strokeStyle=ink;c.stroke()
  }
  function dot(x:number,y:number,r:number,color:string){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()
    c.lineWidth=2.2;c.strokeStyle=ink;c.stroke()
  }
  function rect(x:number,y:number,w:number,h:number,color:string){
    c.beginPath()
    c.roundRect(x,y,w,h,Math.min(5,w/6,h/6))
    c.fillStyle=color;c.fill()
    c.lineWidth=2.2;c.strokeStyle=ink;c.stroke()
  }
  const clamp=(v:number)=>Math.min(1,Math.max(v,0))
  const out=(v:number)=>1-(1-clamp(v))**3
  function value(x:number,y:number,s:string,w=60){
    rect(x-w/2,y-19,w,38,yellow)
    text(s,x,y+8,25,w-8)
  }
  function apple(x:number,y:number,r:number) {
    dot(x,y,r,coral)
    line([x,y-r+1,x+1,y-r-5,x+4,y-r-6],'',2)
  }
  function paint(spec:string, a:number, index:number){
    const [kind,...items]=spec.split(' ')
    const word=items.join(' '), shade=[blue,yellow,mint][index]
    const amount=out((a-.55)/1.05)
    const rise=-(1-amount)*46
    switch(kind){
      case 'page':
        line([-37,-48,15,-50,37,-28,35,46,-35,48],white)
        line([15,-50,15,-27,37,-28],blue)
        for(let j=0;j<3;j++){
          const x=-23+(j===2?32:46)*clamp((a-.45-j*.19)*5)
          if(x>-22) line([-23,-13+j*11,x,-14+j*11])
        }
        text(word,0,37,23,61)
        break
      case 'folder':
        line([-55,-32,-14,-34,-4,-23,48,-23,49,36,-53,35],yellow)
        rect(-35,-38+rise*.4,68,62,white)
        line([-26,-27+rise*.4,10,-27+rise*.4])
        line([-53,-14,59,-14,50,36,-52,36],yellow)
        text(word,1,19,27,91)
        break
      case 'gear': {
        c.save()
        c.rotate(Math.PI*out(a/3.6))
        const teeth=[]
        for(let k=0;k<40;k++){
          const r=[43,43,55,55][k%4]
          teeth.push(r*Math.cos(k*Math.PI/20),r*Math.sin(k*Math.PI/20))
        }
        line(teeth,yellow)
        dot(0,0,21,white)
        c.restore()
        break
      }
      case 'screen':
        rect(-58,-40,116,76,mint)
        line([-58,-23,57,-24])
        for(let j=0;j<3;j++)dot(-48+10*j,-32,2.2,ink)
        line([-48,-5,-40,4,-49,13])
        text(word.slice(0,Math.max(0,Math.floor((a-.65)*10))),9,13,23,84)
        line([-16,37,-19,46,-30,51,30,51,19,46,16,37],white)
        break
      case 'box':
      case 'nested':
        line([-48,-14,-29,-30,48,-31,32,-14],white)
        line([32,-14,48,-31,48,25,32,44],shade)
        rect(-48,-14,80,58,shade)
        if(word){
          rect(-39,-3+rise,62,36,white)
          text(word,-8,23+rise,27,51)
        }
        if(kind==='nested') line([-60,-42,58,-43,59,54,-60,54,-60,-42],'',2.2)
        break
      case 'rect':
        rect(-39,-29,80,60,blue)
        text('4',0,-38); text('3',54,10)
        for(let j=1;j<4;j++)line([-39+20*j,-29,-39+20*j,30],'',1.5)
        for(let j=1;j<3;j++)line([-39,-29+20*j,41,-29+20*j],'',1.5)
        break
      case 'math':
        rect(-47,-46,94,92,shade)
        rect(-37,-33,74,30,white)
        text(word,0,-10,24,64)
        for(let j=0;j<6;j++){
          const x=-31+24*(j%3), y=7+18*Math.floor(j/3)
          rect(x,y,14,11,j===5&&amount>.5?mint:white)
        }
        break
      case 'coins':
      case 'fruit': {
        const n=Number(word)
        // Currency literals (for example C# 2.75m) are values, not item counts.
        if(!Number.isInteger(n)||n<1||n>15){
          dot(0,0,43,kind==='coins'?yellow:coral)
          text(word,0,8,25,72)
          break
        }
        if(n===1){apple(0,rise,23);break}
        for(let j=0;j<n;j++){
          const x=(j%5-2)*23+(n-j<=3&&j>=10?23:0)
          const y=kind==='coins'?0:Math.floor(j/5)*33-28
          const offset=(1-out((a-.34-j*.08)*2))*-45
          if(kind==='coins')dot(x,y+offset,10,yellow)
          else apple(x,y+offset,9)
        }
        break
      }
      case 'groups':
        for(let j=0;j<4;j++){
          const x=(j%2)*65-57,y=Math.floor(j/2)*50-34
          rect(x,y,51,28,white)
          for(let k=0;k<3;k++)apple(x+10+k*15,y+16-30*(1-out((a-.4-.18*j)*3)),6)
        }
        break
      case 'test':
        line([0,-47,59,-1,1,46,-59,0],yellow)
        text(word,0,8,26,81)
        if(amount>.7)line([42,-27,50,-38,55,-35,63,-43],'',2.4)
        break
      case 'check':
        dot(0,0,43,mint)
        if(amount>0)line([-20,1,-20+15*clamp(amount*2),1+15*clamp(amount*2)],'',7)
        if(amount>.5)line([-5,16,-5+28*(amount*2-1),16-35*(amount*2-1)],'',7)
        break
      case 'warn':
        line([-52,40,-2,-50,52,40],coral)
        line([0,-13,0,10],'',7);dot(0,24,3,ink)
        break
      case 'skip':
        value(0,0,word,96)
        line([-40,35,-40+80*amount,35-70*amount],'',5)
        break
      case 'cup':
        dot(38,10,18,white);dot(38,10,9,white)
        line([-40,-16,37,-16,31,27,21,38,-21,38,-33,28],yellow)
        line([-45,44,47,43])
        for(let j=0;j<3;j++){
          const x=j*18-19,y=-25+Math.sin(a*2+j)*4
          line([x,y,x-3,y-9,x+3,y-17,x,y-24],'',2.4)
        }
        break
      case 'array':
      case 'window': {
        const w=Math.min(56,124/items.length)
        items.forEach((item,j)=>{
          const x=(j-items.length/2)*w
          const y=(1-out((a-.35-j*.13)*2))*-32
          rect(x,-19,w,38,item==='_'?white:kind==='window'?(j===1||j===2?yellow:white):shade)
          if(item!=='_')text(item,x+w/2,7+y,24,w-5)
          if(lesson.board ? lesson.chapter===3 : lesson.chapter===4||lesson.id==='3.7')text(String(j),x+w/2,43,19)
        })
        if(kind==='window')line([-w,-26,-w,-37,w,-37,w,-26])
        break
      }
      case 'loop': {
        const u=clamp((a-.45)/2.6)
        c.save();c.rotate(2*Math.PI*u)
        c.beginPath();c.arc(0,0,45,.4,2*Math.PI);c.lineWidth=3;c.strokeStyle=ink;c.stroke()
        line([37,-7,45,4,53,-9])
        c.restore()
        text(items[Math.min(items.length-1,Math.floor(u*items.length))],0,11,34,70)
        break
      }
      case 'machine':
        rect(-43,-31,86,68,shade)
        rect(-29,-15,58,34,white)
        text(word,0,9,24,49)
        line([-62,-1,-33,-1,-40,-9,-33,-1,-40,6])
        line([33,0,62,0,54,-8,62,0,54,7])
        dot(-29,-40+amount*4,6,coral)
        break
      case 'swap':
        value(-29+58*amount,-31*Math.sin(Math.PI*amount),items[0],53)
        value(29-58*amount,31*Math.sin(Math.PI*amount),items[1],53)
        break
      case 'stack':
        items.forEach((s,j)=>value(0,34-j*35-(1-out((a-.4-j*.33)*2))*45,s,90))
        break
      case 'record':
        rect(-48,-38,96,76,shade)
        line([-47,0,48,-1])
        text(items[0],0,-11,26,80)
        text(items[1],0,28+rise,26,80)
        break
      case 'pointer':
        dot(-49,0,10,blue)
        if(word!=='nil') {
          line([-38,0,-38+37*amount,0])
          if(amount>.8)line([-11,-8,0,0,-10,8])
          value(34,0,word,51)
        } else {
          text('?',23,14,47)
        }
        break
      case 'pipe':
        line([-59,-28,60,-28]);line([-59,27,60,27])
        if(word)value(-31+62*amount,0,word,64)
        else line([-26,0,28,0,19,-9,28,0,19,9])
        break
      case 'parallel':
        for(const y of [-30,30]){
          line([-60,y,59,y,51,y-8,59,y,51,y+8])
          dot(-47+83*out((a-(y<0?.4:.96))*.55),y,9,y<0?mint:blue)
        }
        text(word,0,7,23)
        break
      case 'lock':
        c.beginPath();c.arc(0,-19+rise*.44,25,Math.PI,2*Math.PI)
        c.lineWidth=6;c.strokeStyle=ink;c.stroke()
        rect(-38,-19,76,63,shade)
        text(word,0,22,32)
        break
      case 'mail':
        rect(-56,-33,112,72,blue)
        line([-56,-33,0,8,56,-33],white)
        line([-56,39,-18,-5]);line([56,39,18,-5])
        value(0,13+rise,word,68)
        break
      default:
        throw Error('Missing drawing for '+kind)
    }
  }

  const active=Math.min(2,Math.floor(time/period))
  for(let i=0;i<3;i++){
    if(panel!==undefined && i!==panel)continue
    const future=i>active
    const t=future?period:time-period*i
    c.save()
    c.translate(100+i*200,85)
    c.globalAlpha=future?.55:1
    if(i && panel===undefined){
      c.save()
      c.beginPath();c.rect(-130,-22,clamp(t*3)*61,60);c.clip()
      c.beginPath();c.moveTo(-124,4);c.quadraticCurveTo(-100,-10,-77,1)
      c.lineWidth=3;c.strokeStyle=ink;c.stroke()
      line([-85,-9,-76,1,-89,6])
      c.restore()
    }
    const a=Math.max(0,t-(i?.32:0))
    c.save()
    c.beginPath()
    c.rect(-70,-68,141,clamp(a*1.6)*137)
    c.clip()
    paint((lesson.board ?? boards[lesson.id])[i],a,i)
    c.restore()
    if(panel!==undefined){c.restore();continue}
    if(future)c.globalAlpha=.7
    c.save()
    c.beginPath(); c.rect(-85,61,clamp((a-.52)*2)*170,60);c.clip()
    text(lesson.labels[i],0,93,28)
    c.restore()
    if(i===active&&a>1){
      c.beginPath();c.moveTo(-53,103);c.quadraticCurveTo(-18,99,-53+out((a-1)*2)*107,102)
      c.strokeStyle=lesson.board?'#f87747':'#00afcf';c.lineWidth=4;c.stroke()
    }
    c.restore()
  }
}
