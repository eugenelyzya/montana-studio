;(()=>{
  const team=document.querySelector('.partners')
  const cards=[...team.querySelectorAll('.partner')]
  const brief=document.querySelector('#brief')
  const selected=document.querySelector('#selected-partner')
  const avatar=selected.querySelector('img')
  const reduced=studioMotion
  const touch=matchMedia('(hover:none), (pointer:coarse)')
  const paths=[
    'M0 400 Q4 360 49 314 C68 281 73 254 104 219 Q84 190 79 166 L71 140 Q61 77 78 50 Q79 45 96 44 L163 31 L195 36 L211 30 L214 25 L222 27 L229 23 L237 27 Q267 24 282 37 L297 27 Q316 26 321 45 Q350 61 352 75 L361 109 Q355 121 342 131 L325 128 L317 122 L324 115 L317 108 L331 96 Q323 83 307 84 L308 126 Q313 122 308 166 L303 167 L298 201 L302 206 L334 208 Q342 212 354 241 Q380 242 400 253 V400Z M104 218 Q133 181 181 163 L173 108 L149 111 Q167 132 169 158 Q132 161 104 218Z',
    'M0 400 L0 318 Q44 288 85 268 L92 257 Q100 253 116 230 L145 225 L148 205 L138 200 L130 188 L136 189 L116 170 L121 170 L106 154 L109 141 L102 121 L110 124 L108 107 L116 111 Q119 77 149 55 Q160 40 183 34 Q195 11 226 15 L241 12 Q266 17 273 43 L294 55 Q326 91 321 146 L317 164 L308 184 L302 185 L291 211 L291 200 L273 224 L278 214 L268 226 L269 211 L259 217 L241 232 Q255 241 282 273 Q305 289 343 308 Q383 328 400 400Z',
    'M0 400 H43 Q57 361 127 319 L156 290 Q129 259 124 226 L118 224 L117 204 L120 202 L120 167 L113 153 L104 135 L98 127 L100 108 Q98 73 117 59 L136 47 L149 42 Q171 23 195 19 Q234 15 252 46 L274 63 Q305 91 299 141 L295 151 L291 170 Q300 180 292 212 Q285 231 269 228 L266 254 Q289 255 298 270 L332 313 L333 321 L400 355 V400Z'
  ]
  // A second crop of the same decoded image puts only the hair in front of the name.
  const ns='http://www.w3.org/2000/svg'
  const masks=document.createElementNS(ns,'svg')
  masks.setAttribute('width','0')
  masks.setAttribute('height','0')
  masks.setAttribute('aria-hidden','true')
  masks.style.position='absolute'
  const defs=document.createElementNS(ns,'defs')
  masks.append(defs)
  team.before(masks)
  function spotlight(card){
    cards.forEach(item=>item.classList.toggle('lit',item===card))
  }
  const singleColumn=matchMedia('(max-width:760px)')
  let mobileFocus
  function observeCovers(){
    mobileFocus?.disconnect()
    spotlight(null)
    if(!touch.matches||!singleColumn.matches)return
    const inset=Math.round(innerHeight*.31)
    mobileFocus=new IntersectionObserver(entries=>{
      if(team.classList.contains('selecting'))return
      for(const entry of entries){
        const card=entry.target.closest('.partner')
        if(entry.isIntersecting)spotlight(card)
        else card.classList.remove('lit')
      }
    },{rootMargin:'-'+inset+'px 0px'})
    cards.forEach(card=>mobileFocus.observe(card.querySelector('.cover')))
  }
  cards.forEach((card,i)=>{
    const clip=document.createElementNS(ns,'clipPath')
    const path=document.createElementNS(ns,'path')
    clip.id='profile-'+i
    clip.setAttribute('clipPathUnits','objectBoundingBox')
    path.setAttribute('transform','scale(.0025)')
    path.setAttribute('d',paths[i])
    clip.append(path)
    defs.append(clip)
    const cover=card.querySelector('.cover')
    const front=document.createElement('div')
    front.className='silhouette'
    front.setAttribute('aria-hidden','true')
    const image=cover.querySelector('img').cloneNode()
    image.alt=''
    image.style.clipPath='url(#'+clip.id+')'
    front.append(image)
    cover.querySelector('h3').after(front)
    card.addEventListener('pointerdown',event=>{
      if(event.pointerType!=='mouse'&&!singleColumn.matches)spotlight(card)
    })
    card.addEventListener('pointerenter',event=>{
      if(event.pointerType==='mouse'&&!team.classList.contains('selecting'))spotlight(card)
    })
    card.addEventListener('pointerleave',event=>{
      if(event.pointerType!=='mouse')return
      card.classList.remove('lit')
      cover.style.removeProperty('--lean')
    })
    cover.addEventListener('pointermove',event=>{
      if(event.pointerType!=='mouse'||reduced.matches||team.classList.contains('selecting'))return
      const box=cover.getBoundingClientRect()
      cover.style.setProperty('--lean',((event.clientX-box.left)/box.width*6-3).toFixed(1)+'deg')
    },{passive:true})
  })
  observeCovers()
  touch.addEventListener('change',observeCovers)
  singleColumn.addEventListener('change',observeCovers)

  // Both endpoints are measured once, before scrolling. No layout reads in the animation.
  let cancelTrip
  team.addEventListener('partner:select',event=>{
    event.preventDefault()
    cancelTrip?.()
    const index=event.detail,card=cards[index]
    const photo=card.querySelector('.portrait img')
    const rect=photo.getBoundingClientRect()
    const button=card.querySelector('.pill').getBoundingClientRect()
    const animate=!reduced.matches&&photo.naturalWidth&&typeof photo.animate==='function'
    brief.dataset.partner=index
    brief.style.setProperty('--partner-color',getComputedStyle(card).getPropertyValue('--aura'))
    avatar.src=photo.currentSrc||photo.src
    selected.querySelector('strong').textContent=card.querySelector('h3').textContent
    selected.hidden=false
    document.body.classList.toggle('to-brief',!!animate)
    brief.dispatchEvent(new CustomEvent('partner:finish',{detail:index}))
    if(location.hash!=='#brief')history.pushState(null,'','#brief')
    brief.focus({preventScroll:true})
    if(!animate){
      brief.scrollIntoView({behavior:'instant'})
      brief.dispatchEvent(new Event('partner:arrive'))
      return
    }
    spotlight(card)
    team.classList.add('selecting')
    selected.classList.add('incoming')
    const from=scrollY
    const padding=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0
    const top=brief.getBoundingClientRect().top+from-padding
    const to=Math.min(top,document.documentElement.scrollHeight-innerHeight)
    const dest=avatar.getBoundingClientRect()
    const endY=dest.top+from-to
    const inView=rect.top+rect.height*.36>0&&rect.top<innerHeight
    card.classList.toggle('departing',inView)
    const startSize=inView?rect.width:Math.min(96,button.width*.28)
    const startX=inView?rect.left:button.right-startSize
    const startY=inView?rect.top:Math.max(8,button.top-startSize)
    const fly=document.createElement('img')
    fly.src=avatar.src
    fly.alt=''
    fly.className='partner-flight'
    fly.style.width=fly.style.height=startSize+'px'
    fly.setAttribute('aria-hidden','true')
    document.body.append(fly)
    const duration=840
    const move=(x,y,w)=>'translate3d('+x+'px,'+y+'px,0) scale('+w/startSize+')'
    const mid=Math.min(startSize,Math.max(dest.width*1.5,82))
    const centerX=startX+startSize/2,centerY=startY+startSize/2
    const imageMotion=fly.animate([
      {offset:0,opacity:0,transform:move(startX,startY,startSize),borderRadius:inView?'0%':'50%'},
      {offset:.13,opacity:1,transform:move(startX-.035*startSize,startY-.035*startSize,startSize*1.07),borderRadius:inView?'18%':'50%',easing:'ease-in-out'},
      {offset:.43,opacity:1,transform:move(centerX-mid/2,Math.max(20,centerY-mid/2),mid),borderRadius:'50%',easing:'cubic-bezier(.24,.06,.2,1)'},
      {offset:.94,opacity:1,transform:move(dest.left,endY,dest.width),borderRadius:'50%'},
      {offset:1,opacity:1,transform:move(dest.left,endY,dest.width),borderRadius:'50%'}
    ],{duration,fill:'both'})
    const interrupt=['wheel','touchstart','pointerdown','keydown','popstate','pagehide']
    const width=innerWidth
    function resized(){
      // Mobile browser chrome can change the viewport height as we scroll.
      if(innerWidth!==width)finish()
    }
    let raf
    function finish(){
      cancelAnimationFrame(raf)
      for(const name of interrupt)window.removeEventListener(name,finish)
      window.removeEventListener('resize',resized)
      reduced.removeEventListener('change',finish)
      imageMotion.cancel()
      fly.remove()
      selected.classList.remove('incoming')
      team.classList.remove('selecting')
      card.classList.remove('departing')
      spotlight(null)
      document.body.classList.remove('to-brief')
      brief.dispatchEvent(new Event('partner:arrive'))
      cancelTrip=null
    }
    cancelTrip=finish
    for(const name of interrupt)window.addEventListener(name,finish,{passive:true})
    window.addEventListener('resize',resized)
    reduced.addEventListener('change',finish)
    function tick(){
      const progress=Math.min(1,(imageMotion.currentTime||0)/duration)
      const t=Math.min(1,Math.max(0,(progress-.08)/.84))
      const ease=t*t*t*(10+t*(-15+6*t))
      window.scrollTo({top:from+(to-from)*ease,behavior:'instant'})
      if(progress<1)raf=requestAnimationFrame(tick)
      else finish()
    }
    raf=requestAnimationFrame(tick)
  })
})()
