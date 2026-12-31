const filters=document.querySelector('#filters')
filters.hidden=false
filters.onclick=({target})=>{
  if(!target.matches('button')) return
  for(const button of filters.children) button.setAttribute('aria-pressed',button===target)
  for(const card of document.querySelectorAll('article'))
    card.hidden=target.value!=='all' && card.dataset.type!==target.value
}

// Sweep circular sections along a trefoil and paint back to front.
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
const {sin,cos,PI,hypot}=Math
function center(t){
  return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]
}
function ring(i){
  const t=i*PI/90,[x,y,z]=center(t)
  const [a,b,c]=center(t+.001).map((v,k)=>v-[x,y,z][k])
  const d=hypot(a,b),l=hypot(d,c)
  return Array.from({length:21},(_,j)=>{
    const u=.57*cos(j*PI/10),v=.57*sin(j*PI/10)
    return [x-b*u/d-a*c*v/d/l,y+a*u/d-b*c*v/d/l,z+d*v/l]
  })
}
const mesh=Array.from({length:181},(_,i)=>ring(i))
function draw(angle){
  const faces=[]
  const points=mesh.map(row=>row.map(([x,y,z])=>[450+110*(x*cos(angle)+z*sin(angle)),349-110*y,z*cos(angle)-x*sin(angle)]))
  for(let i=0;i<180;i++) for(let j=0;j<20;j++){
    const corners=[points[i][j],points[i+1][j],points[i+1][j+1],points[i][j+1]]
    faces.push({corners,z:corners.reduce((s,p)=>s+p[2],0)/4})
  }
  ctx.clearRect(0,0,900,800)
  ctx.fillStyle='#0c1926'
  for(const {corners,z} of faces.sort((a,b)=>a.z-b.z)){
    ctx.beginPath()
    for(const [x,y] of corners) ctx.lineTo(x,y)
    ctx.closePath()
    ctx.strokeStyle='hsl('+(187-z*16)+' 85% '+(52+z*12)+'%)'
    ctx.fill()
    ctx.stroke()
  }
}
draw(.32)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  canvas.onpointermove=e=>draw(e.offsetX/canvas.clientWidth-.18)
  canvas.onpointerleave=()=>draw(.32)
}
