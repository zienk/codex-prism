import {spawn,execFileSync} from 'node:child_process'
import {join,dirname} from 'node:path'
import {readFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {setTimeout as delay} from 'node:timers/promises'
import {target,level} from './logic.mjs'
const root=dirname(fileURLToPath(import.meta.url))
const read=file=>readFileSync(join(root,file),'utf8')
const ps=cmd=>execFileSync('powershell.exe',['-NoProfile','-Command',cmd],{encoding:'utf8',windowsHide:true}).trim()
const app=ps('(Get-AppxPackage OpenAI.Codex).InstallLocation')
if(!app)throw Error('Codex Desktop not found')
const profile=join(process.env.LOCALAPPDATA,'CodexPrism','Profile')
const file=join(profile,'DevToolsActivePort')
const child=spawn(join(app,'app','ChatGPT.exe'),['--user-data-dir='+profile,'--remote-debugging-port=0','--remote-debugging-address=127.0.0.1'],{stdio:'ignore'})
child.unref()
let port
for(let i=0;i<60;i++){
 await delay(300)
 if(child.exitCode!==null)throw Error('Close the separate Prism instance before relaunching.')
 if(!existsSync(file))continue
 const p=Number(readFileSync(file,'utf8').split('\n')[0])
 if(!Number.isInteger(p)||p<1024||p>65535)continue
 if(ps('Get-NetTCPConnection -State Listen -LocalPort '+p+' -ErrorAction SilentlyContinue | ForEach-Object { "$($_.LocalAddress)/$($_.OwningProcess)" }; exit 0')==='127.0.0.1/'+child.pid){port=p;break}
}
if(!port)throw Error('No verified local Codex renderer. Close the Prism window.')
const payload='(()=>{const window=globalThis, module=undefined;\n'+read('../motion-engine.js')+';\n'+read('../vial-core.js')+';\nreturn ('+read('ui.js')+')('+JSON.stringify(read('prism.css'))+','+level.toString()+')})()'
const source='(()=>{const names=["__agMotionEngine","__agVialCore"],prior=names.map(k=>Object.getOwnPropertyDescriptor(window,k));try{return '+payload+'}finally{names.forEach((k,i)=>prior[i]?Object.defineProperty(window,k,prior[i]):delete window[k])}})()'
const base='127.0.0.1:'+port
let active=false
async function connect(t){
 const url=new URL(t.webSocketDebuggerUrl)
 if(url.protocol!=='ws:'||url.host!==base||!url.pathname.startsWith('/devtools/page/'))throw Error('Unexpected window')
 const ws=new WebSocket(url)
 const timeout=setTimeout(()=>ws.close(),8000)
 try{
  await new Promise((resolve,reject)=>{
   const evaluate=(id,expression)=>ws.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression,returnByValue:true}}))
   ws.onopen=()=>evaluate(1,"location.protocol==='app:' && location.host==='-' && (window.__zienkPrismOff || !!document.getElementById('zienk-prism') ? 'ready' : 'mount')")
   ws.onmessage=e=>{
    const data=JSON.parse(e.data)
    if(data.id===1){
     const status=data.result?.result?.value
     if(status==='ready')return resolve()
     if(status==='mount')return evaluate(2,source)
     return reject(Error('Incompatible page'))
    }
    if(data.id!==2)return
    if(data.result?.result?.value===true)resolve()
    else reject(Error('UI incompatible: '+(data.result?.exceptionDetails?.text||'no host')))
   }
   ws.onerror=ws.onclose=()=>reject(Error('Window unavailable'))
  })
 }finally{clearTimeout(timeout);ws.close()}
}
const start=Date.now()
while(child.exitCode===null){
 try{
  const pages=await (await fetch('http://'+base+'/json/list',{redirect:'error',signal:AbortSignal.timeout(2000)})).json()
  for(const t of pages.filter(target)){
   try{await connect(t)}catch(e){if(!active)console.warn(e.message);continue}
   if(!active)console.log('Prism active. Open the diamond for settings. Quit the separate app to stop.')
   active=true
  }
 }catch(e){if(!active)console.warn(e.message)}
 if(!active&&Date.now()-start>60000)throw Error('Unsupported Codex UI. Quit the separate Codex app to close its debugging port.')
 await delay(5000)
}
