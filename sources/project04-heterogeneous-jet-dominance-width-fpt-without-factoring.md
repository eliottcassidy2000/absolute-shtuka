# Heterogeneous jet verification is tractable at bounded dominance width

The [heterogeneous-cap theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff0e61e706ceac121ff1e1c89ec29972b537d172/sources/project04-heterogeneous-truncation-caps-np-complete-verification.md) gives weak NP-completeness in general. Here is a bit-complexity refinement: verification is **fixed-parameter tractable in the dominance width** of the purchased/residual length pairs, and therefore also in the number of distinct attached caps. It applies with whole erasures, substitutions and flagged truncation under the same hypotheses. It is a local readout result, not specialization.

Let h_i be the purchased length and b_i=max(0,h_i−c_i) the floor after its own cap. The relevant partial order is coordinatewise dominance on (h_i,b_i); tie-break equal pairs by label. Let w be its minimum chain-cover size. A chain cover can be obtained by a minimum path cover in the ordered DAG, via bipartite matching. Within equal caps, both coordinates are nondecreasing in h_i, so the number of distinct caps bounds w, not the other way around. The November [Chan–Pak slow ribbon archive](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/chanpak_signed_descent_lifts_20261115/scripts/domtree.py) uses the same coordinatewise exchange idea to prune frontiers after fixing a suffix class. The [named Pascal erasure model](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/meet-closed-erasure-two-loss-chain-or-six.md) warns why the cap and any divisibility witness must stay on the position rather than be globally sorted away.

## Prefix exchange and a fixed-dimensional program

For a clean test on k surviving positions let A=d+L+[R>1 and k≥2] as in the heterogeneous-cap theorem, where R is the tame radical. A bad subset exists iff at least one of the following closed integer systems has a solution:
* k positions with sum h≤A−1 and sum b≤d−1;
* k positions with sum h≤A−1 and sum b≤d, with a named chosen b_i not divisible by R.

For the latter test, try each violating position as forced, remove it from its chain, and subtract its contributions from the three constraints. What remains, in either test, is a cardinality equality and two upper bounds on nonnegative sums. If a chain contributes x items, its prefix of length x minimizes **both sums at once**. Replacing each chosen portion by this prefix preserves cardinality and cannot hurt. A forced position remains forced; one need not preserve divisibility information for any unforced position.

The chain's prefix sums H(x), B(x) are discrete convex. For each chain with m positions use integer variables x,u,v, constrain 0≤x≤m, and impose
```
u ≥ H(j) + h_(j+1)(x−j),    j=0,…,m−1,
v ≥ B(j) + b_(j+1)(x−j),    j=0,…,m−1.
```
At an integer x the maximum on each right side is the exact prefix sum. Empty chains contribute zero. Require the sum of the x's to equal the remaining cardinality and the sums of u,v to meet the reduced budgets. This is an integer program in at most 3w variables and O(N) inequalities. [Lenstra's fixed-dimensional integer programming theorem](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1983i/art.pdf) gives a runtime f(w)·poly(input bits), even after the at most N+1 calls. It retrieves a named bad subset, or certifies that none exists, without a table indexed by numerical jet size. Width one recovers the single shortest-prefix test for the two sums, with the separate named-position test at tame equality.

## No factoring prerequisite

Compute the prime-to-characteristic part m=d/p^v by dividing out p. Testing whether R=rad(m) divides a baseline b **does not require factoring m**. For m>1 let E be any power of two at least the bit length of m. Then
```
rad(m) divides b  iff  b^E ≡ 0 (mod m).
```
Every prime-power exponent in m is smaller than E; conversely a missing prime never divides a power of b. Use repeated squaring modulo m, with O(log log d) modular squarings. This keeps the statement in the ordinary binary-input model even when the degree's factorization is not supplied.

## Prefix-exchange replay

The code enumerates prefix lengths for small banks and compares that combinatorial reduction to every subset. It checks the reduction, not an implementation of Lenstra's algorithm.

```js
function trial(H,C,k,d,R,L,compressed){
 const items=H.map((h,i)=>[h,Math.max(0,h-C[i])]);const A=d+L+ +(R>1&&k>=2);
 if(!compressed){for(let m=0;m<2**H.length;m++){
  let n=0,s=0,b=0,z=false;for(let i=0;i<H.length;i++)if(m>>i&1){n++;s+=items[i][0];b+=items[i][1];z||=items[i][1]%R!==0;}
  if(n===k&&s<A&&(b<d||b===d&&z))return true;
 }return false;}
 function test(forced,q){
  const F=new Map();
  for(let i=0;i<H.length;i++)if(i!==forced){if(!F.has(C[i]))F.set(C[i],[]);F.get(C[i]).push(items[i]);}
  const G=[...F.values()].map(a=>a.sort((x,y)=>x[0]-y[0]));
  const [s,b]=forced<0?[0,0]:items[forced];
  function visit(i,n,h,g){if(h>=A||g>q||n<0)return false;if(i===G.length)return n===0;
   let P=G[i];for(let x=0;x<=n&&x<=P.length;x++){
    if(visit(i+1,n-x,h,g))return true;if(x<P.length){h+=P[x][0];g+=P[x][1];}
   }return false;
  }
  return visit(0,k-(forced>=0),s,b);
 }
 return test(-1,d-1)||items.some(([h,b],i)=>b%R!==0&&test(i,d));
}
let z=3221;
const rand=n=>(z=(Math.imul(z,1664525)+1013904223)>>>0)%n;
for(let t=0;t<8000;t++){
 const n=1+rand(7),h=Array.from({length:n},()=>1+rand(12)),c=Array.from({length:n},()=>1+rand(6)),k=1+rand(n),d=2*(1+rand(8)),L=1+rand(12),R=rand(2)?1:2;
 if(trial(h,c,k,d,R,L,true)!==trial(h,c,k,d,R,L,false))throw Error([h,c,k,d,R,L]);
}
```
