# Scalar quartet protection within two of optimal in every dimension

Balanced scalar denominator designs are known [from projective symmetry](split-witt-projective-scalar-baseline-designs.md) and [from cyclic constructions in small dimensions](https://github.com/eliottcassidy2000/math/blob/c30cd27dcb438e6d86b25174baf0e4b25e316712/research/hardy-split-witt-balanced-scalar-distances-seven-to-twelve.md). There is a dimension-free additive guarantee without special labels or group actions. For g≥6 and M=binom(g−2,2), a polynomial-time rounding gives scalar fault distance at least
```
M + floor(M/3) − 2,
```
against the upper bound M+floor(M/3). Here one scalar means one valuation; a single wrong two-coordinate quartet can still count as two faults.

## The rounding lemma

For each quartet, assign fractional weights to its three possible denominator matchings, summing to one. The load of a pair e is the total weight of matchings containing e. Given **any** such fractional assignment, there is an integral choice, using only the initially positive options, that changes every pair load by **strictly less than 3**. This also works with some options forbidden at the outset.

Maintain each quartet equation and each pair equation not yet dropped. Fix integral variables forever. If a pair equation has at most three still-fractional variables, drop it: its final drift from the original target is strictly smaller than three (zero if none), since those variables were all in the open interval (0,1). Otherwise, with N fractional variables, the number of nontrivial quartet equations is at most N/2, since one lone fractional variable cannot complete an integral row sum. Each live pair row uses at least four fractional variables and each variable belongs to exactly two pair rows, so the number of live pair equations is at most N/2. In the only possible equality case every fractional variable is in both live pair equations. The sum of the live pair rows is then twice the sum of the live quartet rows, so the row rank is still less than N. Hence there is always a nonzero feasible direction preserving the live equations. Move along it until a fractional variable hits an endpoint and fix that variable. This terminates after at most the initial number of variables plus the number of pair equations. One can choose integer null directions by minors of the fixed 0/1 rows; keeping a common rational denominator at each step gives polynomial bit complexity.

## Distance consequence

Start with weights one third on each matching, so every pair load is M/3. The rounded load is at least floor(M/3)−2. An isolated change in a pair is visible in one scalar of each containing quartet, plus a second exactly when that pair is in the denominator matching. Thus its scalar support is M+its load. All other changes already affect at least (g−3)^2 whole quartets by the [second-distance theorem](https://github.com/eliottcassidy2000/math/blob/8d475de59912a31a575770dc92e8014a48b76499/research/heraclitus-signed-quartet-code-second-distance.md). This is at least M+floor(M/3) for g≥6, so the isolated pairs determine the minimum. Their loads average M/3 under every integral selection, and each isolated-pair change is realized by a split tree, proving the stated upper bound as well.

In a planned bank, the same rounding assigns denominators near any desired *unequal* fractional pair priorities without using forbidden choices. The result controls fault distance of the local signed register, not arithmetic gluing.
