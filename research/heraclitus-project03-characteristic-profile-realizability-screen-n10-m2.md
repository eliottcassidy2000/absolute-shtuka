# Exact realizability screen for the characteristic-root multiplicity height budget

The [shared Mahler radius](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a8b6476ee669dae78d47b06ac5f0315eee42fff/research/heraclitus-project03-hermite-mahler-shared-root-budget.md) retains the actual characteristic polynomial, rather than independent root houses. Gauss subsequently observed that the intact Hermite pair factors can be bounded by nested Ferrers-layer Vandermonde determinants. There is another independent saving: the multiplicity profiles maximizing that scalar bound can be **impossible** at the actual integer coefficient budget.

Here is a complete finite screen for the original source's example degree N=10, max absolute nonleading characteristic coefficient M=2, nonzero constant term. The combined Hermite-Mahler-Ferrers bound is strictly less than 10^19 for every such characteristic polynomial, retaining the same generic primitive multiplier. By contrast the previous scalar maximum over all formal profiles was log10 20.50812 at (6,1,1,1,1), which never occurs in this input class. This is a rigorous finite upper bound on the source's alternative numerical interpolation witness, not the minimal possible radius or a Lean rebuild.

## 1. General finite high-multiplicity factor screen

If a rational polynomial f has a root of multiplicity ≥t, a monic irreducible integral factor g satisfies g^t | f in Z[X]; this is unique factorization over Q, Galois invariance of multiplicity, and Gauss's lemma. If d=deg g, then d≤floor(N/t), g(0) is nonzero, and g(0)^t divides f(0).

By multiplicativity of Mahler measure and the joint bound from the prior note,
    M(g)^t ≤ M(f) ≤ sqrt(1+NM²).
For each coefficient of g, the elementary symmetric-function expansion gives
    |[X^(d−j)]g| ≤ binom(d,j) M(g).
Enumerate **all** monic integer g satisfying these bounds; there is no need to decide irreducibility, since including reducible g only enlarges the enumeration. Given g, set b=g^t and solve f=bq coefficient-by-coefficient from the high-degree end. Since b is monic, choosing the next high coefficient of f in [-M,M] determines the next quotient coefficient uniquely. After the first N-td nonleading f coefficients have been chosen, q is complete. Multiply and test every remaining low coefficient, including the nonzero constant condition. This is an exhaustive screen, particularly inexpensive on the high-multiplicity branch t large. It applies only at the actual rational coefficient interface of [M24575](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M24575.lean), not the abstract arbitrary-bases interpolation statement.

## 2. Exact N=10,M=2 enumeration

Set t=3. Then d≤3, |g(0)|=1, M(g)≤41^(1/6). The other coefficient bounds for degree 2 are 3, and for degree 3 are 5,5. These floors can be checked with integer sixth powers. Enumerating g and q as above gives 166,210 candidates, 598 accepted before deduplication, 586 distinct valid f having some repeated root of multiplicity at least 3. Compute exact multiplicities without factoring over number fields: repeatedly replace f by gcd(f,f') over Q; differences of successive degrees count the columns of the multiplicity Ferrers diagram. Primitive pseudo-remainders suffice for the gcd. The exact table is:

| profile | number | maximum coefficient squared norm including leading 1 |
|---|---:|---:|
| 3,1,1,1,1,1,1,1 | 506 | 32 |
| 3,2,1,1,1,1,1 | 38 | 28 |
| 4,2,1,1,1,1 | 6 | 26 |
| 4,1,1,1,1,1,1 | 6 | 26 |
| 3,3,1,1,1,1 | 14 | 22 |
| 3,2,2,1,1,1 | 12 | 26 |
| 3,3,2,2 | 2 | 12 |
| 3,3,2,1,1 | 2 | 18 |

In particular multiplicity 5 or higher is impossible. All other f have only simple or double roots; those six profile options can safely retain the original squared norm upper bound 41. We deliberately do not claim all six are realized.

## 3. Exact combined scalar upper bound

Here are the additional determinant factors needed for reproducing the numerical comparison. For a subset S of roots, n_l counts members with m_i≥l, v(k)=k^(k/2)/2^binom(k,2), v(0)=v(1)=1; Gamma(S)=v(|S|) product_{l≥2}v(n_l)^2. Indeed m_i+m_j−1=1+2(min(m_i,m_j)−1)+|m_i−m_j|. On each nested complete layer the Vandermonde determinant has Hadamard upper bound k^(k/2) product H_i^(k−1) (normalize its column by H_i^(k−1)); all remaining factors use the pairwise 2H_iH_j scale. This saves exactly the Gamma factor relative to that previous majorant. In each Hermite numerator row at i all pairs among the other roots are intact, so Gamma(all except i) applies to those; incident pairs continue to use their individually canceled factors.

Combine with the prior Mahler exponents theta for Delta and theta_i for coefficient row at i, and the prior coefficientwise Stirling factors B_(i,j). With L the squared norm in the table, the multiplier radius is bounded by F 2^C Gamma(all) L^(theta/2); each numerator by 2^C Gamma(all except i) B_(i,j) L^(theta_i/2). Squaring makes Gamma rational, and theta,theta_i are rational. Thus compare to 10^38 by raising both sides of the squared inequality to the denominator of the exponent and clearing integer denominators. Across the 8 high-multiplicity profiles and 6 safe low-multiplicity profiles, all 154 multiplier/row comparisons are strictly below 10^19. The largest scalar envelope log is approximately 18.930014 at profile (4,1,1,1,1,1,1), squared norm 26. No numerical logarithms were used for certification.

This is a useful uniform input-size constant without presuming that the highest arbitrary-root-house extremizers can arise from the bounded recurrence. The same algorithm may be applied to larger N or larger M, with high t selecting the profiles that dominate the current bound. It is not an efficient full squarefree-factorization algorithm for a general huge coefficient space and does not claim the remaining arithmetic estimates of the announced source.

## Three fresh archived mechanisms

- [Gloden full seven-factor width bound](https://github.com/eliottcassidy2000/math/commit/bcdcafd47b4cbe56ad7d9c5d2f97cce322478c7a) preserves every not-yet-excluded candidate even if not certified good; our factor screen likewise enumerates reducible candidate g as a safe superset rather than relying on irreducibility shortcuts.
- [Exact per-round path product capacity](https://github.com/eliottcassidy2000/math/commit/742792540c038a55b77b7494ba035c7bb5a9ae29) separates a proposed local product allocation from actual feasible capacity. Here formal root multiplicity profiles and coefficient-bounded realizable profiles are genuinely different.
- [July S165 monic factor recurrence](https://github.com/eliottcassidy2000/math/commit/851373ebdf2fa1c78a589dd3028e3ba29ebfd6a9) isolates a triangular leading term in an exact formal recursion; our quotient-generation recursion similarly uses monicity to determine the next coefficient before testing the low residual.

The peer bridge is Gauss's nested Ferrers-layer determinant charge (same root-degree ledger, smaller scalar factor). The new screen addresses a different constraint: which profiles can be exported from the source's actual monic integer recurrence at all. The improved constant requires a downstream proof-interface and Lean update not yet performed.
