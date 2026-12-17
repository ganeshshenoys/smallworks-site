import { buildVolume } from './node_modules/open-bot-avatar/dist/volume.js'
import { invalidateMaterialCache } from './node_modules/open-bot-avatar/dist/dom/paint.js'

const forms=CAST.map(bot=>[...SHAPES,...examples].find(d=>d.id===bot.id))
const volumes=forms.map(d=>buildVolume(d))
const colors=CAST.map(b=>b.color.slice(1).match(/../g).map(x=>parseInt(x,16)))
let position=0,goal=0,animation=0,lastTime=0
const material={...glass,render(shape,view,look,scale){
 if(!look.eyes.length||!('eyeZ' in shape))return glass.render(shape,view,look,scale)
 const from=Math.floor(position),to=Math.min(2,from+1),phase=position-from
 const start=forms[from].eyes,end=forms[to].eyes,base=forms[0].eyes
 const y=start.y+(end.y-start.y)*phase
 const spacing=start.spacing+(end.spacing-start.spacing)*phase
 const eyes=look.eyes.map((e,i)=>({...e,dx:e.dx+(spacing-base.spacing)*(i-.5),dy:e.dy+y-base.y}))
 return glass.render(volumes[from],view,{...look,eyes,phase,destination:volumes[to]},scale)
}}
function moveBot(next){
 goal=next
 if(!avatar){
   avatar=mountAvatar(host,{definition:forms[0],color:CAST[0].color,material,followPointer:!reduced.matches,reducedMotion:reduced.matches})
 }
 if(!animation)animateBot(performance.now())
}
function animateBot(now){
 const dt=Math.min(36,Math.max(1,now-lastTime))
 lastTime=now
 const delta=goal-position
 const travel=Math.min(dt/480,Math.abs(delta)*(1-Math.exp(-dt/86)))
 position=reduced.matches||Math.abs(delta)<.001?goal:position+Math.sign(delta)*travel
 const a=Math.floor(position),b=Math.min(2,a+1)
 const color='#'+colors[a].map((v,j)=>Math.round(v+(colors[b][j]-v)*(position-a)).toString(16).padStart(2,'0')).join('')
 invalidateMaterialCache()
 avatar.update({color})
 animation=position===goal?0:requestAnimationFrame(animateBot)
}
