import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const sandbox={t:(a,b)=>b,document:{addEventListener(){}}}
vm.runInNewContext(readFileSync('vida82.js','utf8'),sandbox)
const cal=s=>sandbox.calendar82(Date.parse(s+'Z'))
assert.equal(cal('2026-12-24T11:00').season.name,'invierno')
assert.equal(cal('2027-03-21T11:00').season.name,'primavera')
assert.equal(cal('2027-06-22T11:00').season.name,'verano')
assert.equal(cal('2027-09-24T11:00').season.name,'otoño')
assert.match(cal('2027-03-21T10:00').message,/02:00 → 03:00/)
assert.match(cal('2027-03-27T20:00').message,/Esta noche/)
assert.match(cal('2027-03-28T01:10').message,/realizado/)
assert.match(cal('2027-10-30T09:00').message,/03:00 → 02:00/)
assert.equal(cal('2027-10-31T02:00').change.date,'2028-03-26')
console.log('Madrid time, winter/summer and seasonal changes OK')
