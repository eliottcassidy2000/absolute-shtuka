# The edge-sum sketch preserves sticky recovery but destroys refreshed chart recovery

Use the [506 moving Witt charts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43ec56d8ed71f308a6e5f0b034ff4cfe6cf66505/sources/project11-prime23-punctured-pair-histogram-decoder.md) and the physical overwrite model of the [sticky and refreshed census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4330e59e766a98bd6804cdc829b62f4fe8cd2cd1/sources/project11-prime23-punctured-histogram-sticky-and-refreshed-cell-fault.md). Replace each unordered pair by its **sum in F_23**. Report the histogram of those 21 scalars, with the same zero puncture. This replaces 276 possible unordered pair labels with 23 possible sum labels.

| Target | Sticky fixed | Sticky adaptive | Refreshed fixed | Refreshed adaptive |
| --- | ---: | ---: | ---: | ---: |
| whole chart | 2 | 2 | impossible | impossible |
| packet budget | 2 | 2 | 11 | 2 |
| spare flag | 1 | 1 | 1 | 1 |

The same six fixed partners of displacement 1 work for the entire sticky chart: 4,5,6,7,9,10. Every pair of distinct displacements works for the sticky budget. For refreshed chart recovery, charts (t,a)=(1,2) and (1,20) admit a common sum histogram at **every** displacement; an adaptive protocol cannot separate them, even with repetitions. Both have the same packet budget. For a different packet budget there is no universal alias, but every choice of ten fixed displacements has a collision. The worst ambiguous first report has just one good adaptive second displacement.

Evidence for the difference is a collision on the entire *altered tape* for a sticky fault versus collisions on separately altered tapes for a refreshed fault. A fit at step d is transported to step 1 by q(x) -> q(dx)/d, which sends (t,a) to (t/d,a) and rescales report labels. The first-fiber table therefore suffices for refreshed collision masks; expand each conflicting pair by common dilation, then forbid every submask of its collision mask. For a sticky fault keep the actual overwrite state (site,new charge) when intersecting two fibers.

