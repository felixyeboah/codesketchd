// Run with node scripts/draw-cards.mjs after changing the picker illustrations.
// Render the local scene components at build authoring time, never on the client.
import {createServer} from 'vite'
import {Path2D, GlobalFonts, createCanvas} from '@napi-rs/canvas'
import {mkdirSync, writeFileSync} from 'node:fs'

const folder = 'public/sketches'
mkdirSync(folder, {recursive:true})
GlobalFonts.registerFromPath('node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2','Caveat')

let seed
const rand = () => ((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const jitter = n => (rand()*2-1)*n
const ink = '#252c39'

// Small independent variations in pressure and pen angle on every pass.
// Long straight edges get a barely bowed midpoint and a little overshoot.
function sketch(path, amount) {
  const out = new Path2D()
  let x=0,y=0
  for(const [,op,args] of path.toSVGString().matchAll(/([MLQCZ])([^MLQCZ]*)/g)){
    const a=args.trim().split(/\s+/).map(Number)
    const u=a.at(-2), v=a.at(-1)
    const offset = (n,i) => n+jitter(amount*(i<a.length-2?1.65:1))
    if(op==='M') out.moveTo(...a.map(offset))
    if(op==='L'){
      const len=Math.hypot(u-x,v-y)
      const ext=len>20 ? jitter(1.6)*amount/len : 0
      out.quadraticCurveTo((x+u)/2+jitter(2*amount),(y+v)/2+jitter(2*amount),u+(u-x)*ext+jitter(amount),v+(v-y)*ext+jitter(amount))
    }
    if(op==='Q') out.quadraticCurveTo(...a.map(offset))
    if(op==='C') out.bezierCurveTo(...a.map(offset))
    if(op==='Z') out.closePath()
    x=u;y=v
  }
  return out
}

function stroke(c,p,color,width,opacity){
  c.save()
  c.strokeStyle=color
  c.lineWidth=width
  c.globalAlpha*=opacity
  c.stroke(p)
  c.restore()
}

// Colored pencil laid diagonally in uneven groups, with deeper graphite
// hatching at the bottom of a form and near its right edge.
function shade(c,p,color,w,bounds) {
  const [l,t,r,b]=bounds
  const deep=color==='#202b42'
  const light=['#fffaf0','white','#fff'].includes(color)
  c.save()
  c.fillStyle=deep?ink:color
  c.globalAlpha*=deep||light?1:.72
  c.fill(p)
  c.restore()
  if(deep||Math.min(r-l,b-t)<7*w||((r-l)<23*w&&light))return
  c.save()
  c.clip(p)
  const slope=.55+jitter(.32)
  for(let x=l-(b-t)*slope;x<r;x+=w*(.8+rand()*1.3)){
    const h=new Path2D()
    h.moveTo(x,b)
    h.lineTo(x+(b-t)*slope+jitter(5*w),t)
    stroke(c,h,rand()<.74?color:'#fffef6',w*(.35+rand()*1.25),light ? .19 : .49)
  }
  // Draw into the shadow side of the clipped contour.
  c.translate(-3*w,-4*w)
  stroke(c,p,ink,8*w,.105)
  c.translate(3*w,4*w)
  for(let x=l;x<r;x+=w*(1.7+rand()*1.4)){
    const h=new Path2D()
    const height=(b-t)*(.12+.12*rand())+w*3
    h.moveTo(x,b)
    h.lineTo(x+height*.68,b-height)
    stroke(c,h,ink,w*.48,.39)
  }
  c.restore()
}

function render(c,node,unit,style={},overlay){
  if(!node) return
  if(Array.isArray(node))return node.forEach(item=>render(c,item,unit,style,overlay))
  const {type,props:a}=node
  if(typeof type==='function')return render(c,type(a),unit,style,overlay)
  // Moving parts share the same drawing coordinates as the paper beneath them.
  if(overlay && a['data-motion']!==undefined){
    overlay.setTransform(c.getTransform())
    return render(overlay,a.children,unit,style)
  }
  const {stroke=style.stroke,strokeWidth=style.strokeWidth,fill=style.fill}=a
  c.save()
  for(const [,name,args] of (a.transform||'').matchAll(/(translate|rotate|scale)\((.*?)\)/g)){
    const [n,x=0,y=0]=args.split(' ').map(Number)
    if(name==='translate') c.translate(n,x)
    if(name==='scale') c.scale(n,x||n)
    if(name==='rotate'){c.translate(x,y);c.rotate(n*Math.PI/180);c.translate(-x,-y)}
  }
  c.globalAlpha*=Number(a.opacity??1)
  if(type==='text'){
    c.font='bold '+a.fontSize*1.26+'px Caveat'
    c.textAlign='center'
    c.fillStyle=ink
    c.fillText(a.children,a.x,a.y+a.fontSize*.34)
  }else if(a.children){
    render(c,a.children,unit,{stroke,strokeWidth,fill},overlay)
  }else{
    let p=new Path2D(a.d||'')
    if(type==='rect'){
      const [x,y,width,height]=[a.x??0,a.y??0,a.width,a.height].map(Number)
      const r=Math.min(Number(a.rx||0),width/2,height/2)
      const w=x+width,h=y+height
      p=new Path2D(`M${x+r} ${y}H${w-r}Q${w} ${y} ${w} ${y+r}V${h-r}Q${w} ${h} ${w-r} ${h}H${x+r}Q${x} ${h} ${x} ${h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`)
    }
    if(type==='circle'||type==='ellipse'){
      const [x,y,w,h]=[a.cx??0,a.cy??0,a.rx??a.r,a.ry??a.r].map(Number)
      const u=.5523*w,v=.5523*h
      p.moveTo(x+w,y)
      p.bezierCurveTo(x+w,y+v,x+u,y+h,x,y+h)
      p.bezierCurveTo(x-u,y+h,x-w,y+v,x-w,y)
      p.bezierCurveTo(x-w,y-v,x-u,y-h,x,y-h)
      p.bezierCurveTo(x+u,y-h,x+w,y-v,x+w,y)
      p.closePath()
    }
    const bounds=p.computeTightBounds()
    const size=Math.max(bounds[2]-bounds[0],bounds[3]-bounds[1])
    const wobble=Math.min(unit*1.25,size*.035)
    if(fill&&fill!=='none')shade(c,sketch(p,wobble*1.25),fill,unit,bounds)
    if(stroke&&stroke!=='none'){
      if(a.strokeDasharray)c.setLineDash(a.strokeDasharray.split(' ').map(Number))
      const color=stroke==='#202b42'?ink:stroke
      const width=Number(strokeWidth)
      strokePen(c,p,color,width,wobble)
    }
  }
  c.restore()
}

function strokePen(c,p,color,width,wobble){
  const thick=width>4*wobble
  stroke(c,sketch(p,wobble*.65),color,width*(thick ? .86 : .54),.95)
  stroke(c,sketch(p,wobble*1.45),color,width*.23,.72)
  if(!thick)stroke(c,sketch(p,wobble*2.3),color,width*.15,.47)
}

const vite=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',optimizeDeps:{noDiscovery:true},logLevel:'error'})
try{
  for(const [file,prop] of [['LanguageScenes','language'],['EngineeringScenes','kind']]){
    const scenes=await vite.ssrLoadModule('/src/art/'+file+'.tsx')
    for(const key of Object.keys(scenes.scenes)){
      seed=Array.from(key).reduce((n,k)=>Math.imul(n,31)+k.charCodeAt(0),1)
      const svg=scenes.default({[prop]:key})
      const [,,width,height]=svg.props.viewBox.split(' ').map(Number)
      const unit=width/240
      const canvas=createCanvas(720,Math.round(height*720/width))
      const c=canvas.getContext('2d')
      c.scale(720/width,720/width)
      c.lineCap=c.lineJoin='round'
      // Broken graphite marks anchor each drawing to the page.
      const base=prop==='language'?199:132
      for(let i=0;i<50;i++){
        const x=width*(.10+rand()*.78)
        const y=base+jitter(4*unit)
        const line=new Path2D()
        line.moveTo(x,y)
        line.lineTo(x+unit*(3+rand()*8),y-6*unit)
        stroke(c,line,ink,unit*.46,.32)
      }
      const overlay=prop==='kind'?createCanvas(canvas.width,canvas.height).getContext('2d'):undefined
      if(overlay)overlay.lineCap=overlay.lineJoin='round'
      render(c,svg,unit,{},overlay)
      if(overlay)writeFileSync(folder+'/'+key+'-motion.webp',overlay.canvas.toBuffer('image/webp',90))
      const image=c.getImageData(0,0,canvas.width,canvas.height)
      const data=image.data
      for(let i=0;i<data.length;i+=4){
        if(!data[i+3])continue
        const grain=jitter(20)
        for(let k=0;k<3;k++)data[i+k]+=grain
        data[i+3]=Math.round(data[i+3]/17)*17
      }
      c.putImageData(image,0,0)
      writeFileSync(folder+'/'+key+'.webp',canvas.toBuffer('image/webp',79))
    }
  }
}finally{await vite.close()}
