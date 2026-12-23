const track = document.querySelector('.track')
const repeat = track.firstElementChild.cloneNode(true)
repeat.setAttribute('aria-hidden','true')
track.append(repeat)

// Cached perspective sections of a twisting tube. Each depth band has its own
// vanishing point offset and motion, so pointer travel reveals the far wall.
function drawTunnel(){
  const tunnel=document.querySelector('.tunnel')
  const {sin,cos,PI}=Math
  const small=innerWidth<760
  const w=small?720:1600,h=small?920:980
  for(let band=0;band<3;band++){
    const sheet=document.createElement('canvas')
    sheet.width=w
    sheet.height=h
    const ctx=sheet.getContext('2d')
    if(!ctx)return
    const surface=(u,z)=>{
      const a=u+z*.41
      const r=(1+.11*sin(3*u+z)+.07*cos(5*u-z*.6)+.035*sin(8*u+z*2))/(1+z)
      return [w*(.49+.09*sin(z*1.62)+.91*r*cos(a)),h*(.52+.11*cos(z*1.2)+1.05*r*sin(a))]
    }
    const gradient=ctx.createLinearGradient(w*.12,0,w*.9,h*.78)
    for(const [offset,color] of [[0,'#65ffd0'],[.26,'#a975ff'],[.53,'#dd9aff'],[.76,'#55ffb4'],[1,'#aa62ff']])gradient.addColorStop(offset,color)
    ctx.strokeStyle=gradient
    const begin=[2.55,1.03,.02][band],end=[6.7,2.55,1.03][band]
    for(let i=0;i<16;i++){
      const z=begin+(end-begin)*i/16
      ctx.beginPath()
      for(let j=0;j<=240;j++)ctx.lineTo(...surface(j*PI/120,z))
      ctx.closePath()
      ctx.lineWidth=(small?1:1.35)*(i%5===0?1.65:.83)
      ctx.globalAlpha=(.29+.14*cos(z*8))*(band===0?.6:1)
      if(i%5===0){ctx.shadowColor='#9e5dff';ctx.shadowBlur=7}
      ctx.stroke()
      ctx.shadowBlur=0
    }
    ctx.lineWidth=1
    for(let j=0;j<48;j++){
      const u=j*PI/24
      ctx.globalAlpha=j%4===0?.17:.066
      ctx.beginPath()
      for(let k=0;k<=60;k++)ctx.lineTo(...surface(u,begin+(end-begin)*k/60))
      ctx.stroke()
      if(j%3===0){
        const [x,y]=surface(u,begin+(end-begin)*(.5+.4*sin(j*75)))
        ctx.globalAlpha=.85
        ctx.fillStyle=j%2?'#cb98ff':'#aaffdc'
        ctx.beginPath()
        ctx.arc(x,y,1.6,0,2*PI)
        ctx.fill()
      }
    }
    ctx.globalAlpha=1
    ctx.globalCompositeOperation='destination-in'
    for(const [dx,dy] of [[w,0],[0,h]]){
      const edge=ctx.createLinearGradient(0,0,dx,dy)
      edge.addColorStop(0,'transparent')
      edge.addColorStop(.09,'black')
      edge.addColorStop(.91,'black')
      edge.addColorStop(1,'transparent')
      ctx.fillStyle=edge
      ctx.fillRect(0,0,w,h)
    }
    tunnel.append(sheet)
  }
}
// Each glyph is a cached bitmap. Percentage placement follows viewport changes
// without reallocating the canvases or reading layout on every frame.
function buildTitle(){
  const title = document.querySelector('h1')
  const layer = title.querySelector('.liquid')
  const word = title.querySelector('text').textContent
  const measure = document.createElement('canvas').getContext('2d')
  if(!measure)return
  const font = '900 300px Unbounded'
  measure.font = font
  const metrics = [...word].map(ch=>measure.measureText(ch))
  const gap = 13
  const widths = metrics.map(m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight)
  const total = widths.reduce((a,b)=>a+b) + gap*(word.length-1)
  const height = Math.max(...metrics.map(m=>m.actualBoundingBoxAscent+m.actualBoundingBoxDescent))
  let left = 0
  for(const [i,ch] of [...word].entries()){
    const pad = 16
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(widths[i]+2*pad)
    canvas.height = Math.ceil(height*1.57)
    canvas.style.left = (left-pad)/total*100+'%'
    canvas.style.width = canvas.width/total*100+'%'
    canvas.style.setProperty('--phase',(-i*.83)+'s')
    const ctx = canvas.getContext('2d')
    ctx.font = font
    const x = pad+metrics[i].actualBoundingBoxLeft
    const y = (canvas.height-height)/2+metrics[i].actualBoundingBoxAscent
    // Shade 20 depth slices once, with two narrow specular highlights.
    const metal=ctx.createLinearGradient(x,y-height,x+widths[i]*.74,y)
    const colors=['#8b48e2','#471576','#d28bff','#492090','#221137','#24b77a','#beffea','#117050','#a370ff']
    colors.forEach((color,j)=>metal.addColorStop(j/(colors.length-1),color))
    const depth=20
    const offset=(3-i)*3.8
    for(let d=depth;d>0;d--){
      ctx.fillStyle=d===depth?'#170f26':metal
      ctx.fillText(ch,x+offset*d/depth,y+d)
    }
    const face=ctx.createLinearGradient(0,y-height,0,y)
    face.addColorStop(0,'#ffffff')
    face.addColorStop(.66,'#f2effb')
    face.addColorStop(1,'#e1d9f6')
    ctx.fillStyle=face
    ctx.fillText(ch,x,y)

    layer.append(canvas)
    left+=widths[i]+gap
  }
  title.classList.add('ready')
}

