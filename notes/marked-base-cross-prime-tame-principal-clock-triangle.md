# A common marked base couples tame and principal clocks across primes

**Finite arithmetic model, not a recovered transition map in the source.** The [abc torus evaluation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/ExplicitBounds/T/TorusRescalingEvaluation.lean) uses one preliminary prime q for denominator powers in the local transfer, and separates a Teichmüller scalar from a positive-filtration inverse. It does not supply an overlap between distinct p. Add one explicit hypothesis: hypothetical chart gauges must be powers q^x of the same named base. They cannot then be chosen separately at each p.

## Exact composition test

For odd p not dividing q, write q=[q mod p] u_p in the length-n chart. Let d_p=ord_p(q) and a_p=v_p(q^(d_p)−1). For a wth-power read, the tame order is d_p/gcd(d_p,w). The principal order is p^max(0,n−a_p−v_p(w)), by odd-prime lifting the exponent (raising u_p to the p-unit d_p preserves v_p(u_p−1)). Reading both multiplies the orders. If a marked value is in the indicated cyclic subgroup, its discrete log in the marked generator is a congruence x_v−x_u=b_e mod m_e on edge e. Otherwise it is impossible even locally.

For each prime ℓ of a clock order m_e, use a maximum spanning forest of the positive-ℓ-depth edges weighted by v_ℓ(m_e). A nonforest edge of depth h must equal the signed forest-path sum mod ℓ^h. Necessity is telescoping; sufficiency follows by taking arbitrary representatives of the forest edges at the largest depth and integrating them from a root. The exchange property ensures the path never goes below h. Combine vertex labels across ℓ by CRT. These forests are indexed by **primes of the exponent**, not the arithmetic primes of the charts.

## Minimal example and a delayed interaction

At q=2, put a principal read of 7 mod 9 on A→B (its generator is u_3=−2), and tame reads of 1 at primes 7 and 13 on B→C and A→C. The three clocks are 3, 3 and 12. The 3-digit forces 1+0=0, impossible. Every proper edge subset, every single arithmetic prime, and each type on its own passes. No comparison of rings across characteristics was smuggled in.

A tame clock at another prime containing p^h can share h digits with the principal clock at p, but not before depth n=a_p+v_p(w)+h. This bound is sharp: two exponents differing by p^(h−1) are indistinguishable one precision earlier and then separate. At q=2 and p=1093, check 2^1092=1 mod 1093² but 2^1092=581794064 mod 1093³, so a_p=2. The prime 4373 is 4·1093+1 and 2^4≠1 there, so its tame clock has a 1093-digit. The interaction first appears at principal depth three.

No universal cycle-length cutoff can replace the forest test. Fix an odd ℓ; for each k≥1, Φ_(ℓ^k)(q) has a prime divisor r_k≠ℓ. The factor exceeds ℓ, and v_ℓ is at most one by Fermat and odd-prime lifting the exponent. The order of q at r_k is exactly ℓ^k: if it divided ℓ^(k−1), that cyclotomic sum would equal ℓ mod r_k. The r_k are distinct. Arbitrarily long comparison cycles can thus live on different arithmetic primes and all share one exponent ℓ-digit; any single nonzero digit around the cycle defeats the global system while every proper edge subset passes.

## Translation map

- [Determinant sign gluing](cross-prime-determinant-sign-and-integral-overlap-lifts.md) ties the one ±1 mark across primes; a common base instead retains prime-power exponent digits.
- [Sierpiński relative-order cover packing](https://github.com/eliottcassidy2000/each-problem/blob/main/sierpinski-78557/relative-order-cover-packing.md) uses the same sort of order congruence, but on an exponent line rather than on differences of vertex timestamps.
- [Witt inverse extension degree](abc-torus-inverse-integer-versus-geometric-degree.md) tests what survives residue-field extension. The test here instead asks whether a proposed common exponent gauge composes. Neither test identifies an actual cross-prime Frobenius map.
