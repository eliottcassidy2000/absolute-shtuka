# Exact fault cuts for whole projective-moment packets

This extends the [mixed-precision projective observer](https://github.com/eliottcassidy2000/math/blob/4877587742153e5067f3f1fc180703c489e1c175/research/scalar-angular-projective-moments-exact-erasure-hierarchy.md) and distinguishes it from [independent ratio faults](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bd703bc9391013fff85fe7749956347987ded65d/sources/scalar-angular-prime-power-cycle-fault-cuts.md). A report is **one point**, not one independently corruptible coordinate. The basis observations are exact. No arithmetic identification beyond the stated observer is assumed.

## Exact cut and decoder

Write R=Z/p^H. With the exact basis retained, subtract any fixed representative of its known off-diagonal entries. The remaining unknown is diag(λ_i), up to a scalar. A point v reported at precision h supplies diag(λ_i)v modulo Rv and modulo p^h. It is primitive and has a unit pivot j, so the packet gives (λ_i−λ_j)v_i mod p^h for every i. At digit a let its hyperedge be the set of axes i with h−v_p(v_i)≥a; it is empty when h<a. Packet labels remain distinct, even for identical hyperedges. For any two axes in this hyperedge the packet gives λ_i−λ_j mod p^a, by division of each pivot read to its own precision and subtraction. In particular choosing a different unit pivot does not change the hyperedge.

For target differences λ_i−λ_j requested at digits a, the exact Hamming distance between possible transcripts with different answers is the minimum, over the requests (i,j,a), of the minimum i–j cut in the digit-a hypergraph. A cut pays **one** for each packet whose hyperedge meets both sides. For a target primitive point at precision h, its requests are the pairs from its unit pivot to each other supported axis, at their respective positive precisions h−v_p(v_i). The result thus also prices an entire set of target point motions, provided at least one nontrivial difference is requested.

Proof: For two replies which differ in a target, the residue classes mod p^a of the difference vector separate its two axes. The class of i defines a cut and every crossing packet must differ. Conversely, take a minimum cut and change the diagonal by p^(a−1) on one side and zero on the other. The changed packets are exactly the crossing digit-a packets, independently of the stronger digits that may be observed. This also works at p=2 because the observer is additive, not a unit-ratio observer.

Distance d gives the exact condition 2e+s<d for e erroneous and s erased packets: split the differences of a minimizing pair after erasure to force ambiguity when the inequality fails. For a constructive decoder, split each packet into a directed entrance and exit with a unit-capacity edge, joining all eligible axes to its entrance and exit back to those axes with large capacity. Max-flow gives d(i,j,a) paths disjoint in packet names. Sum differences along each path mod p^a and take a majority of available sums. A single wrong packet then spoils at most one sum, and a single erased packet disables at most one. A single three-axis packet illustrates why replacing its hyperedge by a triangle with three unit edges is wrong: the triangle gives min-cut two, but a single packet erasure disconnects every pair.

## Full bank: closed distance at each digit

Take one packet at precision H for every primitive projective point over R. For 1≤a≤H put
```
N=(p^r−1)p^((r−1)(H−1))/(p−1)
F_a(s)=(p^s−1)p^(s(H−1)+(r−s)(a−1))/((p−1)p^(H−1)).
d_a = N − F_a(1) − F_a(r−1),   r≥2.
```
Indeed, F_a(s) counts packets with their digit-a support wholly on s specified axes: the other coordinates must be divisible by p^(H−a+1), while the vector on the chosen axes must be primitive. Divide the vector count by the free action of R^×. Thus an s|(r−s) cut has capacity N−F_a(s)−F_a(r−s). The function F_a(s) is discretely convex for s≥0: apart from a constant positive factor it equals A^s−B^s with A=p^(H−a+1)>B=p^(H−a)≥1, and its second differences are positive. The maximum noncrossing count occurs at s=1 or r−1, and either endpoint of the requested pair can be isolated. Removing exact basis points from the packet bank changes no cut because their supports are singletons.

For r=3, p=3, H=2, the 117-point bank has distances 104 mod 3 and 72 mod 9. This prices whole corrupt points in a fixed-basis model, not erasure of coordinate axes or an unrestricted projective lifting theorem.

## Exact small replay

```js
function audit(p,H,r) {
 const P=p**H, V=Array.from({length:P**r},(_,i)=>Array.from({length:r},(_,j)=>Math.floor(i/P**j)%P));
 const marks=V.filter(x=>x.find(v=>v%p)===1);
 let distances=[];
 for(let a=1;a<=H;a++){
  const k=p**a;
  const cut=marks.map(x=>x.map(v=>v%(p**(H-a+1))!==0));
  let dm=Infinity,dc=Infinity;
  for(const x of V) if(x[0]===0 && x[1]%k!==0) {
   dm=Math.min(dm,marks.filter(v=>{const j=v.findIndex(u=>u%p);return v.some((u,i)=>(u*(x[i]-x[j]))%P!==0);}).length);
  }
  for(let S=1;S<1<<r;S+=2) if(!(S&2)){
   dc=Math.min(dc,cut.filter(b=>b.some((v,i)=>v&&(S>>i&1))&&b.some((v,i)=>v&&!(S>>i&1))).length);
  }
  const F=s=>(p**s-1)*p**(s*(H-1)+(r-s)*(a-1))/(p**H-p**(H-1));
  const expected=marks.length-F(1)-F(r-1);
  if(dm!==dc||dc!==expected)throw Error([p,H,r,a,dm,dc,expected]);
  distances.push(dm);
 }
 return [p,H,r,marks.length,distances];
}
console.log([[2,2,4],[3,2,3],[2,3,3],[5,1,3],[3,1,4]].map(x=>audit(...x)));
```

The five banks return [91,56], [104,72], [99,84,48], [24], and [26]. Each replay compares direct transcript distance, all separating cuts, and the formula.

## Archive routes

- [Hamming-five relative ramification](https://github.com/eliottcassidy2000/math/blob/028c7767c79ef213d2483cfdbf076c2c4109b686/01-canon/theorems/THM-858-hamming-five-relative-ramification-cut.md) keeps the labels on one side of the finite cut when accounting for overlaps. Here the crossing names are themselves the uncertainty unit; no CRT covering premise is needed.
- [Canonical blocker-word handoff](https://github.com/eliottcassidy2000/math/blob/028c7767c79ef213d2483cfdbf076c2c4109b686/01-canon/theorems/THM-2305-canonical-blocker-word-handoff-hypergraph.md) distinguishes an intrinsic fork from two separately owned transfers. That is the reason to count a multi-axis point exactly once, rather than charge its pairwise shadow.
- [Prime-owner allocation](https://github.com/eliottcassidy2000/math/blob/028c7767c79ef213d2483cfdbf076c2c4109b686/01-canon/theorems/THM-2339-prime-owner-deletion-and-target-allocation-hypergraph.md) keeps an entire coupled subset per block instead of a tournament shadow. Here the coupling is a shared fault, not a joint distance in a word metric.

The same issue arises in recording original Lean witness ports: before using the cut as an arithmetic estimate, specify which named source read returns all coordinates together, and which basis data are actually exact. No absolute-shtuka or Gilbreath solution is claimed.
