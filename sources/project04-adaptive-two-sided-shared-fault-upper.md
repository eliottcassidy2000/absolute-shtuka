# Project 04: two one-sided banks can spend a single fault budget

In the [fixed two-sided model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ca4317658bc37ed4588b43aca0afd0b720c869d7/sources/project04-ground-scalar-two-sided-report-budget.md), the primitive clearing scalar D/U needs 2d+4t+2h one-sided reports in a finite coefficient chart of degree d, with t wrong reports and h flagged erasures. If rows and stopping can be chosen with feedback and the ground field is sufficiently large, **2d+3t+h suffice**. This is exact at d=1 for all t,h. Sharpness in higher degree is not claimed.

## Charge a certified fault count, not a guessed bad report

Read only denominators at first, using distinct moment-curve rows so any d span. After m non-erased reads, for a ground irreducible f and a candidate exponent e≥0, let
`
   c_f(e) = #{reported exponents > e}
            + max(0, #{reported exponents < e} − (d−1)).
`
This is a lower bound on how many denominator reports must have been wrong if e is the true exponent. Every reported overestimate is wrong. Among the underestimates, at most d−1 can be honest because only d−1 probe rows can kill a nonzero leading polar vector, even over the residue field. For e=0 underestimates are impossible.

For e<e′, the two counted regions cover the entire report list, and therefore
`
   c_f(e) + c_f(e′) ≥ m − d + 1.
`
Define ℓ=max_f min_e c_f(e). Only the factors occurring in reported denominators need to be factored and inspected; all others have minimum cost zero at e=0. The minimum over e is a finite test of observed values, one representative in each nonempty intervening gap, and one value above the maximum. The quantity ℓ is a certified lower bound on the number of wrong reports already spent. It is nondecreasing and increases by at most one as each read arrives, including when a previously unseen factor first appears.

Stop the first stage as soon as m≥d+t+ℓ. At every f a minimizing exponent has cost ≤ℓ; every other exponent has cost ≥t+1. The true exponent must have cost ≤t, so the minimizer is uniquely correct. At an unseen factor the same rule gives exponent zero. The stopping threshold is met at equality, because the integer gap m−d−t−ℓ starts nonpositive and increases by at most one each step. The stage takes d+t+ℓ non-erased reports.

Now recover U with the fixed ascending-exponent decoder using d+2(t−ℓ) non-erased numerator reports. Even if some corruptions were indistinguishable from honest reports, at least ℓ wrong reports must have been spent already. Counting all erasures just once gives at most 2d+3t−ℓ+h≤2d+3t+h. The decoder uses factorization in the first stage; no claim of a factor-free implementation is needed. In a large finite field one needs enough distinct parameters for the two stages separately.

## Sharpness in degree one

Two coprime normalized polynomials U and D can be chosen independently from two nonzero values on each side, with disjoint prime support across the sides. Nonzero linear probes only scale; normalization makes this the problem of reading one of two hidden labels per side. Simulate the all-baseline transcript until one side first gets t+1 non-erased reads. The other side has then been queried at most t times. On that other side keep its first t answers at baseline and give the alternative for its next t answers. Up through 2t answers on this side, both hidden labels remain possible (each spends at most t errors), and the first side's answers can all remain at baseline. Hence at least t+1 reports on the first side and 2t+1 on the second are necessary. Front-loading h erasures gives 3t+h+2. Zero probes convey no information and cannot improve the bound.

The distinction mirrors the archive's [adaptive Collatz boundary selector](https://github.com/eliottcassidy2000/math/blob/a0d56c5607ce0fe302f6ffdbf00736310b995c67/05-knowledge/results/adaptive_boundary_selector_20261004.out): a fixed menu pays for every branch up front, while a stopping certificate can carry an exact budget into the next branch. This recovers D/U only, not the full rational witness or an absolute shtuka.
