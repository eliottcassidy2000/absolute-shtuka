# Nested primary clocks admit an exact optimal anchor path

Combine the [nested primary radius rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d07d58c477ef7a327ab063f57287af71e6377f2/sources/witt-clock-nested-primary-radius-exact-graph-realizability.md) with the [unequal digit gluing test](https://github.com/eliottcassidy2000/math/blob/721b858be1864d9038e35aaf1e125ae7185f5c9d/research/witt-clock-joint-precision-profile-pairwise.md). Unlike the [minimum cut for bipartite conflict graphs](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f203f1f027e78d53167b7a7c20105a1401e7bb3/sources/witt-precision-bipartite-exact-cut-optimization.md), the method here works with triangles in the conflict graph. It uses the common chain of coefficient subgroups, not an orientation of conflict edges.

One clock i has order ℓ^(e_i), individual cap C_i, and nondecreasing utility U_i(k_i) at its chosen precision 0≤k_i≤C_i. Subtract the constants U_i(0) when scoring. The symmetric radius w_ij limits the smaller requested precision: min(k_i,k_j)≤w_ij. The input is a valid nested radius table; concretely, agreement through digit t propagates along a path whenever every intermediate order contains the smaller subgroup of the endpoint pair. This is true for the exact nested Witt clocks in the linked primary result. Then maximizing total additive utility and recovering a witnessing precision profile takes a longest path with **at most n+1 states per breakpoint**. The number of breakpoints is at most n+binom(n,2), independent of the magnitude of the caps.

## One anchor, and why it can absorb all smaller compatible clocks

At digit t, for any available anchor i (C_i≥t) define
```
A_i(t) = {h : e_h≤e_i, C_h≥t, w_ih≥t},
w_ii=∞.
```
Use a dummy anchor with empty set. The set A_i(t) is pairwise compatible: two members agree via the intermediate clock i at the order of the smaller member. Every nonempty legal active set at this digit is contained in A_i(t) for any member i of largest order. Replacing a set by its entire A_i(t) need not be safe in an arbitrary radius table, but here it is safe **simultaneously at every digit**.

Indeed the original active sets are nested as t increases. If i is the anchor at t and j the anchor at t+1, then e_j≤e_i and w_ij≥t, because both were active at t. For each h in A_j(t+1), h and i agree through t via j: the order of j is at least that of h. Thus A_j(t+1)⊆A_i(t); the enlarged sets remain nested. Conversely any sequence of anchors obeying this one transition rule gives a legal nested profile. Once the path uses the empty anchor it cannot return to a real one. Nondecreasing utilities mean the enlargement does not hurt.

## Compress without paying for large digit caps

Sort the positive caps and finite radii at most the largest cap into distinct endpoints 0<t_1<...<t_B, with t_0=0. On each band of digits (t_(b−1),t_b], the eligibility and agreement graph are constant. Any valid profile may fill the whole band for every clock that is active at its first digit: inside the band no pair can newly conflict, no cap is crossed, and the next band's active set was already a subset of that first set. Hence an optimum can be taken constant on each band before selecting anchors.

Give anchor i on band b weight
```
Σ_(h∈A_i(t_b)) (U_h(t_b)−U_h(t_(b−1))).
```
Transition to j at the next band when e_j≤e_i and w_ij≥t_b, or to the empty state. This is exactly the containment proof above across the band boundary. A layered longest path gives the optimum in O(B n²) comparisons and utility evaluations after sorting. Backtracking gives each clock its last band's endpoint, or zero if never active. Under the original clock hypotheses the unequal-precision gluing theorem then gives the integral frame. These bounds assume the utility can be evaluated at a named endpoint; no iteration over all digits is needed.

Already one-digit tables may have a nonbipartite conflict graph. For example, take one order-ℓ clock agreeing with three mutually incompatible order-ℓ² clocks. The high-order conflict triangle prevents direct application of the bipartite cut theorem, but an anchor simply retains the low clock and whichever high clock has most utility. Across several bands the optimal choice may depend on later gains, which is why this is an anchor path rather than a greedy choice.

## Replay

The randomized fixture uses marked low subgroup layers; at each digit a pair reads all layer labels up to its smaller order. This generates only valid nested tables. The compressed optimizer and its returned profiles were checked against exhaustive profiles on 900 such fixtures.

```js
function optimize(E,C,W,U){
 const n=E.length,M=Math.max(0,...C),ends=[...new Set([...C,...W.flat()].filter(t=>t>0&&t<=M))].sort((a,b)=>a-b);
 function eligible(i,t){return i===n?[]:E.flatMap((e,h)=>e<=E[i]&&C[h]>=t&&W[i][h]>=t?[h]:[]);}
 let dp=Array(n+1).fill(0),parent=[],banks=[],left=0;
 for(const t of ends){
  const A=Array.from({length:n+1},(_,i)=>eligible(i,t)),P=[],z=Array(n+1).fill(-Infinity);
  for(let j=0;j<=n;j++){
    if(j<n&&C[j]<t)continue;
    const gain=A[j].reduce((s,h)=>s+U[h](t)-U[h](left),0);
    for(let i=0;i<=n;i++){
      if(parent.length&&j!==n&&(i===n||E[j]>E[i]||W[i][j]<left))continue;
      if(dp[i]+gain>z[j]){z[j]=dp[i]+gain;P[j]=i;}
    }
  }
  parent.push(P);banks.push(A);dp=z;left=t;
 }
 let j=dp.indexOf(Math.max(...dp)),score=dp[j],K=Array(n).fill(0);
 for(let h=ends.length-1;h>=0;h--){for(let i of banks[h][j])K[i]=Math.max(K[i],ends[h]);j=parent[h][j];}
 return {score,K};
}
let seed=731;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*m);}
for(let t=0;t<900;t++){
 let n=2+rnd(5),E=Array.from({length:n},()=>1+rnd(3)),C=E.map(()=>rnd(6));
 let labels=E.map(()=>Array.from({length:3},()=>Array.from({length:5},()=>rnd(3))));
 let W=E.map((e,i)=>E.map((f,j)=>{for(let k=0;k<5;k++)for(let u=0;u<Math.min(e,f);u++)if(labels[i][u][k]!==labels[j][u][k])return k;return Infinity;}));
 let P=E.map(()=>{let a=[0];for(let j=1;j<=5;j++)a.push(a.at(-1)+rnd(9));return a;});let U=P.map(a=>i=>a[i]);
 let m=-1,K=[];
 function go(i,v){if(i===n){m=Math.max(m,v);return;}for(let k=0;k<=C[i];k++)if(K.every((h,j)=>Math.min(h,k)<=W[i][j])){K.push(k);go(i+1,v+U[i](k));K.pop();}}
 go(0,0);
 const q=optimize(E,C,W,U);
 if(q.score!==m||q.K.reduce((v,k,i)=>v+U[i](k),0)!==m||q.K.some((k,i)=>k>C[i]||q.K.some((v,j)=>Math.min(v,k)>W[i][j])))throw Error(JSON.stringify({E,C,W,m,q}));
}
```

This selects compatible precisions of supplied finite local clocks. It identifies neither a common arithmetic height across primes nor clocks supplied by the released Witt-frame completion.
