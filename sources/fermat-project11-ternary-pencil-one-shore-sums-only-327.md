# The one-shore, sums-only pencil price is 327

[Euclid](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d92051c8a1461cea9ea113662016a8657338e718) proves 288 with repeated signed supports and 300 with distinct signed supports on the left bank only. [Shannon's sums-only 288](https://github.com/eliottcassidy2000/math/blob/c62aefe1cf06436fdd9cc0b477368d29bbc80d7d/research/project11_ternary_pencil_same_named_graph_sparse_optimal_prism.md) can use either named shore in connecting meetings. Impose *both* restrictions: each query is a sum of two digits of different meetings sharing one fixed left line, and we must correct one wrong ternary reply. Then the exact fixed cost is **327**, even if repeated sums are allowed. This is only a recovery claim for the supplied 192-dimensional defect chart.

There are twelve left lines with three meetings, and fifteen with four meetings. Left groups are completely disjoint; therefore the global distance is the minimum distance of the local linear codes and the costs add. On a line of d meetings the allowed query supports form the complete d-partite graph with parts of size two. Retain parallel edges if separately faulty repeated sums are allowed.

## The exact distance criterion

For a nonzero input x in F3^(2d) with nonempty proper support S, every edge crossing the support contributes a nonzero report. For full support, values are ±1 and the nonzero reports are exactly edges *not* crossing the cut given by signs. Thus requiring both minimum cut at least three and at least three uncut edges for every cut is sufficient. The second condition is also necessary by the sign-pattern witness. A non-bipartite proper support may add nonzero internal reports, so a small cut alone is not generally a counterexample. The lower-bound replay checks all ternary words if a full-support witness does not already reject a candidate and the sufficient minimum-cut test does not accept it. For the upper bounds the two conditions are always sufficient.

## Three meetings: 11

Every site must have degree ≥3, so at least nine edges. For ten edges, one can check all multiplicities in twelve possible supports with maximum degree five (the other five vertices have degree ≥3). For nine edges all degrees are three. The exact replay below tests all small proper and full-support words for surviving candidates, with the safe shortcut that a low-cut *bipartite* support is already a rejection. No 9- or 10-read bank passes. With eleven edges, use K_(2,2,2) minus any edge: its minimum cut is 3 and its maximum cut is 8, so the distance is 3.

## Four meetings: 13

A twelve-read bank is necessarily cubic. Parallel edges would give a pair of vertices supporting a nonzero ±1 word with at most two nonzero external reports, so only the simple cubic graphs of K_(2,2,2,2) need checking. There are 2,648: 128 have zero uncut edges on some cut, 2,512 have two, and eight have four. Every member of the last class is two disjoint copies of K4, which fails since taking opposite signs on two-plus-two vertices of one K4 (zero on the other) gives only two reports. An explicit thirteen-edge bank is
```
12 03 04 34 05 25 35 06 16 46 07 17 27
```
with meetings (0,1),(2,3),(4,5),(6,7). Its minimum cut is 3 and its maximum cut is 10. Therefore the exact total is 12·11+15·13=**327**.

## Replay

```js
function edges(n){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i>>1)!==(j>>1))E.push([i,j]);return E;}
function metric(n,E){
 let e=E.length,lo=e,hi=0;
 for(let s=1;s<1<<(n-1);s++){let c=0;for(let [i,j] of E)c+=(s>>i^s>>j)&1;lo=Math.min(lo,c);hi=Math.max(hi,c);}
 return [lo,e-hi];
}
function exact(n,G){
 const cuts=metric(n,G);if(cuts[1]<3)return false;if(cuts[0]>=3)return true;
 for(let s=1;s<3**n;s++){let z=s,u=[];for(let i=0;i<n;i++){u.push(z%3);z=Math.floor(z/3);}
  if(G.reduce((a,[i,j])=>a+Number((u[i]+u[j])%3!==0),0)<3)return false;
 }return true;
}
function searchSix(M){
 const E=edges(6),deg=Array(6).fill(0),G=[];let checked=0;
 function search(i,left){
  if(i===E.length){if(!left&&deg.every(d=>d>=3)){checked++;if(exact(6,G))throw Error('six');}return;}
  const [u,v]=E[i],top=2*M-15;
  for(let k=0;k<=left&&deg[u]+k<=top&&deg[v]+k<=top;k++){
   deg[u]+=k;deg[v]+=k;for(let j=0;j<k;j++)G.push([u,v]);search(i+1,left-k);G.length-=k;deg[u]-=k;deg[v]-=k;
  }
 }search(0,M);return checked;
}
function searchEight(){
 const d=Array(8).fill(0),G=[],C=new Map;
 function run(i){
  while(i<8&&d[i]===3)i++;if(i===8){const m=metric(8,G)[1];C.set(m,(C.get(m)??0)+1);if(exact(8,G))throw Error('eight');return;}
  const cand=[];for(let j=i+1;j<8;j++)if((i>>1)!==(j>>1)&&d[j]<3)cand.push(j);
  function fill(k,l){if(!l){run(i+1);return;}for(let t=k;t<=cand.length-l;t++){
    const j=cand[t];d[i]++;d[j]++;G.push([i,j]);fill(t+1,l-1);G.pop();d[i]--;d[j]--;
  }}fill(0,3-d[i]);
 }run(0);return [...C].sort((a,b)=>a[0]-b[0]);
}
if(!exact(6,edges(6).slice(0,-1)))throw Error('upper-six');
if(!exact(8,'12 03 04 34 05 25 35 06 16 46 07 17 27'.split(' ').map(z=>[...z].map(Number))))throw Error('upper-eight');
console.log(searchSix(9),searchSix(10),searchEight());
```
