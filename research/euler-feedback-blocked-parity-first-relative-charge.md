# A relative asymptotic in a blocked parity phase

Complement Shannon's nested saturation theorem (d6112aa0db59894225559d79aa0d5ce7692397ec). Let N be even and let C(z)=1+Σ c_j z^j be analytic near zero with nonnegative coefficients. Take odd n and its renewal tilt x→0. Suppose even support degrees J already have gcd(N,J)=2 and n x^j→infinity for every j in J, but the least odd support index b has n x^b→0. Then the previously vanishing residue has exact leading term

    U_n ~ (2 c_b/N²) n x^b.

Conditionally on renewal there is exactly one odd excess with probability tending to one, its excess is b with probability tending to one, and its location within the runway divided by n converges to uniform [0,1].

Proof. Separate the increment PGF into even E and odd O. The odd total mass is ε=c_b x^b(1+o(1)). Write U_E=(1-E)^(-1). For a feasible length k<=n, its coefficient is squeezed between (1−ε)^n and 1 times the renewal coefficient for the normalized even step law (all steps have length ≥1). The lower factor tends to 1 since nε→0. For every fixed 0<η<1/2 the normalized even renewal coefficients tend to 2/N uniformly on even k in [η n,(1−η)n], by the analytic pole estimate from Shannon's full-mixing argument applied only to the even step law. For all k the coefficients are at most one, since a positive-step renewal can hit k at most once.

The exactly-one-odd summand is U_E² O. For length N+b of the odd step, its coefficient is c_b x^b/C(x) times the sum over even split locations k of U_E[k] U_E[n−N−b−k]. In the interior this product tends uniformly to 4/N²; the two excluded strips have O(η n) terms bounded by one. The sum is therefore asymptotic to 2n/N², and the very same interior estimate over subintervals proves the uniform location. Larger odd steps have total mass o(x^b), and their convolution contributes o(n x^b).

For k odd steps the contribution is [z^n] U_E^(k+1) O^k. At any residual length the product of U_E coefficients is bounded by the number of weak compositions, at most binom(n+k,k)≤(2n)^k/k! for k≤n. Summing k>=2 gives O((nε)^2), negligible relative to nε. This positive expansion avoids the need for a cancellation estimate exponentially more accurate than the mixed-even poles. It works however slowly n x^j diverges or n x^b vanishes. No joint Gaussian claim is included.

Three archive links:
- [Audited Apéry carry descent](https://github.com/eliottcassidy2000/math/commit/e8a1fac0eded55db6604575fa9670fa4883cda4d) keeps the first admissible residue repair.
- [Brier joint erasure masks](https://github.com/eliottcassidy2000/math/commit/e0a10ce1130c9465932f418ef9196890e2e20a0a) separates one physical repair from aggregate availability.
- [Dyadic Chan–Pak residue blocks](https://github.com/eliottcassidy2000/math/commit/1d07d72d75faae92e4554a45e2d6c891d198baa8) motivates factoring the active residue carrier before filling a blocked class.
