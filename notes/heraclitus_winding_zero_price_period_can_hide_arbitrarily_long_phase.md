# Zero-excess winding targets can hide an arbitrarily longer full price period

**PROVED**, matching the two opposite period bounds in [the critical-component gcd theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f56977b4817c72fe7f18b5bf16c5d2a5bf7e744/notes/marked-winding-critical-component-gcd-exact-rooted-period.md) on the same graph. The [general residue-lift law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2f69cc4fffba1905256133e62e0851a9f163fdc/notes/marked-winding-general-graph-eventual-price-and-critical-residue-lifts.md) retains transportation in the price. Here the count of targets at slope, even read for **every** target, loses an arbitrarily large phase. This is an exact local clock model, not arithmetic descent.

## Construction and exact price from the start

For any integers M≥3, 2≤d<L with d dividing L, and bridge length ℓ≥1, join two disjoint forward rings of windings d,L by an ℓ-edge zero-winding path. The rings have lengths Md,ML. At the L-ring attachment, add a unit-winding ring of length M+1 (M forward steps and one zero step). Every edge is an unweighted clock comparison; all rings can attach at label 0. The graph is saturated because the third ring winds 1. Its two fastest components have gcds d,L and least slope M.

For integer n≥0 let C(n) be the least number of traversals of a single closed walk with winding n, with free basepoint. Put
```
r_j(n) = n mod j in {0,…,j−1},
F_j(n) = min(r_j(n), (2M+1)(j−r_j(n))).
```
Then the exact excess is
```
C(n)−Mn = 0                                    if d divides n,
           min(F_L(n), 2ℓ + F_d(n))            otherwise.
```
For negative n reverse the walk. Consequently the zero set has exact period d, but the whole excess has exact period L, not merely an eventual upper bound. In fact, the excess is **exactly one iff n≡1 mod L** for nonnegative n, regardless of the positive bridge length: this single level reads the phase that the zero-level test misses. The ratio L/d can be arbitrarily large. Conversely the same critical gcds with no bridge would not realize the argument: transporting the unit and the d-rung at zero toll would flatten it to period d.

**Proof.** Each ring has constant integer net multiplicity around its edges; every crossed bridge edge costs at least twice because it has zero net multiplicity. Relative to slope M, z net turns of the unit ring contribute z if z≥0 and (2M+1)|z| if z<0. Every critical ring contributes nonnegative excess, with zero for forward traversals. On the right side alone the unit turn must satisfy z≡n mod L, so its best cost is F_L. The two optimizers z=r_L and z=r_L−L lift via a nonnegative number of L turns (valid also for small n). The left ring alone costs Mn exactly when divisible by d. Otherwise any mixed itinerary must traverse the bridge twice and its unit turns satisfy z≡n mod d. This gives 2ℓ+F_d as a lower bound. Take the minimizing z in {r_d,r_d−d}, spend the residual using forward d-turns, and retrace the bridge. This realizes the bound if there is a positive number of d-turns. If the minimizing choice uses zero d-turns, then n=r_d<d, and the pure right itinerary costs at most that choice without the bridge. It already wins. No other itineraries can do better.

## Check beyond the series

The replay uses breadth-first search in the physical vertex × integer winding graph on 36 different clocks, and compares 846 exact targets with the formula. Any nonzero-winding optimum visits at least one of the two attachment vertices, so it is safe to take just those two starts. The replay places the summed integer winding on one edge of each ring; this is a change of vertex potential from normalized raw clock labels and preserves all closed-walk targets.

```js
function fixture(M,d,L,ell){
 const A=[[],[]];
 const add=(u,v,w)=>{A[u].push([v,w]);A[v].push([u,-w]);};
 function ring(v,len,n){
   let u=v; for(let i=1;i<len;i++){const j=A.push([])-1;add(u,j,0);u=j;}add(u,v,n);
 }
 ring(0,M*d,d);ring(1,M*L,L);ring(1,M+1,1);
 let v=0;for(let j=1;j<=ell;j++){const u=j===ell?1:A.push([])-1;add(v,u,0);v=u;}
 const K=3*L, cap=M*K+L, C=Array(K+1).fill(Infinity);
 for(const root of [0,1]){
   const queue=[[root,0,0]], visited=new Set([root+",0"]);
   for(let i=0;i<queue.length;i++){
     const [u,k,t]=queue[i]; if(u===root&&k>=0&&k<=K) C[k]=Math.min(C[k],t);
     if(t===cap)continue;
     for(const [x,w] of A[u]){
       const key=x+","+(k+w);if(visited.has(key))continue;
       visited.add(key);queue.push([x,k+w,t+1]);
     }
   }
 }
 const f=(n,k)=>{const r=k%n; return Math.min(r,(2*M+1)*(n-r));};
 for(let k=0;k<=K;k++){
   const E=k%d?Math.min(f(L,k),2*ell+f(d,k)):0;
   if(C[k]!==M*k+E)throw Error([M,d,L,ell,k,C[k],M*k+E]);
 }
 return K+1;
}
let checks=0;
for(const M of [3,4])for(const d of [2,3,4])for(const m of [2,3])
 for(const ell of [1,2,7]) checks+=fixture(M,d,d*m,ell);
if(checks!==846)throw Error(checks);
```

**Concurrent comparison.** [Riemann’s four-ring cactus](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1967b1b22753e49c7636b529924e4f4c954bae4/notes/marked-winding-free-price-period-beyond-zero-set.md) independently separates the two periods and supplies a general CRT test on price sublevels. The three-ring clock above gives the price at every signed target (by reversal), allows any proper divisibility pair d|L, and displays the dependence on the actual bridge length.