function splitHeadings(){
  for(const el of document.querySelectorAll('h2')){
    if(el.querySelector('.word'))continue
    el.setAttribute('aria-label',el.textContent)
    let phase=0
    for(const text of [...el.childNodes]){
      if(text.nodeType!==3)continue
      const group=document.createDocumentFragment()
      for(const token of text.data.split(/( +)/)){
        if(!token.trim()){group.append(token);continue}
        const word=document.createElement('span')
        word.className='word'
        for(const ch of token){
          const letter=document.createElement('i')
          letter.style.setProperty('--phase',(-phase++*.29)+'s')
          letter.textContent=ch
          word.append(letter)
        }
        group.append(word)
      }
      text.replaceWith(group)
    }
  }
}

drawTunnel()
splitHeadings()
document.addEventListener('studio:language',()=>{
  repeat.replaceChildren(...[...track.firstElementChild.childNodes].map(node=>node.cloneNode(true)))
  splitHeadings()
})
document.fonts.load('900 300px Unbounded','MONTANA').then(faces=>{
  if(faces.length)buildTitle()
}).catch(()=>{ /* Keep the SVG wordmark if the local font is unavailable. */ })

// Pause whole groups outside the viewport, including their pseudo-elements.
const observer = new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('offstage',!entry.isIntersecting)
},{rootMargin:'64px 0px'})
document.querySelectorAll('.stage,.strip,section').forEach(el=>observer.observe(el))

// Mark the section crossing the middle of the screen in the sticky header.
const links=[...document.querySelectorAll('header nav a')]
const place=new IntersectionObserver(entries=>{
  for(const {isIntersecting,target} of entries){
    const link=links.find(item=>item.hash==='#'+target.id)
    if(isIntersecting)link?.setAttribute('aria-current','location')
    else link?.removeAttribute('aria-current')
  }
},{rootMargin:'-45% 0px -54.9%'})
document.querySelectorAll('section').forEach(el=>place.observe(el))

