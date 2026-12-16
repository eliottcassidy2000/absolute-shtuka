# Project 04: exact phase distance with a graph of partial calibrations

**PROVED in the finite phase model.** The [single coherent tower](https://github.com/eliottcassidy2000/absolute-shtuka/blob/45b14205babbe566e8df0df584f64d40b60a44af/sources/project04-coherent-cyclic-tower-optimal-fault-distance.md) has nested precision charts. We allow **crossing calibration groups**: the three-power links need not connect the same chart groups as the seven-power links.

Fix a cyclic sheet u mod d and charts i of visible order D_i dividing d. The j report in chart i, in exponent notation, is u*j+a_i mod D_i. The unknown gauge a_i is constrained by a marked edge (i,i',c) to equal a_i' modulo c, where c divides gcd(D_i,D_i'). Known nonzero offsets on edges are harmless if consistent: subtract any one allowed gauge vector, or take differences of gauges. Use labels distinct modulo D_i within each chart. Zero-read charts may still relay calibration. This is a finite additive model of overlap: it does not contend that actual arithmetic units supply arbitrary marked edges.

For q^v exactly dividing d, take the graph induced on charts retaining that entire q^v, with only edges whose calibration includes the entire q^v. In each connected component C, pool the label multiset B_C, let T_C be its size, and let H_C be its largest bucket modulo q. The **exact** minimum distance between distinct sheets after allowing their two gauges is
```
        min_(q | d prime)  sum_(C at q) (T_C - H_C).
```
If chart i has n_i reports with 0<=n_i<=D_i, then the optimal distance over all label choices is exactly
```
        min_(q | d prime)  sum_(C at q) (T_C - ceil(T_C/q)).
```
Both formulas permit different component partitions at different primes. The correction threshold is e+2t < distance, for known erasure positions and t arbitrary wrong reports.

## Why only one graph per prime is needed

Take any nonzero sheet difference and any feasible gauge difference. Multiplying both by an integer preserves all existing matches and all calibration constraints; choose a multiple for which the sheet difference has prime order q. A chart lacking full q^v then sees zero displacement. A chart retaining full q^v can match only one residue bucket modulo q. On an edge at full q^v the common gauge forces the same bucket on both endpoints, and propagation along paths forces one bucket in each component even when an intermediate chart has no matching labels. This proves the lower bound on distance. For equality choose the largest bucket in each component. In the q-adic coordinate choose the gauge given by that prime-order phase times the bucket label, and choose zero in every other primary coordinate. A weak edge compares at most q^(v-1) and therefore cannot see that choice. Strong edges see the same bucket by construction. Inactive charts use zero and match every report. This makes all bucket maxima attainable simultaneously for the minimizing prime. The two-word distance argument then gives the exact adversarial threshold.

## Simultaneously optimal labels with crossed components

Order the charts arbitrarily. For each q-component assign consecutive slots along that component's chosen chart order, and let b_(i,q) count earlier slots in chart i's component. Match these assignments in each individual chart by CRT: label its j-th slot as j+b_(i,q) modulo each primary power of D_i, taking b=0 for primes where the chart is inactive. If two slots coincide in all primary coordinates, their index difference is a multiple of D_i; there is none because n_i<=D_i. For a given q the pooled labels are a consecutive segment modulo q, so every bucket is as balanced as possible. Pigeonhole gives the matching upper bound. This keeps one distinct integer label per slot, despite the different partitions.

For example with four full-order 21-charts and sizes (1,4,2,3), use 3-edges (1,2),(3,4) and crossing 7-edges (1,3),(2,4). The CRT labels can be (0), (7,8,9,10), (15,16), (11,12,13), giving distance 6 instead of the independent-frame optimum 5. With just one label per chart, the same crossed partitions give distance 2; either single-prime network alone gives distance zero overall. A new edge merging q-components of sizes A and B improves the q-distance by exactly 1 iff both remainders mod q are positive and their sum is at most q, and by 0 otherwise. It can buy no more than one unit at any prime, no matter how many charts are on either side.

This is the [noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/exact-vs-noisy-traces) distinction between loss of a digit and failure to agree on a readable digit: only the latter can be repaired by connecting frames. It is not global descent over Spec Z.

## Replay

The first routine implements the CRT construction, the second enumerates all allowable gauges and sheet displacements on small nonnested instances. Run under Node.js.
```js
const mod=(x,m)=>(x%m+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function structural(d,D,N,E){
 const q=[];for(let p=2;p<=d;p++)if(d%p===0&&q.every(t=>p%t!==0))q.push(p);
 const offs=D.map(()=>({})), tally=[];
 for(const p of q){
  let h=p;while(d%(h*p)===0)h*=p;
  const active=D.map(n=>n%h===0), roots=D.map((_,i)=>i);
  const find=i=>roots[i]===i?i:find(roots[i]);
  for(const [i,j,c] of E)if(c%h===0)roots[find(i)]=find(j);
  let value=0,sizes={};
  D.forEach((v,i)=>{if(active[i]){const a=find(i);offs[i][p]=sizes[a]||0;sizes[a]=(sizes[a]||0)+N[i];}});
  for(const n of Object.values(sizes))value+=n-Math.ceil(n/p);
  tally.push(value);
 }
 const labels=D.map((v,i)=>Array.from({length:N[i]},(_,j)=>{
  for(let x=0;x<v;x++)if(q.every(p=>{
   let h=1;while(v%(h*p)===0)h*=p;
   return mod(x-j-(offs[i][p]||0),h)===0;
  }))return x;
  throw Error("CRT");
 }));
 return {labels,delta:Math.min(...tally)};
}
function naive(d,D,A,E){
 let best=Infinity;const w=[];
 function rec(i){
  if(i<D.length){
   for(let x=0;x<D[i];x++){
    w[i]=x;
    if(E.every(([u,v,c])=>u>i||v>i||mod(w[u]-w[v],c)===0))rec(i+1);
   }
   return;
  }
  for(let h=1;h<d;h++)best=Math.min(best,A.reduce((s,a,j)=>s+a.filter(v=>mod(h*v-w[j],D[j])!==0).length,0));
 }rec(0);return best;
}
for(const [d,D,N,E] of [
 [12,[12,6,4],[4,3,3],[[0,1,3],[0,2,4],[1,2,2]]],
 [12,[12,12,12],[3,3,3],[[0,1,4],[1,2,3]]],
 [21,[21,21,21],[1,4,2],[[0,1,3],[0,2,7]]],
 [21,[21,21,21],[1,4,2],[[0,1,21],[1,2,7]]],
 [12,[6,2,3],[3,2,3],[[0,1,2],[0,2,3]]]
]){
 const s=structural(d,D,N,E);
 if(s.delta!==naive(d,D,s.labels,E))throw Error(JSON.stringify(s));
}

```
