# Exact five- and six-level binary bundle premiums by a subtree dual

Charging every consecutive binary level equally, the sharp common/separate ratio on weighted path bundles is **100/83 at depth five** and **96/79 at depth six**. These extend the [exact three- and four-level results](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8acd6143c79a98bde281d266c3de48860442ae7d/research/weil-project11-binary-bundles-exact-three-four-depth.md). The upper certificates use one recursive invariant instead of solving a new LP at each depth. The [BigInt replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/53bfe7df8d0492da300a5e8849a3eecfef16e84b/research/hadamard-project11-binary-bundle-tree-dual-replay.js) checks 1,024 and 32,768 marked-prefix systems respectively, with no numerical tolerance.

## Exact upper method

For leaf masses w_j of total W, let S be the sum of maximum prefix masses, and C the largest root-to-leaf sum of prefix masses, excluding the root. The separate and common costs are DW−S and DW−C at depth D. Fix a candidate ratio R. Mark one putative winning prefix at every level; n_j counts how many marks contain leaf j. If those prefixes win, S=Σ n_j w_j. It suffices to find a nonnegative measure v on the leaves of total ≤1 with

    Σ_i v_i h(i,j) ≥ R n_j − (R−1)D  for every leaf j,

where h(i,j) is the length of the shared prefix. The left side charges each shared non-root prefix once. Dot with w and bound the v-weighted average of path scores by C to prove the ratio. It is enough to check every mark configuration without assuming its winners are realizable. Relabel by binary tree symmetries so the deepest mark is the zero leaf; the remaining marked prefixes have 2^(D(D−1)/2) possibilities.

Here is the minimum feasible v budget without a generic LP. For any subtree rooted at a non-root node, let T(A) be the minimum mass needed if A is the score already contributed by its strict ancestors. At a leaf with requirement b=R n_j−(R−1)D, T(A)=max(0,b−A). At an internal node with child functions T₀,T₁, assigning mass M contributes M at that node to *every* leaf below it. Therefore the least feasible M is the unique solution of

    M = T₀(A+M)+T₁(A+M).

The right side is continuous and decreasing as a function of M, and is zero for sufficiently large M. Equivalently, set U(Z)=T₀(Z)+T₁(Z): the map A=Z−U(Z) is strictly increasing and onto, and T(A)=U(Z). This is an exact piecewise-affine transform: on any segment U(Z)=fZ+g, the new coefficients are f/(1−f), g/(1−f), and every old breakpoint Z moves to Z−U(Z). The root itself contributes no mass term, so the global minimum budget is T_left(0)+T_right(0). The replay checks this budget is at most one on all marked systems at each claimed ratio.

## Attainment

At depth five put mass 5 on each of the eight descendants of one length-two prefix, and a single leaf of mass 23 outside that prefix's first branch. Then W=63, S=149, C=115, giving common 200 and separate 166.

At depth six put mass 6 on each of the eight descendants of one length-three prefix, and a single leaf of mass 31 in the other first branch. Then W=79, S=237, C=186, giving common 288 and separate 237. The concentrated leaf and all eight spread leaves tie the common path score in both examples.

This solves the specified finite depths for bundles, not arbitrary graphs or the all-depth optimum. It does not establish integral descent.
