# Direct tuple height and simultaneous radical charges in the octavic box-four chart

Keep [Euclid's coefficient-four chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f15b29cf16bb8dae0d6504cc5b4f6cdf5a37b21/sources/octavic-return-cubic-optimal-mobius-coefficient-box-20261216.md) U=1/W−1. The public projective tuple has the indicated carrier in the original [P.M38354:12–17](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L12-L17). Write h for absolute height, h₁=d h in field degree d, and P for the four-coordinate point. Then
```
2h(U) − log 2 ≤ h(P) ≤ 2h(U) + log(2(1+2/√3)^2).
```
The lower constant is attained at U=−1/2. The upper factor 2(1+2/√3)² ≈9.28547 is a sharp global supremum, not attained. In particular there is no need to go back through W and pay the two log 2 change-of-chart penalty before using the [sharp comparison in W](https://github.com/eliottcassidy2000/absolute-shtuka/blob/062ad70fc4d6459066c708ab4d98b343a280b7c7/sources/octavic-reciprocal-chart-sharp-height-distortion-20261216.md). The proof is a direct height estimate, not an absolute height bound on the generic address, a new Lean build, or a construction of the absolute shtuka.

## Use the original scale that matches U

Write X+X⁻¹=2U and Y+Y⁻¹=1/(U+1)−2. Scale the tuple to [X²:X⁻²:−2(U+1)²Y²:−2(U+1)²Y⁻²]. At a finite place the exact maximum is max(1,|2||U+1|²), by the finite ledger in the W chart. This equals max(1,|2||U|²), since |2|≤1 and the ultrametric equality holds when |U|>1. The ratio to max(1,|U|)² lies in [|2|,1].

At an archimedean place it suffices to maximize the square root of the normalized local height on |U|=1. Indeed X± are roots of T²−2UT+1, and (U+1)Y± are roots of T²+(2U+1)T+(U+1)². Their maximum modulus is bounded by its boundary maximum on the disk; the same on the exterior follows on substituting 1/U and dividing roots by U. This uses the maximum modulus principle for each local analytic root, including a local square-root parameter at a branch point. Equivalently both are spectral radii of holomorphic two-by-two polynomial companions.

On the boundary the X pair has maximum modulus 1+√2 by the ellipse relation M(X)+1/M(X)=|U+1|+|U−1|. Set t=|4U+3|∈[1,7] for the other pair. The corresponding ellipse relation gives
```
|U+1| M(Y) = [t+1 + sqrt((7−t)(t+1)/3)] / 4.
```
Indeed |U+1|²=(t²−1)/12 there. With a=t+1 the numerator is a+sqrt(a(8−a)/3). Its maximum is 4+8/√3 at a=4+2√3, by a circle parametrization or Cauchy–Schwarz. Multiplication by √2, then squaring, gives exactly the larger boundary factor claimed above. For the lower bound, M(X)≥max(1,|U|) by X+X⁻¹=2U, so the normalized archimedean maximum is at least one. At U=−1/2 the archimedean maximum is one, and the finite correction is exactly |2| at each dyadic place, proving global lower equality.

## Charge the two slow divisors together

In the [common-exponent radical bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f15b29cf16bb8dae0d6504cc5b4f6cdf5a37b21/sources/octavic-return-cubic-optimal-mobius-coefficient-box-20261216.md), replace the separate archimedean charges log 2 and log 7 for the factors U−1 and 4U+3 by a single product bound:
```
h(U−1)+h(4U+3) ≤ 2h(U)+log(49/(4√3)).
```
At finite places both factors have integral coefficients and contribute at most twice the local height of U. For the archimedean ratio, use
`max(1,|U−1|) max(1,|4U+3|)=max(1,|U−1|,|4U+3|,|(U−1)(4U+3)|)`.
Normalize by max(1,|U|)². Homogenize the four polynomials to degree two, so the maximum modulus principle again reduces to |U|=1. With c=Re(U), the last square is (2−2c)(25+24c)=50−2c−48c², whose maximum is 2401/48. The other three choices are smaller. This is an exact archimedean maximum.

With M=2N/gcd(N,8) and γ=8/9−2/M, the same valuation charges and dyadic restriction now give
```
rad_F ≤ (1+2/M) h₁(U) + W(S)
        + d[(log 2)/M + (log(49/(4√3)))/2 + (log 2)/4].
```
The common-exponent coefficient on W(S) after applying the released height premise and transferring to P remains 2/γ≤36/7. What improves is the explicit additive term: replace ½ log 14 by ½ log(49/(4√3)) in the radical, and replace log[4(7+4√3)] by log[2(1+2/√3)²] in the tuple transfer. The original coefficient premise A(3,4,d,8) is retained.

This uses the same common-exponent input and the dyadic gate as the cited box-four proof. The tuple and joint factor estimates themselves are uniform in U whenever the displayed chart is defined. They can also be plugged into a mixed-exponent argument when the two slow divisors have the same rate, without identifying the four marked exponent slots.

## Sharpness, including the finite places

Both upper constants above are globally sharp as suprema, though unattained. To see this choose U in Q(i) with rational real and imaginary parts having odd common denominator, approaching the chosen point on the unit circle. Both archimedean embeddings give the same ratio. All finite tuple ratios equal one (odd places automatically, dyadic places because U is integral), and the joint slow-divisor ratio is also one at every finite place: away from 2 both linear leading coefficients are units, and at 2 the argument U is integral. Thus the global normalized differences approach their respective exact archimedean maxima.

In the tuple comparison, equality would force every archimedean conjugate onto the unit circle at the same real part sqrt(3)/2−1/6, so every conjugate of U+U⁻¹ would equal sqrt(3)−1/3. This is impossible for that nonrational algebraic number. The boundary reduction is strict off the boundary for the maximizing Y root, by the maximum principle and the fact that neither the inner nor the outer normalized quadratic has a constant root. In the slow-divisor comparison equality would force the two conjugate addresses defined by 24U²+U+24=0, because Re(U)=−1/48 on the boundary. This polynomial is irreducible over Q and has dyadic root valuations +3 and −3. At the latter place the factor |4U+3| is smaller than |U|, so the finite ratio is strictly below one. Hence the sharp slow-divisor bound is unattained as well.
