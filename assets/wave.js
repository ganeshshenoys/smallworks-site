
function wave(w,h,time,draw){
const n=Math.ceil(w/5);
for(let j=0;j<3;j++)for(let i=0;i<n;i++){
const x=i/n,u=x*2-1,a=time*(.47+j*.04)+j*2.1,
v=.18+.49*u*u+.12*Math.sin(x*9+a)+.065*Math.cos(x*14-a)+.055*Math.cos(x*4+a),
height=h*Math.max(.06,v),color=['6687EA','A294DD','F1AA79'][j];
draw(i*w/n+j*1.55,h-height,height,color,j)
}}
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let running=true,last=-100,w,h,dpr,frame;
function resize(){w=canvas.clientWidth;h=canvas.clientHeight;dpr=Math.min(devicePixelRatio,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);last=-100;paint(performance.now())}
function paint(now){
 cancelAnimationFrame(frame);
 if(now-last>32){
 last=now;ctx.clearRect(0,0,w,h);ctx.globalAlpha=.65;
 wave(w,h,motion.matches?0:now/1000,(x,y,length,color,j)=>{
 ctx.fillStyle='#'+color;ctx.beginPath();
 for(let k=0;k<length;k+=5){ctx.moveTo(x+1,y+k);ctx.arc(x,y+k,1,0,Math.PI*2)}ctx.fill()})
 }
 if(running&&!motion.matches)frame=requestAnimationFrame(paint)
}
new IntersectionObserver(([e])=>{running=e.isIntersecting;resize()}).observe(canvas);
motion.addEventListener('change',resize);addEventListener('resize',resize);resize()
const variants=[
['A week at a glance','Show me my steps this week.','Steps today','6,420',[48,66,43,78,52,71,59],'MTWTFSS','5274D9','f8faff'],
['One glass at a time','Help me drink eight glasses a day.','Water today','5 of 8',Array(8).fill(53),'','23988d','f3fcfa'],
['Days until Lisbon','Count down to my trip to Lisbon.','Lisbon','12 days',Array(12).fill(26),'','cf7242','fff9f3']]
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('section').forEach(s=>{s.classList.add('waiting');observer.observe(s)})
