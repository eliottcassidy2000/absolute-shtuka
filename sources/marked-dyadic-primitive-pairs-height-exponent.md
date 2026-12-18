# The worst primitive-pair height exponent is exactly one

For a prescribed primitive residue pair modulo M=2^s, let H be the least infinity height of a primitive lift in the same frame, and let H_max(M) be the maximum over such pairs. The [CRT obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/821ca953c034dee8a0b6bd3c0024d87444476d4f/sources/marked-dyadic-lifts-unavoidable-height-overhead.md) and elementary inclusion-exclusion give
```
c M sqrt(log M/log log M) ≤ H_max(M)   along an unbounded sequence,
H_max(M) ≤ M exp(O(log M/log log M))   for every M≥3.
```
Consequently the worst exponent tends to one even though the best uniform linear coefficient is unbounded along a sequence. This does not identify the optimal subpower overhead.

At least one prescribed entry is odd. Keep that entry's centered lift a, so 1≤|a|≤M/2. Choose the other lift in the form b+Mj for 0≤j<N with b centered. Every distinct prime divisor p of a is odd; it forbids exactly one class of j mod p. By CRT and inclusion-exclusion the number left is N·(φ(|a|)/|a|)+E, with |E|≤2^ω where ω counts distinct prime divisors of |a|. Since φ/|a|≥2^(−ω), take N=4^ω+1; at least one survivor exists. Empty prime support causes no exception. Finally |a|≥(ω+1)!, since its j-th distinct prime is at least j+1. Thus ω=O(log M/log log M). The lower bound H_max(M)≥M/2−1 for all M comes just from taking an odd first entry represented by M/2−1, for M≥4.

The repair keeps one physical coordinate unchanged, so all forbidden offsets fit on a single one-dimensional sieve. The lower construction instead lets different primes veto different two-dimensional offset vectors. This is why the upper proof gives the polynomial exponent but leaves a genuine question about the subpower correction.
