# Project 04: a log-free cubic screen for two signed traces

In coefficient dimension 3, a primitive one-variable numerator of degree L admits two independent primitive integer trace rows of height **O((L+1)^(1/3))** that recover both sides of the signed clearing scalar. No pole count, input coefficient height, good-reduction prime, or logarithmic factor is needed. This improves the [rational-point-count bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d368b814dbbf878ff5d13910f09bfe04920a5d7a/sources/project04-full-signed-one-variable-height-degree-only.md) in this dimension only. The known lower exponent 1/6 is not improved.

Let the three primitive coefficient polynomials be P₁,P₂,P₃ ∈ ℚ[T], with gcd 1, and maximum degree L. Permute coordinates so P₁≠0. Choose a positive integer H with H³/4>L. For at least one of H and H+1 the polynomial HP₁+P₂ is nonzero; use that integer instead if needed.

Take the first trace row v=(H,1,0). For each coprime pair
`
   1 ≤ c ≤ H,       1 ≤ m ≤ H²,
`
write m=Hb−a with b=ceil(m/H), 0≤a<H. The second trace row w=(a,b,c) is primitive, has height at most H, and is independent of v. Its common normal with v is
`
   v × w = (c,−Hc,m).
`
The coprime condition makes these normals primitive and pairwise distinct as rational projective points. At least H³/4 pairs qualify: for each integer r≥2, there are at most H³/r² pairs divisible by r in both coordinates, and the sum of 1/r² over r≥2 is at most 3/4.

Every finite parameter at which any such normal equals [P₁:P₂:P₃] must be a root of the *same* first projection HP₁+P₂. This polynomial has at most L distinct roots over the algebraic closure, and at each root the primitive vector P has a single well-defined nonzero projective direction. Thus at most L of the candidate normals are vetoed. For a surviving w the two projected primitive polynomials have gcd 1. The rational witness (U/D)P consequently reports the full D jointly and its reduced projected numerators have gcd U, as in the [two-sided readout](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e352537596b09bcacb84e4c86ca611cac8c731f/sources/project04-two-traces-recover-both-clearing-ideals.md). In particular one can test up to L+1 candidate second rows by polynomial gcd, without factoring the first projection. If arbitrary extra polar directions independent of P must also be preserved, each rules out at most one normal in the displayed family: count only those on the chosen line, or replace L by L+s for a coarse bound with s extra directions.

The useful change is to **fix one row first** and pack H³ primitive normals along its single line, rather than count all short points on the moving numerator curve. It parallels the archive's [named secant grid](https://github.com/eliottcassidy2000/abstract-structures/blob/e7344e4e18dd2bf4f03c1f0dc48159f62893d385/translations/absolute-shtuka/project04-critical-poles-fixed-line-occupancy-moments.md) and [fixed marked first trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5bbd4a9185f9d541673624f78ac58c97ffc6baad/sources/project04-paired-signed-ideal-low-height-marked-first-trace.md). The first row here is chosen with the height budget, not required to be fixed in advance. This bounds coordinates in the fixed chart, not the chart itself or the global descent.
