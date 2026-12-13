export function level(s){
 if(!/context|ngữ cảnh/i.test(s))return null
 const m=s.match(/(?:^|\s)(\d+(?:\.\d+)?)%\s*(used|left|remaining|đã dùng|còn lại)/i)
 if(!m||+m[1]>100)return null
 return (/used|đã dùng/i.test(m[2])?+m[1]:100-m[1])/100
}
export function target(t){
 return t.type==='page' && /^app:\/\/-\/(?:index\.html)?(?:[?#].*)?$/.test(t.url)
}
