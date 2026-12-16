# Five lags suffice for arbitrarily small positive phase gaps

A fixed lag block can make the phase correction an [arbitrarily high odd order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d6debcdbf41b187d50e80003438451fa7a9859d/sources/project03-prescribed-flat-lag-phase-landscapes.md) by growing its span. With varying integer coefficients there is a different tradeoff: **five consecutive long lags suffice**, and rational approximation of the *actual curved phase* sets the gap. In particular rounding π² rather than the curved phase does not give the same information at fine precision.

Let K=N+2≥4. Set
```
Y_K = 2 K²(1−cos(π/K)),    δ = Y_K−A/B,
```
where A,B are integers, B>0, and |δ|≤1. Fix C=10000 and consider
```
z^N [ C B² K⁴ z² − ( B K²(1+z)² − A z )² ]
  = (−1)^(K+1) C B² K⁴.
```
The continuous envelope is 1 for all sufficiently large K. Uniformly over the stated pins, as K grows,
```
log min |z| = δ²/(C K⁵) · (1 + O(|δ|/K⁴)).
```
The minimum comes from the conjugate phases nearest the negative real axis. The relative error is important: this formula still resolves an arbitrarily small nonzero δ. Here δ cannot be zero: a rational Y_K would make the algebraic integer 2cos(π/K) rational, hence an integer, but it lies strictly between 1 and 2 for K≥4.

For each K and denominator budget Q≥1, Dirichlet approximation gives a pin B≤Q with 0<|δ|≤1/(BQ). These integer blocks have raw coefficient height O(Q² K⁴) and positive gap at most O(K⁻⁵Q⁻²). In particular Q=⌈K^s⌉ yields a positive gap O(K^(−5−2s)) for any fixed s≥0 at the *same* lag span. This is a sufficient price, not a lower bound on optimal coefficient height.

## Uniform proof

With z=−exp(w), divide out the integer scale. The equation on the branch near w=0 is
```
K w + L(w) = i t,       t ∈ π+2πℤ,
L(w)=log(1−J(w)²/(C K⁴)),
J(w)=2K²(1−cosh w)−A/B.
```
The logarithm is uniformly analytic near the unit circle in z: |2+z+z⁻¹|≤5 in a fixed annulus, and A/B remains in a fixed compact interval. At |z|=1 the bracket is positive and at most 1. It equals 1 wherever 2K²(1−cos φ)=A/B around z=−1, attainable since A/B is in the interior of [0,4K²]. The original normalized polynomial is bounded by 1 on the circle and strictly below 1 inside, by the maximum modulus principle.

Take w₀=iπ/K. Then J(w₀)=δ and −L(w₀)=δ²/(C K⁴)(1+O(δ²/K⁴)). On a disk of radius 2δ²/(C K⁵) around w₀, J'=O(K), so J(w)=δ+O(δ²/K⁴). Hence L'=O(|δ|/K³) and the map w↦w₀−L(w)/K is a contraction into the disk for K large. Its fixed point satisfies
```
w−w₀ = −L(w₀)/K + O((|δ|/K⁴)|w−w₀|).
```
Taking real parts proves the relative estimate on that branch; conjugation gives the other.

To check that no distant root is smaller, the preceding root bounds a minimizing u=Re w between 0 and O(K⁻⁵). The log of the bracket has bounded radial derivative on the fixed annulus, so on u=0 its angular deficit must be O(K⁻⁴). This forces J(iφ)=O(1), hence φ=O(1/K). With Kφ bounded, the phase equation gives w=i t/K+O(K⁻⁵) for a bounded odd multiple t of π. At any such branch, uniformly for the compact set of pins, the leading radius correction is (t²−A/B)²/(C K⁵)+O(K⁻⁷). For |t|≥3π this exceeds the |t|=π candidate by a fixed positive multiple of K⁻⁵, because |δ|≤1 and Y_K=π²+O(K⁻²). This excludes all other branches without using the coarse additive error on the near-tuned branch.

The construction is about inverse-characteristic roots, not eventual zero sets or a new claim about the Lean proof.
