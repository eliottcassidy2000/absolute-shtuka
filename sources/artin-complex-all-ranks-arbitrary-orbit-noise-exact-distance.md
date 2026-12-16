# Exact arbitrary-location orbit-trace distance at every complex rank

Let m>1 have prime exponents a₁≥⋯≥a_w≥1, listed with multiplicity over its distinct prime divisors. Read one named representative from each Galois orbit of powers of an operator of order dividing m, and compare complex factors of common positive rank r. Put k=min(w,1+floor(log₂ r)). The exact minimum orbit-trace Hamming distance is
```
d_m(r) = τ(m) / ∏_(i=1)^k (a_i+1).
```
Thus a budget of e arbitrary wrong orbit reports and u marked erasures permits ambiguity exactly when 2e+u≥d_m(r). This extends the previously established [rank-one](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78e89e3474054e3c69c9136fa33eabe9b0827641/sources/artin-complex-rank-one-arbitrary-orbit-noise-exact-distance.md) and [rank-two](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48de5fed861bed9e9d90202793a51766522a9980/sources/artin-complex-rank-two-arbitrary-orbit-distance.md) formulas. It allows all orders m, but not a restriction to exact order of both operands.

## Slice lemma

Write a nonzero signed integer array z on the CRT eigenvalue indices. Its trace word consists of the Fourier values grouped by conductor orbit, with one representative per orbit. Zeros propagate through the orbit by Galois conjugacy. Let L=Σ|z|; the sum-zero condition need not hold for the following induction. For d=min(w,floor(log₂ L)), the number of nonzero orbit slots is at least τ(m) divided by the d largest axis lengths a_i+1.

Split off one prime-power axis p^a, writing the array as p^a slices on the other axes. For each nonzero orbit report of any slice, at least one of the a+1 reports above that orbit is nonzero. Indeed, fix the other-axis Fourier root and view the p-tuple of slice values in the coprime cyclotomic field of the other axes. If all a+1 conductor representatives vanished, conjugation of the p^a-root while fixing the other-axis field would give zero on *every* p^a frequency, contradicting discrete Fourier inversion of the nonzero tuple. Representatives factor by CRT, and changing the representative does not change vanishing.

If exactly one slice is live, every nonzero report of that slice gives a+1 nonzero reports above it, since a root-of-unity multiplier never vanishes. Induction with the same L on the remaining axes proves the bound. If at least two slices are live, pick a live slice with mass at most L/2. Apply induction there, allowing at most floor(log₂ L)−1 discounted axes among the remaining ones. The inversion argument then bounds the full count below by that single slice's count. Discounting the chosen p^a axis as well gives at most floor(log₂ L) discounts; it cannot beat taking the globally largest axis lengths. The empty CRT product supplies the base case.

## Matching factors and fault rule

The difference of two rank-r factors has L≤2r, so the lemma gives the stated distance lower bound. For equality, on each of the k largest-exponent axes take the signed two-point vector δ_0−δ_(p^(a−1)); on every other axis take δ_0. The chosen axis has a nonzero Fourier value only at primitive p^a frequencies, while an unchosen axis is live at every conductor. The tensor difference has positive and negative masses 2^(k−1) and precisely the indicated orbit distance. Use its positive/negative parts as the factors and pad both by identical trivial summands if necessary. A common received word exists precisely when erasures remove enough differing slots for the rest to lie in two error balls, giving 2e+u.

At m=30 the complex distances 4,2,1 first appear at ranks 1,2,4. The [rational](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9c93e4df897d8012da6f75bde877b0af14db56c/sources/artin-squarefree-rational-power-of-two-trace-distance-thresholds.md) thresholds are 1,3,15; the permutation thresholds are 2,6,30. For example m=2^3·3^2·5, whose τ(m)=24, has complex distances 6 at rank one, 2 at ranks two and three, and 1 at ranks four and above. The induction is a local tensor reconstruction argument and does not imply a global Artin realization.
