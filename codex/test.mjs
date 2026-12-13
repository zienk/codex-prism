import assert from 'node:assert/strict'
import {level,target} from './logic.mjs'
assert.equal(level('Context window: 26% used'),.26)
assert.equal(level('Context window: 70% left'),.30)
assert.equal(level('Context window: 101% used'),null)
assert.equal(level('Quota 30% used'),null)
assert.equal(level('Context 30%'),null)
assert.equal(target({type:'page',url:'app://-/index.html'}),true)
assert.equal(target({type:'page',url:'https://example.com'}),false)
assert.equal(target({type:'page',url:'app://-/other'}),false)
