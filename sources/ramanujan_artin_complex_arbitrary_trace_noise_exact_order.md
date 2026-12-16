# Exact order in the arbitrary complex trace-noise model

The [all-rank orbit-distance theorem and jump rigidity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/120509e02ef77b60d3006420bfe9a42646f0d8dc/sources/ramanujan_artin_complex_arbitrary_orbit_distance_all_ranks.md) concern order dividing m. In contrast to [some fixed erasure boxes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/51e346478c609909de2bf5fb11611b54a1f17d20/sources/littlewood-complex-trace-box-first-fiber-census.md#exact-order-at-the-same-first-rank), **requiring exact order m does not change the minimum distance under arbitrary-location erasures**, at any rank, with one exception: at m=2 and rank one only the eigenvalue −1 has exact order, so no competing factor exists. Every larger rank at order 2 still has minimum distance one.

Write m=∏p_i^a_i and let t=min(w,floor(log₂(2R))) as in the underlying theorem. At the jump rank 2^(t−1) for t≥2, use the signed rectangle tensor on any t axes with largest exponents. On each active axis choose two indices of difference of order p_i, with at least one index prime to p_i; on each inactive axis choose a unit. Each parity half contains both labels on each active axis, so each half has full order on every prime-power component somewhere, and hence exact global order m. Above the jump add common primitive eigenvalues. At rank one a pair must instead have both labels units. An optimal axis with p^a>2 has two unit labels differing by an element of order p: if a>1 use a primitive starting index and add p^(a−1); if a=1 and p odd use two nonzero labels. Unless m=2, a largest-exponent axis with size>2 exists. This proves the exact-order distance, including the one exception.

## The exact-order count for a fixed minimum erasure at a jump

At jump rank 2^(t−1), t≥2, the [rigidity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/120509e02ef77b60d3006420bfe9a42646f0d8dc/sources/ramanujan_artin_complex_arbitrary_orbit_distance_all_ranks.md#rigidity-at-a-jump-rank-including-the-even-rank-two-exception) makes each minimum erasure a product of fixed active conductors and arbitrary inactive conductors. It specifies a set S of t active axes. The ordinary subcase fixes primitive conductors on S. Each collision is binary, and the number of ambiguous fibers of factors of exact order m is
```
(product_(i notin S) phi(p_i^a_i))
    · product_(i in S) W(p_i,a_i),
W(p,1)=binom(p,2),
W(p,a)=phi(p^(a−1))*binom(p,2) for a>=2 .
```
Indeed active label pairs are chosen in a coset modulo p^(a−1). If a≥2 the pair shares its residue mod p, so the coset must be a unit. If a=1, any two different labels include a nonzero one. All inactive labels must be units. Each chosen rectangle yields exactly one unordered binary fiber because one parity half determines the entire rectangle.

A second subcase is possible when 2 divides m exactly once and its size-two axis is active. The erasure may fix conductor zero rather than primitive on that axis (the signed difference uses a **sum** there). At t≥3 the same product count holds, since every other active axis still shows both its labels in each spectrum. At t=2 with the other active axis p^a odd, the exceptional erasure gives
```
(product_(i inactive) phi(p_i^a_i)) ·
   (1 if a=1, else phi(p^(a−1)))
```
fibers, of size p−1 if a=1 and p if a≥2. This time both labels on the odd axis must be units individually, because each antipodal spectrum uses just one such label. At m=6 this leaves a binary fiber from the unrestricted triple. At m=12 the ordinary minimum erasure has three exact-order binary fibers, down from six unrestricted.

At rank one a minimum erasure names a largest-exponent axis. Each inactive label must be a unit. The active choices are again one populated unit coset when a=1 (size p−1), or phi(p^(a−1)) populated cosets of size p when a≥2. Only cosets of size at least two count as ambiguous. In particular the named size-two axis can lose its collision even when some other minimum erasure still achieves the global distance. The results are local spectral reconstruction, not bounds for exact rational or permutation order, and not a global Artin realization.
