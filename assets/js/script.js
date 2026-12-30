
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const word=document.querySelector('.word'),buddy=document.querySelector('.buddy')
let playing=[]
function syncMotion(){
  word.disabled=buddy.disabled=reduce.matches
  if(reduce.matches) playing.forEach(a=>a.cancel())
}
syncMotion()
reduce.addEventListener('change',syncMotion)
function greet(reverse){
  if(reduce.matches||playing.some(a=>a.playState==='running'))return
  playing=[]
  function move(el,frames,duration,delay=0){
    playing.push(el.animate(frames.map(transform=>({transform,easing:'ease-in-out'})),{duration,delay}))
  }
  let letters=Array.from(word.children)
  if(reverse)letters.reverse()
  letters.forEach((el,i)=>{
    const base=el.tagName==='svg'?'translateY(.045em) ':''
    move(el,['translateY(0)','translateY(-.1em) rotate(-4deg)','translateY(.018em)','translateY(0)'].map(f=>base+f),530,i*58+(reverse?180:0))
  })
  move(buddy.querySelector('.look'),['translateX(0)','translateX(-9px)','translateX(-9px)','translateX(-9px)','translateX(0)'],1150)
  move(buddy.querySelector('.hand'),['rotate(0deg)','rotate(-12deg)','rotate(9deg)','rotate(-9deg)','rotate(6deg)','rotate(0deg)'],980,reverse?0:240)
}
for(const el of [word,buddy,document.querySelector('.logo')]){
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')greet(el===buddy)})
  el.addEventListener('click',()=>greet(el===buddy))
}
const modal=document.querySelector('dialog');modal.querySelector('img').src=document.querySelector('.shot img').src;document.querySelector('.shot').onclick=()=>modal.showModal();modal.onclick=()=>modal.close()
