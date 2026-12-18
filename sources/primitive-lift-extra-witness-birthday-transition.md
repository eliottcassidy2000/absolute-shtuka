# A birthday transition for extra witnesses in the primitive-lift model

The [multiplicatively sharp injection bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/484a069b4238e989d4d14408fb7363c3de44ac50/sources/primitive-lift-cover-multiplicity-and-spare-prime-law.md) shows that a typical covered board has no spare prime witness. Conditioning on many spare witnesses reveals a second transition: with exactly r extra hits and r asymptotic to τ sqrt(N), the number of triply hit cells converges to Poisson(2τ²/3). Cells hit at least four times vanish in probability. This statement is independent of the prime probabilities after conditioning, and does not contradict the rarity of even one extra hit in the unconditioned cover.

## Exact separation of prime choice and cell ownership

Condition on the marks of the small primes. There are N named surviving cells and each remaining prime p independently hits one of them with equal per-cell probability w_p=p^(−m), or misses with probability 1−N w_p. Let H be the number of hitting primes and C the event of a complete cover. For integer r≥0,
```
Pr(C, H=N+r) =
  [∏_p (1−Nw_p)] · N! S(N+r,N) · e_(N+r)((w_p/(1−Nw_p))_p).
```
Here S is a Stirling number of the second kind and e is an elementary symmetric sum. Indeed, for any specified set of N+r hitting primes, every assignment of them to the N cells has the same probability, and covering assignments are precisely the N! S(N+r,N) surjections. Thus conditional on C and H=N+r, the marked prime set and the uniform surjection are independent. This equality is exact in the independent-prime model, including the infinite prime list by summability; it does not replace a finite-modulus CRT step.

## Sparse collision profiles

Let z_j be the number of cells of occupancy j+1 for j≥2, and u=r−Σ_(j≥2) j z_j the number of doubled cells. Put D=Σ_(j≥2)(j−1)z_j, so that N−r+D cells are singletons. Assume r≤N. The conditional profile weights, divided by the weight of the all-single/double profile, are exactly
```
(r!/u!) · [(N−r)!/(N−r+D)!] ·
  ∏_(j≥2) [(2^j/(j+1)!)^z_j / z_j!].
```
This follows by choosing which cells have each occupancy, then distributing distinguishable prime names; the multinomial factor contributes one reciprocal occupancy factorial per cell. In particular a single triple has relative weight (2/3) r(r−1)/(N−r+1), not the corresponding unconditioned balls-in-bins coefficient.

For r/√N→τ finite, the weights are dominated by the product series with jth Poisson parameter
```
η_j = [2^j/(j+1)!] · r^j/(N−r)^(j−1).
```
Indeed r!/u!≤r^(Σj z_j), and the factorial denominator is at least (N−r)^D. The sum of η_j for j≥3 is O(r³/N²)=o(1), by r/(N−r)→0 and the factorial denominator; hence profiles with occupancy ≥4 have negligible total weight. For any fixed number z of triples and no higher occupations, the exact profile weight converges to (2τ²/3)^z/z!, with the τ=0 case understood by the domination bound. Normalizing proves the Poisson law. In particular the probability of having no cell hit more than twice tends to exp(−2τ²/3).

The marked ownership is literal: conditional on a profile, the specified number of triples and doubles are placed uniformly in labeled cells, while the prime set keeps the separate weighted law above. This resembles the [Golay centroid register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/golay-affine-centroids/README.md) only in separating which cell is marked from which witnesses reach it; a uniform allocation of prime witnesses is not a coding theorem. The calculation concerns the local independent-prime comparison, not the actual auxiliary sections of an absolute shtuka.
