# One exact archimedean envelope for the mixed octavic box-four argument

The separate improvements of [direct pair comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bea12c5f53e6109d46e4834f5283915183ff0a7/sources/octavic-box-four-direct-height-comparison-sharp-archimedean-20261216.md) and [joint slow-divisor comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/819dba41b0a5d5ad71bc5c2db6b2c1402c4dc8a3/sources/weil-octavic-box-four-direct-tuple-and-joint-radical-height.md) still maximize their terms at different places. Keep the same U=1/W−1 and the same four signed divisor charges α,β from [Lagrange](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4103a7def55a0827826731eef798ce1a093ae6/sources/octavic-mixed-exponent-return-cubic-four-signed-divisors-20261216.md), with γ=8/9−(α+β)/2>0. A **single exact one-variable supremum** replaces all the archimedean additive terms together, and is strictly smaller than even the sum of the already-improved constants.

Let D=max(1,|U|) placewise, and put
```
A=M(X)/D,                 B=|U+1| M(Y)/D,
R=max(1,|U−1|) max(1,|4U+3|)/D²,
H=max(A,√|2| B),          M(Z)=max(|Z|,|Z|⁻¹).
```
The normalized height differences are the sums of log A, log B, log R and 2 log H respectively. The factor |U+1| in B disappears globally by the product formula. Every finite-place ratio is at most one. At odd places all the normalized ratios are one; at dyadic places they are one for integral U. For X use X+X⁻¹=2U, for Y the unit resultant of its normalized quadratic forms, for R coefficient integrality, and for H the exact finite tuple ledger.

On the archimedean unit circle write t=Re(U), s=√(25+24t), and define a=√(2+2t)+√(2−2t). Then the ratios are
```
A(t) = [a+√(a²−4)]/2,
B(t) = [s+1+√((7−s)(s+1)/3)]/4,
R(t) = max(1,√(2−2t)) · s,
H(t) = max(A(t),√2 B(t)).
```
Use **J = max_(−1≤t≤1) log[A(t)^(α/2) B(t)^(β/2) R(t)^(1/2) H(t)^γ]**. The resulting estimate is
```
h₁(P) ≤ (2/γ) [ W(S)+d(J + (log 2)/4 + A₄(1+log|disc F|)) ].
```
The dyadic-place charge log 2/4 here is the radical budget, not a height distortion; it still requires the original mixed-exponent gate. There is no change to 2/γ or to A₄.

## Why the one-variable envelope is exact

Each log term in the envelope is subharmonic on the unit disk before maximizing, and on the exterior after setting V=1/U and dividing by the corresponding power of U. For A and B use the largest root norm of their monic quadratic companions (the B roots are (1+U)Y and (1+U)Y⁻¹). Locally the root logs and their maximum are subharmonic; the finitely many ramification points are removable for this bounded-above function. The same applies to H as the maximum of the two root norms, and to R as the sum of logarithms of maxima of integral linear forms. In each case the proof also applies in the inverted chart, with monic companion polynomials there obtained by dividing the roots by U. The weighted sum has nonnegative weights, so it attains its supremum at the boundary. The real formulas on the boundary follow from the elliptic root-norm relations and the two linear forms. For the B formula and R expression the square-root identities appear in the direct comparison cited above.

The bound is strictly stronger than the sum of the separate sharp bounds: the maxima of A and B occur at t=0 and t=√3/2−1/6 respectively, and both α and β are positive. Continuity on the compact interval excludes simultaneous equality. The envelope itself is a sharp global supremum for the weighted **height comparison**: approximate a maximizing U by Gaussian rationals with odd denominator. At the complex place the ratio converges by continuity; at all finite places each ratio equals one. This does not assert that the approximating addresses meet the four power constraints or saturate the polynomial height hypothesis.

No new Lean build or global absolute-shtuka construction is claimed. The improvement comes from keeping four additive archimedean terms on the same coordinate rather than spending four independent maxima.
