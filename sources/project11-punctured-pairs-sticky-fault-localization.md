# The two sticky-fault reports also locate the overwrite

In the [physical one-cell model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5b669b370e20696d341a4fa77047187271f4c0c3/sources/project11-punctured-pairs-one-physical-cell-fault.md), displacements (1,4) recover not just the Witt chart. They recover which named charge cell was corrupted, its replacement, and whether any fault occurred. Rather than collapsing states to chart labels, keep the full state (chart, site, replacement), with a single clean state per chart. There are exactly 506(1+22·22)=245,410 states.

Fixing the first displacement to 1 by dilation, the 10 possible second displacements d=2,…,11 have respectively 4,12,0,0,0,0,12,0,0,4 colliding transcript buckets. Each collision is a double, with the same replacement value but different faulty sites. Since the first histogram alone gives only 244,996 distinct reports, two are necessary. The six fixed banks known to recover the whole chart thus also recover the full overwrite.

Append this check before the return in the [previous replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5b669b370e20696d341a4fa77047187271f4c0c3/sources/project11-punctured-pairs-one-physical-cell-fault.md):
```js
const collisionCounts=[];
for(const d of steps.slice(1)){
 let n=0;
 for(const b of vals){
  if(b.length===1) continue;
  const mm=new Map;
  for(const t of b){
   const [i,x,y]=decode(t),q=key(i,x,y,d-1);
   (mm.get(q)??(mm.set(q,[]),mm.get(q))).push(t);
  }
  for(const v of mm.values())if(v.length>1){
   n++;const a=v.map(decode);
   if(v.length!==2||a[0][1]===a[1][1]||a[0][2]!==a[1][2])throw Error("shape");
  }
 }
 collisionCounts.push(n);
}
if(collisionCounts.join()!=="4,12,0,0,0,0,12,0,0,4")throw Error(collisionCounts);
```
