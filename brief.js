;(()=>{
  const field=document.querySelector('#request')
  const statusLine=document.querySelector('#status')
  const delivery=document.querySelector('#delivery')
  const email=document.querySelector('#email')
  const partnerCards=[...document.querySelectorAll('.partner')]
  const template=()=>studioLanguage.form.fields.map(label=>label+' — ').join('\n')
  const greeting=index=>studioLanguage.form.greeting(partnerCards[index].querySelector('h3').textContent)
  let selected,opening='',message=''
  function status(key=''){
    message=key
    statusLine.textContent=key?studioLanguage.form[key]:''
  }
  function prepareEmail(){
    email.href='mailto:?subject='+encodeURIComponent(studioLanguage.form.subject)+'&body='+encodeURIComponent(field.value.trim())
  }
  field.value=template()
  document.addEventListener('studio:language',event=>{
    const previous=translations[event.detail.previous].form
    const current=studioLanguage.form
    const lines=field.value.split('\n')
    if(selected!==undefined){
      document.querySelector('#selected-partner strong').textContent=partnerCards[selected].querySelector('h3').textContent
      if(lines[0]===opening)lines[0]=greeting(selected)
      opening=greeting(selected)
    }
    // Only translate the supplied prompts. Keep answers and free-form lines verbatim.
    field.value=lines.map(line=>{
      const index=previous.fields.findIndex(label=>line.startsWith(label+' —'))
      return index<0?line:current.fields[index]+line.slice(previous.fields[index].length)
    }).join('\n')
    if(!delivery.hidden)prepareEmail()
    status(message)
  })
  partnerCards.forEach((card,index)=>{
    card.querySelector('a').addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
      const lines=field.value.split('\n')
      if(opening&&lines[0]===opening){
        lines.shift()
        if(lines[0]==='')lines.shift()
      }
      selected=index
      opening=greeting(index)
      const body=lines.join('\n')
      field.value=opening+'\n\n'+(body.trim()?body:template())
      field.dispatchEvent(new Event('input',{bubbles:true}))
      field.scrollTop=0
      partnerCards.forEach(item=>item.classList.toggle('chosen',item===card))
      const selection=new CustomEvent('partner:select',{bubbles:true,cancelable:true,detail:index})
      if(!card.dispatchEvent(selection))event.preventDefault()
    })
  })
  field.oninput=()=>{
    status()
    delivery.hidden=true
  }
  document.querySelector('#send').onclick=async()=>{
    const text=field.value.trim()
    status()
    delivery.hidden=true
    if(!text){
      status('empty')
      field.focus()
      return
    }
    const flight=phase=>field.dispatchEvent(new CustomEvent('flight',{detail:phase}))
    flight('launch')
    if(navigator.share){
      try{
        await navigator.share({title:studioLanguage.form.subject,text})
        status('shared')
        flight('handoff')
        return
      }catch(error){
        if(error.name==='AbortError'){flight('cancel');return}
      }
    }
    prepareEmail()
    delivery.hidden=false
    status('fallback')
  }
  document.querySelector('#copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(field.value)
      status('copied')
    }catch{
      field.select()
      status('manual')
    }
  }
})()
