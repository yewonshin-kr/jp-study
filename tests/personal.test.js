import {test} from 'node:test';import assert from 'node:assert/strict';import {makeWord,duplicate,parseBatch} from '../personal.js';import {conjugate} from '../conjugation.js';
const x={word:'飲む',reading:'のむ',meaning:'마시다',pos:'g1'};
test('duplicate normalized reading and edit exclusion',()=>{let v=makeWord(x,'p-1');assert.equal(duplicate(makeWord({...x,reading:'ノム'},'p-2'),[v]),v);assert.equal(duplicate(v,[v],v.id),undefined)});
test('batch excludes existing and internal duplicates',()=>{let r=parseBatch('飲む\tのむ\t마시다\t1G\n食べる\tたべる\t먹다\t2G\n食べる\tたべる\t먹다\t2G',[makeWord(x,'p-1')]);assert.equal(r.accepted.length,1);assert.equal(r.errors.length,2)});
test('personal conjugation and invalid group',()=>{assert.deepEqual(conjugate(makeWord(x,'p-1'),'te'),['飲んで']);assert.throws(()=>makeWord({...x,pos:'g2'},'p-2'));assert.deepEqual(conjugate(makeWord({...x,pos:'other'},'p-3'),'te'),[])});
