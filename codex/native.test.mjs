import assert from 'node:assert/strict'
import {apply,restore} from './native.mjs'
for(const before of ['[desktop]\nfoo = true\n','[desktop]\r\nappearanceTheme = "light"\r\nfoo = true\r\n[other]\r\nx = 2\r\n','[other]\nx=3\n']){
 const {text,previous}=apply(before)
 assert.equal(apply(text).text,text)
 assert.match(text,/appearanceTheme = "dark"/)
 assert.match(text,/surface = "#0B0B0E"/)
 assert.equal(restore(text,previous),before)
 assert.equal(restore(text.replace('foo = true','foo = false'),previous),before.replace('foo = true','foo = false'))
}
assert.throws(()=>apply('[desktop.appearanceDarkChromeTheme]\n'))
assert.throws(()=>apply('[desktop]\nappearanceDarkChromeTheme = {\n'))
