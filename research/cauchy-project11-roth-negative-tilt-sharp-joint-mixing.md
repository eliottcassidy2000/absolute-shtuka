# Negative power tilts mix both Roth registers, at a sharp rate

[Heraclitus’s positive-tilt crossover](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75281a0855a9a61ee8d4cb139872ace79545969b/research/heraclitus-project11-roth-power-sampling-radius-crossover.md) preferentially samples the high end. The opposite sign does not freeze the radius. At fixed degree, sample integers T≤X with weight T^(−1−δ), where δ=δ_X≥0 and δ→0. Keep the same L=log₂ N(T), M=L(X), c=log₂(1260)+1, as in that note. Set α=δ ln 2/2, and let Q=min(M,1/α), with Q=M at α=0. Then the circular pair ( {L+c}, {sqrt(L+c)} ) tends to product uniform, with **sharp rectangle discrepancy Θ(Q^(−1/2))** along every such regime. The first coordinate is a fixed rotation of the original dyadic phase.

**Sharp witness and coefficient.** Define
```
D(L)=cos(2π(L+c)),
R(L)=1[{sqrt(L+c)}<1/2]−1/2.
```
If αM→λ∈[0,∞), then
```
sqrt(M) E[D R] → [∫₀¹ exp(−λu²) du]/[2π ∫₀¹ exp(−λv) dv].
```
If αM→∞, then E[D R]/sqrt(α)→1/(4 sqrt(π)). The covariance has the same leading term, as the mean of D is O(1/Q). Thus there is no negative-tilt nonuniform limit, but the square-root mixing rate cannot be improved even in the unbiased logarithmic case. Both limits are about the explicit phase registers; they are not a Lean verification or a reconstruction of an absolute shtuka.

## Proof

The fixed-degree source expansion is L(T)=2log₂T+C+O(1/T). In replacing the discrete weight with the continuous density e^(−αL) on a fixed lower end through M, the unnormalized error is O(1), uniformly for every phase rectangle and for D R. To see this, first use the proxy 2log₂t+C, for which the continuous density is exact up to constant. Each fixed dyadic or radius boundary in the L coordinate displaces the corresponding t boundary by O(1) when the O(1/t) error in L is restored. Integer-cell rounding has the same effect. For a rectangle there are a bounded number of these boundaries per unit length of L, uniformly in the rectangle: dyadic boundaries are translates of integers, while radius boundaries in each family have increasing spacings. Their weight costs therefore sum to O(1), since t grows exponentially in L. The same proof handles the jumps of R; for D use its bounded derivative and sum the O(1/t) perturbation separately. Finally the total continuous weight (after cancelling its fixed multiplier) is comparable to Q; its discrete error is O(1). Thus the replacement error after normalization is O(1/Q).

For the upper bound, the primitive of any rectangle indicator minus its product-uniform mean is O(sqrt(U)) over L from a fixed lower end through U, uniformly in the rectangle. Remove the dyadic oscillation by averaging on unit-L cells. Only O(sqrt(U)) cells meet a radius indicator jump; all other complete cells exhibit exact cancellation. The remaining radius-only centered integral is O(sqrt(U)) by setting u=sqrt(L+c) and averaging the periodic mean-zero function against the linear factor 2u. Abel integration gives the weighted numerator bound
```
O(exp(−αM) sqrt(M) + α∫^M exp(−αL) sqrt(L) dL + 1) = O(sqrt(Q)).
```
This proves the uniform rectangle estimate.

For the lower bound, integrate D R by parts using P(L)=sin(2π(L+c))/(2π) as a primitive. At integer-radius jumps L=j²−c, R jumps up but P is zero. At half-integer jumps L=(j+1/2)²−c, R jumps down and P=1/(2π), since (j+1/2)²≡1/4 mod 1. End terms and differentiating the exponential contribute O(1) to the unnormalized integral. The surviving jump contribution is
```
(1/(2π)) Σ_{j : (j+1/2)²−c ≤ M} exp(−α((j+1/2)²−c)) + O(1),
```
with a fixed lower cutoff on j. The first regime is a Riemann sum at mesh 1/sqrt(M). In the second, the upper cutoff tends to infinity in units sqrt(α) and the Gaussian integral is sqrt(π)/2. Dividing by the exponential normalizer gives the two stated coefficients. The test D has bounded variation, so its pairing with a centered radius interval is bounded by a universal multiple of rectangle discrepancy, by one-dimensional integration by parts. The positive leading coefficient in each limit (and their agreement as λ→∞ after scaling by sqrt(α)) yields sharpness for all sequences.

The old [Mellin/crossover harmonic calculation](https://github.com/eliottcassidy2000/math/blob/e0eb2c05a8ff39fa87c281afc9828a1666fa9053/05-knowledge/results/ramanujan_polarized_crossover_mellin_harmonics_large_prime_phase_20261211.md) motivates preserving the signed exponential weight. The [weighted Gilbreath collar bounds](https://github.com/eliottcassidy2000/math/blob/e0eb2c05a8ff39fa87c281afc9828a1666fa9053/research/gilbreath_weighted_collar_sharp_coupling_free_bounds_20261215.md) motivate retaining joint observables rather than only marginal averages. The [dyadic Zeckendorf shell](https://github.com/eliottcassidy2000/math/blob/e0eb2c05a8ff39fa87c281afc9828a1666fa9053/research/gauss-zeckendorf-divisor-shell-dyadic-twin-offsets.md) gives a separate example of tracking signed boundary cuts. None of these formal transfers asserts a result about prime adjacency.
