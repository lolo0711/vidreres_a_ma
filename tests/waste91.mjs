import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const [c,lookup,week,override]=runInNewContext(readFileSync('catalog86.js','utf8')+'\n'+readFileSync('pilot86.js','utf8').split('function wasteDay')[0]+';[catalog86,collection91,week91,changes91]')
for(const z of Object.keys(c.sectors)){
 for(let i=0;i<365;i++){
  const d=new Date(Date.UTC(2027,0,1+i)).toISOString().slice(0,10)
  const v=lookup(d,z)
  assert.match(v.codes,/^[oesprv]*$/)
  assert(v.confirmed||v.local||v.provisional)
 }
 assert.equal(lookup('2027-01-01',z).codes,'oes')
 assert.equal(lookup('2027-01-05',z).codes,'')
 assert.equal(lookup('2027-01-06',z).codes,'ops')
 assert.equal(lookup('2027-01-13',z).codes,c.sectors[z]?'veos':'vps')
 assert.equal(lookup('2027-01-20',z).codes,c.sectors[z]?'eos':'ps')
 assert(lookup('2028-01-10',z).provisional)
}
assert.equal(week('2027-01-03'),53)
override.set('waste-2027-01-20-La Goba',{codes:''})
assert.equal(lookup('2027-01-20','La Goba').codes,'')
assert.equal(lookup('2027-01-20','Terrafortuna').codes,'eos')
console.log('1825 zone-days, ISO 53, exceptions and following year OK')
