import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {fileURLToPath} from 'node:url'

// Independent Codex Prism Windows port, 2026-12-13. GPL-3.0-only.
const colors='appearanceDarkChromeTheme = { accent = "#79B8FF", accentSource = "custom", contrast = 58, fonts = { code = "Cascadia Mono", ui = "Segoe UI Variable", content = "Segoe UI Variable" }, ink = "#E8E8EF", opaqueWindows = true, semanticColors = { diffAdded = "#80C59D", diffRemoved = "#F28D93", skill = "#A8A0F5" }, surface = "#0B0B0E" }'
const keys=['appearanceTheme','appearanceDarkChromeTheme']
const values=['appearanceTheme = "dark"',colors]
function change(input,backup){
 const bom=input.startsWith('\ufeff')?'\ufeff':''
 const body=input.slice(bom.length)
 const nl=body.includes('\r\n')?'\r\n':'\n'
 if(/^[ \t]*\[\s*desktop\s*\.\s*appearanceDarkChromeTheme/m.test(body)||body.includes('"""')||body.includes("'''"))throw Error('Complex TOML layout. No changes made.')
 const rows=body.split(nl)
 const index=rows.findIndex(s=>/^\s*\[desktop\]\s*(#.*)?$/.test(s))
 if(index<0&&backup)throw Error('Desktop section missing. No changes made.')
 const start=index+1
 const end=rows.findIndex((s,i)=>i>=start&&/^\s*\[/.test(s))
 const block=index<0?[]:rows.slice(start,end<0?rows.length:end)
 const previous={created:index<0,lines:[],end:body.endsWith(nl)}
 for(const [i,key] of keys.entries()){
  const re=new RegExp('^\\s*'+key+'\\s*=')
  const pos=block.findIndex(s=>re.test(s))
  if(pos>=0&&i===1&&!/\}\s*(#.*)?$/.test(block[pos]))throw Error('Unsupported theme table. No changes made.')
  previous.lines.push(pos<0?null:block[pos])
  const value=backup?backup.lines[i]:values[i]
  if(backup&&pos>=0&&block[pos]!==values[i])throw Error('Theme changed since installation. Restore manually from saved appearance settings.')
  if(value===null){if(pos>=0)block.splice(pos,1)}
  else if(pos<0)block.unshift(value)
  else block[pos]=value
 }
 if(index<0)return {text:bom+body+(body&&!body.endsWith(nl)?nl:'')+'[desktop]'+nl+block.join(nl)+nl,previous}
 rows.splice(start,(end<0?rows.length:end)-start,...block)
 if(backup?.created&&end<0&&block.every(s=>!s.trim())){
  rows.splice(index)
  if(backup.end)rows.push('')
 }
 return {text:bom+rows.join(nl),previous}
}
export const apply=input=>change(input)
export const restore=(input,previous)=>change(input,previous).text
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const dir=process.env.CODEX_HOME||path.join(os.homedir(),'.codex')
 const config=path.join(dir,'config.toml')
 const save=path.join(dir,'prism-appearance-v1.json')
 const remove=process.argv[2]==='remove'
 if(!['install','remove'].includes(process.argv[2]))throw Error('Expected install or remove')
 if(fs.lstatSync(config).isSymbolicLink())throw Error('Linked configuration unsupported')
 const input=fs.readFileSync(config,'utf8')
 const installed=fs.existsSync(save)
 if(remove&&!installed)throw Error('No saved Prism settings')
 if(!remove&&installed){
  if(apply(input).text!==input)throw Error('Appearance settings changed. Original backup retained. No settings overwritten.')
  console.log('Prism colors already match the file. No settings changed.')
  console.log('This only checks config.toml. It cannot verify that ChatGPT renders these colors.')
  console.log('No dashboard, custom layout or animation is installed by this package.')
  process.exit(0)
 }
 const result=remove?{text:restore(input,JSON.parse(fs.readFileSync(save,'utf8')))}:apply(input)
 const temp=config+'.prism-'+process.pid
 fs.writeFileSync(temp,result.text,{flag:'wx',mode:0o600})
 let saved=false
 try{
  if(!remove){fs.writeFileSync(save,JSON.stringify(result.previous),{flag:'wx',mode:0o600});saved=true}
  if(fs.readFileSync(config,'utf8')!==input)throw Error('Configuration changed, retry.')
  fs.renameSync(temp,config)
 }catch(error){
  fs.rmSync(temp,{force:true})
  if(saved)fs.unlinkSync(save)
  throw error
 }
 if(remove)fs.unlinkSync(save)
 console.log(remove?'Previous appearance restored.':'Prism palette saved to config.toml. ChatGPT rendering has not been verified.')
 console.log('Quit and reopen Codex normally when ready.')
}
