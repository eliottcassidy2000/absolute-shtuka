# Fixed noisy rank-two probes under arbitrary Smith promises

This closes the nonadaptive case left between the [all-lattices fault theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e0a14559954eb726b06a542a635afe8b8fd393c/research/rank-two-defect-probes-under-wrong-reads.md), the [trusted-determinant model](https://github.com/eliottcassidy2000/math/blob/cd13a94a8468d933ee0d62301e1e9381fba21f17/research/absolute_shtuka_rank_two_defect_probe_fixed_determinant_sharp_budget_20261215.md), and the [fixed-Smith-length sibling calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1797301724539589). It is about a named local oracle, not a claim that the released selector supplies these probes for free.

A promise is any nonempty set S of pairs (a,d), where a is the smaller Smith length and d is the larger minus the smaller. All embedded directions for each allowed pair are present. The named query at a projective ray r reports a+LCP(r,u), with direction u of depth d. In particular a scalar lattice has d=0. Let D be the maximum promised d and δ=2f+e+1 for f wrong readings and e flagged erasures. Repeated calls are permitted. Put N_D=(q+1)q^(D−1) when D≥1, the number of deepest directions.

**Exact answer.**
- If D=0, use zero queries for a singleton promise and δ otherwise.
- If D≥1 and S contains both (a,D−1) and (a,D) for some common a, the optimum is δN_D.
- Otherwise, let C denote the number of deepest children of a parent (C=q for D≥2, C=q+1 for D=1), and let B=N_D/C. The optimum is B times [C·ceil(δ/2)−(δ mod 2)].

## Why only the last possible stop matters

If a longest prefix can stop one level earlier at the same baseline, compare it to its parent. The two true response words differ only on the selected deepest ray (including all its refinements), so each ray needs δ reads. Repeating all rays δ times suffices.

In the remaining case the longest-depth siblings force every pair of their child weights to sum to at least δ. Per parent the cheapest integer bank gives ceil(δ/2) to every child, except one child gets floor(δ/2) when δ is odd. For optimality with odd δ, a smallest weight below floor(δ/2) makes all other weights exceed ceil(δ/2) and cannot improve the sum; with even δ average all pair inequalities. All probes can be placed at any representative of their named deepest ray.

For sufficiency, any entire subtree of depth ≤D−1 has weight at least δ, since it contains a full deepest parent group. At the same baseline, two prefixes that diverge differ on both child subtrees at their divergence. The pair is covered by the last-parent condition when divergence is at the last step, otherwise by the whole-subtree weight. For one prefix ancestral to the other, the changed subtree starts one step below the shorter. It can be a lone deepest ray only when the missing adjacent-stop promise is actually present. Otherwise it has weight at least δ. Finally, if baselines differ, the higher response is at least its baseline. An equality is only possible inside the root branch of the lower-baseline direction; outside it the lower response is exactly its baseline. For D≥2 another root branch already supplies δ. For D=1, the remaining q≥2 roots supply δ by the pair inequality. If the lower-baseline state is scalar all queries distinguish. The pairwise-distance criterion is exact for the stated f/e channel.

In particular, a trusted determinant valuation fixes 2a+d, so it forbids the adjacent stop at a common baseline. Thus the complete fixed-determinant family costs exactly the same fixed bank as its longest-direction Smith stratum, even though the two lengths are unknown. At binary depth four, determinant valuation four and one wrong reply, all 31 lattices need exactly 36 fixed reads, versus eight adaptive in the separate exact minimax. Without a determinant promise, the adjacent stop is present and the fixed cost doubles to 72.

## Archive transfer

The [marked Witt congruence index](https://github.com/eliottcassidy2000/abstract-structures/commit/b189a2049865c727827093bc2d0dc66c3eda1203) and [problem file](https://github.com/eliottcassidy2000/each-problem/commit/594adfc908b68424e69cac5e9e20a6d0b802b8fc) motivate keeping the precision named. The [moving Smith chart translation](https://github.com/eliottcassidy2000/translations/commit/53270f5f2e6aad9fd368573e78172af20ffab2fb) distinguishes moving a whole marked family from forgetting a label. The [Smith/numeral index](https://github.com/eliottcassidy2000/numerology/commit/0c885b6fc4a591ddea1ed670dcbf982c0eb3ae73) is only an archive lead. The decisive information here is the one allowed edge in the promise graph, (a,D−1) to (a,D), not the number of total candidate lattices.

The companion replay verifies 6,095 promise/budget banks against 1,082,610 lattice pairs. Exactness rests on the lower-bound pairs above, not on the replay.
