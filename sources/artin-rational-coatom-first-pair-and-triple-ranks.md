# Rational Frobenius factors: first pair and first triple under coatom erasures

Let F be a rational finite-order operator with F^m=1, and write V_e for the rational cyclotomic block of order e|m, of rank φ(e). Keep the rank and all divisor traces except those at m/p for p in a nonempty set S of distinct prime divisors of m. The [permutation model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md) first has a collision at rank m, with |S|+1 factors at once. The rational model separates these thresholds:

- **First pair:** m(1−1/p), where p is the least prime in S. At this rank there is exactly one colliding pair of isomorphism types.
- **First triple, if |S|≥2:** m(1−1/(pq)), where p<q are the two least primes in S.
- **First triple, if S={p}:** 2m(1−1/p).
- More generally any subset J⊆S of j primes gives a common fiber of at least j+1 types at rank m−m/∏_{p∈J}p. For j≥3 this is a construction, not an asserted optimal threshold.

This is a local reconstruction result about cyclotomic factors. No assertion is made about an arbitrary Artin representation, exact operator order on both sides, or global descent.

## Recover the difference lattice before measuring rank

Let R_n=Σ_{e|n}V_e be the rational regular n-cycle. A difference supported only at the missing trace m/p is generated over Q by δ_p=pR_(m/p)−R_m: its trace at that divisor is m, at all other divisors it is zero. The divisor trace map is invertible over Q by the triangular cycle-mass transform (the R_n are a basis by divisor inclusion). Thus every collision difference is Σ t_p δ_p.

In the cyclotomic basis the coefficient at e is
```
Σ_p t_p (p·1_{e|m/p}−1).
```
Taking e=m and then e=m/p shows Σt_p is an integer and p t_p is an integer. If t_p=a_p/p, multiply the sum condition by ∏p and reduce modulo each p. This forces p|a_p, so all t_p are integers. Rational coefficients do not introduce a fractional move in the *difference lattice*. They change its weight.

## Each prime gives an independent random coordinate

Give e|m the probability φ(e)/m. The events e|m/p for different p are independent, each of probability 1/p: for any subset J the total weight of e dividing m/∏_{p∈J} p is m/∏_{p∈J} p. Put X_p=p·1_{e|m/p}−1. These independent variables have mean zero.

For a finite family of coefficient translations with distinct integer labels t in T, the least rank realizing the whole family is
```
m · E max_{t∈T} Σ_p t_p X_p .
```
Indeed use factors with translations −Σ t_p δ_p from a common baseline (changing all signs is allowed when looking for the least rank). The least baseline at each block e is the maximum coefficient of those subtracted translations. Translate T to contain 0 so that the baseline is nonnegative. Each translated factor has the same rank because each δ_p has zero rank, and all surviving traces coincide. Conditional Jensen shows that deleting coordinates can only decrease the cost.

For a pair and any nonzero coordinate t_p, Jensen bounds the cost below by |t_p|·m(1−1/p). If an active prime exceeds the least p, or if |t_p|≥2, the cost is strictly above the claimed first rank. Thus at the first rank the only possible difference is ±δ_p and there is no room to add a common block. This gives the unique pair.

For a triple, if any coordinate of the three integer labels spans two or more, projecting to it costs at least 2m(1−1/p)≥m. Otherwise all coordinates span at most one, and two coordinates can be chosen on which the three labels project to three distinct corners of a unit square. Denote their primes by u,v. Up to translating the triangle, its cost divided by m is one of the four expectations E max(0,±X_u,±X_v). The two-minus value is 1−1/(uv). The two mixed values are (1−1/u)(2−1/v) and (1−1/v)(2−1/u), respectively; both dominate the two-minus value (the differences are (1−2/u)(1−1/v) and (1−2/v)(1−1/u)). The two-plus value is at least that large: when u<v it equals (1−1/v)(2−1/u), since the positive value v−1 is larger. Jensen now gives the claimed lower bound by using the two smallest primes. With one coordinate only, three distinct integers span at least two, and the one-coordinate cost formula is exact.

For the upper construction with J, start from R_m−R_(m/∏_{p∈J}p). This has coefficient zero exactly when all events e|m/p for p∈J hold. On those blocks each δ_p has positive coefficient; elsewhere the baseline coefficient is 1, so adding any single δ_p keeps all coefficients nonnegative. This gives the promised |J|+1 factors. For m=6 and S={2,3}, the first pair occurs at rank 3, and a first triple at rank 5 is
```
V₂+V₃+V₆,   V₁+2V₃,   2V₁+3V₂ .
```
The only retained divisor reads are trace at 1 and rank, both equal across the triple (respectively −1 and 5). This triple appears earlier than the first permutation triple at rank 6.
