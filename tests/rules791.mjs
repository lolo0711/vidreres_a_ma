import '../rules791.js'
import assert from 'node:assert/strict'
const R=Rules791
for(let g=0;g<7;g++)for(let seed=20700;seed<20730;seed++)for(let level=0;level<3;level++){
 for(let size=0;size<(g===2?3:1);size++){
  const s=R.create(g,seed,level,seed%2,size)
  const play=m=>assert(R.play(s,m))
  if(g<2)play(s.answer)
  if(g===2){
   assert.equal(R.count(s.fixed,s.n),1)
   s.fixed.forEach((v,i)=>{if(!v)play([i,s.solution[i]])})
  }
  if(g===3)for(const path of s.paths)play([path[0],path.at(-1)])
  if(g===4)for(let i=0;i<s.cells.length/2;i++)play([s.cells.indexOf(i),s.cells.lastIndexOf(i)])
  if(g===5)for(let i=0;i<s.cells.length;i++)if(i!==s.cells[i])play([i,s.cells.indexOf(i)])
  if(g===6)play(s.word)
  assert(s.win&&s.done)
  assert.equal(R.replay(s).score,s.score)
  assert(!R.play(s,0))
 }
}
console.log('810 rounds replayed, including 270 unique Sudoku boards')
