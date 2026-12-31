const filters=document.querySelector('#filters')
filters.hidden=false
filters.onclick=({target})=>{
  if(!target.matches('button')) return
  for(const button of filters.children) button.setAttribute('aria-pressed',button===target)
  for(const card of document.querySelectorAll('article'))
    card.hidden=target.value!=='all' && card.dataset.type!==target.value
}
