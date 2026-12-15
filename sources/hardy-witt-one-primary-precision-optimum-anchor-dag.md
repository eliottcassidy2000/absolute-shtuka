# Optimal unequal Witt precision for nested primary clocks

The [nested primary radius rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d07d58c477ef7a327ab063f57287af71e6377f2/sources/witt-clock-nested-primary-radius-exact-graph-realizability.md) implies a polynomial exact optimizer for all additive nondecreasing utilities, even when the compressed conflict graph is not bipartite. No assumptions on digit caps or utility slopes are needed beyond monotonicity and being able to evaluate utility at specified integers.

Let chart i have coefficient order ℓ^(e_i), cap c_i, and utility U_i. Let w_ij be the simultaneous repair radius. At digit d draw the agreement graph w_ij≥d. Compatibility at digit d propagates along paths all of whose charts contain the smaller endpoint subgroup. Define the capped star of anchor a at digit d by
    S_d(a) = { i : c_i≥d, e_i≤e_a, w_ai≥d },
with w_aa infinite. The anchor itself must satisfy c_a≥d. Add an empty anchor giving the empty set.

1. Every feasible nonempty active set has a highest-order anchor and is contained in its star.
2. Every star is pairwise compatible: for any two of its members use the length-two path through that highest-order anchor.
3. If a was an anchor at digit d, one may move to b at digit d+1 iff c_b≥d+1 and b∈S_d(a), or move to the empty anchor. The empty anchor can only stay empty. Under that move S_(d+1)(b)⊂S_d(a): any member i agrees with b at depth d, and the path i–b–a propagates agreement to a since e_i≤e_b≤e_a.

Any original feasible precision profile induces such an anchor path; replacing each active set by its full star never decreases utility and still gives nested sets. Conversely nested stars give a feasible profile, and the pairwise local descent theorem supplies its frame. Reward for state a at digit d is Σ_(i∈S_d(a)) (U_i(d)−U_i(d−1)). Therefore a longest-path calculation on this layered DAG gives the exact optimum.

## Strong compression in the digit axis

Cut the digit axis only where a cap or pair radius is crossed (at c_i+1 and w_ij+1). Stars and available anchors are constant throughout each resulting block [l,r]. Once a first anchor is chosen in that block, all later stars in the block would be subsets of it. Keep that first anchor for the whole block: reward can only increase, and any next block's anchor was in the original last star, so the outgoing transition is still allowed. Thus one state per anchor per breakpoint block suffices. Use block reward Σ_(i∈S_r(a)) (U_i(r)−U_i(l−1)), with next-state membership tested at r. The arithmetic runs in O(n⁴) for n clocks by a direct O(n²)-per-block implementation, independent of the magnitudes of the digit caps except arithmetic and utility evaluation. Backtracking returns a precision vector.

For equal coefficient orders this reduces still further: choose one clock a of largest retained precision, raise it to its cap (the other levels cannot overtake its previous level), and fill all other charts to min(c_i,c_a,w_ai). The star argument guarantees feasibility. Maximizing over the n choices of a uses O(n²) utility evaluations.

The arbitrary multi-prime [precision hardness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/740c999bd53ac1f6f65d0ec109ad303b2867c4c3/sources/hardy-witt-precision-threshold-cover-and-almost-bipartite-cut.md) is not contradicted: without nested primary orders the star argument fails. This selects budgets for a given radius table, not physical tests for verifying that table or a global height bound.

## Replay

The following compares the compressed DAG with every precision vector in 2,500 small cases, generating valid path-rule radius tables by nested equality of labeled prefixes.

```js
(function replay(){let seed=7331,rand=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)%n), count=0;
for(let tr=0;tr<2500;tr++){let n=2+rand(5),e=Array.from({length:n},()=>1+rand(3)),c=e.map(()=>1+rand(4)), d=Math.max(...c),x=e.map(a=>Array.from({length:a},()=>Array.from({length:d},()=>rand(3)))),w=e.map((a,i)=>e.map((b,j)=>{let t=0;while(t<d&&Array.from({length:Math.min(a,b)},(_,h)=>x[i][h][t]===x[j][h][t]).every(Boolean))t++;return t;})),U=c.map(a=>{let z=[0];for(let j=1;j<=a;j++)z.push(z[j-1]+rand(6));return z});let best=0,ks=[];
function brute(i,v){if(i===n){best=Math.max(best,v);return;}for(let k=0;k<=c[i];k++)if(ks.every((z,j)=>Math.min(z,k)<=w[i][j])){ks.push(k);brute(i+1,v+U[i][k]);ks.pop();}}
brute(0,0);let B=[...new Set([1,d+1,...c.map(z=>z+1),...w.flat().map(z=>z+1)])].sort((a,b)=>a-b), D=null;
for(let z=0;z<B.length-1;z++){let lo=B[z],hi=B[z+1]-1;let nd=Array(n+1).fill(-Infinity);for(let i=0;i<=n;i++){if(i<n&&c[i]<hi)continue;
let gain=i===n?0:e.reduce((s,v,j)=>s+(v<=e[i]&&c[j]>=hi&&w[i][j]>=hi?U[j][hi]-U[j][lo-1]:0),0);
if(D===null){nd[i]=gain;continue}for(let j=0;j<=n;j++)if(i===n||(j<n&&e[i]<=e[j]&&w[i][j]>=lo-1))nd[i]=Math.max(nd[i],D[j]+gain);
}D=nd;}
if(Math.max(...D)!==best)throw Error([tr,best,D]);count++;}return count;})();
```
