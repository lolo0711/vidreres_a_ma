import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const feed=JSON.parse(readFileSync('transit89.json'))
const departures=runInNewContext(readFileSync('transit89.js','utf8')+'\ndepartures89')
const rows=(d,stop='',back=false)=>departures(feed.trips,d,stop,back)
const olot=d=>Array.from(rows(d).filter(x=>x.destination.startsWith('Olot -')),x=>x.path[0][2])
if(feed.teisa.version==='2027_v7'){
 assert.deepEqual(olot('2026-12-28'),['10:33:00','19:33:00'])
 assert.deepEqual(olot('2027-01-02'),['10:33:00','19:33:00'])
 for(const d of ['2026-12-27','2027-01-01','2027-01-06'])assert.deepEqual(olot(d),['19:33:00'])
 assert.deepEqual(olot('2027-07-04'),['10:33:00','19:33:00'])
 assert.deepEqual(olot('2027-09-19'),['19:33:00'])
 assert.equal(rows('2026-12-28').length,4)
 assert.equal(rows('2026-12-28','Vidreres - Mercadona (direcció Lloret)')[0].minutes,935)
 assert.equal(rows('2026-12-28','',true).find(x=>x.destination.startsWith('Olot -')).minutes,585)
}
for(const day of new Set(feed.trips.flatMap(x=>x.dates))){
 for(const reverse of [false,true]){
  const list=rows(day,'',reverse)
  assert.ok(list.every((x,i)=>x.path[0][4]&&x.path.at(-1)[5]&&(!i||x.minutes>=list[i-1].minutes)))
  assert.ok(!list.some(x=>x.line[0]==='L018'&&x.destination.startsWith('Lloret')))
 }
}
console.log(feed.teisa.version,'GTFS calendars, stop times, sorting, return and restrictions OK')
const sag=runInNewContext(readFileSync('sagales90.js','utf8')+';sagales90()')
for(const x of sag){
 assert.equal(x.calls.length,x.line[0]==='663'?11:3)
 assert(x.calls.every((c,i,a)=>!i||c[2]>=a[i-1][2]))
}
for(const [date,n] of [['2026-12-28',36],['2027-01-01',15],['2027-01-06',15],['2027-01-09',15]]){
 const out=departures(sag,date,"Costa Brava - Turó de l'Home · 16926",false)
 assert.equal(out.length,n)
 assert.equal(out[0].minutes,n===36?355:465)
 assert.equal(departures(sag,date,'Costa Brava - Onyar · 16927',true)[0].minutes,n===36?395:535)
}
