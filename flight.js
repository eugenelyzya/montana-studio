// A folded paper mesh in local coordinates. Project only its vertices; the
// metallic reflections and orbiting drops share one small transparent canvas.
;(()=>{
  const brief=document.querySelector('#brief')
  const canvas=brief.querySelector('canvas')
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const send=brief.querySelector('#send')
  const input=brief.querySelector('textarea')
  const reduced=studioMotion
  const {sin,cos,PI}=Math, tau=PI*2
  const clamp=n=>Math.max(0,Math.min(1,n))
  const smooth=n=>clamp(n)**2*(3-2*clamp(n))
  const mix=(a,b,t)=>a+(b-a)*t
  const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
  const nose=[1.16,0,0]
  const folds=[[-.87,-.04,-.88],[-.68,0,-.085],[-.68,.46,0],[-.68,0,.085],[-.87,-.04,.88]]
  const metals=[
    ['#23134d','#8553da','#ddd2ff','#754ae1','#26154d','#80f7ca','#edfff7','#45ceab'],
    ['#0f0d2a','#42236c','#7642c4','#e1baff','#6b46b2','#1a1336','#b276fc','#eeecff'],
    ['#0b1528','#0b684f','#97ffdb','#55d9ae','#112836','#2f1555','#7549ba','#ebefff'],
    ['#0f132a','#23614f','#79efbb','#e3fff5','#9e95fa','#472285','#a061f4','#e3caff']
  ]
  // Keep the specular highlights silver, shift the reflected studio lights.
  const finishes=[
    ['#052b26','#108366','#d0fff3','#43efa9','#093e39','#1fab80','#ebfff8','#68fdd0'],
    ['#1c0b3b','#7533ba','#ebcdff','#9b45ef','#390c75','#bb75ff','#fff4ff','#8a4cff'],
    ['#071a36','#2679b4','#d2ffff','#73e3ff','#163351','#7f91cd','#f1ffff','#59cdf8']
  ]
  let finish,travelling=false
  brief.addEventListener('partner:finish',e=>{
    finish=finishes[e.detail]
    travelling=document.body.classList.contains('to-brief')
    pulse=t
    // Hold one frame on the way down, then resume the assembly at the form.
    if(travelling)paint()
    else start()
  })
  brief.addEventListener('partner:arrive',()=>{
    travelling=false
    start()
  })
  const drops=Array.from({length:43},(_,i)=>{
    const target=lerp(lerp(folds[i%4],folds[i%4+1],(i*.618)%1),nose,(i*.377)%1)
    return {angle:i*2.39996,r:.86+(i%6)*.09,delay:(i%7)*.044,target}
  })
  let active=false,frame=0,last=0,t=0,launch=-10,success=-10,pulse=-10
  let aimX=0,aimY=0,x=0,y=0,hover=false,ready=0,W,H
  function resize(){
    const scale=Math.min(2,devicePixelRatio,1152/canvas.clientWidth)
    canvas.width=Math.round(canvas.clientWidth*scale)
    canvas.height=Math.round(canvas.clientHeight*scale)
    const unit=Math.min(canvas.width/3.36,canvas.height/2.62)
    W=canvas.width/unit; H=canvas.height/unit
    ctx.setTransform(unit,0,0,unit,canvas.width/2,canvas.height/2)
    ctx.lineJoin='round'
    ctx.lineCap='round'
    start()
  }
  function path(pts,close=true){
    ctx.beginPath()
    for(const p of pts)ctx.lineTo(p[0],p[1])
    if(close)ctx.closePath()
  }
  const sprite=document.createElement('canvas')
  sprite.width=sprite.height=64
  const metal=sprite.getContext('2d')
  if(metal){
    const shine=metal.createRadialGradient(21,18,0,32,32,32)
    ;['#fff','#bcffe2','#575195','#261339','#9861ff','#cefff1'].forEach((c,i)=>shine.addColorStop([0,.16,.42,.62,.86,1][i],c))
    metal.fillStyle=shine
    metal.beginPath()
    metal.arc(32,32,32,0,tau)
    metal.fill()
  }
  function bead(a,b,r,alpha=1){
    if(!metal||r<.002||alpha<=0)return
    ctx.globalAlpha=alpha
    ctx.drawImage(sprite,a-r,b-r,2*r,2*r)
    ctx.globalAlpha=1
  }
  function orbit(k){
    const slant=-.23+.12*sin(t*.28+k*.6)
    const rx=1.23+k*.08,ry=.53+.082*k
    ctx.beginPath()
    ctx.ellipse(0,0,rx,ry,slant,0,tau)
    ctx.strokeStyle=k%2?'#be8bf833':'#96ffda30'
    ctx.lineWidth=.0046
    ctx.stroke()
    const angle=tau*(t*3+33*k)/112
    const u=rx*cos(angle),v=ry*sin(angle)
    bead(u*cos(slant)-v*sin(slant),u*sin(slant)+v*cos(slant),k%2?.032:.046)
  }
  function trail(u){
    if(u<=0||u>1.25)return
    ctx.save()
    ctx.globalAlpha=smooth(u*5)*(1-smooth((u-.53)/.72))
    for(let i=-1;i<=1;i++){
      const a=-.78+u*1.55,b=-.61+u*u*7
      const beam=ctx.createLinearGradient(a,0,b,0)
      beam.addColorStop(0,'#9f4bff00')
      beam.addColorStop(.35,'#b67cff')
      beam.addColorStop(.75,finish?.[3]||'#68ffc4')
      beam.addColorStop(1,'#ffffff')
      ctx.beginPath()
      ctx.moveTo(a,.28-a*.45+i*.12)
      ctx.quadraticCurveTo((a+b)*.5,.28-(a+b)*.225+i*.08,b,.28-b*.48)
      ctx.strokeStyle=beam
      ctx.lineWidth=i===0?.032:.009
      ctx.stroke()
    }
    ctx.restore()
  }
  function paint(){
    ctx.clearRect(-W/2-1,-H/2-1,W+2,H+2)
    const age=t-launch,check=t-success
    const passed=check>=0&&check<2.65
    const intro=reduced.matches?1:smooth((t-.46)/.76)
    const fly=age<1.35?Math.max(0,age-.15)**2*7:0
    const returning=smooth((age-1.35)/.72)
    const present=passed?0:age<1.35?1-smooth((age-.55)/.18):returning
    const amount=intro*present*(check<0?1:smooth((check-2.65)/.6))
    const bank=.57+.115*sin(t*.96)+y*.32
    const yaw=.45+.105*cos(t*.74)+x*.35
    const pitch=-.46+.04*sin(t*.72)+y*.2-ready*.085
    const retreat=ready*.12+(age<.15?.16*smooth(age/.15):.16*(1-smooth((age-.15)/.23)))
    const dx=fly-retreat-(age>=1.35?(1-returning)*.64:0)
    const dy=-.08+.042*sin(t*1.55)-fly*.52+retreat*.42
    function project([a,b,c]){
      const h=a*cos(yaw)+c*sin(yaw),z=c*cos(yaw)-a*sin(yaw)
      const v=b*cos(bank)+z*sin(bank),d=z*cos(bank)-b*sin(bank)
      const scale=1/(1-d*.115)
      return [(h*cos(pitch)-v*sin(pitch))*scale+dx,(h*sin(pitch)+v*cos(pitch))*scale+dy,d]
    }
    // Ambient light and soft contact reflection.
    const ground=ctx.createRadialGradient(0,0,0,0,0,1)
    ground.addColorStop(0,finish?finish[3]+'66':'#80ffce66')
    ground.addColorStop(.38,'#8359e754')
    ground.addColorStop(1,'#4f28dc00')
    ctx.save()
    ctx.translate(0,.87)
    ctx.scale(1.1,.13)
    ctx.fillStyle=ground
    ctx.globalAlpha=.4+.55*amount
    ctx.fillRect(-1,-1,2,2)
    ctx.restore()
    for(let k=0;k<4;k++)orbit(k)
    trail(age)
    const tip=project(nose),edge=folds.map(project)
    if(amount>.001){
      ctx.save()
      ctx.globalAlpha=amount
      const start=lerp([0,0,0],tip,amount)
      for(let i=0;i<4;i++){
        const a=lerp([0,0,0],edge[i],amount),b=lerp([0,0,0],edge[i+1],amount)
        const offset=.14*sin(t*.85+i*.9)+x*.34+y*.19
        const gradient=ctx.createLinearGradient(a[0]-.12+offset,a[1]-.16,b[0]+.35+offset,b[1]+.1)
        const palette=finish||metals[i]
        palette.forEach((c,k)=>gradient.addColorStop([0,.17,.32,.39,.54,.79,.88,1][k],finish&&i%2?palette[7-k]:c))
        path([a,start,b])
        ctx.fillStyle=gradient
        ctx.fill()
        ctx.strokeStyle=finish?.[2]||(i%2?'#bcffed':'#e7d7ff')
        ctx.lineWidth=.0095
        ctx.stroke()
        ctx.save()
        ctx.clip()
        const band=(t-pulse)*3.35-1.2
        if(band<1.6){
          const light=ctx.createLinearGradient(band-.35,0,band+.35,.13)
          light.addColorStop(0,'#6cffc300')
          light.addColorStop(.5,'#a3ffdabb')
          light.addColorStop(1,'#6cffc300')
          ctx.fillStyle=light
          ctx.fillRect(-2,-2,4,4)
        }
        ctx.restore()
      }
      ctx.restore()
    }
    for(let i=0;i<7;i++){
      const a=i*2.4+t*.21
      bead(cos(a)*(1.12+.12*sin(i)),.76*sin(a)-.18*cos(a),.025+.016*(i%4))
    }
    if((t<1.25&&!reduced.matches)||passed){
      drops.forEach(({angle,r,delay,target},i)=>{
        const k=passed?smooth((check-delay)/.55):smooth((t-delay)/.8)
        const dest=passed?(i<15?lerp([-.45,0],[-.12,.3],i/15):lerp([-.12,.3],[.51,-.4],(i-15)/27)):project(target)
        const p=lerp([r*cos(angle+t*.64),r*.82*sin(angle+t*.64)],dest,k)
        bead(...p,.033+(i%4)*.01,passed?1-smooth((check-1.95)/.7):1-smooth((t-.84)/.4))
      })
    }
    if(passed){
      ctx.globalAlpha=smooth((check-.47)/.44)*(1-smooth((check-1.95)/.7))
      path([[-.45,0],[-.12,.3],[.51,-.4]],false)
      ctx.strokeStyle='#67ffad'
      ctx.lineWidth=.12
      ctx.stroke()
      ctx.globalAlpha=1
    }
  }
  function start(){
    if(active&&!travelling&&!document.hidden&&!frame)frame=requestAnimationFrame(render)
  }
  function render(now){
    frame=0
    if(!active||travelling||document.hidden)return
    if(!reduced.matches&&now-last<32){start();return}
    const dt=Math.min((now-last)/1000,.065)
    last=now
    t+=dt
    x+=(aimX-x)*dt*6
    y+=(aimY-y)*dt*6
    ready+=((hover?1:0)-ready)*dt*7
    paint()
    if(!reduced.matches)start()
  }
  brief.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduced.matches||travelling)return
    const box=brief.getBoundingClientRect()
    aimX=(e.clientX-box.left)/box.width-.5
    aimY=(e.clientY-box.top)/box.height-.5
    const btn=send.getBoundingClientRect()
    const a=e.clientX-btn.left-btn.width/2,b=e.clientY-btn.top-btn.height/2
    send.style.translate=Math.abs(a)<btn.width*.78&&Math.abs(b)<57?a*.08+'px '+b*.15+'px':''
  },{passive:true})
  brief.onpointerleave=()=>{aimX=aimY=0;send.style.translate=''}
  send.onpointerenter=()=>{hover=true}
  send.onpointerleave=()=>{hover=false}
  input.addEventListener('input',()=>{
    brief.classList.toggle('charged',!!input.value.trim())
    if(!reduced.matches&&t-pulse>.76)pulse=t
  })
  input.addEventListener('flight',event=>{
    if(reduced.matches)return
    if(event.detail==='handoff')success=Math.max(t,launch+.8)
    else if(event.detail==='launch'){launch=t;success=-10}
    else launch=-10
  })
  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;start()}).observe(canvas)
  document.addEventListener('visibilitychange',start)
  reduced.addEventListener('change',()=>{launch=success=pulse=-10;send.style.translate='';start()})
  resize()
})()