The common idea in the archive is that the puncture is information: [unnamed Rule 90 autocorrelation](https://github.com/eliottcassidy2000/math/blob/cd556f9c2dbfefb3c3477b119f13e0ade3841c25/research/rule90-carousel-arc-noise-and-golay-unnamed-autocorrelation.md) also distinguishes unlabeled observations from deleting specific incident observations. This is an exact example where further symmetric compression preserves a sticky repair budget while an independently refreshed adversary can erase an entire chart distinction. It is not a statement about terminal Witt nonvanishing or actual Gilbreath prime gaps.

## Replay: refreshed sum observer

```js
const expected = {"pairs":392,"results":[{"amb":2988,"none":762,"min":0,"ex":[[1,2],[1,20]],"F":[0,0,0,0,0,0,0,0,0,0,0,0]},{"amb":230,"none":0,"min":1,"F":[0,0,0,0,0,0,0,0,0,0,0,1]},{"amb":0,"none":0,"min":10,"F":[0,11,55,165,330,462,462,330,165,55,11,1]}]};
const test=()=>{
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const steps=U.slice(0,11);

const data=rows.flatMap((r,i)=>[[i,-1,0],...U.flatMap(x=>V.filter(y=>y!==r.q[x]).map(y=>[i,x,y]))]);
function observations(d){
 const h=r=>U.filter(x=>x!==p-d).map(x=>[x,M(x+d)]);
 const edges=h(); const edge=(x,y)=>M(x+y);
 const base=rows.map(r=>edges.map(([x,y])=>edge(r.q[x],r.q[y])));
 const map=new Map(), ids=new Uint32Array(data.length);
 data.forEach(([i,x,y],j)=>{
  let q=rows[i].q, z=base[i].slice();
  if(x>=0) for(let k=0;k<edges.length;k++){let [a,b]=edges[k];if(a===x||b===x)z[k]=edge(a===x?y:q[a],b===x?y:q[b]);}
  const key=String.fromCharCode(...z.sort((a,b)=>a-b));
  if(!map.has(key))map.set(key,map.size);
  ids[j]=map.get(key);
 });return [ids,map.size];
}
const obs=[observations(1)], group=new Map();
for(let i=0;i<data.length;i++){let id=obs[0][0][i];if(!group.has(id))group.set(id,[]);group.get(id).push(i);}

const n=rows.length, uv=U.slice(), C=new Set();
const fibers=[...group.values()].map(A=>[...new Set(A.map(i=>data[i][0]))].sort((a,b)=>a-b));
for(const A of fibers)for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)C.add(A[j]*n+A[i]);
function mask(i,j){
 let a=rows[i],b=rows[j],m=0;
 for(const d of steps){
  let x=(M(a.t*inv[d])-1)*23+a.a,y=(M(b.t*inv[d])-1)*23+b.a;
  if(C.has(Math.min(x,y)*n+Math.max(x,y)))m|=1<<(d-1);
 }return m;
}
const pairs=new Map([...C].map(h=>[h,mask(Math.floor(h/n),h%n)]));
const results=[];
for(let k=0;k<3;k++){
 const bad=(a,b)=>k===0||k===1&&pop(rows[a].a)!==pop(rows[b].a)||k===2&&(G[rows[a].a]===7)!==(G[rows[b].a]===7);
 let amb=0,none=0,min=10,ex;
 for(const a of fibers){
  let m=0;for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)if(bad(a[i],a[j]))m|=pairs.get(a[j]*n+a[i]);
  if(!m)continue;amb++;const count=11-m.toString(2).replace(/0/g,'').length;min=Math.min(min,count);if(!count){none++;ex??=a.map(i=>[rows[i].t,rows[i].a]);}
 }
 const marked=new Uint8Array(2048);
 for(const h of C){
  const a=rows[Math.floor(h/n)],b=rows[h%n];if(!bad(Math.floor(h/n),h%n))continue;
  for(const s of U){
   const i=(M(a.t*s)-1)*23+a.a,j=(M(b.t*s)-1)*23+b.a;
   marked[mask(i,j)]=1;
  }
 }
 for(let j=0;j<11;j++)for(let m=2047;m>0;m--)if(m&(1<<j))marked[m^(1<<j)]|=marked[m];
 const F=Array(12).fill(0);for(let m=1;m<2048;m++)if(!marked[m])F[m.toString(2).replace(/0/g,'').length]++;
 results.push({amb,none,min,ex,F});
}
if(mask(2,20)!==2047)throw Error('universal alias');
return {pairs:C.size,results};
};
if(JSON.stringify(test())!==JSON.stringify(expected))throw Error("refreshed sum replay");
```

The sticky table is independently replayed by retaining indexes of the original altered tapes rather than projecting the first fibers to chart ids. All one-displacement statistics normalize to d=1. For first fibers the chart/budget/spare ambiguity counts are 2988, 230, and 0.

```js
const sticky=()=>{
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const steps=U.slice(0,11);

const data=rows.flatMap((r,i)=>[[i,-1,0],...U.flatMap(x=>V.filter(y=>y!==r.q[x]).map(y=>[i,x,y]))]);
function observations(d){
 const h=r=>U.filter(x=>x!==p-d).map(x=>[x,M(x+d)]);
 const edges=h(); const edge=(x,y)=>M(x+y);
 const base=rows.map(r=>edges.map(([x,y])=>edge(r.q[x],r.q[y])));
 const map=new Map(), ids=new Uint32Array(data.length);
 data.forEach(([i,x,y],j)=>{
  let q=rows[i].q, z=base[i].slice();
  if(x>=0) for(let k=0;k<edges.length;k++){let [a,b]=edges[k];if(a===x||b===x)z[k]=edge(a===x?y:q[a],b===x?y:q[b]);}
  const key=String.fromCharCode(...z.sort((a,b)=>a-b));
  if(!map.has(key))map.set(key,map.size);
  ids[j]=map.get(key);
 });return [ids,map.size];
}
const obs=steps.map(observations), group=new Map();
for(let i=0;i<data.length;i++){let id=obs[0][0][i];if(!group.has(id))group.set(id,[]);group.get(id).push(i);}
const target=(i,k)=>{let [c]=data[i];return k===0?c:k===1?pop(rows[c].a):Number(G[rows[c].a]===7);};
const tables=[];
for(let k=0;k<3;k++){
 let amb=0, bad=0, least=10, fixed=1023,firstBad=null;
 for(const a of group.values()){
  if(a.every(i=>target(i,k)===target(a[0],k)))continue;
  amb++;let mask=0;
  for(let d=1;d<11;d++){
   let m=new Map(),ok=true;
   for(const i of a){let v=obs[d][0][i], c=target(i,k);if(m.has(v)&&m.get(v)!==c){ok=false;break;}m.set(v,c);}
   if(ok)mask|=1<<(d-1);
  }
  fixed&=mask;
  let count=mask.toString(2).replace(/0/g,'').length;least=Math.min(least,count);
  if(!mask){bad++;firstBad??=a.map(i=>data[i]);}
 }
 tables.push({amb,bad,least,fixed,firstBad});
}
return {states:data.length,hists:obs.map(x=>x[1]),tables};
};
const S=sticky();
if(S.states!==245410||JSON.stringify(S.tables.map(x=>[x.amb,x.bad,x.least,x.fixed]))!=="[[2988,0,9,444],[230,0,10,1023],[0,0,10,1023]]")throw Error("sticky sum replay");
```

## Compress further: three scalar moments with feedback

For each displacement, take the first K power sums of the 21 edge sums, mod 23. The moments can be maintained directly: an overwrite changes only the terms on the one or two surviving incident edges. No histogram has to be transmitted.

For one sticky overwrite, **K=3 is necessary and sufficient for two adaptive displacements**, for every target, when both queries use the same moment depth K. For the whole chart, every ambiguous first report has at least six legal second displacements; for the two smaller targets the minimum is seven. With two fixed displacements, **K=4 is necessary and sufficient** for every target. With K=3 no fixed second displacement corrects all the ambiguous first fibers. These sharpness claims are restricted to equal-depth initial segments of the moment sequence and exactly the stated query model, not arbitrary scalars or mixed moment depths.

```js
const moments=(K)=>{
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const steps=U.slice(0,11);

const data=rows.flatMap((r,i)=>[[i,-1,0],...U.flatMap(x=>V.filter(y=>y!==r.q[x]).map(y=>[i,x,y]))]);
function observations(d){
 const edges=U.filter(x=>x!==p-d).map(x=>[x,M(x+d)]);
 const pw=V.map(x=>[x,M(x*x),M(x*x*x),M(x*x*x*x),M(x*x*x*x*x),M(x*x*x*x*x*x)]);
 const ii=V.map(x=>edges.filter(([a,b])=>a===x||b===x).map(([a,b])=>a===x?b:a));
 const base=rows.map(r=>Array.from({length:K},(_,k)=>edges.reduce((z,[a,b])=>z+pw[M(r.q[a]+r.q[b])][k],0)%p));
 const ids=new Uint32Array(data.length);
 data.forEach(([i,x,y],j)=>{let key=0, q=rows[i].q;
 for(let k=0;k<K;k++){let z=base[i][k];if(x>=0)for(const w of ii[x])z+=pw[M(y+q[w])][k]-pw[M(q[x]+q[w])][k];key=key*p+M(z);}
 ids[j]=key;
 });return [ids,new Set(ids).size];
}
const obs=steps.map(observations), group=new Map();
for(let i=0;i<data.length;i++){let id=obs[0][0][i];if(!group.has(id))group.set(id,[]);group.get(id).push(i);}
const target=(i,k)=>{let [c]=data[i];return k===0?c:k===1?pop(rows[c].a):Number(G[rows[c].a]===7);};
const tables=[];
for(let k=0;k<3;k++){
 let amb=0, bad=0, least=10, fixed=1023,firstBad=null;
 for(const a of group.values()){
  if(a.every(i=>target(i,k)===target(a[0],k)))continue;
  amb++;let mask=0;
  for(let d=1;d<11;d++){
   let m=new Map(),ok=true;
   for(const i of a){let v=obs[d][0][i], c=target(i,k);if(m.has(v)&&m.get(v)!==c){ok=false;break;}m.set(v,c);}
   if(ok)mask|=1<<(d-1);
  }
  fixed&=mask;
  let count=mask.toString(2).replace(/0/g,'').length;least=Math.min(least,count);
  if(!mask){bad++;firstBad??=a.map(i=>data[i]);}
 }
 tables.push({amb,bad,least,fixed,firstBad});
}
return {states:data.length,hists:obs.map(x=>x[1]),tables};
};
const summary=K=>moments(K).tables.map(x=>[x.amb,x.bad,x.least,x.fixed]);
const want=[
 [[529,529,0,0],[529,529,0,0],[529,529,0,0]],
 [[12167,0,6,0],[12107,0,7,0],[11984,0,7,0]],
 [[56086,0,9,444],[28352,0,10,1023],[20980,0,10,1023]]
];
if(JSON.stringify([2,3,4].map(summary))!==JSON.stringify(want))throw Error("moment replay");
```
