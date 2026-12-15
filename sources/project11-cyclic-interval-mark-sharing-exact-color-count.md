# Exact coefficient-safe mark sharing for complete cyclic interval families

The [Project 11 hardness reduction](https://github.com/eliottcassidy2000/math/blob/85dfbfb90e54979946224d23822a6fcec43bafa4/research/project11-coefficient-safe-mark-sharing-is-hypergraph-coloring.md) permits arbitrary tagged hyperedges. Here is a sharp tractable family where the tags are **all cyclic translates of each allowed interval length**. The lower bound by a single color's capacity is exact for any number of simultaneously active lengths.

Put n equal-valued vertex marks in cyclic order. For each allowed length ℓ, 1≤ℓ≤n, assign a positive integer cap B_ℓ. Require that each interval of ℓ consecutive names contain at most B_ℓ marks from any one merged class. Set
`a = min(n, min_ℓ floor(n B_ℓ/ℓ)).`
Then the **exact minimum** number of retained vertex marks (color classes) is
`K = ceil(n/a).`
Use the explicit assignment `color(i)=floor(((a·i) mod n)/a)` at cyclic site i. The result concerns only the tagged coefficient test, not the simultaneous Lean-selector envelope.

## Proof of the capacity bound

A color class of size b contributes exactly ℓb occurrences across the n windows of length ℓ, counting through the wrap. Hence ℓb≤nB_ℓ and b≤a. Summing class sizes gives K≥ceil(n/a).

## One construction hits every length budget

The case a=n is trivial. Otherwise group residues 0,…,n−1 into bins of length a, with a possibly shorter final bin, and use the orbit i↦ai mod n to pick the bin. For a bin of full length a beginning at residue r, its membership indicator at i is
`floor((a i−r)/n) − floor((a(i−1)−r)/n).`
Indeed the difference is one exactly when (ai−r) mod n is in {0,…,a−1}. Consequently the number of visits to this bin in any interval of ℓ consecutive sites is a difference of two floors with real difference aℓ/n, so it is at most ceil(aℓ/n)≤B_ℓ. The shorter last bin is a subset of a full circular bin, so its occupancy has the same upper bound. The count works unchanged across the wrap and when gcd(a,n)>1. All lengths are handled by the same orbit, with at most K classes; the capacity lower bound forces exactly K nonempty classes.

## Price of insisting on full rotation symmetry

Require the partition of vertex names to be invariant under every cyclic translation, allowing rotation to permute classes. Its equivalence class of zero is then a subgroup: translation invariance sends an equality a∼b to a−b∼0, and all classes are cosets. Hence the number K_sym of classes divides n, and a window of length ℓ meets a fixed residue class at most ceil(ℓ/K_sym), with this maximum attained. The exact symmetric optimum is the least divisor of n at least `max_ℓ ceil(ℓ/B_ℓ)`. This can be much larger than K. For n=17, length five and cap two, the unrestricted optimum is three and the fully rotation-invariant partition needs seventeen. The symmetry requirement is on the variable partition, not on the distinct arithmetic values of the tag coordinates.

## Realization by a sparse quadratic coefficient check

Ignore vacuous lengths ℓ≤B_ℓ. Put value 2 on every vertex variable X_i, value 2ℓ on one fixed Y_ℓ per retained length, and mutually distinct marks >2n on the fixed tag variables Z_I. Take
`P = Σ_I w_|I| Z_I (Σ_(i∈I) X_i − Y_|I|)`,
where M is a common positive multiple of all B_ℓ and w_ℓ=M/B_ℓ. Each summand vanishes at the marked point. After sharing the coefficient of Z_I X_C is w_|I|·|I∩C|, so the single coefficient cap M imposes exactly the interval caps. Negative tag terms never merge with these coefficients because the Y marks differ. For a common cap, use w=1 and M=B, so the original sparse coefficients are ±1. The total coordinate count adds the fixed tag and Y inventory to the K variable classes.

The [circular run contraction card](https://github.com/eliottcassidy2000/abstract-structures/blob/34ec11740affb68b230cc629a5d9a6d294a8be17/abstract-concepts/circular-run-contraction-and-boundary-budget.md) supplied the accounting distinction: in that problem charge transitions of a selected interval, here charge occupants of every rotated interval. This is an exact special case of the coefficient-check optimization, not a general coloring algorithm, an asserted speedup for the released abc/Roth inputs, or a Lean rebuild.
