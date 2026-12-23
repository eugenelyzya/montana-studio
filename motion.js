const track = document.querySelector('.track')
const repeat = track.firstElementChild.cloneNode(true)
repeat.setAttribute('aria-hidden','true')
track.append(repeat)

// Build the contours just once. Their CSS layer moves independently of the portrait.
function drawContours(){
  const canvas = document.querySelector('.waves')
  canvas.width = 1440
  canvas.height = 900
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const gradient = ctx.createLinearGradient(0,0,1440,540)
  gradient.addColorStop(0,'#64e9a2')
  gradient.addColorStop(.33,'#c578ff')
  gradient.addColorStop(.62,'#50dc89')
  gradient.addColorStop(1,'#ac71ff')
  ctx.strokeStyle = gradient
  const {sin,cos,PI} = Math
  for(let i=0;i<35;i++){
    const r = .12 + i*.017
    ctx.globalAlpha = (.156+.085*cos(i*.91))*sin(PI*i/35)
    ctx.lineWidth = 1.15+.6*cos(i*.65)
    ctx.beginPath()
    for(let j=0;j<=180;j++){
      const a = j*PI/90
      const f = r*(1+.112*sin(a*3+r*7)+.07*sin(a*5-r*9)+.026*cos(8*a+r*11))
      ctx.lineTo(720+1440*f*cos(a),490+1161*f*sin(a))
    }
    ctx.closePath()
    ctx.stroke()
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
  const gap = 9
  const widths = metrics.map(m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight)
  const total = widths.reduce((a,b)=>a+b) + gap*(word.length-1)
  const height = Math.max(...metrics.map(m=>m.actualBoundingBoxAscent+m.actualBoundingBoxDescent))
  let left = 0
  for(const [i,ch] of [...word].entries()){
    const pad = 10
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
    for(const [color,dx,dy] of [['#28bb72',5,5],['#ae60ff',-5,-3],['#f2effb',0,0]]){
      ctx.fillStyle = color
      ctx.fillText(ch,x+dx,y+dy)
    }
    layer.append(canvas)
    left+=widths[i]+gap
  }
  title.classList.add('ready')
}

function splitHeadings(){
  for(const el of document.querySelectorAll('h2')){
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

drawContours()
splitHeadings()
document.fonts.load('900 300px Unbounded','MONTANA').then(faces=>{
  if(faces.length)buildTitle()
}).catch(()=>{ /* Keep the SVG wordmark if the local font is unavailable. */ })

// Pause whole groups outside the viewport, including their pseudo-elements.
const observer = new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('offstage',!entry.isIntersecting)
},{rootMargin:'64px 0px'})
document.querySelectorAll('.stage,.strip,section').forEach(el=>observer.observe(el))

// Move the cached field only on pointer input. CSS interpolates between samples.
if(matchMedia('(hover: hover) and (pointer: fine)').matches){
  const stage=document.querySelector('.stage')
  const waves=stage.querySelector('.waves')
  let lastMove=-Infinity
  stage.addEventListener('pointermove',event=>{
    if(event.timeStamp-lastMove<80)return
    lastMove=event.timeStamp
    waves.style.translate=((event.clientX/innerWidth-.5)*5).toFixed(2)+'% 0'
  },{passive:true})
  stage.addEventListener('pointerleave',()=>{waves.style.translate=''})
}

const portfolio = document.querySelector('.portfolio')
const projects = [...portfolio.querySelectorAll('article')]
const count = portfolio.querySelector('.case-count')
const number = n => String(n).padStart(2, '0')
let current = 0

function showProject(step) {
  const previous = projects[current]
  previous.querySelector('details').open = false
  previous.hidden = true
  current = (current + step + projects.length) % projects.length
  const next = projects[current]
  next.hidden = false
  count.firstElementChild.textContent = number(current+1) + ' / ' + number(projects.length)
  count.lastElementChild.textContent = ' ' + next.querySelector('h3').textContent
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const image = next.querySelector('img')
    image.getAnimations().forEach(animation => animation.cancel())
    image.animate([
      {opacity:.45,translate:(step * 4)+'% 0'},
      {opacity:1,translate:'0 0'}
    ],{duration:300,easing:'ease-out'})
  }
}

portfolio.querySelectorAll('[data-step]').forEach(button=>{
  button.addEventListener('click',()=>showProject(Number(button.dataset.step)))
})
portfolio.addEventListener('keydown',event=>{
  if(event.altKey || event.metaKey || event.ctrlKey || event.shiftKey)return
  if(event.key!=='ArrowLeft' && event.key!=='ArrowRight')return
  event.preventDefault()
  const step = event.key==='ArrowLeft' ? -1 : 1
  if(projects[current].contains(document.activeElement)){
    portfolio.querySelector('[data-step="'+step+'"]').focus({preventScroll:true})
  }
  showProject(step)
})

// Load the four local previews only as the visitor approaches the portfolio.
const previews = new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return
  portfolio.querySelectorAll('img').forEach(image=>{image.loading='eager'})
  previews.disconnect()
},{rootMargin:'300px'})
previews.observe(portfolio)
