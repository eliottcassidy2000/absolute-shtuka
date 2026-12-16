# Joint exchange faults and an integral reserve budget

Work in the [weighted exchange filtration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35cf44f0224e36a73c9d7b8f0e874d68e2bca1bf/sources/ferrers-exchange-smith-valuation-filtration.md). At each prime \(p\), exchange edges and the coefficient vertices enter at their prescribed valuation heights. Start with a connected exchange graph \(G\); calls to restore or delete edges always refer to the same labelled graph. Write \(c(H_h)\) for the number of components of the height-\(h\) sublevel graph, and \(L_H\) for its integral move lattice using the entire menu \(H\).

If a deletion set \(F\) leaves \(G-F\) connected, its exact extra local index is
\[
 v_p([L_G:L_{G-F}])=\sum_{h\ge0}\bigl(c((G-F)_h)-c(G_h)\bigr).
\]
The sum is finite. For a single deleted edge of height \(t\) with endpoints \(u,v\), let \(b\) be the earliest height at which \(u,v\) connect in \(G-e\). Then the answer is exactly \((b-t)_+\). If no replacement path exists the exchange rank itself drops. For multiple deletions, the full loss is **supermodular** as a function of the deleted edge set, with disconnection treated as infinite loss. So one-edge audits never overestimate joint loss and can underestimate it by an arbitrary number of digits.

The index formula sums the Smith bar lengths from the preceding theorem: the number of live bars at height \(h\) is \(c(H_h)-1\) once any vertex has entered. Vertex births are unchanged by edge deletions, so the common infinite bar cancels. Under one edge deletion, the component count changes precisely at the heights at which that edge has entered but its replacement path has not. For supermodularity, at each height the number of components equals the vertex count minus the dimension of the span of the ordinary incidence columns of surviving edges. Dimension of a span is submodular by the dimension identity and containment of spans, so its complement after deletion is supermodular. Sum over heights. These are differences of **full finite lattice indices**, not a claim that starting a bar higher changes the modulus-\(p^k\) dimension in the same way.

Example: three zero-valuation vertices form a triangle. A fourth vertex of valuation \(k>0\) joins two particular vertices of that triangle by primitive edges of height \(k\). Delete both height-zero triangle edges incident to one of those two vertices. Either deletion alone costs zero digits; together they cost exactly \(k\). The same four named vertices witness every possible size of this gap. Choosing the reserve via endpoint counts alone would miss it.

### Exact fault criterion and greedy restoration

To preserve the whole exchange lattice under any \(r\) edge deletions, every nontrivial component of every sublevel graph at each relevant prime must have edge connectivity at least \(r+1\). For the rational guarantee also check the full graph. This follows from the index formula and the cut definition of edge connectivity: any cut witnessing a component split creates a strictly positive summand, or an infinite obstruction if the split is permanent.

Conversely, with an already connected base and a deterministic reserve menu, the **gain** from adding exchanges is monotone submodular. For a reserve set \(S\), use the global gain \(\log[L_{G+S}:L_G]\), the sum of the recovered local indices weighted by \(\log p\). The change from adding one edge is the number of heights at which it joins distinct components; that cannot increase after more edges were added. Thus with a budget of \(b\) extra exchanges, greedy obtains at least \(1-(1-1/b)^b\) times the optimal log-index gain. At every step the optimum's remaining gain is bounded by the sum of its at most \(b\) single-edge marginal gains, which proves the recurrence. This uses the actual available exchanges, not independently chosen local repairs. It does not imply that greedy finds a spanning tree realizing all local optima.

This is a joint-fault calculation in the exchange layer, not a consequence about the full Lean size bound.

```js
const V=[0,0,0,4],E=[[0,1,0],[0,2,0],[1,2,0],[0,3,4],[1,3,4]];
function c(h,F){
 const P=V.map((_,i)=>i),f=i=>P[i]===i?i:(P[i]=f(P[i]));
 E.forEach(([i,j,t],k)=>{if(t<=h&&!(F>>k&1))P[f(i)]=f(j)});
 return new Set(V.map((v,i)=>v<=h?f(i):-1).filter(i=>i>=0)).size;
}
const loss=F=>c(4,F)>1?Infinity:V.reduce((s,_,h)=>s+c(h,F)-c(h,0),0);
if(loss(1)!==0||loss(2)!==0||loss(3)!==4)throw Error("joint");
for(let a=0;a<1<<E.length;a++)for(let b=0;b<1<<E.length;b++)
 if(loss(a)+loss(b)>loss(a|b)+loss(a&b))throw Error("supermodular");
console.log([loss(1),loss(2),loss(3)]);
```
