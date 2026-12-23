// Outline paths in a common 400 x 400 viewBox, matching the original portraits.
// The untouched photo stays underneath until its first composite is ready.
;(()=>{
  const cards=[...document.querySelectorAll('.partner')]
  const team=document.querySelector('.partners')
  const brief=document.querySelector('#brief')
  const selected=document.querySelector('#selected-partner')
  const reduced=studioMotion
  let settleTimer,selectedCard
  function settle(){
    clearTimeout(settleTimer)
    document.removeEventListener('scroll',onScroll)
    document.removeEventListener('scrollend',settle)
    document.body.classList.remove('to-brief')
    selectedCard?.classList.remove('picking')
    team.querySelectorAll('figure:not(.live)').forEach(fig=>prepare.observe(fig))
    brief.dispatchEvent(new Event('partner:arrive'))
  }
  function onScroll(){
    clearTimeout(settleTimer)
    settleTimer=setTimeout(settle,150)
  }
  team.addEventListener('partner:select',event=>{
    event.preventDefault()
    clearTimeout(settleTimer)
    selectedCard?.classList.remove('picking')
    const index=event.detail, card=cards[index]
    const color=getComputedStyle(card).getPropertyValue('--aura')
    selectedCard=card
    if(!reduced.matches){
      // Avoid building offscreen portraits or animating entire cards during the scroll.
      prepare.disconnect()
      document.body.classList.add('to-brief')
      card.classList.add('picking')
      document.addEventListener('scroll',onScroll,{passive:true})
      document.addEventListener('scrollend',settle)
      settleTimer=setTimeout(settle,1600)
    }
    brief.dataset.partner=index
    brief.style.setProperty('--partner-color',color)
    selected.querySelector('img').src=card.querySelector('img').src
    selected.querySelector('strong').textContent=card.querySelector('h3').textContent
    selected.hidden=false
    brief.dispatchEvent(new CustomEvent('partner:finish',{detail:index}))
    if(location.hash!=='#brief')history.pushState(null,'','#brief')
    brief.focus({preventScroll:true})
    brief.scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
    if(reduced.matches)settle()
  })

  const paths=[
    'M0 400 Q4 360 49 314 C68 281 73 254 104 219 Q84 190 79 166 L71 140 Q61 77 78 50 Q79 45 96 44 L163 31 L195 36 L211 30 L214 25 L222 27 L229 23 L237 27 Q267 24 282 37 L297 27 Q316 26 321 45 Q350 61 352 75 L361 109 Q355 121 342 131 L325 128 L317 122 L324 115 L317 108 L331 96 Q323 83 307 84 L308 126 Q313 122 308 166 L303 167 L298 201 L302 206 L334 208 Q342 212 354 241 Q380 242 400 253 V400Z M104 218 Q133 181 181 163 L173 108 L149 111 Q167 132 169 158 Q132 161 104 218Z',
    'M0 400 L0 318 Q44 288 85 268 L92 257 Q100 253 116 230 L145 225 L148 205 L138 200 L130 188 L136 189 L116 170 L121 170 L106 154 L109 141 L102 121 L110 124 L108 107 L116 111 Q119 77 149 55 Q160 40 183 34 Q195 11 226 15 L241 12 Q266 17 273 43 L294 55 Q326 91 321 146 L317 164 L308 184 L302 185 L291 211 L291 200 L273 224 L278 214 L268 226 L269 211 L259 217 L241 232 Q255 241 282 273 Q305 289 343 308 Q383 328 400 400Z',
    'M0 400 H43 Q57 361 127 319 L156 290 Q129 259 124 226 L118 224 L117 204 L120 202 L120 167 L113 153 L104 135 L98 127 L100 108 Q98 73 117 59 L136 47 L149 42 Q171 23 195 19 Q234 15 252 46 L274 63 Q305 91 299 141 L295 151 L291 170 Q300 180 292 212 Q285 231 269 228 L266 254 Q289 255 298 270 L332 313 L333 321 L400 355 V400Z'
  ].map(d=>new Path2D(d))
  const {sin,cos,PI}=Math, tau=PI*2
  const colors=['#65f8af','#cd85ff','#7aedff']
  const mix=(a,b,u)=>a+(b-a)*u
  function orb(ctx,x,y,r,color){
    const g=ctx.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,'#fff')
    g.addColorStop(.15,color)
    g.addColorStop(1,color+'00')
    ctx.fillStyle=g
    ctx.fillRect(x-r,y-r,r*2,r*2)
  }
  function line(c,a,b,stroke,width){
    c.beginPath();c.moveTo(...a);c.lineTo(...b)
    c.strokeStyle=stroke;c.lineWidth=width;c.stroke()
  }
  function cube(c,cx,cy,size,t){
    const points=[]
    for(let i=0;i<8;i++){
      const a=i&1?1:-1,b=i&2?1:-1,d=i&4?1:-1
      const u=a*cos(t)-d*sin(t),z=a*sin(t)+d*cos(t)
      const k=size/(1+.085*z)
      points.push([cx+u*k,cy+(b*.86+z*.5)*k])
    }
    for(const ids of [[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]]){
      const [a,b,d]=ids.map(i=>points[i])
      if((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])<0)continue
      c.beginPath()
      for(const i of ids)c.lineTo(...points[i])
      c.closePath()
      const g=c.createLinearGradient(...a,...d)
      g.addColorStop(0,'#d9fffcbf');g.addColorStop(.37,'#12ff9e33');g.addColorStop(1,'#32ffa4aa')
      c.fillStyle=g;c.fill()
    }
    for(let i=0;i<8;i++)for(const j of [1,2,4]){
      if(!(i&j))line(c,points[i],points[i+j],'#a6ffe7',1.05)
    }
    orb(c,...points[1],size*.55,colors[0])
  }
  const nodes=[[18,166],[69,81],[152,38],[242,43],[341,76],[383,165],[351,255],[305,320],[53,288],[18,218]]
  function systems(c,t,power){
    const pts=nodes.map(([x,y],i)=>{
      const scatter=1-.5*power
      return [x+scatter*13*sin(t+i*3),y+scatter*17*cos(t+i*2)]
    })
    pts.forEach((a,i)=>{
      const b=pts[(i+1)%pts.length]
      line(c,a,b,'#77ffd7a0',.95)
      line(c,a,pts[(i+2)%pts.length],'#59e6c350',.75)
      const p=(t*.5+i*.34)%1
      orb(c,mix(a[0],b[0],p),mix(a[1],b[1],p),6+power*2,colors[0])
      cube(c,...a,[9,18,7,12,16][i%5],t+i)
    })
  }
  function singularity(c,t,power){
    c.save()
    c.translate(194+12*sin(t*.33),123+4*cos(t))
    c.rotate(-.31+.06*sin(t*.5))
    const halo=c.createRadialGradient(0,0,66,0,0,214)
    ;['#06020a','#11061c','#fff3ff','#c580ff','#7738ff99','#6623a600'].forEach((color,i)=>halo.addColorStop([0,.235,.264,.29,.46,1][i],color))
    c.fillStyle=halo;c.fillRect(-220,-220,440,440)
    c.globalCompositeOperation='lighter'
    for(let i=0;i<42;i++){
      const r=108+i*3.95,a=t*(.5+i%6*.19)+i*2.4
      c.beginPath()
      c.ellipse(0,0,r,r*.135+6*sin(i*.33),0,a,a+1.6+i%4)
      c.lineWidth=i%4===0?2:.8
      c.strokeStyle=i%5===0?'#faafff9f':'#9e41ff59'
      c.stroke()
    }
    // Secondary light arc above the accretion disk.
    for(let j=0;j<8;j++){
      c.beginPath()
      c.ellipse(0,0,105+j*1.6,97+j*1.6,0,PI+.025,2*PI-.025)
      c.lineWidth=1.1
      c.strokeStyle=j===0?'#f5d3ff':'#bb66ff50'
      c.stroke()
    }
    for(let i=0;i<68;i++){
      const a=t*1.26+i*2.4,r=100+((i*41-t*42)%172+172)%172
      const x=r*cos(a),y=r*sin(a)*.46
      orb(c,x,y,2+(i%5)*.65+power,colors[1])
    }
    c.restore()
  }
  function mechanism(c,t,power,front){
    for(let j=0;j<3;j++){
      const angle=(j-1)*.77+.18*sin(t*.55+j)/(1+power)
      const r=181+j*13
      const point=a=>{
        const u=r*cos(a),v=(j===1?142+7*sin(t*.54):75+18*sin(t*.36+j))*sin(a)
        return [200+u*cos(angle)-v*sin(angle),193+u*sin(angle)+v*cos(angle)]
      }
      const grad=c.createLinearGradient(27,60,351,321)
      ;['#7c68db','#cffaff','#4269b9','#ebffff','#6c39a8','#50edff'].forEach((col,i)=>grad.addColorStop(i/5,col))
      const start=front?.28:0,end=front?2.88:tau
      c.beginPath()
      for(let i=0;i<=90;i++){
        const [x,y]=point(mix(start,end,i/90))
        if(front&&(y<272||j!==1)){c.moveTo(x,y);continue}
        c.lineTo(x,y)
      }
      c.strokeStyle=grad;c.lineWidth=2.4;c.stroke()
      for(let k=0;k<16;k++){
        const a=k*tau/16+t*(.4+j*.13)
        const [x,y]=point(a)
        if(front&&(y<276||j!==1))continue
        if(k%4===0)orb(c,x,y,10+power*3,colors[2])
        else line(c,[x-1,y-2],[x+1,y+2],'#d3faff',1.4)
      }
    }
  }
  // Rasterize the detailed artwork once. Only transform and opacity animate.
  function compose(fig,img,i){
    const layers=[]
    const size=Math.min(680,Math.max(448,Math.ceil(fig.clientWidth*Math.min(devicePixelRatio,1.7))))
    function layer(name){
      const canvas=document.createElement('canvas')
      canvas.className=name
      canvas.setAttribute('aria-hidden','true')
      // Bleed around the edges prevents a clipped corner as the orbits turn.
      const bleed=name==='portrait'?0:.1
      canvas.width=canvas.height=Math.ceil(size*(1+2*bleed))
      if(bleed)canvas.style.cssText='inset:-10%;width:120%;height:120%'
      const ctx=canvas.getContext('2d')
      if(!ctx)return
      ctx.translate(size*bleed,size*bleed)
      ctx.scale(size/400,size/400)
      layers.push(canvas)
      return ctx
    }
    const t=i+1
    const back=layer('aura'),c=layer('portrait'),front=layer('sparks')
    if(!back||!c||!front)return
    for(let k=1;k<86;k++){
      back.fillStyle=colors[i]
      back.globalAlpha=.55+.4*sin(k+t)
      back.fillRect(200+196*sin(k*5.77+t*.035),(k*63.6+t*4)%400,k%3===0?2:1,1.5)
    }
    back.globalAlpha=1
    if(i===0)systems(back,t,0)
    if(i===1)singularity(back,t,0)
    if(i===2)mechanism(back,t,0,false)
    const part=document.createElement('canvas')
    part.width=part.height=800
    const pixels=part.getContext('2d')
    pixels.scale(2,2)
    pixels.save()
    pixels.clip(paths[i],'evenodd')
    pixels.drawImage(img,0,0,400,400)
    pixels.restore()
    pixels.globalCompositeOperation='source-atop'
    pixels.lineWidth=2.6
    pixels.strokeStyle=colors[i]+'9e'
    pixels.beginPath()
    pixels.rect(2,0,396,398)
    pixels.clip()
    pixels.stroke(paths[i])
    const width=400*[.918,.83,.93][i]
    const px=(400-width)/2,py=403-width
    c.drawImage(part,px,py,width,width)
    // Continue the outside shoulder fabric to the frame under lateral motion.
    const right=px+width
    if(i===1&&px>0){
      c.save()
      c.translate(px,py+width*.79)
      c.transform(-1,.65,0,1,0,0)
      c.drawImage(part,1,634,65,166,0,0,px+1,width*.21+px*.65)
      c.restore()
    }
    if(i!==1&&right<400){
      c.save()
      c.translate(right-.5,py)
      c.transform(1,.4,0,1,0,0)
      const row=i===0?498:700
      c.drawImage(part,798,row,2,800-row,0,width*row/800,402-right,width*(1-row/800))
      c.restore()
    }
    if(i===2)mechanism(front,t,0,true)
    if(i===0){
      cube(front,49,309,15,.68)
      cube(front,344,347,11,-1)
      line(front,[49,309],[-22,222],'#77ffbaaf',1)
      line(front,[344,347],[420,295],'#77ffbaaf',1)
    }
    for(let k=0;k<16;k++){
      const angle=k*2.4+t*.21
      orb(front,200+179*cos(angle),202+174*sin(angle),2+k%4,colors[i])
    }
    fig.append(...layers)
    fig.classList.add('live')
  }

  const prepare=new IntersectionObserver(entries=>{
    for(const {target:fig,isIntersecting} of entries){
      if(!isIntersecting)continue
      prepare.unobserve(fig)
      const img=fig.querySelector('img')
      img.loading='eager'
      img.decode().then(()=>{
        if(!fig.classList.contains('live')&&!document.body.classList.contains('to-brief')){
          compose(fig,img,cards.indexOf(fig.parentElement))
        }
      })
        .catch(()=>{ /* Keep the original photo when decoding is unavailable. */ })
    }
  },{rootMargin:'420px 0px'})
  const visibility=new IntersectionObserver(entries=>{
    for(const entry of entries)entry.target.classList.toggle('resting',!entry.isIntersecting)
  })
  cards.forEach(card=>{
    const fig=card.querySelector('figure')
    prepare.observe(fig)
    visibility.observe(fig)
    let frame=0,x=0,y=0,bounds
    card.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||reduced.matches||document.body.classList.contains('to-brief'))return
      x=e.pageX
      y=e.pageY
      if(frame)return
      frame=requestAnimationFrame(()=>{
        frame=0
        if(!bounds){
          const box=card.getBoundingClientRect()
          bounds={x:box.left+scrollX,y:box.top+scrollY,w:box.width,h:box.height}
        }
        const dx=(x-bounds.x)/bounds.w-.5,dy=(y-bounds.y)/bounds.h-.5
        card.classList.add('tracking')
        fig.style.setProperty('--rx',(-dy*7).toFixed(2)+'deg')
        fig.style.setProperty('--ry',(dx*9).toFixed(2)+'deg')
        card.style.setProperty('--glint',(-dx*36).toFixed(1)+'%')
        const portrait=fig.querySelector('.portrait')
        if(portrait)portrait.style.transform='translate3d('+dx*9+'px,'+dy*5+'px,0) scale(1.035)'
      })
    },{passive:true})
    function reset(){
      cancelAnimationFrame(frame)
      frame=0
      card.classList.remove('tracking')
      bounds=null
      card.style.removeProperty('--glint')
      fig.style.removeProperty('--rx')
      fig.style.removeProperty('--ry')
      fig.querySelector('.portrait')?.style.removeProperty('transform')
    }
    card.addEventListener('pointerleave',reset)
    card.addEventListener('pointercancel',reset)
    window.addEventListener('resize',reset)
    reduced.addEventListener('change',reset)
  })
})()
