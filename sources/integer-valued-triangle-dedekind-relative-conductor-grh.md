# A single integer conductor sign for Dedekind GRH

The [one-sided Dirichlet conductor test](https://github.com/eliottcassidy2000/math/blob/44dc6f2db907e6a5b42ddb4c21c6b8aceeb2cd4a/research/integer-valued-triangle-one-sided-dirichlet-grh-conductor.md) extends to a general number field without assuming Artin holomorphy for its constituents. A relative prime-ideal comparison is what prevents cancellation of zeros.

For a fixed number field K of degree n, put a positive jump log N𝔭 at conductor-degree d_e(N𝔭) for each prime ideal 𝔭 and e>=1, using the same polynomial formula d_e(v)=v^(e−1)[1+e(v−1)] even when v is not prime. Write B_K(x) for its integrated jump sum and B_Q(x) for the rational one. Let U(x) be the positive rational second-digit rail from the one-sided test. On any increasing grid with gaps O(x^α log^A x), α<1, GRH for ζ_K is equivalent to the existence of a fixed finite c_K such that eventually
```
B_K(x) − n B_Q(x) + c_K U(x) >= 0
```
**provided ordinary RH is imposed as a separate condition.** Equivalently the pair consisting of the rational conductor sign and this relative sign detects simultaneous RH and Dedekind GRH. No divisibility theorem for ζ_K/ζ is used. At integer x the uncorrected comparison is between integer products, because log N𝔭 is an integer multiple of log p and the knot exponents are integral; c_K can be an integer too.

## Protected poles and sparse feedback

Both principal first terms cancel in this relative sum only if the coefficient of B_Q is one. Therefore use instead the following normalized comparison, which is the asserted test:
```
B_K(x) − B_Q(x) + c_K U(x) >= 0.
```
Its derivative has no linear main term, as both zeta functions have residue one in their logarithmic derivative at s=1. The factor n is relevant for error estimates, not the subtraction. Delaying the e>=2 layers changes each jump transform by a holomorphic function in Re(s)>1/2, because the prime-ideal Euler sum converges absolutely there at every doubled argument. The relative integrated transform is thus (−ζ_K'/ζ_K+ζ'/ζ)/[s(s+1)] up to a holomorphic function in that half-plane. With rational RH, all off-line poles from ζ_K survive, and real ones have strictly negative residue.

On GRH for both zeta functions, the usual first Riesz mean has an absolutely convergent zero sum of order O_K(x^(3/2)); see [Grenié–Molteni's prime-ideal explicit formula](https://sites.unimi.it/molteni/research/papers-pdf/33-molteni-Explicit_versions_of_the_prime_ideal_theorem_for_Dedekind_zeta_functions_under_GRH.pdf). Delayed layers in either integrated sum cost O_K(x^(3/2)): the unintegrated delay is bounded by the total higher prime-ideal-power mass O_K(√x). This bound follows from θ_K(x)=O_K(x), by comparison of prime ideals above rational primes and bounding the higher residue-degree contributions. Since U(x) is asymptotically a positive constant times x^(3/2), a fixed positive integer c_K suffices.

Conversely assume the rational sign (hence RH) and the sparse relative sign. Starting with β=1, truncated prime-ideal explicit formulas give the derivative of the relative integrated difference as O_K(x^β log²(2x)) whenever the Dedekind zeta has no zeros right of β. The main terms have canceled. The sampled-sign bootstrap and negative-real-residue Landau argument from the Dirichlet case then improve the zero-free bound to max(1/2,β+α−1). Iterating gives GRH for ζ_K. Reflection by its completed functional equation supplies the other half. This is a sign reformulation, not a proof of positivity or of GRH.
