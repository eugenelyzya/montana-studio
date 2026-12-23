// One transparent WebGL surface, three small viewports and one static mesh buffer.
;(()=>{
  const grid=document.querySelector('.grid')
  const preload=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return
    preload.disconnect()
    initChrome(grid)
  },{rootMargin:'450px'})
  preload.observe(grid)
})()

// Each model occupies one range of the same vertex buffer. Dimensions are
// in local coordinates, with +Y up and +Z toward the front of each object.
function serviceModels(){
  const data=[], ranges=[]
  const steel=0, glass=1, mint=2, violet=3, pearl=4
  const {PI,cos,sin,hypot}=Math
  let first=0
  function finish(){
    const end=data.length/7
    ranges.push({first,count:end-first})
    first=end
  }
  function quad(a,b,c,d){
    data.push(...a,...b,...c,...a,...c,...d)
  }
  // Rounded boxes use narrow bevel strips and just two triangles per flat area.
  function box(x,y,z,w,h,d,r,material=steel,pitch=0,roll=0){
    const half=[w/2,h/2,d/2]
    r=Math.min(r,...half)
    const turn=([a,b,c])=>{
      const q=b*cos(pitch)-c*sin(pitch)
      return [a*cos(roll)-q*sin(roll),a*sin(roll)+q*cos(roll),b*sin(pitch)+c*cos(pitch)]
    }
    const stops=half.map(h=>[-h,-h+r*.52,-h+r,h-r,h-r*.52,h])
    for(let axis=0;axis<3;axis++)for(const sign of [-1,1]){
      const u=(axis+1)%3,v=(axis+2)%3
      const face=[]
      for(const a of stops[u])for(const b of stops[v]){
        const p=[]
        p[axis]=sign*half[axis];p[u]=a;p[v]=b
        const core=p.map((q,i)=>Math.sign(q)*Math.min(Math.abs(q),half[i]-r))
        const delta=p.map((q,i)=>q-core[i])
        const len=hypot(...delta)
        const normal=delta.map(q=>q/len)
        const [px,py,pz]=turn(core.map((q,i)=>q+r*normal[i]))
        face.push([x+px,y+py,z+pz,...turn(normal),material])
      }
      for(let a=0;a<5;a++)for(let b=0;b<5;b++){
        const k=a*6+b
        quad(face[k],face[k+1],face[k+7],face[k+6])
      }
    }
  }
  // A turned profile makes the chimneys, trim rings, dots and scalloped valance.
  function lathe(x,y,z,profile,material,forward=false){
    const n=24
    function v([level,radius],angle,slope,up){
      const a=cos(angle),b=sin(angle)
      return forward?[x+a*radius,y+b*radius,z+level,a*slope,b*slope,up,material]
        :[x+a*radius,y+level,z+b*radius,a*slope,up,b*slope,material]
    }
    for(let j=1;j<profile.length;j++){
      const l=profile[j-1],h=profile[j],s=h[0]-l[0],u=l[1]-h[1]
      const len=hypot(s,u)
      const vertex=(p,i)=>v(p,i*2*PI/n,s/len,u/len)
      for(let i=0;i<n;i++)quad(vertex(l,i),vertex(l,i+1),vertex(h,i+1),vertex(h,i))
    }
  }
  function disc(x,y,z,r,m){
    lathe(x,y,z,[[-.03,0],[-.03,r],[0,r],[.012,r*.84],[.012,0]],m,true)
  }
  // Convex XY outlines extruded along Z.
  function prism(points,z,depth,m){
    const front=points.map(([x,y])=>[x,y,z,0,0,1,m])
    const back=points.map(([x,y])=>[x,y,z-depth,0,0,-1,m])
    for(let i=1;i<points.length-1;i++){
      data.push(...front[0],...front[i],...front[i+1],...back[0],...back[i],...back[i+1])
    }
    points.forEach(([x,y],i)=>{
      const [a,b]=points[(i+1)%points.length]
      const length=hypot(a-x,b-y)
      const side=[(b-y)/length,(x-a)/length,0,steel]
      quad([x,y,z,...side],[a,b,z,...side],[a,b,z-depth,...side],[x,y,z-depth,...side])
    })
  }

  // Browser window, recessed page, image, action button and raised cursor.
  box(0,0,0,1.55,1.17,.20,.088)
  box(0,-.083,.10,1.435,.88,.042,.021,glass)
  for(let j=0;j<3;j++)disc(-.61+j*.118,.43,.118,.039,[violet,pearl,mint][j])
  box(.23,.43,.114,.83,.075,.044,.021,glass)
  box(-.36,.135,.143,.49,.077,.048,.024,pearl)
  box(-.405,-.016,.139,.40,.043,.036,.016,violet)
  box(-.45,-.106,.139,.31,.043,.036,.016,violet)
  box(-.398,-.307,.15,.42,.126,.069,.034,mint)
  box(.316,-.05,.15,.56,.59,.065,.032,violet)
  disc(.449,.112,.197,.071,pearl)
  prism([[.071,-.275],[.48,-.275],[.267,.061]],.20,.03,glass)
  prism([[.28,-.276],[.57,-.276],[.43,-.061]],.209,.035,mint)
  prism([[.478,-.408],[.698,-.391],[.246,-.096],[.354,-.606]],.357,.095,pearl)
  prism([[.40,-.432],[.585,-.68],[.687,-.605],[.486,-.359]],.355,.095,pearl)
  finish()

  // Factory, double banded stacks and three sawtooth roof bays.
  box(0,-.557,0,1.51,.135,.94,.05)
  box(0,-.24,0,1.39,.565,.816,.047,violet)
  for(const [x,h] of [[-.51,.80],[-.197,.565]]){
    lathe(x,0,-.206,[[0,.132],[h-.078,.093],[h-.069,.119],[h,.119],[h+.017,.104],[h+.017,.065],[h-.062,.065],[h-.062,0]],steel)
    for(const off of [.165,.31]){
      const r=.099+.038*(off-.078)/(h-.078)
      lathe(x,0,-.206,[[h-off-.061,r+.004],[h-off,r]],mint)
    }
  }
  for(let i=0;i<3;i++){
    const x=-.684+i*.456
    prism([[x,.008],[x+.456,.008],[x+.456,.294]],.412,.43,steel)
    prism([[x+.111,.048],[x+.416,.048],[x+.416,.236]],.42,.019,glass)
    box(x+.228,.158,.204,.53,.047,.495,.019,pearl,0,.56)
  }
  for(let i=0;i<5;i++){
    const x=-.533+i*.266
    box(x,-.123,.415,.205,.152,.038,.018,glass)
    box(x,-.12,.437,.154,.092,.02,.01,mint)
  }
  box(-.276,-.371,.42,.585,.272,.061,.027,glass)
  for(let j=0;j<3;j++)box(-.276,-.291-j*.073,.455,.52,.035,.023,.011,steel)
  box(.383,-.373,.42,.321,.267,.057,.026,glass)
  box(.383,-.364,.458,.247,.21,.025,.012,steel)
  for(let i=0;i<3;i++)box(.703,-.23,-.25+i*.25,.035,.319,.143,.017,glass)
  finish()

  // Shop with window, glazed door, stepped plinth and a striped canopy.
  box(0,-.602,0,1.48,.121,.97,.049)
  box(0,-.125,-.057,1.30,.91,.711,.06,violet)
  box(0,.355,-.049,1.43,.277,.785,.053)
  box(0,.385,.354,1.17,.144,.043,.021,glass)
  box(0,.385,.383,.73,.061,.029,.014,mint)
  box(-.237,-.199,.312,.724,.572,.06,.029,steel)
  box(-.237,-.193,.345,.638,.476,.047,.023,glass)
  box(-.237,-.405,.379,.64,.049,.06,.02,mint)
  box(-.334,-.289,.383,.204,.171,.075,.019,violet)
  box(-.115,-.326,.383,.147,.103,.07,.02,mint)
  box(.378,-.225,.311,.402,.696,.075,.037)
  box(.378,-.225,.355,.291,.581,.041,.02,glass)
  box(.286,-.22,.389,.034,.156,.039,.015,pearl)
  box(.38,-.543,.43,.522,.071,.233,.03,steel)
  for(let i=0;i<7;i++){
    const x=(i-3)*.201,m=i%2?pearl:violet
    box(x,.19,.435,.204,.115,.485,.032,m,.444)
    disc(x,.089,.661,.101,m)
  }
  finish()
  return {vertices:new Float32Array(data),ranges}
}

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
    layout(location=0) in vec3 vertex;
    layout(location=1) in vec3 direction;
    layout(location=2) in float finish;
    uniform int shape;
    uniform float time;
    uniform vec2 tilt;
    out vec3 normal,pos;
    flat out float material;
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    vec3 turn(vec3 p){
      float yaw=(shape==0?-.34:.42)+.23*sin(time)+tilt.x*.64;
      p.xz=rot(yaw)*p.xz;
      p.yz=rot((shape==0?.13:.28)+tilt.y*.39+.075*sin(time*.81))*p.yz;
      p.xy=rot((shape==0?.115:0.)+.048*cos(time*.75))*p.xy;
      return p;
    }
    void main(){
      material=finish;
      normal=turn(direction);
      pos=turn(vertex)*(shape==0?1.025:.94);
      pos.y+=.035*sin(time*1.52)+(shape==2?.076:-.019);
      gl_Position=vec4(pos.xy,-pos.z*.44,1.-pos.z*.155);
    }`)
  compile(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    in vec3 normal, pos;
    flat in float material;
    out vec4 frag;
    float light(float d,float size,float fade){return 1.-smoothstep(size,size+fade,abs(d));}
    void main(){
      vec3 n=normalize(normal), eye=normalize(vec3(0.,0.,5.25)-pos);
      vec3 r=reflect(-eye,n);
      float h=r.y+.18*sin(r.x*5.+r.z*2.)+.29*pos.x+.14*pos.y;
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
      float key=clamp(.57+.34*n.y-.19*n.x+.17*pos.y+.09*pos.x,.1,1.);
      float sheen=light(pos.x*.65+pos.y+r.x*.57,.08,.47);
      if(material==0.)c=c*.78+vec3(.23,.21,.33)*key;
      if(material==1.)c=vec3(.038,.022,.088)+vec3(.12,.097,.21)*sheen+.078*c;
      if(material==2.)c=mint*(.49+.5*key)+.26*c;
      if(material==3.)c=vec3(.36,.14,.76)*(.47+.72*key)+.39*c;
      if(material==4.)c=vec3(.78,.8,.99)*(.51+.58*key)+.29*c;
      frag=vec4(c,1.);
    }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const loc=name=>gl.getUniformLocation(program,name)
  const shape=loc('shape'),clock=loc('time'),tilt=loc('tilt')
  const {vertices,ranges}=serviceModels()
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW)
  for(const [index,length,offset] of [[0,3,0],[1,3,12],[2,1,24]]){
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index,length,gl.FLOAT,false,28,offset)
  }
  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(0,0,0,0)
  const views=cards.map((card,i)=>({t:[4.25,2.94,3.42][i],rx:0,ry:0,x:0,y:0,hover:false}))
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0,visible=false,previous=0
  function start(){
    if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(render)
  }
  function measure(){
    const dpr=Math.min(Math.max(devicePixelRatio,1.5),1.8,2300/Math.max(1,canvas.clientWidth))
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
      gl.drawArrays(gl.TRIANGLES,ranges[i].first,ranges[i].count)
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
