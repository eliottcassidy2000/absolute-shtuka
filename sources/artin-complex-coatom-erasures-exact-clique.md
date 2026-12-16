# Complex coatom trace erasures: one CRT-address clique

The [rational coatom erasure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3d78a57b3664f5a446680b12d6afa12090bf66e/sources/artin-rational-trace-erasure-rectangles-and-coatoms.md) leaves a unique pair at the first rank, whereas the [permutation version](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md) produces a multiway tie only at rank m. In the complex sector take the same coatom erasure by **whole Galois classes of trace exponents**. Erase the gcd classes gcd(k,m)=m/p, p in a nonempty set S of prime divisors of m. If p* is the largest prime in S, then:

* The first ambiguous rank is **m/p***.
* At that rank there is exactly one nontrivial fiber, with **p*** members. Its members have one eigenvalue ζ_m^j for every exponent j in one residue class modulo p*, and no other eigenvalues.
* If both factors must have exact order m and p*>2, the same rank works, but exactly the p*−1 nonzero residue classes remain in that fiber. For p*=2, exact order raises the threshold to **m/2+1**.

A read from a previously erased coatom of prime p* separates the whole fiber. Replacing only a different erased coatom read does not separate it. For m=6 and S={2,3} the first complex collision is a triple at rank 2, rather than the rational pair at rank 3 or the permutation triple at rank 6. This completes the complex comparison for the coatom shape, rather than the [rectangular shape](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f65fb6e67824a5ac11b640a79f0416ed62a6c11/sources/heraclitus_artin_complex_trace_orbit_erasure_product_threshold_20261216.md).

## Proof

Write z(j) for the difference of the two nonnegative integer multiplicity functions on Z/m. Its discrete Fourier transform is the trace difference; the trusted rank means z has sum zero. A frequency with gcd(k,m)=m/p has order p and depends only on j mod p. Fourier inversion therefore gives
```
z(j) = sum_(p∈S) g_p(j mod p),
```
with each g_p of mean zero. Although Fourier inversion by itself is over C, the g_p are integer valued. By CRT vary one residue while holding all the others fixed. Then h_p=g_p−g_p(0) is integer valued. The identity z(0)+∑ E h_p=0 says that an integer plus the sum of fractions of pairwise coprime prime denominators is zero. Hence each E h_p is integral, so g_p=h_p−E h_p is integral as claimed.

For uniform j, the variables g_p(j mod p) are independent and centered. Conditioning on one active p and taking absolute values gives E|z|≥E|g_p|≥2/p. Multiplying by m and dividing by two (the positive and negative ranks agree) gives m/p*. Equality is possible only with the p*-coordinate active, since any smaller active prime forces a strictly higher bound. The shortest centered integer functions on that coordinate are precisely differences of two distinct unit point masses. Since the common rank equals the positive part's rank, no common padding can occur. This identifies every pair and the entire nontrivial fiber. The order-p* trace of any coset is (m/p*) times its distinct p*th root of unity, up to a common coprime exponent; other coatom traces agree.

For the exact-order constraint, the eigenvalue orders of a coset have lcm m iff the gcd of its exponents together with m is one. At all primes other than p* the coset runs through every residue; at p* it stays in its chosen residue. Thus exactly the zero class is excluded. If p*=2 that leaves no pair at the first rank, and adding one common primitive mth root to the two rank-m/2 witnesses restores both exact orders at the next rank.

When p*=2 the first exact-order rank consists of **m/2 separate binary fibers**. For m≥4 a larger multiple of the sole difference direction has rank at least m, too high. At rank m/2+1 each pair must therefore add one common eigenvalue to the even and odd cosets, and that eigenvalue must have odd exponent for the even side to have full order. Different odd exponents give different surviving traces at 1, since the two coset sums are zero there. At m=2 the same count is one: the two exact-order rank-two factors are the mixed pair and two copies of the negative eigenvalue. I checked the rank and fiber counts by exact cyclotomic reduction at m=6,8,12; at m=8 there are four separate binary fibers at rank five.

This concerns the local cyclic factor interface, not whether each factor is a global Artin realization.
