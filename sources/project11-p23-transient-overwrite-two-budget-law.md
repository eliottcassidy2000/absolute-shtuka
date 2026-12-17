# Exact transient physical overwrite budget for the 506 punctured charts

The [sticky and refreshed census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4330e59e766a98bd6804cdc829b62f4fe8cd2cd1/sources/project11-prime23-punctured-histogram-sticky-and-refreshed-cell-fault.md) spends one overwrite per query or retains one overwrite throughout. The [partly persistent audit](https://github.com/eliottcassidy2000/math/blob/a343f6ea5c10bffff8d8986e04e1d80d8ff5a5fe/research/project11-prime23-histogram-fault-fixed-site-versus-fixed-value.md) fixes just one coordinate of the fault. Here a single physical cell can be overwritten afresh on at most r queries **in the entire experiment**; the other queries are clean. Each displacement can be queried only once. This model is a subset of fully refreshed errors, not of sticky faults.

| Total r | Chart fixed (number of optimal banks) | Packet budget fixed (number) | Spare fixed |
|---:|---:|---:|---:|
| 0 | 1 (11) | 1 (11) | 1 |
| 1 | 2 (44) | 2 (55) | 1 |
| 2 | 3 (143) | 3 (165) | 1 |
| 3 | 4 (319) | 3 (121) | 1 |
| 4 or more | 4 (132) | 3 (121) | 1 |

For one transient fault, the only bad pairs through displacement 1 are {1,5} and {1,9}; all bad pairs arise by common dilation. This differs from the six good partners at 1 in the sticky model. The chart and budget cost two adaptive reads for every r>=1: one fails by the original first-fiber collisions; the previously verified two-read fully refreshed algorithm also handles the transient submodel. For r=1 the actual second-query availability is stronger: four ambiguous chart reports allow nine choices, the other 394 allow all ten. All 22 budget-ambiguous reports allow all ten. No extra individual pair probes are assumed.

## Two counters, not one corrupted-report count

For a pair A,B of competing charts consider their reachable report intersection on each displacement. If empty, that displacement separates them regardless of budget. Clean reports are pairwise distinct. The calculation finds no displacement on which *both* clean reports can be read under one overwrite of the other chart. So each intersecting displacement has exactly one of three primitive types: both worlds must spend (type 8), only A must spend (10), or only B must spend (12). More expensive options can be dropped, because each budget is an upper bound. If their multiplicities in a proposed bank are n0,nA,nB respectively, the two charts can agree exactly when n0+nA<=r and n0+nB<=r. Choices are independent across displacements, except for these sums. The 168 normalized colliding chart pairs give 440 pairs under all dilations. The replay tests every subset of their supported displacements. By monotonicity and the earlier full-refresh result, the optimal-bank counts saturate at the displayed cutoffs. For the one-fault adaptive test, retain each chart in a first fiber with its least spend (zero for its clean report, one otherwise), then exclude a second displacement if a competing pair can pay its indicated two-counter cost. This explains why distinct hidden charts may spend their one fault in different rounds.

Archive draws: [Erdős #1033/#600 same-triangle slack](https://github.com/eliottcassidy2000/math/blob/51439c7a079c7e5a8b987af50fb5c4866d0ce406/05-knowledge/results/hardy_erdos1033_erdos600_degree_book_triangle_dictionary_20261212.md) keeps two defect counts instead of pooling them; [Kummer sign lifetime](https://github.com/eliottcassidy2000/math/blob/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33/05-knowledge/results/hardy_schanuel_marked_kummer_sign_saturation_and_lifetime_20261212.md) keeps occurrence separate from persistence; the [mod-1613 local-to-global spectral counterexample](https://github.com/eliottcassidy2000/abstract-structures/blob/main/research/hardy-ramanujan-and-ph.md) warns that aggregation may hide a one-factor obstruction. None supplies a new arithmetic result for Witt coefficients or a global shtuka.

## Exact fixed-bank replay (JavaScript)

```js
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const F=1+22*22, index=new Map(),hist=(i,k,f)=>{
 const w=rows[i].q,x=f?1+((f-1)/22|0):0,a=f?((f-1)%22+w[x]+1)%23:0;
 const L=[];for(let c=1;c<23;c++){let j=(c+k)%23;if(!j)continue;let u=c===x?a:w[c],v=j===x?a:w[j];L.push(23*Math.min(u,v)+Math.max(u,v));}
 L.sort((a,b)=>a-b);return String.fromCharCode(...L);
};
for(let i=0;i<rows.length;i++)for(let f=0;f<F;f++){
 let H=hist(i,1,f);let s=index.get(H);if(s===undefined)index.set(H,i*F+f);else if(Array.isArray(s))s.push(i*F+f);else index.set(H,[s,i*F+f]);
}
const groups=[...index.values()].filter(s=>Array.isArray(s)&&s.some(j=>(j/F|0)!==(s[0]/F|0)));

const clean=rows.map((_,i)=>hist(i,1,0)), possible=rows.map(()=>new Set());
const ps=new Set(),pair=(i,j)=>i*506+j;
for(const s of groups){
 const A=[...new Set(s.map(n=>n/F|0))];
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)ps.add(pair(Math.min(A[i],A[j]),Math.max(A[i],A[j])));
 for(const n of s)possible[n/F|0].add(hist(n/F|0,1,n%F));
}
const move=(i,d)=>(M(rows[i].t*inv[d])-1)*23+rows[i].a;
const cc=ps.size;let allFlags=new Set(),ccCount=0,pairs=[];
for(let i=0;i<506;i++)for(let j=i+1;j<506;j++){
 const out=[];
 for(let d=1;d<=11;d++){
  const a=move(i,d),b=move(j,d);
  if(!ps.has(pair(Math.min(a,b),Math.max(a,b))))out.push(0);
  else if(clean[a]===clean[b]){out.push(1);ccCount++;}
  else out.push(8+(possible[a].has(clean[b])?2:0)+(possible[b].has(clean[a])?4:0));
 }
 if(out.some(Boolean)){pairs.push([i,j,out]);out.filter(Boolean).forEach(x=>allFlags.add(x))}
}
const kinds=[i=>i,i=>pop(rows[i].a),i=>G[rows[i].a]===7],bits=n=>n.toString(2).replaceAll("0","").length;
function fixed(r,kind){
 const banned=new Uint8Array(2048), counts={};let bad=0;
 for(const [i,j,out] of pairs){
  if(kind(i)===kind(j))continue;
  let mask=out.reduce((m,v,d)=>m+(v?1<<d:0),0);
  for(let b=mask;b;b=(b-1)&mask){
   if(banned[b])continue;
   let A=0,B=0;
   for(let d=0;d<11;d++)if(b>>d&1){
     const f=out[d];
     if(f===1)continue;
     if(!(f&4))A++;
     if(!(f&2))B++;
   }
   if(A<=r&&B<=r)banned[b]=1;
  }
 }
 let good=[];for(let b=1;b<2048;b++)if(!banned[b]){const n=bits(b);counts[n]=(counts[n]??0)+1;good.push(b);}
 const best=Math.min(...good.map(bits));
 return {best,counts,first:good.find(b=>bits(b)===best),banned:[...banned]};
}
const all=[0,1,2,3,4].map(r=>kinds.map(k=>fixed(r,k)));
if(ccCount||[...allFlags].sort((a,b)=>a-b).join()!=="8,10,12"||pairs.length!==440)throw Error("flags");
const got=all.map(a=>a.map(x=>[x.best,x.counts[x.best]]));
if(JSON.stringify(got)!=="[[[1,11],[1,11],[1,11]],[[2,44],[2,55],[1,11]],[[3,143],[3,165],[1,11]],[[4,319],[3,121],[1,11]],[[4,132],[3,121],[1,11]]]")throw Error("frontier");
console.log(got);
```
