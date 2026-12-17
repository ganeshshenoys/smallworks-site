import { mountAvatar } from 'open-bot-avatar/dom'
import { examples } from 'open-bot-avatar'
import { glass } from 'open-bot-avatar/materials/glass'

const el = id=>document.getElementById(id)
const host=el('avatar'), traveller=el('traveller'), anchor=el('anchor'), story=el('examples')
const options=[...document.querySelectorAll('#choices button')]
const scenes=[
  ['Cloud','A water tracker','Track eight glasses a day.','Water today','5 of 8',Array(8).fill(64),'229c92','f3fbfa','water'],
  ['Sprout','Your weekly steps','Chart my steps for the last seven days.','Steps today','6,420',[48,66,43,78,52,71,59],'5375d6','f8faff','chart'],
  ['Star','A trip countdown','Count down to my trip to Lisbon.','Lisbon','12 days',Array(12).fill(19),'ce793e','fff9f3','trip']
]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let current=-1,avatar,timer,frameId,override
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>x*x*(3-2*x)
// MORPH_RENDERER

function show(i){
 if(current===i)return
 const changed=current!==-1
 current=i
 const [name,title,prompt,label,value,bars,ink,bg,kind]=scenes[i]
 clearTimeout(timer)
 if(changed&&!reduced.matches){
   avatar.update({state:'thinking'})
   timer=setTimeout(()=>avatar.update({state:host.dataset.state||'idle'}),540)
 }
 options.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 const marks=bars.map((height,j)=>{
   const active=i===0?j<5:j===bars.length-1
   const tone='#'+ink+(active?'':'48')
   return '<i data-label="'+(i===1?'MTWTFSS'[j]:'')+'" style="--delay:'+j*38+'ms;height:'+height+'px;--tone:'+tone+';'+(i!==1?'background:'+tone:'')+'"></i>'
 }).join('')
 el('display').innerHTML='<div class="enter"><div class="byline">'+name+' · '+['Hydration bot','Activity bot','Travel bot'][i]+'</div><h2>'+title+'</h2><p class="prompt">“'+prompt+'”</p><div class="widget" style="background:#'+bg+'">'+label+'<b>'+value+'</b><div class="chart '+kind+'">'+marks+'</div></div>'
}
function draw(){
 frameId=0
 const rect=story.getBoundingClientRect(),target=anchor.getBoundingClientRect()
 const dist=story.offsetHeight-anchor.parentElement.offsetHeight
 const progress=clamp(-rect.top/Math.max(1,dist))
 const stage=progress<.28?0:progress<.68?1:2
 const t=ease(clamp(1-rect.top/document.querySelector('.hero').offsetHeight))
 const size=target.width
 const first=document.querySelector('.hero').offsetHeight*.79
 const y=reduced.matches?target.top+scrollY:first-size/2+(target.top-first+size/2)*t
 const x=Math.sin(t*Math.PI)*Math.min(innerWidth*.16,155)
 traveller.style.width=traveller.style.height=size+'px'
 traveller.style.transform='translate3d(calc(-50% + '+x+'px),'+y+'px,0) scale('+(reduced.matches?1.18:1.02+.16*t)+')'
 if(override!==undefined && !reduced.matches && Math.abs(scrollY-override)>18)override=undefined
 const i=override!==undefined||reduced.matches?Math.max(0,current):stage
 moveBot(override!==undefined||reduced.matches?i:
   ease(clamp((progress-.16)/.24))+ease(clamp((progress-.56)/.24)))
 show(i)
 const state=t>.1&&t<.92?'thinking':'idle'
 if(host.dataset.state!==state){avatar.update({state});host.dataset.state=state}
}
function schedule(){if(!frameId)frameId=requestAnimationFrame(draw)}
options.forEach((button,i)=>button.onclick=()=>{
 override=scrollY
 moveBot(i)
 show(i)
})
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
reduced.addEventListener('change',()=>{avatar.destroy();avatar=null;current=-1;draw()})
draw()

// Let the real Cloud avatar settle into the wave. Never hold up scrolling.
const root=document.documentElement
if(root.classList.contains('opening')){
 const dismiss=()=>root.classList.remove('opening','reveal')
 const skip=()=>{if(scrollY>2)dismiss()}
 addEventListener('scroll',skip,{passive:true})
 addEventListener('keydown',dismiss,{once:true})
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(scrollY>2||location.hash)return dismiss()
   setTimeout(()=>{
     if(root.classList.contains('opening'))root.classList.add('reveal')
     setTimeout(()=>{dismiss();removeEventListener('scroll',skip)},1200)
   },1250)
 }))
}
