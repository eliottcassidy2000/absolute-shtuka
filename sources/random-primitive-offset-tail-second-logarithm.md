# The second logarithm in the random primitive-chart height tail

In the [independent prime-veto limit](https://github.com/eliottcassidy2000/abstract-structures/blob/d687c540c32686d0b497d9eeebaf51da15edf271/abstract-concepts/marked-dyadic-primitive-lift-height-exact-tail.md), let L=2R be the integer offset side, K=L^m, m≥2, and δ_m=∏_(p odd)(1−p^(−m)). The probability of covering the entire cube is
```
−log P_R = (m−1) δ_m K log K + m δ_m K log log K + O_m(K).
```
The dyadic modulus tends to infinity first. For pairs this reads (64/π²)R² log R + (64/π²)R² log log R + O(R²).

To control the survivor count after all p≤L uniformly in their residue marks, first reveal p≤z=c log L. By the prime number theorem or Chebyshev's bound, their product is ≤L^(1/2) for small absolute c. Split the box into whole product-period blocks and a boundary of O_m(K L^(−1/2)) cells. On whole blocks the survival fraction is the exact truncated Euler product. The additional primes z<p≤L erase ≤(2L)^m Σ_(p>z)p^(−m) cells in total. Partial summation using π(x)≪x/log x bounds the sum by O_m(z^(1−m)/log z). The same controls the Euler tail. Thus the survivor count N is δ_m K+O_m(K/log L), adequate for both logarithmic terms.

Given the survivors, the same injection bound as before is N! e_N({p^(−m):p>L}). Use the coefficient bound at U^m with U=N log N, rather than N^m. The product ∏_p(1+(U/p)^m) has log O_m(U/log U)=O_m(N): for p≤U sum log 2 + m log(U/p) using π(U) and ∫_2^U π(t)dt/t; for p>U use partial summation of U^m Σ p^(−m). Therefore the conditional covering probability is at most exp(−(m−1)N log N−mN log log N+O_m(N)). For the lower bound choose N specified primes in (C N log N,2C N log N] for a fixed sufficiently large C, and allow all N! bijections to the surviving cells. The events are disjoint and each has the product of the corresponding p^(−m) weights. Stirling gives the matching logarithm up to O_m(N). Substitute the uniform N estimate and average over the small-prime marks.

The second logarithm is the price of finding enough distinct primes near the assignment scale, not a change to the small-prime density. No uniform bound for fixed arithmetic charts follows.
