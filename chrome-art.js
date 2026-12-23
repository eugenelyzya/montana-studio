// One transparent WebGL surface, three small viewports. No models, environment
// textures, frameworks or network requests are needed for these parametric forms.
;(()=>{
  const grid=document.querySelector('.grid')
  const preload=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return
    preload.disconnect()
    initChrome(grid)
  },{rootMargin:'450px'})
  preload.observe(grid)
})()

function initChrome(grid){
  const cards=[...grid.children]
  const canvas=document.createElement('canvas')
  canvas.className='chrome-stage'
  canvas.setAttribute('aria-hidden','true')
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
  if(!gl)return
  const program=gl.createProgram()
  function compile(kind,source){
    const shader=gl.createShader(kind)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  compile(gl.VERTEX_SHADER,`#version 300 es
    precision highp float;
    uniform int shape;
    uniform float time;
    uniform vec2 tilt;
    out vec3 normal, pos;
    const float PI=3.14159265;
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    vec3 surface(vec2 uv){
      float a=uv.x*2.*PI, b=uv.y*PI;
      if(shape==0){
        vec3 n=vec3(sin(b)*cos(a),sin(b)*sin(a),cos(b));
        float bump=sin(3.9*n.x+time)*cos(3.7*n.y-time*.83)*sin(3.5*n.z+time*.63);
        float radius=.715+.153*bump+.057*sin(5.*n.y+time*.92);
        return n*radius;
      }
      if(shape==1){
        // Eight rounded, independently separating cubies.
        int id=gl_InstanceID;
        vec3 corner=vec3(float(id&1),float((id>>1)&1),float((id>>2)&1))*2.-1.;
        vec3 n=vec3(sin(b)*cos(a),sin(b)*sin(a),cos(b));
        vec3 m=abs(n);
        float den=pow(dot(pow(m,vec3(6.)),vec3(1.)),1./6.);
        return n*.251/den+corner*(.296+.026*sin(time*1.45));
      }
      // Half-twist along a circular centreline with an elliptical cross-section.
      vec2 q=rot(a*.5+time*.38)*vec2(.305*cos(2.*b),.061*sin(2.*b));
      float r=.59+q.x;
      return vec3(r*cos(a),r*sin(a),q.y+.14*sin(2.*a+time*.4));
    }
    vec3 turn(vec3 p){
      float yaw=shape==2?.55*sin(time*.6):time*.38+.56;
      p.xz=rot(yaw+tilt.x)*p.xz;
      p.yz=rot(.47+tilt.y+.23*sin(time*.5))*p.yz;
      p.xy=rot(shape==2?time*.35:.28*sin(.73*time)+.24)*p.xy;
      return p;
    }
    void main(){
      int x=gl_VertexID%97,y=gl_VertexID/97;
      vec2 uv=vec2(float(x)/96.,float(y)/48.);
      vec3 p=surface(uv);
      vec2 h=vec2(.0006,0.);
      vec2 st=vec2(uv.x,clamp(uv.y,.0009,.9991));
      vec3 du=surface(st+h)-surface(st-h);
      vec3 dv=surface(st+h.yx)-surface(st-h.yx);
      normal=turn(normalize(cross(dv,du)));
      pos=turn(p);
      pos.y+=.033*sin(time*1.22);
      gl_Position=vec4(pos.xy,-pos.z*.44,1.-pos.z*.19);
    }`)
  compile(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    in vec3 normal, pos;
    out vec4 frag;
    float light(float d,float size,float fade){return 1.-smoothstep(size,size+fade,abs(d));}
    void main(){
      vec3 n=normalize(normal), eye=normalize(vec3(0.,0.,5.25)-pos);
      vec3 r=reflect(-eye,n);
      float h=r.y+.18*sin(r.x*5.+r.z*2.);
      vec3 mint=vec3(.28,1.,.68), violet=vec3(.60,.27,1.);
      vec3 c=mix(vec3(.025,.017,.064),vec3(.25,.19,.37),.5+.5*h);
      c+=mix(violet,mint,smoothstep(-.68,.68,r.x))*.92*light(h+.25,.045,.29);
      c+=mix(vec3(.51,.39,.9),vec3(.68,.98,.9),r.x*.5+.5)*light(h-.62,.065,.33);
      c+=vec3(.95,.94,1.)*light(h-.5,.016,.055);
      c+=vec3(.85,.98,1.)*light(h+.12,.012,.048);
      c+=violet*.82*light(h+.83,.07,.19);
      c+=mint*.74*light(r.x+.86,.035,.11);
      c+=vec3(.85,.78,1.)*light(r.x-.76,.024,.12)*smoothstep(-.9,.2,r.z);
      c+=pow(1.-abs(dot(n,eye)),3.)*vec3(.55,.59,.83);
      frag=vec4(c,1.);
    }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const loc=name=>gl.getUniformLocation(program,name)
  const shape=loc('shape'),clock=loc('time'),tilt=loc('tilt')
  const triangles=[]
  for(let y=0;y<48;y++)for(let x=0;x<96;x++){
    const v=y*97+x
    triangles.push(v,v+1,v+97,v+1,v+98,v+97)
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(triangles),gl.STATIC_DRAW)
  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(0,0,0,0)
  const views=cards.map((card,i)=>({t:[2.3,1.02,.49][i],rx:0,ry:0,x:0,y:0,hover:false}))
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0,visible=false,previous=0
  function start(){
    if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(render)
  }
  function measure(){
    const dpr=Math.min(devicePixelRatio,1.6,2300/Math.max(1,canvas.clientWidth))
    canvas.width=Math.round(canvas.clientWidth*dpr)
    canvas.height=Math.round(canvas.clientHeight*dpr)
    const stacked=matchMedia('(max-width:960px)').matches
    cards.forEach((card,i)=>{
      const size=stacked?Math.min(canvas.clientWidth,120):Math.min(canvas.clientHeight*.95,card.clientWidth*.59)
      const x=stacked?canvas.clientWidth/2:card.offsetLeft+card.offsetWidth*.685
      const y=stacked?card.offsetTop+65:canvas.clientHeight*.49
      views[i].rect=[x-size/2,canvas.clientHeight-y-size/2,size,size].map(v=>Math.round(v*dpr))
    })
    start()
  }
  function render(now){
    frame=0
    if(!visible||document.hidden)return
    if(!reduce.matches&&now-previous<32){start();return}
    const dt=Math.min(.06,(now-previous)/1000)
    previous=now
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    views.forEach((view,i)=>{
      if(!reduce.matches){
        view.t+=dt*(view.hover?1.75:.62)
        view.rx+=(view.x-view.rx)*dt*6
        view.ry+=(view.y-view.ry)*dt*6
      }
      gl.viewport(...view.rect)
      gl.uniform1i(shape,i)
      gl.uniform1f(clock,view.t)
      gl.uniform2f(tilt,view.rx,view.ry)
      gl.drawElementsInstanced(gl.TRIANGLES,triangles.length,gl.UNSIGNED_SHORT,0,i===1?8:1)
    })
    if(!grid.classList.contains('rendered'))grid.classList.add('rendered')
    if(!reduce.matches)start()
  }
  cards.forEach((card,i)=>{
    const v=views[i]
    card.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||reduce.matches)return
      const bounds=card.getBoundingClientRect()
      v.x=(e.clientX-bounds.left)/bounds.width-.5
      v.y=(e.clientY-bounds.top)/bounds.height-.5
      v.hover=true
    })
    card.addEventListener('pointerleave',()=>{v.x=v.y=0;v.hover=false})
  })
  grid.append(canvas)
  measure()
  new ResizeObserver(measure).observe(grid)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(canvas)
  reduce.addEventListener('change',start)
  document.addEventListener('visibilitychange',start)
  canvas.addEventListener('webglcontextlost',()=>{visible=false;canvas.hidden=true;grid.classList.remove('rendered')})
}
