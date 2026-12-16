# Two missing antipodes in the Gaussian height cube

In the [common Gaussian branch cube](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c602c8c384b82aa54e772e0a5a8ef047951d365/sources/gaussian-branch-hypercube-all-pass-and-fourth-moment.md) take d≥3 switchable split places and an acceptance interval of length 0<λ≤1/2. Skip two opposite corners (complementary branch words). Write T=λ^(d+1)/(d+1)!. Then the exact density of rungs on which **both skipped branches fail and all measured branches pass** is

    B = 4T/[(d−1)(d−2)].

In the eight-branch median case, six specified passes leave a 1/3 chance that at least one skipped branch fails, and a 1/6 chance that both fail. The two failures are positively correlated conditional on six passes: each marginal is 1/4 but the joint is 1/6. This gives an arithmetic counterpart to checking an antipodal pair in a [Platonic orientation code](https://github.com/eliottcassidy2000/translations/blob/main/platonic-orientation-to-petersen-signed-edge-erasures.md). The arithmetic prior is continuous and the question is conditional error, not an adversarial edge-fault budget.

## Proof

Relabel so that the skipped vertices are the empty and full subsets. The cube with those two corners removed is connected: singletons connect through their two-element unions, and every other nonempty proper subset can descend to a singleton. Each coordinate direction still has an observed edge. Since all observed angles lie in a half-interval, these edges give one real signed increment per direction, and connectedness lifts the entire observed part affinely. Along with one observed base angle these increments use product Haar measure, restricted to the accepted geometry.

Except on the null set of zero increments, a pair of real extrema lies at opposite corners. If either omitted vertex is an extremum, so is the other; if neither is an extremum neither can fail. Having both omitted vertices be extrema requires coherent signs; handle the positive orthant, then double. Put S=Σw_i and m=min w_i. If a is the unwrapped empty angle, then the observed spread is S−2m, with range [a+m,a+S−m]. The two omitted angles are a,a+S. They cannot wrap back into the accepted interval when outside it: the observed spread bounds (d−2)m≤λ, and a≥−m and a+S≤λ+m, with m≤λ≤1/2. Endpoints of this wrap argument are null.

For given increments the measure of starting angles passing the observed vertices but neither omitted vertex is

    (λ−S+2m)_+ − 2(λ−S+m)_+ + (λ−S)_+.

This is inclusion-exclusion: imposing one omitted bound changes the observed spread to S−m, imposing both to S. Select the smallest increment (d choices), write all other increments as m+z_i, and integrate. The three terms have integrals dT/(d−2), dT/(d−1), T respectively. The combination, doubled for the negative orthant, is B.

From the [one-skipped-branch calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/37fb7a6b62fee253d575fed77cb4cfb74d419703/sources/heraclitus_gaussian_branch_cube_one_missed_height_exact.md), the four possibilities, in units of T, have masses

    both pass:       2^d
    only first fails: 2/(d−1)
    only second fails:2/(d−1)
    both fail:       4/[(d−1)(d−2)].

Normalize these to condition on the other branches passing. For d=3, the vector is (8,1,1,2)/12. Independent failures would require 8·2=1·1, not the case. More generally 2^d·4/[(d−1)(d−2)] > 4/(d−1)^2 for every d≥3.

## Discrete check

For odd N use the first q=(N+1)/2 residues mod N. The same lift and inclusion-exclusion hold with λ replaced by q in the positive-part formula (numbers of allowed integer starting positions) and increments represented as centered residues. This was checked by enumerating all N^(d+1) angle tuples independently of the formula:

| d | N=5 | N=7 | N=9 | N=11 |
|--:|--:|--:|--:|--:|
| 3 | 8 | 24 | 56 | 114 |
| 4 | 2 | 8 | 22 | 52 |

This is an exact missing-data statement for named Gaussian branches in the fixed two-anchor chart, not a global descent test.
