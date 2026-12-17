# The worst prime escapes at the near-midpoint depth-three Witt gate

Continue [the exact all-cutoff switch to prime 2](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md). Here the total degree is e=2ν+j, with a fixed positive integer j, while the first-slot cutoff ν tends to infinity. Write Fν(p)=A_p/R_p, using that work's exact-total and strict-sublevel counts. Write Fν(∞) for the ratio of leading coefficients of their quartics.

**Theorem.** For all sufficiently large ν, the minimum over primes is attained. Every minimizing prime pν satisfies
```
pν/ν → 4/j,
ν³ (Fν(pν) − Fν(∞)) → −15j²/128.
```
The continuous ratio on p≥2 has exactly one global minimum for large ν; its location is 4ν/j+O_j(1). Thus no fixed finite list of primes uniformly suffices for sharp testing near the midpoint. This is a statement about the numerical auxiliary-form gate, not arithmetic or geometric shtuka descent.

## Coefficients that control the moving bottleneck

Use coefficients of 12A_p and 12R_p to avoid fractions, and let M=12(A_p−2R_p). By swapping slots, M counts exactly the middle band of scaled first weights [νp²,(ν+j)p²], with the same factor 12. Let R_i and M_i denote the coefficients of these scaled polynomials. If q is the quotient of the scaled first weight by p², set k=(q+1)(e−q) and y=e−q−1. The coefficients of the block of nonzero remainders are
```
 k·[-12, −6e, 10−3qy, 3(e+1), 3qy+3e−1]
```
in increasing order; the zero remainder contributes (q+1)(e−q+1)·[12,6e,3q(e−q),0,0]. These are precisely the three remainder cases in the earlier quartic computation.

The R sums run q=0,…,ν−1. The M sums use ν,…,ν+j−1 for nonzero remainders and ν,…,ν+j for zero remainders. Consequently
```
R₄ = (8/5)ν⁵+O_j(ν⁴),  R₃ = 4ν⁴+O_j(ν³),  R₂ = (5/2)ν⁴+O_j(ν³),
R₁ = 6ν³+O_j(ν²),      R₀ = 6ν²+O_j(ν),
M₄ = 3jν⁴+O_j(ν³),     M₃ = 6jν³+O_j(ν²),   M₂ = 3ν⁴+O_j(ν³),
M₁ = 12ν³+O_j(ν²),     M₀ = 12ν²+O_j(ν).
```
For example the unrestricted low coefficient at each combined q is (6q+10)k, giving R₂ by summing 6q²(2ν−q), or equivalently 6ν⁴∫₀¹t²(2−t)dt. For M₂ the j+1 positive zero-remainder blocks each contribute 3ν⁴ at leading order and the j nonzero-remainder blocks each contribute −3ν⁴, leaving exactly one boundary block. This is the term an interior volume count misses.

## Excluding spurious scales

Subtract the p→∞ ratio exactly and divide numerator and denominator by R₄p⁴. With c_i=(M_iR₄−M₄R_i)/R₄², this gives
```
Fν(p)−Fν(∞) = (c₀/p⁴+c₁/p³+c₂/p²+c₃/p) /
                 (1+R₃/(R₄p)+R₂/(R₄p²)+R₁/(R₄p³)+R₀/(R₄p⁴)).
```
Here c₀,c₁,c₂ are positive for all large ν; c₂=(15/8)ν⁻¹+O_j(ν⁻²) and c₃=−(15j/16)ν⁻²+O_j(ν⁻³). At p=xν, multiply the difference by ν³ to get uniform convergence on positive compact x-intervals, also through two x-derivatives, to
```
g(x)=15/(8x²)−15j/(16x).
```
The unique minimum is x=4/j and has value −15j²/128. For p/ν small, c₂+c₃p stays positive, so that region is above the limit. For p/ν large the scaled difference is bounded below by −O_j(ν/p) because the other c_i are nonnegative and the denominator is at least one. These two facts make the minimum lie in a fixed compact interval in x. Local strict convexity at 4/j and the O_j(1/ν) error in the differentiated expansion give the unique continuous minimum and its O_j(1) location error in p.

By the prime number theorem, for each fixed ε>0 there are primes between (4/j−ε)ν and (4/j+ε)ν for all sufficiently large ν. This supplies prime candidates at the minimizing scale. Compactness and the strict limit minimum force every minimizing prime onto the asserted scale and give the stated deficit. Because some prime value is strictly below the limiting ratio and the ratio tends to the latter, its minimum is attained.