// The portrait is the visual anchor. Only surrounding layers move.
const still=studioMotion
const stage=document.querySelector('.stage')
const tunnel=stage.querySelector('.tunnel')
const face=stage.querySelector('.liquid')
const dialogue=stage.querySelector('.speech')
const disc=stage.querySelector('.badge')
const screens=document.createElement('div')
screens.className='screens'
const portfolio=document.querySelector('.portfolio')
const projects=[...portfolio.querySelectorAll('article')]
const panels=projects.map(project=>project.querySelector('.case'))
const count=portfolio.querySelector('.case-count')
const number=n=>String(n).padStart(2,'0')
const tones=['64 164 255','245 155 56','160 98 255','84 137 255','244 74 91']
let current=0
portfolio.prepend(screens)
screens.append(...panels)
// Name every project, so the carousel shows what is in it and where you are.
const tabs=document.createElement('div')
tabs.className='case-tabs'
tabs.append(...projects.map((project,i)=>{
  const tab=document.createElement('button')
  tab.type='button'
  tab.textContent=project.querySelector('h3').textContent
  tab.addEventListener('click',()=>showProject(i-current))
  return tab
}))
portfolio.prepend(tabs)
// A side screen brings its project forward. Only the centre one opens the site.
panels.forEach((panel,i)=>panel.addEventListener('click',event=>{
  if(i===current)return
  event.preventDefault()
  showProject(i-current)
}))
// Some renderers accept perspective() but flatten the result to an affine
// transform. A projected rectangle must have sides of different heights.
function projectsDepth(){
  const probe=document.createElement('div')
  probe.style.cssText='position:absolute;visibility:hidden;width:200px;height:100px;transform:perspective(300px) rotateY(45deg)'
  const sides=[0,100].map(left=>{
    const edge=document.createElement('span')
    edge.style.cssText='position:absolute;top:0;height:100%;width:1px;left:'+left+'%'
    probe.append(edge)
    return edge
  })
  screens.append(probe)
  const [a,b]=sides.map(edge=>edge.getBoundingClientRect().height)
  probe.remove()
  return Math.abs(a-b)>10
}
const flatRenderer=!projectsDepth()
screens.classList.toggle('projected',flatRenderer)
panels.forEach(panel=>{
  const image=panel.querySelector('img')
  image.draggable=false
  panel.style.setProperty('--reflection','url("'+image.getAttribute('src')+'")')
  if(flatRenderer)image.addEventListener('load',()=>projectPanel(panel))
})

// In software WebKit, cache a projected surface for each visible slot.
// Only the 2D position and opacity change while sliding between projects.
function projectPanel(panel){
  const slot=Number(panel.dataset.slot)
  const image=panel.querySelector('img')
  if(!image.naturalWidth||Math.abs(slot)>1)return
  const name=slot===0?'center':slot<0?'left':'right'
  if(panel.querySelector('.'+name))return
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const resolution=Math.min(1,Math.max(.5,Math.max(screen.width,innerWidth)*devicePixelRatio/1900))
  const W=Math.round((slot?880:1440)*resolution),H=Math.round((slot?644:952)*resolution)
  canvas.width=W+80
  canvas.height=H+240
  canvas.className=name
  canvas.setAttribute('aria-hidden','true')
  canvas.style.cssText='width:'+canvas.width/W*100+'%;height:'+canvas.height/H*100+'%;left:'+-40/W*100+'%;top:'+-40/H*100+'%'
  ctx.translate(40,40)
  // Normalised corners of the same 82vw camera used by the CSS cards.
  const topL=slot<0?0:slot>0?.166:.09,topR=slot<0?.166:0
  const botL=slot<0?1:slot>0?.834:.963,botR=slot<0?.834:1
  const xL=slot?0:.0195,xR=slot?1:.973
  const corners=[[xL*W,topL*H],[xR*W,topR*H],[W,botR*H],[0,botL*H]]
  const frame=new Path2D()
  frame.moveTo(W/2,(topL+topR)*H/2)
  for(let i=1;i<=4;i++)frame.arcTo(...corners[i%4],...corners[(i+1)%4],W*.017)
  frame.closePath()
  ctx.save()
  ctx.translate(0,10*resolution)
  ctx.shadowColor='#0009'
  ctx.shadowBlur=32
  ctx.shadowOffsetY=20
  ctx.fillStyle='#312d40'
  ctx.fill(frame)
  ctx.shadowColor='transparent'
  ctx.translate(0,-5*resolution)
  ctx.fillStyle='#9893aa'
  ctx.fill(frame)
  ctx.restore()
  ctx.save()
  ctx.clip(frame)
  const surface=document.createElement('canvas')
  surface.width=W
  surface.height=H
  const paint=surface.getContext('2d')
  if(!paint)return
  const left=botL-topL,right=botR-topR
  const source=t=>image.naturalWidth*t*left/(right+(left-right)*t)
  // Resample columns for depth, then rows for the centre screen's pitch.
  for(let x=0;x<W;x++){
    const t=x/W,s=source(t)
    const y=H*(topL+(topR-topL)*t),h=H*(left+(right-left)*t)
    paint.drawImage(image,s,0,source((x+1)/W)-s,image.naturalHeight,x,y-1,1,h+2)
  }
  if(slot)ctx.drawImage(surface,0,0)
  else for(let y=0;y<H;y++){
    const l=xL*W*Math.max(0,(botL-y/H)/left),r=W*(xR+(1-xR)*y/H)
    ctx.drawImage(surface,0,y,W,1,l-1,y,r-l+2,1)
  }
  ctx.restore()
  ctx.strokeStyle='#ffffff70'
  ctx.lineWidth=2
  ctx.stroke(frame)
  if(!slot){
    ctx.save()
    ctx.translate(0,2*H+16*resolution)
    ctx.scale(1,-1)
    ctx.globalAlpha=.32
    ctx.drawImage(canvas,40,40,W,H,0,0,W,H)
    ctx.restore()
    const fade=ctx.createLinearGradient(0,H+10*resolution,0,H+170*resolution)
    fade.addColorStop(0,'transparent')
    fade.addColorStop(1,'#000')
    ctx.globalCompositeOperation='destination-out'
    ctx.fillStyle=fade
    ctx.fillRect(-40,H+10*resolution,W+80,200)
  }
  panel.append(canvas)
  panel.classList.add('surface-ready')
}
function positionScreens(){
  screens.style.setProperty('--light',tones[current])
  panels.forEach((panel,i)=>{
    const half=Math.floor(projects.length/2)
    const slot=(i-current+projects.length+half)%projects.length-half
    panel.dataset.slot=slot
    if(flatRenderer)projectPanel(panel)
    panel.tabIndex=slot===0?0:-1
    panel.setAttribute('aria-hidden',String(slot!==0))
    tabs.children[i].setAttribute('aria-pressed',String(slot===0))
  })
}
positionScreens()
function showProject(step){
  if(!step)return
  const previous=projects[current]
  const open=previous.querySelector('details').open
  previous.hidden=true
  current=(current+step+projects.length)%projects.length
  const next=projects[current]
  next.hidden=false
  next.querySelector('details').open=open
  positionScreens()
  count.firstElementChild.textContent=number(current+1)+' / '+number(projects.length)
  count.lastElementChild.textContent=' '+next.querySelector('h3').textContent
}
portfolio.querySelectorAll('[data-step]').forEach(button=>{
  button.addEventListener('click',()=>showProject(Number(button.dataset.step)))
})
portfolio.addEventListener('keydown',event=>{
  if(event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return
  event.preventDefault()
  const step=event.key==='ArrowLeft'?-1:1
  if(!event.target.closest('.case-controls')){
    portfolio.querySelector('[data-step="'+step+'"]').focus({preventScroll:true})
  }
  showProject(step)
})
let swipe
screens.addEventListener('touchstart',event=>{
  swipe=event.touches.length===1?event.touches[0]:null
},{passive:true})
screens.addEventListener('touchend',event=>{
  if(!swipe)return
  const end=event.changedTouches[0],dx=end.clientX-swipe.clientX,dy=end.clientY-swipe.clientY
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){
    event.preventDefault()
    showProject(dx<0?1:-1)
  }
  swipe=null
},{passive:false})

