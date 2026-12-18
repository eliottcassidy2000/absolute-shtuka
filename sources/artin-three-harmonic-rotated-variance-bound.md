# A rotated variance certificate for the continuous three-tone clock

For the named spectrum {0,δ,2δ}, set T=δN and write the nonnegative phase allocations as a+b+c=T. Exact cancellation implies

    E exp(ia) = E exp(2ia) = E exp(i(a−b)) = E exp(i(a+b)) = 0,

and likewise under every permutation. Indeed, each test has frequency coefficients in an interval of two integer steps after subtracting a common coefficient. No independence, permutation symmetry, or grid is assumed.

The continuous lower bound improves from the [three-edge certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/546165f2c80632dfd37b87c33247db518f341481/sources/artin-three-harmonic-three-edge-lower-bound.md) to **T > 2π+16/15 = 7.34985197…**. The [221-phase construction](https://github.com/eliottcassidy2000/math/blob/7390c8e690f51d00ade71cfd84d9b16bad2111f3/research/artin-three-harmonics-221-phase-positive-clock.md) gives T ≤ 562π/221 ≈ 7.989027. The unrestricted optimum is still open.

## Keep the mixed register in the second moment

Put Q=sin(a−T/2)+sin(b−T/2)+sin(c−T/2). The singleton tests give E Q=0. Single-port second harmonics give 1/2 on each square, and the sum and difference reads give zero on each cross product, by product-to-sum. Consequently

    E Q² = 3/2.

At the same time the half-angle identity gives

    Q = −sin(T/2) − 4 sin(a/2) sin(b/2) sin(c/2).

This uses all three ports on the same sample, instead of accounting for negative mass separately on different edges. The mixed pair rows here play the role of the edges invisible to the [one-port projection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0592e8177040372995a438586f06f5e5e7cfa70/sources/artin-finite-character-port-budget.md).

## The attainable interval cannot carry the required variance

By the [two-tone obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/33c788e4b3bcdfdd1193fe2792716a1debcbc589/sources/artin-three-port-sharp-two-frequency-notch.md), T≥2π. Write e=T−2π, s=sin(e/2), and restrict attention to 0≤e≤16/15.

If all three coordinates are at most 2π, concavity of log sin on (0,π) gives an upper bound sin³(T/6) on the product. If a>2π, put d=a−2π. Then d+b+c=e, and the magnitude of the negative product is bounded by sin³(e/6) by the same concavity. By continuity this also holds at endpoints. Thus Q lies in [−B,A], with

    A=s+4 sin³(e/6),   B=4 sin³((2π+e)/6)−s.

Since (Q+B)(A−Q)≥0 and E Q=0, its variance is at most AB. Both A and B are nonnegative and increasing on this interval. For B, its derivative is 2 sin²((2π+e)/6) cos((2π+e)/6)−(1/2)cos(e/2)>0: the sine-square is at least 3/4 and the cosine is >1/3. At the upper endpoint A<0.53053 and B<2.82240, so AB<1.4974<3/2. This contradicts the required variance. The numerical comparisons are rational interval checks: bound π between 3.14159265358979 and 3.14159265358980, and use alternating Maclaurin brackets through degrees 11 and 13 for sine, 10 and 12 for cosine (arguments in [0,1.23]). The bound applies to all continuous positive clocks and only to the named finite readout, not to Artin divisor location.
