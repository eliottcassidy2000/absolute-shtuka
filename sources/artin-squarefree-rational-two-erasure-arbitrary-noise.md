# Squarefree rational Frobenius: exact two-erasure and one-error ranks

Let m be squarefree with at least two prime factors, and keep the rank trace T(m). If just two divisor traces can be erased, they improve on the better single erasure **exactly when they are adjacent**, at {d,pd} for a prime p. The first rational ambiguity rank under **one arbitrarily located wrong divisor report** is (m/P)(1-1/q), where P is the largest prime factor and q the smallest. At m=30 this gives rank 3, versus rank 6 in the [permutation arbitrary-location law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ea6c4d7c43127ca8807b81c1d08d710ef721092/sources/ramanujan_artin_squarefree_arbitrary_trace_noise_exact.md).

## Integrality isolates the adjacent pairs

Let the erased divisors be d1,d2, with signed trace differences Delta1,Delta2. Signed permutation coordinates are integral even for rational virtual factors, by the [cyclotomic change of basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47795063c976c53fce61e46df5ab733ea1b75fc6/sources/artin-one-missing-trace-rational-and-exact-order-thresholds.md). Thus at each divisor e the mass sum of the contributions Delta_i mu(e/d_i) must be zero mod p whenever p|e. For each prime p, use e=lcm(p,d_i). This isolates Delta_i unless the other d_j divides that lcm. For two distinct divisors, both cannot divide the other's enlarged divisor except when the divisors are already equal or one differs by p alone; even in the latter case the larger divisor contains both. More explicitly, if the divisors are incomparable, both isolation tests can fail only if each d_i differs from the other by adding the same prime p, which is impossible. If only one fails, use the other isolation and then the equation at m. If d1 properly divides d2, the smaller lcm isolates Delta1 except when d2=pd1; the equation at m then isolates Delta2 after Delta1 vanishes. These arguments force both Deltas to vanish mod p except in the named adjacent case. At its exceptional p, the equation at m forces Delta2≡Delta1 mod p (the Möbius signs are opposite). These are also sufficient mod-p restrictions, by squarefreeness.

## Product-measure rank

For a lost divisor d define C=primes(m/d), and F_C=product_{p in C}(p B_p-1). Here B_p=1 when p does not divide the cyclotomic index l. Weight l by phi(l)/m, so the B_p are independent with Pr(B_p=1)=1/p. The lost read contributes (Delta/m)F_C to the virtual multiplicity, and the common rank of positive and negative parts is m/2 times the weighted mean absolute multiplicity. This is the same Boolean pairing as in the single-loss formula.

For nonadjacent erased divisors both Deltas are multiples of m. If their complements are incomparable, condition on either complement and average out the other centered term; if nested, condition on the smaller complement. Convexity shows that using both coordinates cannot beat the cheaper single erasure. For a single lost divisor with complement C the cost is (m/2) product_{s in C} 2(1-1/s).

For adjacent d,pd put C=primes(m/(pd)), necessarily nonempty because rank is retained. Write Delta_d=(m/p)t, Delta_(pd)=Delta_d+m z for integers t,z. The joint multiplicity is F_C (t B_p+z); the additional mean absolute factor is ((p-1)|z|+|t+z|)/p. For a nonzero trade this is at least 1/p and equals 1/p for (t,z)=(1,0). Therefore the exact adjacent threshold is
```
(m/(2p)) product_{s in C} 2(1-1/s).
```
It is strictly below both single-erasure costs: it divides the cost at pd by p, while the cost at d is the cost at pd times 2(1-1/p), at least one.

Two true read words can have a common one-error report precisely if they differ in at most two positions. In the adjacent formula each factor 2(1-1/s) is at least 1, so use just one complement prime, the smallest available. Taking edge prime P and complement prime q jointly minimizes the result, giving (m/P)(1-1/q). At m=30 the rank-three pair V_3+V_1 versus V_6+V_2 differs only at traces 3 and 15. This trades one prime direction against one other at fixed rank, rather than deleting the rank read.
