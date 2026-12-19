# Full binary cube: one optimal-rank integral two-sided mark, with no padding

**Scope.** This answers the saturated complete-graph case of the [two-sided coordinate compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f333e86733db43d73676efd859285b91872ff2f3/research/two-sided-coordinate-marks-sign-and-completion-budget.md) on the original coordinate set. It does not handle arbitrary integral test subspaces or construct a global shtuka.

For every k≥1 put n=2^k−1. There is an integral rank-k idempotent P on ℤⁿ such that all named coordinate lines, and all pairs of them, stay primitive and independent under both P and Pᵗ at every prime. No auxiliary axes are used. For k≠2 the maximum entry is at most ⌈k/2⌉, sharp within the binary-column and signed-binary-row construction below; for k=2 the exhibited height is 2. Rank k is unconditionally optimal, by the n distinct lines required over F₂ on either side.

## Matching the two shores

Let F have columns u for all nonzero binary k-vectors u. We construct a row register S with signed-binary rows and distinct nonempty supports, satisfying FS=I_k. Then P=SF is idempotent. Each distinct pair of binary supports on either side gives a 2×2 minor ±1: pick a coordinate belonging only to one support, and a second coordinate in the other support. Thus both half-frames preserve all the integer comparisons, and S and Fᵗ embed the corresponding projected images primitively because FS=I.

For k≥4 pair the coordinate directions (0,1),(2,3),…; keep the last direction alone if k is odd. For each pair choose the same two auxiliary directions x,y outside it; for a singleton choose any two auxiliary directions. Write ε_j(u)=(-1)^(u_x+u_y) for the assigned sign. Pick disjoint cube edges, one in each direction j, avoiding the zero vertex. For even j require ε_j on the edge to be +1, for odd j require −1. There are 2^(k−2) candidate edges per direction, of which at most 1+2(k−1) can be blocked by zero or earlier endpoints. Hence greedy choice works for k≥6. For k=4,5, encode vertices by their binary integers, choose the two lowest available auxiliary directions as above, and use successively

    (2,3), (4,6), (8,12), (1,9), (7,23)

truncated at k edges. These meet the same sign tests.

Swap the endpoints of every chosen edge, forming a permutation π of the nonzero vertices. The support of row S_u is π(u). In coordinate j give a nonzero entry sign −ε_j(b_j) ε_j(u), where b_j is the chosen endpoint with j-bit 1. To check FS, fix j. Before the swaps, the signed sum Σ_(u_j=1) ε_j(u)u is zero; each coordinate is linear in the bits and the sign tests two free bits. Other swaps do not change membership in this j-sum. The selected j-edge replaces b_j by a_j=b_j−e_j, with equal ε_j, so multiplying by −ε_j(b_j) gives exactly e_j. Thus FS=I integrally, without invoking modular lifting.

Each paired set of coordinates uses opposite signs when both are present in a row, and contributes at most one entry of each sign even if the support contains only one of the pair. Therefore dotting a row into any binary column has absolute value at most ⌈k/2⌉. One row has full support; dot it against the columns carrying only its positive, or only its negative, coordinates. At least one such dot has magnitude ⌈k/2⌉ or larger, proving sharpness in this construction class. The argument does not prove a height lower bound for arbitrary integral idempotents.

## Small cube checks

At k=1 take identity. At k=2, for column labels 1,2,3, take rows (0,−1), (−1,0), (1,1); this gives height 2 for that signed-support construction. At k=3 use rows in binary label order
```
(1,0,0), (1,1,0), (0,1,−1), (1,1,−1), (0,0,1), (−1,0,1), (0,−1,0).
```
Their supports are all seven nonzero labels, FS=I, and height is 2. The full-size construction has exact rank at every prime because the unit-minor checks use the same integer matrices.