function follow(element,apply){
  let nextFrame=0
  element.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse'||still.matches||nextFrame)return
    nextFrame=requestAnimationFrame(()=>{
      nextFrame=0
      const box=element.getBoundingClientRect()
      apply((event.clientX-box.left)/box.width-.5,(event.clientY-box.top)/box.height-.5)
    })
  },{passive:true})
  element.addEventListener('pointerleave',()=>{
    cancelAnimationFrame(nextFrame)
    nextFrame=0
    apply(0,0)
  })
  still.addEventListener('change',()=>{
    cancelAnimationFrame(nextFrame)
    nextFrame=0
    apply(0,0)
  })
}
follow(stage,(x,y)=>{
  tunnel.style.transform='perspective(1100px) rotateX('+-y*10+'deg) rotateY('+x*13+'deg)'
  face.style.transform='perspective(1600px) rotateX('+-y*7+'deg) rotateY('+x*6+'deg) translate3d('+-x*19+'px,'+-y*13+'px,0)'
  dialogue.style.translate=x*16+'px '+y*10+'px'
  disc.style.translate=x*28+'px '+y*18+'px'
})
follow(screens,(x,y)=>{
  screens.style.setProperty('--pitch',-y*7+'deg')
  screens.style.setProperty('--yaw',x*9+'deg')
})
// Load the four local previews only as the visitor approaches the portfolio.
const previews = new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return
  portfolio.querySelectorAll('img').forEach(image=>{image.loading='eager'})
  previews.disconnect()
},{rootMargin:'300px'})
previews.observe(portfolio)
