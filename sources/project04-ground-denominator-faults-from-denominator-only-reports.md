# Project 04: sharp fault tolerance when the reports contain only denominators

The [exact scalar ideal](https://github.com/eliottcassidy2000/absolute-shtuka/blob/be7f2e13cc2a60304f8f0438720f234bf81ba069/sources/heraclitus_project04_exact_ground_denominator_ideal.md) and its [Smith readout](https://github.com/eliottcassidy2000/abstract-structures/blob/eb81a171f4e1b49de55b366b112c59f5463b3092/translations/absolute-shtuka/project04-ground-denominator-smith-profile.md) determine the least clearing polynomial. The [weighted trace result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/42d3dd70ffc2409dd2ca60ff4af10b14c6a4e483/sources/project04-ground-denominator-trace-probe-frontier.md) finds a single weight that works for a *given* witness. Here the bank is fixed before seeing the witness, reports erase every numerator, and some whole reports may be wrong.

Let K/k have finite degree d, let A=k[T₁,…,Tₘ] for m≥1, and put F=Frac(A). A predetermined list of k-linear functionals λᵢ:K→k extends F-linearly to K(T₁,…,Tₘ). Report i is only the normalized reduced denominator Dᵢ in A of λᵢ(g), with denominator 1 for zero. Allow t adversarial replacement reports and h flagged erasures.

**Exact criterion.** Recovery of the least ground polynomial clearing g, for every g, is possible if and only if the linear map w↦(λᵢ(w)) has minimum nonzero-input Hamming weight at least 2t+h+1. This criterion also applies over small fields where the moment curve is not long enough. In particular a fixed bank needs at least d+2t+h reports. If k has at least that many elements, the bound is sharp: use moment-curve rows in a coefficient basis. When K/k is separable, these rows can equivalently be realized by weighted traces using the trace-dual basis.

## Why losing the numerators costs nothing here

Expand g in a k-basis of K; its coordinates lie in F. The target is the LCM of their reduced denominators. For each ground irreducible f with target exponent e>0, fᵉg is integral at the f-adic DVR coordinate by coordinate and its residue vector v in k(f)^d is nonzero, where k(f)=Frac(A/(f)). A true report never has exponent above e; it has exponent exactly e iff λᵢ(v)≠0. Any set of rows that has full rank over k retains that rank over k(f), so the same nonzero-input support bound holds for these residue vectors. Consequently, even after faults and erasures, at least t+1 reports have exponent e and at most t reports exceed e. For a factor absent from the target, at most t reports can introduce it. Thus the exponent decoder is exactly the **(t+1)-st largest** retained reported exponent, with zero padding.

This decoder needs no factorization: maintain ordered gcd/lcm layers G₁,…,G_{t+1}, initialized to 1. For each received D, update in decreasing j≥2 by Gⱼ←lcm(Gⱼ,gcd(Gⱼ₋₁,D)), then G₁←lcm(G₁,D). Return G_{t+1}. At each irreducible this is just insertion into a list of largest exponents. It takes O(n(t+1)) gcd/lcm operations. The residue-vector test is the same distinction between preserving a named valuation and preserving only an aggregate that is used in the [atlas trace/valuation card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/extension-trace-split-prime-valuation-and-residue-compression.md); the order statistic here discards even the scalar trace values.

## Sharpness

If some nonzero w has only L≤2t+h nonzero rows, compare g₀=1 and g₁=1+w/T₁. Their ground denominators differ, and their lists of reported denominators differ in exactly those L places. Erase up to h of them and split the rest into two parts of size at most t. One transcript is then consistent with either witness. In particular, d−1 arbitrary rows have a common nonzero kernel, so any n≤d+2t+h−1 fails (if fewer than d−1 rows exist, use all of them). Conversely distinct moment-curve parameters allow any d rows to span, and every nonzero vector gives a polynomial of degree at most d−1. This proves exact fixed-bank cost; it makes no claim about adaptive queries.

For a concrete check over Q(i), take g=(i+T)/T²+(1+i)/(T−1) and λₐ(x+iy)=x+ay at a=−1,0,1,2,3. One honest output misses T−1 and another drops the T exponent. With one arbitrary reported denominator and one flagged erasure, second-largest exponents still recover T²(T−1). Below is a finite audit allowing a spurious third factor and exponents 0–3; the proof covers all exponents and all spurious factors.

```js
const out=[-1,0,1,2,3].map(a=>[a?2:1,a===-1?0:1,0]);
let checks=0;
for(let e=0;e<5;e++)for(let b=0;b<5;b++)if(b!==e)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
  const seen=out.map((v,l)=>l===b?[i,j,k]:v).filter((_,l)=>l!==e);
  const got=[0,1,2].map(c=>seen.map(v=>v[c]).sort((a,b)=>b-a)[1]);
  if(String(got)!=='2,1,0')throw Error('decode');
  checks++;
 }
if(checks!==1280)throw Error('audit');
```

This is a fixed finite coefficient chart. It neither recovers a primitive numerator from denominator-only reports nor supplies the missing uniform degree/height bound or absolute-shtuka existence.
