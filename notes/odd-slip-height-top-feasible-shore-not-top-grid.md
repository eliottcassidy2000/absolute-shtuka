# The height correction uses the highest feasible shore, not the highest grid point

The [width-eight and width-sixteen analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/38d4f208d0921980636b064d596dd0f65cf505d0/notes/odd-shallow-integer-approximants-second-height-and-shore-lattice.md) finds the second maximum-height term from the common magnitude sum on each sign shore. At wider widths the apparent top grid point can fail the energy budget even when the total energy has all required congruences. The correct second term uses the **highest feasible** shore.

## Theorem

Take N=2m odd integers with ordinary positive weights, m even and m≥10 fixed. Require P₁=0 and exact positive square energy E, with E≡2m modulo 8. One may additionally require P₃=0 if E≡2m modulo 16. Let R=√(E/(2m)). For an even shore sum S≤mR, put U=S/m and let h be the largest odd integer ≤U. The minimum possible energy of that shore is
```
B_min(S)=m[U²+(U−h)(h+2−U)].
```
It is realized by balancing the magnitudes between the two adjacent odd values h and h+2. Let S_* be the largest such grid sum with 2B_min(S_*)≤E and write ρ=R−S_*/m. Then
```
min max |x_i| = R + √(2Rρ/(m−1)) + O_m(1+(Rρ)^(1/4)).
```
Every sufficiently large minimizer has m entries on each sign shore and both shore sums equal S_*. The highest feasible sum differs from the highest grid sum ≤mR by at most one grid step, for large R. At R an odd integer the equal-magnitude solution is exact.

## Bounds

The balancing formula follows by exchanging one unit of odd spacing between any two magnitudes differing by more than two; the exchange decreases the quadratic sum. The preceding grid point is always feasible for large R, because the correction to mU² is ≤m, whereas stepping down by two in S reduces mU² by order R. Therefore q=mR−S_* is bounded independently of E.

Set U=S_*/m and D=√((R²−U²)/(m−1)). If an odd integer l lies in [U,U+D], take the greatest one and use a shore of m−1 copies of l with final value S_*−(m−1)l. Its energy is B=mU²+m(m−1)(l−U)²; its remaining energy is O_m(D+1). Use both this shore and its negative. For the P₁-only problem the residual E−2B is a nonnegative multiple of eight. Change four disjoint equal pairs on one shore by (2a,−2a); the total increase is eight times a sum of four squares, so [Lagrange's theorem](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/SumFourSquares.html#Nat.sum_four_squares) pays the residual exactly. When P₃ is also fixed at zero, the same method pays E/2−B on one shore, then mirror the result to keep cancellation exact. The required per-shore residual is divisible by eight by assumption. In both cases m−1≥9 guarantees the four pairs. The largest perturbation is O_m(√(D+1)).

If [U,U+D] has no odd integer, D<2. Begin instead with the balanced shore of energy B_min(S_*). It is feasible by definition. Each of the two value classes supplies equal pairs, at least (m−2)/2≥4 in total. The same correction pays the residual (now O_m(1)). This proves the upper bound for all sufficiently large E without an assumption about how close R is to a grid point.

The upper bound gives maximum R+O_m(√R); the energy equation makes each magnitude R+O_m(√R) and forces balanced signs when P₁=0. At any common shore sum S, set q=mR−S and δ=max|x_i|−R. Nonnegative deficits from the cap on a shore have total mδ+q. Their squared sum is at most (mδ+q)², so the usual shore calculation gives
```
4Rq ≤ 2m(m−1)δ² + 4(m−1)qδ + 2q².
```
Also q=O_m(1): the exact sum of squared magnitude deviations is 4Rq and each deviation is O_m(√R). It follows that δ≥√(2Rq/[m(m−1)])−O_m(1). Feasibility requires S≤S_*; another grid step down increases q by at least two and hence raises this lower bound by order √R, larger than the upper error. This proves the exact optimal shore sum.

## A grid miss that changes the leading correction

Take width 32 (m=16), U₀ a large even integer, and E=32U₀²+16, so R=√(U₀²+1/2). The top grid sum is 16U₀. It needs per-shore energy at least 16U₀²+16, but only 16U₀²+8 is available on average. Thus the optimal shore sum is exactly 16U₀−2. Both odd moments can still vanish exactly, but the height is now
```
R + √(R/60) + O(R^(1/4)).
```
Using the apparently nearest grid point would predict just a bounded correction since R−U₀=O(1/R). The miss is a real integer-energy obstruction, not a failure of p-adic moment span.

Archive comparisons: [positive energy versus signed weights](https://github.com/eliottcassidy2000/abstract-structures/blob/fca525c414b90ddab1bacfa3f55fd748bbaa4bc9/abstract-concepts/positive-energy-obstruction-to-uniform-odd-slip-height.md), [fixed-axis marked support](https://github.com/eliottcassidy2000/translations/commit/c88b31a98d24f18a5fdb5234680259f8a0c1acf6), [named Newton repair](https://github.com/eliottcassidy2000/each-problem/commit/234a381f09e00ca19f33a073957805771062b023), and [shore number index](https://github.com/eliottcassidy2000/numerology/commit/d0bb751bd21cfd5137be705abb8372e4423e8515). This is a local real-height optimum with fixed energy, not a global height bound or an altered terminal-row allowance.
