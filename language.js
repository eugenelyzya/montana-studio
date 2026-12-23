// Bind once, before motion.js moves the portfolio images into its carousel.
const studioLanguage=(()=>{
  const one=selector=>document.querySelector(selector)
  const all=selector=>[...document.querySelectorAll(selector)]
  const picker=one('.language'),toggle=one('#language-toggle'),list=one('#language-list')
  const options=all('#language-list button')
  const codes=options.map(option=>option.dataset.lang)
  const apply=[]
  let current
  function bind(node,get,property='textContent'){
    const original=node[property]
    apply.push(locale=>{node[property]=locale===translations.ru?original:get(locale)})
  }
  function attribute(node,name,get){
    const original=node.getAttribute(name)
    apply.push(locale=>node.setAttribute(name,locale===translations.ru?original:get(locale)))
  }
  function heading(selector,key){
    const h=one(selector),mark=h.querySelector('em'),original=h.firstChild.textContent
    apply.push(locale=>h.replaceChildren(locale[key]??original,mark))
  }
  // A list of short titles, each with one paragraph.
  function pairs(selector,title,get){
    all(selector).forEach((el,i)=>{
      bind(el.querySelector(title),l=>get(l)[i][0])
      bind(el.querySelector('p'),l=>get(l)[i][1])
    })
  }

  bind(one('title'),l=>l.title)
  all('header nav a').forEach((el,i)=>bind(el,l=>l.nav[i]))
  bind(one('header .pill'),l=>l.discuss)
  bind(one('.explorer img'),l=>l.explorer,'alt')
  bind(one('.speech strong'),l=>l.hello)
  bind(one('.speech span'),l=>l.speech)
  all('.tagline small,.tagline span').forEach((el,i)=>bind(el,l=>l.tagline[i]))
  const strip=one('.track div')
  const terms=[...strip.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE&&node.textContent.trim())
  terms.forEach((node,i)=>bind(node,l=>l.strip[i]))
  attribute(one('.badge'),'aria-label',l=>l.work)
  bind(one('.badge textPath'),l=>(l.work.toUpperCase()+'　✳　').repeat(2))
  attribute(one('#works'),'aria-label',l=>l.work)
  attribute(one('#works'),'aria-roledescription',l=>l.carousel)
  attribute(one('[data-step="-1"]'),'aria-label',l=>l.previous)
  attribute(one('[data-step="1"]'),'aria-label',l=>l.next)
  heading('#works h2','work')
  all('.portfolio article').forEach((el,i)=>{
    bind(el.querySelector('small'),l=>l.projects[i][0])
    bind(el.querySelector('img'),l=>l.projects[i][1],'alt')
    bind(el.querySelector('.pill'),l=>l.visit)
    bind(el.querySelector('.case-open'),l=>l.visit)
    bind(el.querySelector('summary'),l=>l.details)
    el.querySelectorAll('p').forEach((p,j)=>bind(p,l=>l.projects[i][j+2]))
  })
  heading('#services h2','services')
  bind(one('#services .lead'),l=>l.servicesLead)
  all('#services .grid > div,#services .wide').forEach((el,i)=>{
    bind(el.querySelector('h3'),l=>l.offers[i][0])
    bind(el.querySelector('p'),l=>l.offers[i][1])
    bind(el.querySelector('.pill').firstChild,l=>l.offers[i][2]+' ')
  })
  bind(one('.extras-title'),l=>l.extrasTitle)
  pairs('.extras li','strong',l=>l.extras)
  heading('#partner-heading','team')
  bind(one('#partners .lead'),l=>l.teamLead)
  all('.partner').forEach((el,i)=>{
    bind(el.querySelector('h3 text'),l=>l.people[i].name)
    bind(el.querySelector('img'),l=>l.people[i].name,'alt')
    for(const key of ['role','slogan','story','expertise']){
      bind(el.querySelector('.'+key),l=>l.people[i][key])
    }
    bind(el.querySelector('.pill').firstChild,l=>l.people[i].action+' ')
  })
  heading('#about h2','process')
  bind(one('#about > p'),l=>l.about)
  pairs('.steps li','h3',l=>l.steps)
  heading('#questions h2','questions')
  pairs('#questions details','summary',l=>l.faq)
  heading('#brief h2','start')
  bind(one('#selected-partner small'),l=>l.partner)
  bind(one('#selected-partner a'),l=>l.change)
  attribute(one('#unselect'),'aria-label',l=>l.unselect)
  bind(one('#brief .lead'),l=>l.label)
  bind(one('.kinds legend'),l=>l.kind)
  all('.kinds span').forEach((el,i)=>bind(el,l=>l.kinds[i]))
  bind(one('label[for="request"]'),l=>l.request)
  bind(one('#request-hint'),l=>l.hint)
  bind(one('label[for="contact"]'),l=>l.contact)
  bind(one('#send'),l=>l.send)
  bind(one('#email'),l=>l.email)
  bind(one('#copy'),l=>l.copy)
  bind(one('footer a:last-child'),l=>l.top)

  function setLanguage(code){
    if(code===current||!codes.includes(code))return
    const previous=current
    current=code
    const locale=translations[code]
    const active=options[codes.indexOf(code)]
    document.documentElement.lang=active.lang
    apply.forEach(update=>update(locale))
    toggle.querySelector('span').textContent=code.toUpperCase()
    toggle.setAttribute('aria-label',locale.language+' · '+active.lastChild.textContent)
    options.forEach(option=>option.setAttribute('aria-pressed',String(option===active)))
    if(previous)document.dispatchEvent(new CustomEvent('studio:language',{detail:{previous,code}}))
  }
  function openList(open){
    list.hidden=!open
    toggle.setAttribute('aria-expanded',String(open))
  }
  toggle.addEventListener('click',()=>openList(list.hidden))
  options.forEach(option=>option.addEventListener('click',()=>{
    const code=option.dataset.lang
    setLanguage(code)
    try{localStorage.setItem('montana-language',code)}catch{}
    const url=new URL(location.href)
    url.searchParams.set('lang',code)
    history.replaceState(history.state,'',url)
    openList(false)
    toggle.focus({preventScroll:true})
  }))
  picker.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!list.hidden){
      openList(false)
      toggle.focus()
    }
    if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return
    event.preventDefault()
    openList(true)
    const i=options.indexOf(document.activeElement)
    const step=event.key==='ArrowDown'?1:-1
    const next=i<0?codes.indexOf(current):(i+step+options.length)%options.length
    options[event.key==='Home'?0:event.key==='End'?options.length-1:next].focus()
  })
  document.addEventListener('pointerdown',e=>{if(!list.hidden&&!picker.contains(e.target))openList(false)})
  picker.addEventListener('focusout',e=>{if(e.relatedTarget&&!picker.contains(e.relatedTarget))openList(false)})
  function initial(){
    const lang=new URL(location.href).searchParams.get('lang')
    if(codes.includes(lang))return lang
    if(lang==='cnr')return 'me'
    try{
      const saved=localStorage.getItem('montana-language')
      if(codes.includes(saved))return saved
    }catch{}
    return 'ru'
  }
  setLanguage(initial())
  window.addEventListener('popstate',()=>setLanguage(initial()))
  picker.hidden=false
  return {get form(){return translations[current].form}}
})()
