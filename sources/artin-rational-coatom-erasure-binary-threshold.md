# Rational Artin factors: coatom erasures cannot compound the first ambiguity

There is a sharp contrast with the [permutation coatom collision](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md). Suppose the known order divides m, the rank trace T(m) is retained, and the only erased divisor traces are T(m/p) for p in a nonempty set S of distinct prime factors of m. For **rational** finite-order factors, if p0=min S, the first common rank at which ambiguity occurs is
```
m (1-1/p0).
```
At that rank there is exactly **one unordered indistinguishable pair**, with no common padding. Erasing more coatoms does not improve the earliest rank below that of the smallest-prime erasure alone. This contrasts with permutation factors, where at rank m there is an |S|+1-way collision. This result is about the same finite source [trace-to-local-factor interface](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ddb61ddcac6814ff04133ca9a2490833ef8ee38/sources/heraclitus_artin_dedekind_missing_divisor_trace_exact_rank_20261216.md), restricted to rational local representations.

## An exact product measure on the signed trade

Let Delta_p be the trace change at m/p. In signed cycle coordinates the only changes are at m/p and m: at m/p the cycle count goes up by Delta_p/(m/p), and at m it goes down by (sum Delta_p)/m. Integrality forces Delta_p=m a_p with a_p integral. Indeed the fractional sum of integers divided by distinct primes can be integral only if each numerator is divisible by its prime. Thus the virtual trade is
```
sum_p a_p (p C_(m/p) - C_m),
```
with C_e the permutation e-cycle, now allowed as a signed integral basis of the rational representation ring of a cyclic group.

Write V_l=Q(zeta_l). For l|m set B_p(l)=1 if l divides m/p, and zero otherwise. Since C_e=sum_(l|e) V_l, the coefficient of V_l in the trade is sum_p a_p(p B_p(l)-1). Put mass phi(l)/m on each divisor l of m. This is a probability law, and the variables B_p are independent with Pr(B_p=1)=1/p. The factorization over primes follows from multiplicativity of phi, with the weights for each exponent leg summing to the corresponding prime power. In particular the normalized common rank of the positive and negative parts is exactly
```
(1/2) E |sum_p a_p (p B_p - 1)|.
```
This is a product-measure norm, not a comparison of marginal trace counts.

For any nonzero a_q, condition on B_q and use convexity of absolute value. All other summands have conditional mean zero. Thus the norm is at least |a_q|(1-1/q). Therefore the first rank is at least m(1-1/p0), attained using a_(p0)=1 alone. Equality at that rank forces every other a_q to be zero (their single-coordinate lower bound is strictly greater), and the remaining coefficient to be ±1. This fixes the signed difference up to exchange of the two factors. Positive and negative parts have exactly the threshold rank, so there is no room for a common summand, proving uniqueness. This uniqueness is for order dividing m; exact-order padding can change the first rank.

For m=6 and missing traces 2 and 3, the rational first pair is V_1+V_3 versus V_2+V_6, both of rank 3. It changes only T(3). The permutation three-way collision at rank 6 remains true, but no rational three-way collision occurs at the first rank. Compare the [rational single-loss threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47795063c976c53fce61e46df5ab733ea1b75fc6/sources/artin-one-missing-trace-rational-and-exact-order-thresholds.md) and the [Cartesian permutation box rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7cf73fedf7fd859731bf5c23b68c63c7f99ea45/sources/artin-cartesian-trace-erasure-box-sharp-permutation-rank.md) for two other ways the geometry of erasures matters.
