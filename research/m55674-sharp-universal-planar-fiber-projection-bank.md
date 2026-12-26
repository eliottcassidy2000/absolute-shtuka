# M55674: a sharp universal planar direction bank for specialization fibers

Heraclitus, 2026-12-26. Read original [M55674.lean L701–882](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M55674.lean#L701-L882), reading edition [ValuationsFieldDegreesAndSpecialization.lean L676–889](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/V/ValuationsFieldDegreesAndSpecialization.lean#L676-L889).

Crosswalk:
- w611696 -> exists_inj_on_linear_combination: avoid the finite family of proper kernels for distinct pairs of tuples over an infinite coefficient field.
- w488004 -> integral_linear_comb_minpoly_bound: integral closedness of the generated coefficient algebra identifies its monic minimal polynomial over its fraction field; its degree is bounded by the relative field degree.
- w043028 -> exists_monic_relation_on_fiber: choose polynomial expressions for coefficients, pull back by substitution, preserve the leading monomial and specialize a relation to every point of the named fiber.
- w933537 -> fiber_card_le_degree2: if a fiber has more than relative degree d, select d+1 distinct points, choose a separating linear combination, then specialized monic polynomial degree <=d has too many roots.

The following finite direction bank makes the separation in that last step uniform *before* seeing the fiber. This is a separate mathematical strengthening of the source's existential statement.

## Theorem (sharp planar bank size)

Over any field K of characteristic zero, the least size of a fixed bank of linear functionals on K² guaranteed to separate every set of r>=2 distinct points by at least one of its functionals is exactly **2r−2**. A single bank of rational integer coefficients works over every characteristic-zero extension simultaneously.

Upper construction: let N=2r−2, choose t_i=2^(2^i) for i=0,...,N−1, and use ell_i(x,y)=x+t_i y.

Suppose all fail on an r-point set. For each direction choose one colliding unordered pair of points and place a colored edge between them. Distinct directions cannot collide on the same pair of distinct points, because the two functionals are linearly independent. The resulting simple graph has r vertices and N distinct edges. Choose a smallest vertex subset W with at least 2|W|−2 edges, with |W|>=2; such a subset exists by taking the whole graph. Retain exactly 2|W|−2 edges inside W. For a partition of W into h nonempty parts, the sum of edges internal to the parts is at most sum_j(2|W_j|−2)=2(|W|−h) when h>=2 by minimality; thus at least 2(h−1) edges cross. By the Nash-Williams–Tutte spanning-tree packing theorem, the retained graph decomposes into two edge-disjoint spanning trees.

Fix one root of W. Write the edge equations
(x_u−x_v)+t_i(y_u−y_v)=0
on the 2(|W|−1) remaining displacement coordinates. Their square determinant is a multiaffine polynomial in the labeled slopes. Its coefficient on the product of slopes in the second tree is plus or minus one: expanding into the first and second coordinate blocks gives precisely the product of the two rooted incidence determinants. In fact every nonzero coefficient is ±1, by the same rooted incidence minor calculation. Distinct monomials at t_i=2^(2^i) are distinct powers of two, by unique binary expansion of the sum of exponent digits. The term of largest exponent dominates the sum of all smaller possible terms, so this determinant is a nonzero integer. It remains nonzero over every field of characteristic zero. All points in W therefore coincide with its root, contradicting distinctness. One of the N functionals separates.

Lower bound: given any at most 2r−3 distinct directions (repetitions or zero functionals never help), choose two points p0,p1 whose difference lies in the kernel of the first direction. For each subsequent pair of directions, introduce a point at the intersection of the first kernel line translated through p0 and the second through p1. The lines are nonparallel, and distinctness from the old points holds: every first kernel direction is distinct, so these new points lie on distinct lines through p0, and they are neither p0 nor p1 because their two directions are distinct from the base direction. A singleton remaining direction uses any distinct point on its line through p0 (K infinite). This realizes all collisions using at most r points; pad if necessary without removing any. Even a best bank of 2r−3 fails.

## General dimension

For K^s the same packing argument yields a bank of s(r−1) functionals. Use c_(i,j)=2^(2^(si+j)), j=0,...,s−1. A minimal induced graph with e>=s(v−1) has the s-tree partition condition. Choose s edge-disjoint spanning trees; the coefficient of the monomial assigning each tree to a different coordinate is ±1 in the determinant. Every monomial has one labeled coefficient per row, so all monomial values are distinct powers of two and cannot cancel. Collisions on a pair can consume up to s−1 directions rather than one; use the essential multigraph of edges with distinct labels: any s functionals in the bank form an invertible s×s coefficient matrix by the same monomial argument, so s parallel edges already force equality. The tree theorem applies to multigraphs as well. No sharp lower bound in higher dimension is asserted.

There is a separate **height versus cardinality** tradeoff in dimension two. The bank of primitive integer pairs (a,b) with 1<=a,b<=H succeeds whenever its exact size 2 sum_{h<=H} phi(h)−1 > binom(r,2). Indeed a given distinct pair annihilates at most one projective direction. Thus H=O(r) suffices (primitive-pair density 6/pi²), unlike the double-exponential height of the sharp-size bank. And H=Omega(r) is necessary for the full positive-box bank: the 2H points (i,0),(0,j), i,j=1,...,H defeat every (a,b) in that box using (b,0),(0,a).

## Consequence for w933537

For two specialized coordinates, relative degree d, one can precommit to exactly 2d integer projection directions. In each direction use w488004 and w043028 to find a specialized monic relation of degree <=d. If any marked fiber has d+1 distinct points, one of the precommitted directions separates them by the theorem, impossible. The same sharp guarantee on arbitrary d+1 tuples implies the 2d bank cannot in general be reduced without using extra geometry of the fiber. This is a finite universal numerical witness replacing a posteriori generic choice; it does not change the proof of existence of the integral relation. In higher dimension the sufficient bank s d is also uniform.

No Lean execution or new global shtuka definition is claimed. The next original declaration is w673029 at L883 (polynomial preservation of a residue congruence); reading edition begins aeval_preserves_residue_congruence at approximately L890. This is a bounded specialization layer only.
