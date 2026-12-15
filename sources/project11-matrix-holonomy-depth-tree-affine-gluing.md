# Mixed-precision matrix transport: exact tree gluing after cycle tests

This extends [the signless two-threshold rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/285111dc14e0b8a481391dd2948476485356a249/sources/project11-signless-surplus-reads-two-threshold-precision.md) and the [uniform-depth scalar holonomy calculation](https://github.com/eliottcassidy2000/math/blob/5a701c2ca1512435b254694484a9e100e87/05-knowledge/results/kaczynski_catalan_gain_holonomy_mixed_depth_smith_20261214.md). Let R be a DVR and x_v in R^d. Each oriented edge a→b has a unit matrix G_e in GL_d(R), depth m_e≥0, and measured affine comparison x_b−G_e x_a=c_e mod π^m_e. Vertex floors and other one-site linear congruences can be imposed as well. The gains need not commute; the depths can all differ.

**Exact reduction, including inconsistent reports.** Keep a maximum-weight spanning tree in each component, weighted by m_e, and gauge its gains to identity by tree transport x_v=S_v y_v. On every remaining edge e the unique tree path between endpoints has every depth ≥m_e, by the spanning-tree exchange property. Its signed sum of transformed tree readings is therefore known modulo π^m_e. Subtract that sum from the transformed chord reading. The chord is now exactly the single-site equation

    (I − S_b^-1 G_e S_a)y_a = transformed c_e − tree path sum (mod π^m_e).

Thus every cycle is a local affine constraint, at its own anchor and precision. The remaining links are just translated congruences on a tree. No chord is weakened or removed; its constraint is equivalently moved to one vertex. The transformation uses only known digits.

**Tree recursion.** Work from leaves toward a chosen root. At v let B_v be the affine intersection of its local constraints, including anchored chords. For a child w whose feasible subtree values at w are A_w, write the tree congruence as y_w−y_v=d_vw mod π^m_vw. Then the feasible values at v are exactly

    A_v = B_v ∩ ⋂_w [ A_w − d_vw + π^m_vw R^d ].

An empty set means inconsistency. Otherwise A_v is one affine lattice coset, and this formula gives all possible marked values at the root, hence exact recovery for any desired linear functional or digit. To recover a genuine compatible packet, pick a root value and choose each child value in A_w intersect (y_v+d_vw+π^m_vw R^d); recurse. Each child choice is possible by the formula. Over a common finite truncation, to count solutions multiply the size of the root coset by the sizes, at all edges v→w, of M_w intersect π^m_vw R^d, read in the finite quotient, where M_w is the homogeneous subgroup underlying A_w. Fibers over every admissible parent are translates of exactly this intersection. Use the formulas componentwise. Over an infinite DVR the same recursion returns the lattices themselves.

**A small obstruction that a single return misses.** Over Z_2 at unit depth, take three nodes with two identity tree links and arrange two chord returns diag(-1,1) and diag(1,-1) at depth 2, with the relevant tree path depths also 2. The two local tests are 2x=0 and 2y=0 mod 4 on the common two-coordinate frame. Each return alone leaves an entire opposite coordinate modulo 2; together they force both. An identity bridge of depth 1 carries this recovered residue to any leaf, without paying depth 2 on the bridge. All matrices are invertible. For a simple physical graph realize the two returns on two triangles sharing a vertex, with tree edges of depth 2. At unequal depths, replacing local lattice intersections by an aggregate determinant can equally miss which direction survived.

This is an effective rank-d local comparison procedure, not a construction of the released proof's arithmetic chart, a Frobenius descent theorem, or an estimate on the size of global sections.
