# Repairing a one-sided puncture with one physical overwrite

The [clean one-sided observer](https://github.com/eliottcassidy2000/math/blob/e7373c5b913b91641b177634f4a20d00e1671216/research/project11-prime23-one-sided-puncture-sharp-ternary-fragment.md) can use a ternary color of the retained neighbor. That exact neighbor, even read clean at full precision, no longer suffices if the histogram is produced after one physical cell overwrite.

On the 506 moving charts, omit only the oriented edge {0,1}, retaining {22,0}. Allow at most one overwrite of a nonzero site before the one histogram. Then allow a separate **authenticated** query of the original charge at a named site (not a second query of the corrupted value). The exact side-read requirements are:

| Target | Fixed named sites | Named sites chosen after histogram | Smallest adaptive alphabet |
|---|---:|---:|---:|
| Full moving chart | 2 | 1 | 4 |
| Exact packet budget | 2 | 1 | 2 |
| Spare/no spare | 0 | 0 | 1 |

The adaptive alphabet means the coding of the authenticated answer may depend on the first histogram. It is not a single coloring fixed in advance. Taking authenticated sites {1,2} works for both nontrivial targets.

For example charts (t,a)=(1,22) and (1,21) give an identical faulty histogram if their respective cells 1 and 2 are overwritten by zero. Their *true* retained-neighbor charges at 22 are both zero; no refinement of the retained-neighbor color helps. More generally every single fixed site is constant on some cross-chart faulty pair, as is every single fixed site for the packet-budget target. The two-site banks number 99 and 209 respectively.

## Why adaptation works but the fixed neighbor does not

Enumerate the legal sticky states for this one query, and bucket by the full sorted histogram. There are 230,232 distinct reports. An ambiguous bucket has at most four distinct charts and at most two packet budgets. For each bucket compare only candidate pairs with different targets. Their **intersection** of named difference-site sets is nonempty in every ambiguous bucket, so pick a site in the intersection and read its true value. A table for that bucket compresses the response to one symbol per surviving target. A bucket with four distinct charts certifies four symbols are necessary, and a bucket with two possible budgets likewise certifies two. No bucket crosses the spare flag. For a bank fixed in advance, its named sites must instead **hit every cross-target difference set** over all buckets. This distinction is about which coordinate is queried, not merely how it is colored.

Verified by enumeration; this classifies the specific histogram and authenticated-side model, not a second untrusted measurement or the terminal Witt construction.

```js
const p=23,M=x=>(x%p+p)%p,V=Array.from({length:p},(_,i)=>i),U=V.slice(1);
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))],H=[2,11,20,21,22];
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v;});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+(H.includes(d)?0:d===8?2:1)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
function scan(rows,G){
const p=23,U=Array.from({length:22},(_,i)=>i+1),pair=(x,y)=>23*Math.min(x,y)+Math.max(x,y);
const H=rows.map(({q})=>U.map(x=>pair(q[x],q[(x+1)%p])));
const L=U.map(x=>U.flatMap((u,i)=>u===x?[[i,(u+1)%p]]:(u+1)%p===x?[[i,u]]:[]));
const map=new Map;
for(let i=0;i<rows.length;i++)for(let x=0;x<p;x++)for(let y=0;y<(x?p:1);y++){
 const q=rows[i].q;if(x&&q[x]===y)continue;const h=H[i].slice();
 if(x)for(const [j,v] of L[x-1])h[j]=pair(y,q[v]);
 const k=String.fromCharCode(...h.sort((a,b)=>a-b));(map.get(k)??(map.set(k,[]),map.get(k))).push([i,x,y]);
}
const local=[];
for(const kind of [0,1,2])for(const mode of ["true","observed"]){
 const adj=new Set, loops=[];let nc=0,max=0;
 function target(i){const a=rows[i].a;return kind===0?i:kind===1?(a===0?18:a===8?21:G[a]===7?23:22):+(G[a]===7)}
 function value(i,x,y){return mode==="observed"&&x===22?y:rows[i].q[22]}
 for(const b of map.values()){
  max=Math.max(max,b.length);for(let j=0;j<b.length;j++)for(let k=0;k<j;k++){
   const [i,x,y]=b[j],[l,z,w]=b[k];if(target(i)===target(l))continue;
   nc++;const a=value(i,x,y),c=value(l,z,w);
   if(a===c){if(loops.length<3)loops.push({a,b:[b[j],b[k]].map(([i,x,y])=>[rows[i].t,rows[i].a,x,y])});}
   else adj.add(Math.min(a,c)*23+Math.max(a,c));
  }
 }local.push({kind,mode,max,nc,edges:adj.size,loops});
}
const repair=[];
for(const kind of [0,1]){
 const bad=[];let single=0, max=0, examples=[];
 function target(i){const a=rows[i].a;return kind===0?i:(a===0?18:a===8?21:G[a]===7?23:22);}
 for(const b of map.values()){
 const I=[...new Set(b.map(r=>r[0]))];if(I.length<2)continue;const masks=[];
 for(let a=0;a<I.length;a++)for(let c=0;c<a;c++)if(target(I[a])!==target(I[c])){let m=0;for(const x of U)if(rows[I[a]].q[x]!==rows[I[c]].q[x])m|=1<<(x-1);masks.push(m);}
 if(masks.length){bad.push(...masks);max=Math.max(max,I.length);if(masks.reduce((a,b)=>a&b,2**22-1))single++;else if(examples.length<3)examples.push(I);}
 }
 const keys=[...new Set(bad)];let best=[];
 for(let k=1;k<=8&&!best.length;k++){
 function go(i,r,m){if(!r){if(keys.every(x=>x&m))best.push(U.filter(x=>m>>(x-1)&1));return;}for(let j=i;j<=22-r;j++)go(j+1,r-1,m|(1<<j));}go(0,k,0);
 }
 repair.push({kind,single,max,examples,n:best.length,best:best.slice(0,5),distinctMasks:keys.length});
}
return {keys:map.size,local,repair};}
console.log(JSON.stringify(scan(rows,G)));
```
