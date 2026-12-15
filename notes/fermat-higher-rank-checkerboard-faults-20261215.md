# Higher-rank checkerboards: exact fault budgets and a matching threshold

Extend [Shannon’s planar canonical checkerboard](https://github.com/eliottcassidy2000/math/blob/7b3687ca054bb64f19b0eb93c8810a304dad19ce/research/absolute_shtuka_canonical_checkerboard_exact_fault_banks_20261215.md). The trusted initial read leaves one parity of the coordinate sum in the d-dimensional integer box {0,...,g}^d, where d≥2 and g≥1. A subsequent nonadaptive translation makes at most one cut on each axis and returns the side on each axis. Count returned labels, not bit taps or errors shared between queries.

This model occurs in genuine number-field orders of every rank d. In R=Z[α], α^d=6 (Eisenstein at 3), choose basis 1,1+α,...,1+α^(d−1). The maximal ideal (2,α) reads the coordinate sum mod 2. Choose high radix≥2 and use the canonical-model side-label rule described in [Lagrange’s note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/325bfa6a4ac85cd5a0d231cad26f888edde1783f/notes/canonical-digit-adaptive-box-adversary-and-checkerboard.md). The change of basis is integral unimodular. This realizes the proposed read model but does not say the released comparison queries the bank.

## Distance test

For each physical cut C let A_C be the set of read indices using it. Within an axis the g sets are pairwise disjoint. For either trusted color, distance≥D is equivalent to:
- |A_C|+|A_C'|≥D for adjacent cuts on a single axis.
- |A_C ∪ A_C'|≥D for cuts on two different axes.

Necessity: a length-two axial move crosses a given pair of successive cuts (choose another coordinate's parity), and a unit square on any two axes has a diagonal of either color. Sufficiency: any pair of same-color candidates differing along at least two axes crosses a cut on each of two axes, while differences on one axis alone must span two consecutive cuts.

## Exact results

**One erasure, all ranks.** The minimum number of further reads is
`g + ceil((d−1)g/(d+1))`.
More generally, for distance D=2h a universal lower bound is
`hg + ceil((d−1)hg/(dh+1))`.
To see it, if a cut has fewer than h reads then every cut on another axis has at least h+1, and m≥(h+1)g is already at least the asserted lower bound. Otherwise, in m=hg+t reads, each axis has at least g−t cuts of degree h. Any two such cuts must have disjoint read sets even if they lie on distinct axes: their union must have size 2h. So m≥dh(g−t), giving the bound. For h=1 set t=ceil((d−1)g/(d+1)). Assign each axis a distinct set of g−t singleton read slots, with those sets disjoint across axes. On each axis pair its remaining 2t slots arbitrarily for the t other cuts. Same-axis adjacent cuts always total at least two; only a pair of singleton cuts could violate the mixed test, and none share a slot. Thus attain the lower bound.

**One wrong return, or two erasures.** For 2≤d≤2g−1 the optimum is 2g, and for d=2g or 2g+1 it is 2g+1. In fewer than 2g reads each of any two axes has a cut of degree at most one; their union fails the distance-three test. At exactly 2g, if any cut has degree zero, another axis needs all degrees≥3. If any cut has degree one, every other axis needs all degrees≥2, hence exactly two and every slot used. The single slot of that first cut is then shared with a degree-two cut on another axis and the union has size two, a contradiction. Therefore all cut sets are pairs. Each axis gives a perfect matching on the same 2g read slots, and those matchings must be edge-disjoint; an identical cross-axis pair fails. Conversely any such bank succeeds. There are at most 2g−1 matchings, and the standard round-robin factorization attains this: name slots ∞ and Z/(2g−1); in round a pair ∞ with a and pair a−j with a+j for 1≤j≤g−1. Every finite pair has a unique midpoint. For 2g+1 slots use all near-perfect matchings obtained by the same midpoint rule on Z/(2g+1), leaving a unused in round a. This yields up to 2g+1 axes, proving the second threshold. For d>2g+1 the exact optimum is not claimed.

At g=8, sixteen further reads correct one wrong label for up to fifteen axes, but not for sixteen; seventeen suffice through seventeen axes. The limitation is the shared read-address incidence, not the number of labels a single query could return. The planar lower bound for even distance generalizes, but attaining it in arbitrary rank for h≥2 requires additional simultaneous set packing and remains open here.
