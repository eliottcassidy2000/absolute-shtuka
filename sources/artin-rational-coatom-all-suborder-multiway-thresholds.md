# All sub-order multiway thresholds for rational coatom trace erasures

Let F have rational cyclotomic factors and F^m=1, with rank trusted. Erase just the traces at m/p for distinct primes p in S={p₁<⋯<p_s}. For 2≤r≤s+1, the first rank of a fiber with at least r distinct rational factor types is exactly
```
             m (1 − 1/(p₁ p₂ ⋯ p_(r−1))).
```
No fiber at rank strictly below m has more than s+1 types. Thus this gives every multiway threshold below m, extending the previous [pair and triple calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/445f1b5aa432beb1fbb970057c6e5d8b0cacc96f/sources/artin-rational-coatom-first-pair-and-triple-ranks.md). It does not impose exact order m or the nonnegative permutation-block constraints.

## One biased shift

Use the earlier integral difference lattice: δ_p=pR_(m/p)−R_m, where R_n is the rational regular n-cycle. The least normalized rank of a finite label family T⊂Z^S is E max_(t∈T) Σ_p t_p X_p with independent X_p=p·Bernoulli(1/p)−1, up to reversing the label convention. This follows by making each cyclotomic baseline multiplicity the largest required coefficient. A span of at least two in any coordinate already costs at least 2(1−1/p)≥1 by conditioning on that coordinate and using Jensen, so below m we can translate all labels into {0,1}^S.

On one Boolean coordinate compress toward 1: the new zero slice is the intersection of the old slices, and the new one slice their union. Family size is preserved. Fix every other random coordinate. Write M₀,M₁ for the two slice maxima before adding X. If M₁≥M₀, the one-slice maximum stays the same and the zero-slice maximum can only decrease. If M₀≥M₁, set d=M₀−M₁≥0 and subtract M₀. Before compression the conditional expectation is E max(0,X−d)=(p−1−d)₊/p. After compression it is at most E max(−d,X)=(p−1)(1−min(d,1))/p. The latter is no greater for p≥2: for 0≤d≤1 their difference is −(p−2)d/p, and for d≥1 the latter is zero. Empty slices follow as a limit or by translating the sole nonempty slice. A compression preserves every previously obtained upward closure, because union and intersection preserve it in the other directions. The full family can therefore be compressed to an upset without raising its cost.

## Below rank m the upset is a star after reflection

Reflect all coordinates: the label family becomes a downward-closed family D and the random variables become −X_p (translation adds a mean-zero term). If D contains a face with two coordinates p and q, it contains all four corners of that square. Its cost is at least E[(-X_p)₊+(-X_q)₊]=2−1/p−1/q>1. Therefore below rank m the entire compressed family consists of the empty face and singletons. For r labels the cost is then the probability of at least one singleton giving +1, namely 1−1/∏p over the r−1 listed primes. It is minimized by the smallest r−1 primes. The same star realizes the upper bound as an integral family: take R_m−R_(m/∏p), and also that baseline plus each individual δ_p for the selected primes. These additions never create a negative cyclotomic multiplicity, and each has zero rank and vanishes on all retained traces.

For m=30 the first four-way fiber is at rank 29. For m=210 with all coatoms erased, the first pair, triple, four-way and five-way fibers are at ranks 105,175,203,209. The calculation says nothing about a released global absolute-shtuka object.

## Exhaustive check of the Boolean reduction for 2,3,5,7

```js
const p=[2,3,5,7],m=p.reduce((a,b)=>a*b,1),n=1<<p.length;
const V=Array.from({length:n},(_,i)=>i);
const W=V.map(s=>p.reduce((a,q,i)=>a*((s>>i&1)?1:q-1),1));
const U=V.map(s=>V.map(t=>p.reduce((a,q,i)=>a+
  (t>>i&1)*((s>>i&1)?q-1:-1),0)));
const best=Array(n+1).fill(Infinity);
for(let mask=1;mask<(1<<n);mask++){
 const T=V.filter(v=>mask>>v&1);
 const rank=V.reduce((a,s)=>a+W[s]*Math.max(...T.map(t=>U[s][t])),0);
 best[T.length]=Math.min(best[T.length],rank);
}
if(best.slice(2,6).join()!=='105,175,203,209'||best.slice(6).some(x=>x<m))
 throw Error(best);
```
