# The forced center of a minimum rational coatom collision

**PROVED for minimum subcritical ranks, with at least three spectra.** Keep rank and all traces except the coatoms m/p for p in S. At the [minimum collision rank for r spectra](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bec87e52ae4e66a72f1e864b8eb16ec20c959c4f/sources/artin-rational-coatom-all-suborder-multiway-thresholds.md), 3≤r≤|S|+1, the support is **exactly the smallest r−1 erased primes**. The coordinate-neighbor graph is a star *before* compression; its degree-(r−1) vertex is intrinsic. The arms have the usual positive coatom orientation at every odd prime. The arm at 2, when present, can have either orientation.

Write Q for the product of the support primes and R_n for the rational regular n-cycle. The center itself has exactly one possible rational factor type
```text
R_m − R_(m/Q)
```
unless 2 belongs to the support. In that case the positive parity arm gives that same type, and the reversed parity arm gives the second center
```text
R_m − R_(2m/Q) + R_(m/Q).
```
For example, r=3 at order 30 with all three coatoms erased has the forced prime labels 2 and 3. The two center types are R30−R5 and R30−R10+R5. The difference is a *smaller* coatom component 2R5−R10, not the full order-30 parity coatom.

## Equality through the reverse shifts

Use the Boolean cube and the rank-cost function of the linked threshold proof. Reflect variables so the compressed star is {0,e_j : j in A} and the independent coefficient is Y_j=1−p_j B_j with Pr(B_j=1)=1/p_j. Equality of the initial and final least costs forces equality at each shift. The final compressed minimizer uses the smallest primes, since replacing any by a larger prime strictly increases the cost.

Undo one downward Boolean shift. First suppose it is on an active axis i. The center and its i-leaf share the same other-coordinate label, so both remain. For each other arm, undoing the shift can either keep e_j or replace it by e_i+e_j. Let I be the moved arms and let K be the ones that stay. Put A0=∏_(j in I)1/p_j and B0=∏_(j in K)1/p_j. Conditioning on Y_i gives an exact cost increase of
```text
(1−A0)(p_i−1−B0)/p_i.
```
Indeed for Y_i=1 the new cost is 2−A0, and for Y_i=1−p_i it is 1−B0. Thus either no arm moves, or i is binary and *all* other arms move. In the latter case the center moves from 0 to e_i and the binary arm reverses. Its binary coefficient is symmetric, so a binary reflection of the star at subsequent inverse steps does not change this argument.

If the axis i is inactive, undoing its shift divides the vertices into two slices. A trivial split just translates the entire family. For a nontrivial split, write a,b for the two slice maxima before adding Y_i. Convexity gives E max(a,b+Y_i)≥max(a,b), with strictness whenever −1<b−a<p_i−1. If each slice has a singleton leaf, make every active variable positive; then a=b=1. Otherwise one slice is only the center. If it is the zero slice, make every leaf positive, giving b−a=1; if it is the one slice, make every leaf negative, giving b−a=min_(j in A)(p_j−1). In either case strictness holds because every inactive prime exceeds every active prime. This proves the forced star at the original, uncompressed minimum.

## Why these are the actual center types

The coatom step pR_(m/p)−R_m has conductor coefficient p−1 on divisors of m/p, and −1 on the other divisors of m. At minimum rank, there can be no common multiplicity padding: each conductor multiplicity at the center is the least one making every arm nonnegative. With all steps positive this coefficient is one except on divisors of m/Q, where it is zero. When the parity step alone is negative, the zero coefficients are instead on the divisors of 2m/Q which are not divisors of m/Q. This gives the formulas. The case r=2 is deliberately excluded from the center statement: both vertices of a single edge have degree one. This is an exact rational trace model, not a claim about the unobserved geometric shtuka.

```js
const P=[2,3,5,7],m=210, N=1<<P.length, V=Array.from({length:N},(_,i)=>i);
const W=V.map(s=>P.reduce((a,p,i)=>a*((s>>i&1)?1:p-1),1));
const U=V.map(s=>V.map(t=>P.reduce((a,p,i)=>a+((t>>i&1)?((s>>i&1)?p-1:-1):0),0)));
for(let r=3;r<=5;r++){
 const support=(1<<(r-1))-1, Q=P.slice(0,r-1).reduce((a,b)=>a*b,1);
 const target=m-m/Q;
 const canonical=1+P.slice(0,r-1).reduce((a,_,i)=>a+(1<<(1<<i)),0);
 // These labels use a max of positive X; the upward star is the reflection of the downward star.
 const all=new Set();
 for(const b of [0,1])for(const t of V){
  if(t&support)continue;const mask=V.reduce((s,u)=>((canonical>>(u^support^t^b))&1)?s|(1<<u):s,0);
  all.add(mask);
 }
 for(let z=1;z<(1<<N);z++){
  const T=V.filter(x=>z>>x&1);if(T.length!==r)continue;
  const cost=V.reduce((a,s)=>a+W[s]*Math.max(...T.map(t=>U[s][t])),0);
  if((cost===target)!==all.has(z))throw Error('classification at '+r);
 }
}
```
