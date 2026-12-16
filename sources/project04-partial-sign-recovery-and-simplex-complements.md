# Project 04: partial field recovery and the near-maximal erasure regime

Continue the [single numerator erasure model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cbab9a3ae85a3dc07163bc783351af3855d5796d/sources/project04-erasure-resistant-character-numerator.md). The rational base is known. The extension has binary sign rank q, and the numerator uses distinct nonzero character labels T in F₂^q. Its ratio after deletions generates the fixed field of the annihilator of the surviving labels. In particular the degree recovered over the base is 2 to the power of their rank. We can ask to recover degree at least 2^r without prescribing which subfield.

## Exact three-sign budget, in any ambient rank

After up to e erased terms, recovery of degree at least 2^r is equivalent to
```
|T| − max_{dim U=r−1} |T∩U| ≥ e+1.
```
A failed surviving rank fits in such a U, and removing every label outside U produces such a failure.

For q≥3 and r=3 the sharp numerator size is
```
e+3,       0 ≤ e ≤ 2^(q−1)−3
e+4,       2^(q−1)−2 ≤ e ≤ 2^q−5.
```
Larger e is impossible even with every nonzero character. Indeed any two labels lie on a projective line, which here has three nonzero points, so N≥e+3. Equality requires avoiding full lines. The largest line-free set has size 2^(q−1): for a in the set, its translate by a is disjoint from it, and an affine hyperplane not containing zero attains the bound. Below the breakpoint choose a subset of that affine hyperplane. Above it, any N=e+4 labels work because a line can contain at most three. In particular at rank four with four erasures, seven terms protect degree eight, whereas eleven are needed to protect the whole degree-sixteen field.

For recovery of degree at least 4 (r=2), every such U contains one nonzero label, so the sharp budget is e+2 whenever feasible.

## Exact full recovery near the simplex ceiling

For full recovery put e=2^(q−1)−1−t, so t≥0 is the permitted loss relative to the simplex code's erasure capacity. Now choose the **omitted** labels S. Every nonzero linear functional takes value one on exactly 2^(q−1) simplex labels, so the exact condition on S is that each functional be nonzero on at most t of its labels. This is the classical simplex-complement viewpoint on [projective linear anticodes](https://doi.org/10.1016/j.jalgebra.2025.02.026).

An elementary upper bound is |S|≤2t−popcount(t). Indeed choose a functional whose weight on S is the maximum w≤t. On deleting its support, every other functional has residual weight ≤floor(w/2), since it and its sum with the chosen functional complement each other on that support. Repeat the argument on the remaining coordinates and sum the floor bounds w+floor(w/2)+⋯≤2t−popcount(t).

For t>0, take the dimensions i+1 corresponding to the nonzero bits 2^i of t, in decreasing order d₁>d₂>⋯. If q≥d₁+d₂ (use d₂=0 for a single bit), the upper bound is attained. To see this use one subspace U of dimension d₁, and a disjoint coordinate space V of dimension d₂. Identify U with F_(2^d₁) and inject V as a binary subspace. For each remaining dimension d_i choose a d_i-dimensional subspace of V and the graph of multiplication by a distinct scalar into U. Two such graphs meet only at zero, and each meets U only at zero. Omit the distinct nonzero labels of these subspaces. A functional is nonzero on either zero or exactly 2^(d_i−1) labels in each, for combined weight at most t. Hence in this range the minimum number of terms is
```
2^q−1 − 2t + popcount(t).
```
When t=0 the full simplex is required.

Small ambient rank can break this formula. At q=4 the exact term counts, for e=0 through 7, are **4,5,7,8,11,12,14,15**. In particular at t=7 the general lower bound gives 3 terms, but rank four needs 4; at t=6 the bound gives 5 and is attained even without the displayed sufficient dimension condition.

## Replay of the rank-four full table
```js
function parity(x){x^=x>>2;x^=x>>1;return x&1;}
const cuts=Array.from({length:15},(_,i)=>
 Array.from({length:15},(_,j)=>parity((i+1)&(j+1))<<j).reduce((a,b)=>a|b));
const pc=[0];for(let s=1;s<32768;s++)pc[s]=pc[s>>1]+(s&1);
const best=Array(8).fill(Infinity);
for(let s=0;s<32768;s++){
 const t=Math.max(...cuts.map(f=>pc[f&s]));
 for(let e=0;e<=7-t;e++)best[e]=Math.min(best[e],15-pc[s]);
}
if(String(best)!=="4,5,7,8,11,12,14,15")throw Error(best);
```
These budgets protect the degree of a geometric ratio field, not reconstruction of deleted coefficients or arithmetic height.
