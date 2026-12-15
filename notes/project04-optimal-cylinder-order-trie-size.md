# Project 04: the optimal precision is the size of the cylinder prefix trie

In the [exact prescribed-order schedule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f42aae6ed38395cb297ab696f8258b3ab40d6fc/notes/project04-disjoint-slope-cylinders-sharp-precision-schedule.md), take finitely many pairwise disjoint affine projective residue cylinders of depths d_i≥1. Let ℓ_ij be the number of initial digits shared by their centers; disjointness gives ℓ_ij<min(d_i,d_j). For any order, the exact recurrence in that note is
`k_j=max(d_j, max_(i<j)(k_i+d_j−ℓ_ij)).`
Its optimum over all orderings is **the number of nonroot vertices in the finite prefix trie of the cylinder words**. A depth-first ordering attains it. More sharply, the excess of an arbitrary ordering equals the sum over nonroot vertices of the number of times their descendant leaves occur in a new run, minus one per vertex.

## Reduce the recurrence to consecutive pairs

The term i=j−1 dominates every previous i. Indeed k_(j−1)>k_i for i<j−1 since each increment in the stated recurrence is positive. If ℓ_(j−1,j)≤ℓ_ij, this monotonicity suffices. If ℓ_(j−1,j)>ℓ_ij, the prefix property forces ℓ_(i,j−1)=ℓ_ij. The recurrence then gives k_(j−1)−k_i≥d_(j−1)−ℓ_ij≥ℓ_(j−1,j)−ℓ_ij. The standalone term d_j cannot dominate, since k_(j−1)≥d_(j−1)>ℓ_(j−1,j). Thus
`k_j=k_(j−1)+d_j−ℓ_(j−1,j)`,
and the first test costs d_1.

On the path to word j, the charged vertices are exactly its prefixes after the common prefix with word j−1. For a specific trie vertex v, this charges once whenever a word descending from v follows one not descending from v (including the beginning). Each vertex is charged at least once. The charge is exactly once for every vertex if and only if all child subtrees are visited in contiguous blocks. This both proves the optimum and classifies all optimal schedules. In particular the number of labeled optimal orders is the product, over internal vertices, of the factorials of their numbers of used children.

## Equal-depth exact range over a fixed residue field

For n cylinders all at depth d over a residue field with q elements, with 1≤n≤q^d, the best and worst possible optimized precisions across the choices of cylinder locations are respectively
`sum_(j=1..d) ceil(n/q^(d−j))`
and
`sum_(j=1..d) min(n,q^j).`
At level j each prefix has room for at most q^(d−j) leaves and there can be at most q^j prefixes. The first n distinct d-digit words in lexicographic order simultaneously attain the lower envelope at all levels. Reversing the digits in the padded base-q expansions of 0,…,n−1 simultaneously attains the upper envelope, because the first j digits then run through the first n integers modulo q^j. If a length-a common prefix is prescribed, add a to the same formulas with d replaced by d−a. This recovers the sharp same-residue-line examples but also quantifies arbitrary branching.

The atlas viewpoint is the same distinction as [ordered lie-cost runs](https://github.com/eliottcassidy2000/abstract-structures/blob/93050f0fa544a538c962b748b101c1be92ef7760/matrix-tournament/noisy-insertion-ordered-cost-runs.md): a list of multiplicities loses the run structure. Here the order penalty is the exact sum of those extra runs. This result is scoped to the local rank-two comparison chart and does not establish a Lean rebuild, universal coefficient compression, or a global section estimate.
