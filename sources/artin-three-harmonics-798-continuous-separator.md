# Continuous three-tone clock: a rational separator at phase span 7.98

For the named spectrum {0,δ,2δ}, **δN > 399/50 = 7.98** for every exact positive correlated clock. Combined with the [221-phase construction](https://github.com/eliottcassidy2000/math/blob/7390c8e690f51d00ade71cfd84d9b16bad2111f3/research/artin-three-harmonics-221-phase-positive-clock.md), the unrestricted optimum is bracketed in (7.98,562π/221], a width below 0.01. This supersedes the [rotated variance bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4997cddb73170f15678904850dd27b31b9cc5486/sources/artin-three-harmonic-rotated-variance-bound.md); the mechanism now uses the whole marked five-coordinate moment vector.

## The continuous certificate

Let a,b,c≥0 have sum T=399/50. Write the moment vector

    M = (Σ cos a, Σ sin a, Σ cos 2a, Σ sin 2a, Σ_(a<b indices) cos(a−b)),

where the last sum is over the three unordered pairs of ports, including pairs with equal values. An exact clock has E M=0: the first four rows are the singleton frequency differences 1 and 2, and the last row is a mixed ordered read, coming from the three distinct frequencies. A clock with horizon at most T gives such a law by assigning all unused time to the third port; its mixed reads change by only constant phases upon subtracting the corresponding third coefficient.

The integer row w=(−34169,100000,45689,42285,−67764) satisfies (w·M)/100000 > 0 over the entire triangle. Here is the certificate. On the barycentric grid of mesh h=T/600 the fixed-point check below gives a value >0.006 at each point, with error <10^(−7). Symmetry allows only sorted points to be checked. To fill the cells, divide the simplex into the usual triangles along the grid lines of each coordinate. Every point p is a convex combination of the three vertices of its cell, each of whose coordinate displacements from p is ≤h. Taylor expand the scalar test at p and average over the vertices. The linear term cancels exactly. With coordinate displacements u, the absolute directional second derivative of the normalized test is bounded by
```
(0.34169+1+4(0.45689+0.42285)) Σ_j u_j²
  + 0.67764 Σ_(j<k)(u_j−u_k)²
≤ 23 h²
```
if |u_j|≤h, using |u_j−u_k|≤2h. Thus the loss from interpolating is ≤23h²/2<0.0021. The resulting strict positivity contradicts E M=0. This is a certificate for the *continuous* simplex, not an exclusion of only the 600-mesh grid. The step of canceling the linear term is what lets a moderate grid resolve a small separation.

## Exact sign replay

The arguments x are nonnegative and below 16. Scaling by U=10³⁰ and truncating a rational argument costs <1/U. For the sine/cosine recurrence, each division costs <1/U and every multiplier is ≤256; starting at the ninth update all multipliers are below 1. Thus accumulated recurrence and summation error is bounded by 61²·256⁸/U < 10^(−7) per trigonometric value (in fact below 10^(−7) even after the normalized row is formed: the sum of absolute scalar coefficients counting all occurrences is <8). More precisely 61²·256⁸/U < 7·10^(−8); one can use 61·10·256⁸/U < 1.2·10^(−8) by bounding each of the 61 term errors by 10·256⁸/U (the post-eighth errors accumulate by at most 53/U, and are already covered by this bound). The alternating Taylor tail after degree 120 or 121 is <16^122/122! <10^(−50). The π constant is not used in the lower-bound certificate. The printed decimal is informative only; the strict sign comparison uses integers.

```js
const n=600,T=399/50,c=[-34169,100000,45689,42285,-67764];
const U=10n**30n;
const C=[],S=[];
for(let k=0;k<=2*n;k++){
 const x=399n*BigInt(k)*U/(50n*BigInt(n));
 let ct=U,st=x,cs=ct,ss=st;
 for(let j=1n;j<=60n;j++){
  ct=-ct*x*x/(U*U*(2n*j-1n)*(2n*j));
  st=-st*x*x/(U*U*(2n*j)*(2n*j+1n));
  cs+=ct;ss+=st;
 }
 C.push(cs);S.push(ss);
}
const d=c.map(BigInt);
const V=Array.from({length:n+1},(_,i)=>d[0]*C[i]+d[1]*S[i]+d[2]*C[2*i]+d[3]*S[2*i]);
let min=null,at=null;
for(let i=0;i<=n/3;i++)for(let j=i;j<=(n-i)/2;j++){
 const k=n-i-j,z=V[i]+V[j]+V[k]+d[4]*(C[j-i]+C[k-i]+C[k-j]);
 if(min===null||z<min){min=z;at=[i,j,k];}
}
if(min<=600n*U)throw Error(min);
console.log({at,minApprox:Number(min)/Number(U)/100000,T});

```

The separating row reads a mixed edge statistic in addition to the four single-port components, exactly the distinction in the [hidden pair mode](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0592e8177040372995a438586f06f5e5e7cfa70/sources/artin-finite-character-port-budget.md). This is a finite spectral readout result and gives neither an arithmetic divisor-location theorem nor Artin holomorphy.
