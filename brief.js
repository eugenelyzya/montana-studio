;(()=>{
  const field=document.querySelector('#request')
  const statusLine=document.querySelector('#status')
  const delivery=document.querySelector('#delivery')
  const email=document.querySelector('#email')
  const recipient='the.montana.studio@gmail.com'
  const contact=document.querySelector('#contact')
  const send=document.querySelector('#send')
  const partnerCards=[...document.querySelectorAll('.partner')]
  const kinds=[...document.querySelectorAll('.kinds input')]
  // Services come first, the last option is "not sure yet".
  const service=()=>kinds.slice(0,-1).find(input=>input.checked)
  function compose(){
    const kind=service()
    const type=kind&&studioLanguage.form.type+' — '+kind.nextElementSibling.textContent
    return [type,field.value.trim()].filter(Boolean).join('\n\n')
  }
  const greeting=index=>studioLanguage.form.greeting(partnerCards[index].querySelector('h3').textContent)
  let selected,opening='',message=''
  function status(key=''){
    message=key
    statusLine.textContent=key?studioLanguage.form[key]:''
    statusLine.classList.toggle('error',key==='empty'||key==='fallback')
  }
  function prepareEmail(){
    email.href='mailto:'+recipient+'?subject='+encodeURIComponent(studioLanguage.form.subject)+'&body='+encodeURIComponent(compose()+'\n\n'+contact.value.trim())
  }
  document.addEventListener('studio:language',()=>{
    if(selected!==undefined){
      document.querySelector('#selected-partner strong').textContent=partnerCards[selected].querySelector('h3').textContent
      // Only translate the supplied greeting. Keep the visitor's own words.
      const next=greeting(selected)
      if(field.value.startsWith(opening))field.value=next+field.value.slice(opening.length)
      opening=next
    }
    if(!delivery.hidden)prepareEmail()
    status(message)
  })
  function removeGreeting(){
    if(opening&&field.value.startsWith(opening))field.value=field.value.slice(opening.length).trimStart()
    opening=''
  }
  function markChosen(card){
    partnerCards.forEach(item=>{
      const link=item.querySelector('.pill')
      item.classList.toggle('chosen',item===card)
      link.lastElementChild.textContent=item===card?'✓':'↓'
      if(item===card)link.setAttribute('aria-current','true')
      else link.removeAttribute('aria-current')
    })
  }
  partnerCards.forEach((card,index)=>{
    const link=card.querySelector('.pill')
    // The portrait reacts to the pointer, so it has to act like the link below it.
    card.querySelector('.cover').addEventListener('click',()=>link.click())
    link.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
      removeGreeting()
      selected=index
      opening=greeting(index)
      field.value=opening+'\n\n'+field.value
      field.dispatchEvent(new Event('input',{bubbles:true}))
      field.scrollTop=0
      markChosen(card)
      const selection=new CustomEvent('partner:select',{bubbles:true,cancelable:true,detail:index})
      if(!card.dispatchEvent(selection))event.preventDefault()
    })
  })
  document.querySelector('#unselect').onclick=()=>{
    const brief=document.querySelector('#brief')
    removeGreeting()
    selected=undefined
    markChosen()
    document.querySelector('#selected-partner').hidden=true
    delete brief.dataset.partner
    brief.style.removeProperty('--partner-color')
    brief.dispatchEvent(new CustomEvent('partner:finish'))
    field.dispatchEvent(new Event('input',{bubbles:true}))
    field.focus({preventScroll:true})
  }
  // A service card carries its choice into the form.
  document.querySelectorAll('#services .pill').forEach((link,index)=>{
    link.addEventListener('click',()=>{
      kinds[index].checked=true
      field.oninput()
    })
  })
  field.oninput=contact.oninput=()=>{
    status()
    if(!field.readOnly)send.disabled=false
    delivery.hidden=true
  }
  kinds.forEach(input=>{input.onchange=field.oninput})
  send.onclick=async()=>{
    const text=compose()
    status()
    delivery.hidden=true
    const own=field.value.trim()
    if(!service()&&(!own||own===opening)){
      status('empty')
      field.focus()
      return
    }
    if(!contact.reportValidity())return
    const flight=phase=>field.dispatchEvent(new CustomEvent('flight',{detail:phase}))
    const body=new URLSearchParams({email:contact.value.trim(),message:text,_subject:studioLanguage.form.subject})
    if(selected!==undefined)body.set('Partner',partnerCards[selected].querySelector('h3').textContent)
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),15000)
    send.disabled=field.readOnly=contact.readOnly=true
    status('sending')
    flight('launch')
    try{
      const res=await fetch('https://formsubmit.co/ajax/'+recipient,{
        method:'POST',headers:{Accept:'application/json'},body,signal:controller.signal
      })
      const data=await res.json()
      if(!res.ok||String(data.success)!=='true'||/activat|confirm your email/i.test(data.message))throw Error('Unconfirmed')
      status('shared')
      flight('handoff')
    }catch{
      flight('cancel')
      prepareEmail()
      delivery.hidden=false
      send.disabled=false
      status('fallback')
    }finally{
      clearTimeout(timer)
      field.readOnly=contact.readOnly=false
    }
  }
  document.querySelector('#copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(compose())
      status('copied')
    }catch{
      field.select()
      status('manual')
    }
  }
})()
