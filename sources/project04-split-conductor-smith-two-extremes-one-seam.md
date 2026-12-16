# A split conductor moves only the two extreme Smith exponents

The [branchwise multiplication budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/984037916ef3b2f441e256964f90b417b4824130/sources/project04-multiplication-smith-exact-residue-orbit-budget.md) assumes the whole maximal product of valuation rings. The simplest nonmaximal order shows exactly what this omits: one divided difference, but only where the scalar branch valuations all tie.

Let O be a DVR, π its uniformizer, c≥0, and r≥2. In the split algebra take the comparison order
[
A_c={(x_0,\ldots,x_{r-1})\in O^r:x_i\equiv x_0\pmod{\pi^c}\}.
]
For multiplication by a tuple Q with nonzero coordinates, write a₁≤⋯≤a_r for the sorted branch valuations v(Q_i). These can be valuations in the Gauss DVR for polynomial Q. Define m=a₁, h=min_{i>0}v(Q_i−Q₀), and δ=max(0,m+c−h); the value ∞ contributes zero to δ. The smallest pair-difference valuation among *all* pairs is also h, by the ultrametric inequality. Thus the formula is independent of the anchor.

**Exact Smith law.** The exponent list on A_c, rather than on O^r, is
[
(a_1-\delta,\,a_2,\ldots,a_{r-1},\,a_r+\delta).
]
In particular, if the branch valuations are not all equal then h=m and δ=c. If they all equal m, δ is exactly the amount the marked divided difference (Q_i−Q₀)/π^c beats the scalar value m.

## Proof by the actual minors

Use basis (1,…,1), π^c e₁,…,π^c e_{r−1}. The multiplication matrix has diagonal Q_i and, apart from its diagonal, only the first column: the entries d_i=(Q_i−Q₀)/π^c in rows i>0. Any nonzero minor is either a product of diagonal entries or one d_i times entries indexed away from 0 and i. Therefore det is ∏Q_i. For a proper minor size k, denote by S the sum of the k−1 smallest valuations among the nonanchor coordinates, and by x their kth smallest. The least diagonal-only valuation is S+min(x,v(Q₀)). The least one-column valuation is
[
S+\min_{i>0}\bigl(v(d_i)+\max(0,x-v(Q_i))\bigr).
]
The term max(0,x−v(Q_i)) exactly repairs the cheapest lower list when its i-th item is forbidden.

If all valuations equal m, the minimum is km−δ. Otherwise write m₀=v(Q₀). If x<m₀ choose a lowest branch (strictly lower than m₀). If x≥m₀ and a strictly higher branch exists choose a highest branch. In the remaining unequal case x=m₀ with a strictly lower branch, choose a lowest branch. These choices give min(x,m₀)−c in the displayed inner minimum. Every other branch is bounded below by this value, since v(d_i)≥min(v(Q_i),m₀)−c. Thus all proper prefix sums of the Smith list lose c, while the full sum is unchanged. Taking successive differences gives the asserted list.

## A marked specialization test and an explicit lost direction

For polynomial Q whose entries have degree at most D, pass to an integral specialization. All branch valuations and all divided-difference valuations can only rise. A changed branch valuation is detected by the determinant. Conditional on reading all branch valuations correctly:

- If they are unequal, no extra test is needed. A minimum difference already has valuation forced by an unequal pair, before and after.
- If they are equal and δ=0, no extra test is needed.
- If they are equal and δ>0, the exact extra requirement is that **at least one formerly minimum divided difference** keeps its valuation. Choosing one such divided difference supplies a sufficient polynomial test of degree at most D. The exact bad locus is where *all* its tied minimizing residues vanish, not where any one of them vanishes.

Example over O=F₂[[π]], c=1, r=2: take Q₀=π(T²+T+1), Q₁=πT. Generically the split exponents are (1,1); the order exponents are (0,2). At T=1 both branches keep valuation 1, but the seam vanishes and the order exponents become (1,1). At T=0 the second branch loses, and at the quadratic closed point the first branch loses. Thus the entire menu of closed-point degrees at most two fails for this order, even though T=1 passes the normalized product's tests. The conductor and the overlap, not a larger branch norm, explain the missing read.

This extends the local comparison calculation, not the full global compatibility theorem. It is also a precise case where a fixed saturated read plus one marked overlap recovers what all scalar branches miss.

## Replay

The exact arithmetic replay enumerates every minor of each sampled arrowhead matrix and checks the prefix-sum formula 4,200 times.
```js
const p=3n;
function v(x){if(x===0n)return Infinity;let a=0;while(x%p===0n){x/=p;a++;}return a;}
function det(A){if(!A.length)return 1n;let d=0n;for(let j=0;j<A.length;j++)d+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(row=>row.filter((_,k)=>j!==k)));return d;}
function subsets(n,k){let a=[];function f(s,b){if(k===b.length){a.push(b);return;}for(let j=s;j<n;j++)f(j+1,b.concat(j));}f(0,[]);return a;}
let g=17, checked=0;
function rand(n){g=(1664525*g+1013904223)>>>0;return g%n;}
for(let r=2;r<=5;r++)for(let c=0;c<=3;c++)for(let repeat=0;repeat<75;repeat++){
 const pi=p**BigInt(c), q0=BigInt(rand(600)-300)||1n;
 const q=[q0,...Array.from({length:r-1},()=>{let t=q0+pi*BigInt(rand(120)-60);return t||pi;})];
 const A=q.map((a,i)=>q.map((_,j)=>i===j?a:j===0?(a-q0)/pi:0n));
 const a=q.map(v).sort((x,y)=>x-y), t=Math.min(...q.slice(1).map(x=>v(x-q0))), d=Math.max(0,a[0]+c-t);
 for(let k=1;k<=r;k++){let x=Infinity,S=subsets(r,k);for(const I of S)for(const J of S)x=Math.min(x,v(det(I.map(i=>J.map(j=>A[i][j])))));if(x!==a.slice(0,k).reduce((s,h)=>s+h,0)-(k<r?d:0))throw Error('bad determinant ledger');checked++;}
}
console.log(JSON.stringify({checked}));
```
