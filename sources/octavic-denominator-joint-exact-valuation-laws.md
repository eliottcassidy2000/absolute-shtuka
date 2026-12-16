# What becomes independent after compatible denominator phases are fixed

Use the [marked phase theorem](https://github.com/eliottcassidy2000/math/blob/d22b9626b41f0e9f9386dc578f49f5e25c37965a/research/octavic-denominator-primes-two-field-density-and-atomic-colors.md) and the [single-prime formal-group law](https://github.com/eliottcassidy2000/math/blob/50021c485c6f8bfaa67616d6bd3bd17fb5ae6a12/research/octavic-fixed-field-return-real-and-local-distribution.md). Fix a finite set of actually occurring good odd denominator primes with compatible marked phases. Write d_p for the order of Q mod p, e_p for the initial formal-group depth, and L=lcm_p d_p. The common phase says that n is an odd multiple of L/4 with one fixed sign modulo four: n=(L/4)j where j≡c mod 4, c in {1,3}. Indeed the common 2-part has nu_2(L)=r>=2, each index is divisible by every odd part of d_p, and the common sign fixes j after that lcm is extracted.

Consequently the pole order at p is exactly

    2(e_p+v_p(L)−v_p(d_p)) + 2 v_p(j).

This gives an exact conditional joint law. The first term is forced, including the extra amount charged when the order at some *other* prime contributes an additional copy of p to L. Above that deterministic offset, the additional half-orders v_p(j) are independent geometric variables, with P(v_p(j)=h)=(1−1/p)p^(−h), by CRT on the single progression j≡c mod 4. The unconditioned exact joint atom density is 1/L times the product of these probabilities. The real Haar factor can multiply these fixed-atom densities as in the previous real distribution theorem. This result does not assert independence of occurrence phases or provide a density uniform in growing prime sets.

For example, if a compatible q has p dividing d_q to an order larger than v_p(d_p), then the minimal pole order at p conditional on q occurring is strictly larger than its individual minimum. A marginal product misses that increase even though independence of the remaining tails is exact.

Correction to the illustrative example in [the earlier Frobenius gate](octavic-denominator-prime-fixed-field-frobenius-gate.md): 11 gives the identity, because −7≡4 is a square mod 11; 5 gives a single swap. The gate and its density are unchanged.
