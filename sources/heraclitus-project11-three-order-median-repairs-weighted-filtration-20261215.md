# A geodesic median repairs the three-order bias in filtration averaging

**Exact tripod theorem and finite-dimensional filtration consequence.** This is not a statement about a weighted call site in the released arithmetic proof, or a global shtuka construction.

## Source hooks, pinned at the current reading edition

Incoming reading-edition revision [b1402ff2](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/b1402ff2e1a2d7e428cc19fecb5a4a1a096088e8) extends the prior d9c7d2b baseline with separate filtration identities/opposition, grid lifts, and verification receipts. [FiltrationCone.lean](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b1402ff2e1a2d7e428cc19fecb5a4a1a096088e8/RationalAbc/LocalEstimate/FiltrationCone.lean) writes the original distance identity as dist_sq_eq_mixedMoments. The pinned original [M68411 w561736](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M68411.lean#L25-L45) expresses dist² as the two diagonal mixed moments minus twice the joint one. In original [M99878 w541394](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M99878.lean#L10-L24), the half-rescaled box sum is identified with the metric midpoint using the interpolation uniqueness declaration v767560.w626702; w823686 gives its step formula. The [two prior source crosswalks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/796b78139a2b1e3b7a0233578bf3a27824b81a0d/sources/heraclitus-project11-filtration-associator-and-common-midpoint-20261215.md) and [weighted threshold note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/afff8421ba4262d9f4468f44613bd5ac840aa15c/sources/project11-filtration-weighted-midpoint-threshold-and-order-bias.md) identify the three bracketed filtrations, pairwise geodesics and common center. I inspected the pinned declarations, not a fresh Lean compilation of the reading edition.

## The order repair works on any metric tripod, with unequal lengths allowed

Let x_i be on three distinct rays from a center O, at radii L_i. Give them weights w_i≥0 summing to one, and set m_i=w_i L_i. On ray i at distance t, the squared distance objective differs from its value at O by t²+2t(Σ_j m_j−2m_i). The weighted minimizer is O unless one m_i exceeds the sum of the others; in that case it lies on that heavy ray at distance m_i−Σ_{j≠i} m_j. The radius never exceeds L_i. For the Project 11 common-midpoint fixture, the intrinsic minimizer in the ambient filtration space is known to lie on this tripod by the weighted threshold argument; we do not use a projection claim for arbitrary ambient spaces.

Form three chained interpolations Y_k by combining the two other points with their relative weights, then interpolating toward x_k with weight w_k. A zero-weight stage can be skipped. The signed radius toward ray k is m_k−|m_i−m_j|; when negative, the point is on the heavier initial ray. This follows by cancellation along the geodesic through O, with the first-stage denominator canceled by its total weight in the second stage.

* When no m_i exceeds the sum of the others, those three signed radii are nonnegative. The three candidates have one point on each ray (possibly O), so their **geodesic median** is O.
* With a strict majority, the two orders whose last point is not that majority both give the exact minimizer. The third may overshoot. The geodesic median of the three is the common value of the two correct ones.

Thus one may replace a chain by **the geodesic median of the three choices of last point**. It needs no ternary primitive: given A,B,C in the tripod, the median is the point of [A,B] at distance (d(A,B)+d(A,C)−d(B,C))/2 from A; when A=B return A. All required operations are distances and the uniquely defined binary geodesic interpolation. This is not coordinatewise median of step labels. Nor is a second squared average a substitute: with equal leaf lengths normalized to one and weights (7,5,4)/16, chain radii on the three rays are 6/16,2/16,2/16. Their equally weighted squared average moves 1/24 along the first ray even though the original correct output is O. At equal weights on the 53/59/73 Dujella fixture, the median restores the shared grade 3/2 and removes exactly the δ/6 squared penalty, δ=1 in that fixture.

The independent [sequential schedule result](https://github.com/eliottcassidy2000/math/blob/647b711d649f6e5ddf24a4f11fb83a3469013d57/research/project11_filtration_tripod_all_schedules_and_shuffle_tail.md) studies how far chains can wander when repeated copies are reordered; the median here is an exact deterministic repair for three weighted directions. The fact that it uses only binary operations does not make it a new call in the Lean proofs or repair arithmetic intersection across places.

## Exact replay

40625 integral cases: all triples of lengths 1 through 5, all weights of denominator 24. The stored radius uses denominator 24 (the test need not use floating-point interpolation).

~~~js
const D=24;
const dist=(a,b)=>a[0]===b[0]?Math.abs(a[1]-b[1]):a[1]+b[1];
const point=(i,t)=>t===0?[-1,0]:[i,t];
const at=(a,b,x)=>{
 if(!x)return a;
 if(a[0]===b[0])return point(a[0],a[1]+Math.sign(b[1]-a[1])*x);
 return x<=a[1]?point(a[0],a[1]-x):point(b[0],x-a[1]);
};
let count=0;
for(let l=1;l<=5;l++)for(let m=1;m<=5;m++)for(let n=1;n<=5;n++)
for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++){
 const v=[a*l,b*m,(D-a-b)*n],V=v.reduce((a,b)=>a+b),i=v.indexOf(Math.max(...v));
 const truePoint=point(i,Math.max(0,2*v[i]-V));
 const x=v.map((z,k)=>{
  const [p,q]=[0,1,2].filter(j=>j!==k).sort((h,j)=>v[j]-v[h]);
  const s=z-v[p]+v[q];return s>=0?point(k,s):point(p,-s);
 });
 const median=at(x[0],x[1],(dist(x[0],x[1])+dist(x[0],x[2])-dist(x[1],x[2]))/2);
 if(dist(median,truePoint))throw Error([v,x,median,truePoint]);
 count++;
}
console.log(count);
~~~