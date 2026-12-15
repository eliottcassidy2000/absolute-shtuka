# Comparison banks stay polynomial when every report serves at most two primes

The [complete-menu squarefree formula](https://github.com/eliottcassidy2000/math/blob/45a36a313921b4dedafc649a900bfd1ebd602ba4/research/witt-complete-comparison-squarefree-three-prime-exact-budget.md) treats complete allowed pairs and, in its broader case, at most two supports per chart. The [rectangular precision matroid](https://github.com/eliottcassidy2000/math/blob/efafc5c19acf967e8b75e5e51601e68541689632/research/heraclitus_witt_overlap_rectangular_precision_matroid_20261215.md) compresses all thresholds for one primary into one matroid. We can combine arbitrarily many primaries with unequal budgets, independently capped or unavailable pairs, and arbitrary nonnegative rational costs, as long as **each purchased report can be used by at most two primaries**. The bound is on reports, not the total number of coefficient primes, and not the number of thresholds one report can serve within a primary.

## Turn deletion bundles of size two into weighted parity

Give each report a separate copy in every primary matroid to which it contributes. For one primary the retained reports must contain a basis of the corresponding matroid: graphic in the squarefree common-precision case, or the link's direct sum of graphic minors in the order-by-precision case. Check feasibility of the full menu first. Then copy-sets of omitted reports must be independent in the **dual** primary matroid, since their complement has to span. Take the direct sum of all these duals. It is linearly representable over the rationals: graphic minors have incidence representations, dual representations come from the orthogonal nullspace, and disjoint blocks give the direct sum.

Each report is either a pair of elements of that direct sum or a single. Pad every single with a separate free coloop, and attach its original price to its pair. Reports with no usable copy can be omitted at once. An omission set is feasible exactly when the union of the corresponding pairs is independent. Maximizing the saved price is therefore **weighted linear matroid parity**, and the complement is the minimum purchase bank. In particular the deterministic polynomial algorithm of [Iwata and Kobayashi](https://arxiv.org/abs/1905.13371) applies. If using its parity-basis form, adjoin a free coordinate when needed to make the rank even. Add zero-price dummy pairs for each pair of distinct coordinate basis vectors, with fresh parallel copies for each dummy. Any even independent union can be completed to a basis using coordinate columns, and the remaining even number of coordinates can be paired; dummy columns cannot improve the saved price. This reduces the independent-pair formulation to the basis formulation without changing the answer.

If only b reports have more than two usable primaries, an exact algorithm uses at most 2^b parity calls: guess which of those reports are omitted. Reject a branch if their copies are dependent in the direct sum; otherwise contract their copies and remove the copies of those forced retained from the deletion menu. The remaining pairs and singletons are handled by the same algorithm. Threshold lists can be compressed before constructing the primary matroids as in the rectangular-precision result. This is a comparison-bank optimizer for a fixed profile, not an optimizer of the profile or a global descent construction.

## A direct formula for missing links at unit cost

For squarefree/common precision and at most two primes per chart, there is an elementary sharper algorithm even if the available graph is not complete. Let S_i be each primary support and let H_ij be the *available* graph induced on S_i∩S_j, including isolated vertices. If the available graph is connected inside every S_i, the minimum unit cost is
```
Σ_i (|S_i|−1) − Σ_(i<j) (|S_i∩S_j|−components(H_ij)).
```
Otherwise the task is infeasible. For the lower bound, no optimum needs a cycle of comparisons within one overlap graph, since deleting a cycle edge preserves both affected supports and affects no other. Thus the maximum double credit for an overlap is its available graphic rank. For the upper bound take a spanning forest of each H_ij. Within a primary, the different overlaps are vertex-disjoint (otherwise a chart would belong to three supports). These forests therefore form a forest in each support and can each be extended to its spanning tree. No extra edge added by an extension can have double credit: an available double-credit edge has both endpoints inside one already connected overlap component. This gives the claimed total and an explicit bank. In the complete case the overlap rank is |S_i∩S_j|−1, as before. The small replay compares the formula with unrestricted exhaustive edge subsets on 1,279 feasible restricted instances.

The maximum-double-credit rule cannot absorb arbitrary prices. If supports are {x,y,a} and {x,y,b}, with x–y priced 100 and the four paths through a or b each priced one per edge, the optimal purchase skips x–y and costs four. The unit-cost optimum would use the shared edge. Weighted parity minimizes the actual price rather than forcing a prescribed amount of sharing.

```js
function counts(S,E,mask=-1){
 let n=S.length,P=[...new Set(S.flat())],r=0,t=0,ok=true;
 function rank(V,ix){
  const root=Array.from({length:n},(_,i)=>i),f=i=>root[i]===i?i:(root[i]=f(root[i]));let d=0;
  E.forEach(([a,b],j)=>{if((mask>>j&1)&&V.has(a)&&V.has(b)){let u=f(a),v=f(b);if(u!==v){root[u]=v;d++;}}}); return d;
 }
 P.forEach(i=>{const V=new Set(S.flatMap((s,j)=>s.includes(i)?[j]:[])); r+=V.size-1;ok&&=rank(V)===V.size-1;});
 for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){const V=new Set(S.flatMap((s,k)=>s.includes(P[i])&&s.includes(P[j])?[k]:[]));t+=rank(V);}
 return {ok,total:r-t};
}
let seed=3274;const R=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);};
let accepted=0;
for(let iter=0;iter<1800;iter++){
 const n=2+R(5),S=Array.from({length:n},()=>[...new Set(Array.from({length:1+R(2)},()=>R(4)))]),E=[];
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(R(4)>0&&S[i].some(u=>S[j].includes(u)))E.push([i,j]);
 const a=counts(S,E); if(!a.ok)continue;accepted++;
 let best=Infinity;
 for(let mask=0;mask<2**E.length;mask++)if(counts(S,E,mask).ok)best=Math.min(best,mask.toString(2).replaceAll("0","").length);
 if(a.total!==best)throw Error(JSON.stringify({S,E,a,best}));
}
console.log(accepted);
```

The [pinned Witt row completion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06e6ea0ce2b6e4e569b9029e5fe0baa0845c88aa/sources/heraclitus-witt-frame-marked-frobenius-overlap-digit-gate-20261215.md) provides neither fixed comparison prices nor these named graph supports. The optimization is a finite model of that interface.
