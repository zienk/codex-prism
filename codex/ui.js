(css,level)=>{
 if(location.protocol!=='app:'||location.host!=='-'||!document.body)return false
 if(document.getElementById('zienk-prism'))return true
 const doc=document,root=doc.documentElement
 const host=doc.createElement('div')
 host.id='zienk-prism'
 const shadow=host.attachShadow({mode:'open'})
 const style=doc.createElement('style')
 style.textContent=css
 doc.head.append(style)
 const core=window.__agVialCore
 const spring=window.__agMotionEngine.springLinear('gentle')
 style.textContent+='\nhtml[data-prism] {--pr-spring:'+spring.easing+';}'
 shadow.innerHTML=`<style>
 :host{position:fixed;right:14px;bottom:12px;z-index:2147483000;font:13px "Segoe UI",sans-serif;color:#eef4ff;-webkit-app-region:no-drag}
 button{cursor:pointer;color:inherit;border:1px solid #b6dfff55;border-radius:13px;background:#11182cea;box-shadow:inset 0 1px #ffffff33,0 6px 22px #08041944;font:inherit}
 #gem{width:34px;height:34px;font-size:22px;color:#95f6fa}
 #pet{position:absolute;bottom:42px;right:4px;image-rendering:pixelated;width:26px;pointer-events:none}
 #water{position:absolute;right:-4px;bottom:75px;width:42px;height:94px;pointer-events:none}
 section{position:absolute;bottom:42px;right:0;width:222px;padding:18px;border-radius:20px;background:linear-gradient(140deg,#253353f7,#101427fa);box-shadow:0 20px 60px #04061266,inset 0 1px #bbeeff55;max-height:70vh;overflow:auto}
 b{font-size:16px}label{margin:12px 0;display:flex;justify-content:space-between}input{accent-color:#93ecff}
 small{color:#bad1ed;display:block;line-height:1.6}#off{padding:7px 12px;margin-top:12px}
 </style><canvas id="water" width="96" height="212" hidden></canvas><canvas id="pet" width="13" height="12"></canvas>
 <button id="gem" title="Codex Prism" aria-label="Codex Prism settings">◇</button>
 <section hidden><b>Codex Prism</b><div id="prefs"></div><small id="info"></small>
 <small>Based on Obsidian Prism<br>RMvdesi &amp; contributors · GPL-3.0<br>Independent port · zienk</small><button id="off">Disable on this page</button></section>`
 doc.body.append(host)
 const $=s=>shadow.querySelector(s),panel=$('section'),pet=$('#pet'),water=$('#water')
 const settings={glass:true,aurora:true,motion:true,mascot:true,vial:true}
 try{const saved=JSON.parse(localStorage.getItem('zienk.prism.v1'));for(const k in settings)if(typeof saved?.[k]==='boolean')settings[k]=saved[k]}catch{}
 let vial,frame,timer,busy=false,prev=null
 const events=new AbortController()
 const listen=(el,key,fn)=>el.addEventListener(key,fn,{signal:events.signal})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function drawPet(){
  const c=pet.getContext('2d')
  c.clearRect(0,0,13,12)
  const pixels=['..x.......x..','..xxx...xxx..','..xxxxxxxxx..','.xxxxxxxxxxx.','.xxooxxxooxx.','.xxooxxxooxx.','.xxxxxxxxxxx.','..xxxwwwxxx..','...xxxxxxx...','..xxx...xxx..']
  pixels.forEach((row,y)=>[...row].forEach((p,x)=>{
   if(p==='.')return
   c.fillStyle=p==='o'?'#16172e':p==='w'?'#fff':busy?'#be9aff':'#49cfdf'
   c.fillRect(x,y,1,1)
  }))
 }
 function tick(){
  if(!vial||water.hidden||doc.hidden||!doc.hasFocus())return
  vial.step(1/30)
  if(!vial.isSettled())timer=setTimeout(tick,33)
 }
 function sync(){
  clearTimeout(timer)
  const live=doc.hasFocus()&&!doc.hidden
  const motion=settings.motion&&!reduced.matches&&live
  root.toggleAttribute('data-prism',settings.glass)
  root.toggleAttribute('data-prism-aurora',settings.aurora)
  root.toggleAttribute('data-prism-motion',motion)
  pet.hidden=!settings.mascot||!panel.hidden
  busy=!!doc.querySelector('[data-testid="stop-button"],[data-codex-composer-root] button[aria-label="Stop generating"]')
  drawPet()
  frame?.cancel()
  if(motion&&busy&&!pet.hidden)frame=pet.animate([{translate:'0 0'},{translate:'0 -5px'}],{duration:480,direction:'alternate',iterations:Infinity})
  const scope=doc.querySelector('[data-app-shell-active-page="true"]')||doc
  const labels=[...scope.querySelectorAll('[aria-label*="context" i],[aria-label*="ngữ cảnh" i]')].filter(el=>el.getClientRects().length).map(el=>level(el.ariaLabel||'')).filter(x=>x!==null)
  const value=labels.length===1?labels[0]:null
  const quota=scope.querySelector('[role="meter"][aria-label*="quota" i],[role="progressbar"][aria-label*="usage limit" i]')
  $('#info').textContent=(busy?'Working':'Ready')+(value===null?' · Context unavailable':' · Context '+Math.round(value*100)+'%')+(quota?.getClientRects().length?' · '+quota.ariaLabel.slice(0,72):'')
  water.hidden=!settings.vial||value===null||!panel.hidden
  if(water.hidden){prev=null;return}
  if(!vial)vial=core.mountPhysicalWaterVial(water,{fill:value,streaming:false})
  if(prev!==value){vial.setLevel(value);if(motion)vial.agitate();prev=value}
  if(motion)tick()
  else if(live)vial.step(.03)
 }
 for(const [key,name] of Object.entries({glass:'Optical surfaces',aurora:'Aurora',motion:'Motion',mascot:'Pixel companion',vial:'Context vial'})){
  const label=doc.createElement('label'),input=doc.createElement('input')
  input.type='checkbox';input.checked=settings[key];label.append(name,input);$('#prefs').append(label)
  input.onchange=()=>{settings[key]=input.checked;try{localStorage.setItem('zienk.prism.v1',JSON.stringify(settings))}catch{}sync()}
 }
 $('#gem').onclick=()=>{panel.hidden=!panel.hidden;sync()}
 listen(doc,'keydown',e=>{if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;sync()}})
 for(const e of ['blur','focus'])listen(window,e,sync)
 listen(doc,'visibilitychange',sync);listen(reduced,'change',sync)
 const interval=setInterval(()=>{if(!doc.hidden&&doc.hasFocus())sync()},2400)
 $('#off').onclick=()=>{
  clearInterval(interval);clearTimeout(timer);events.abort();frame?.cancel();vial?.dispose()
  for(const key of ['prism','prism-motion','prism-aurora'])root.removeAttribute('data-'+key)
  style.remove();host.remove();window.__zienkPrismOff=true
 }
 sync()
 return true
}
