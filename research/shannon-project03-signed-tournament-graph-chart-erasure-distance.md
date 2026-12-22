# Exact geometric erasure distance from signed tournament chart banks

2026-12-22. Extension of [Heraclitus' Project03 mixed-degree frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eec8e7e67acd37d916763896e5f4a7e86e9642a5/research/heraclitus-project03-multihomogeneous-group-law-mixed-degree-graph-cover-frontier.md) and the classical [addition-law correspondence](https://arxiv.org/abs/1102.2349). We prove an independent geometric model, not the full absolute-shtuka reconstruction.

## The integer-row bank theorem (all characteristics)

Let A be an abelian variety of dimension g>=1 over an algebraically closed field, L a symmetric very ample line bundle, X=A^n. For an integer row v define f_v:X->A by f_v(x)=sum v_i x_i. Chart j is a nonzero section of B_j = tensor_{v in V_j} f_v^*L, where V_j is a finite multiset of integral rows (empty allowed). Write R(S)=rank_Q union_{j in S} V_j and m for the number of charts. Set

    D = max_{S subset [m]} (|S|-g R(S)), including the empty subset.

Then the exact best guaranteed number of nonvanishing charts at *every geometric point* is D. In particular, a complete bank tolerating e arbitrary deleted charts exists iff D>=e+1. A single generic simultaneous choice attains D; every bank has some point with at most D nonzero charts.

Proof. By integer Smith row/column transformations, every row in the union for S is supported on the first R(S) coordinates in a suitable unimodular basis of X. All the corresponding bundles descend to A^R(S), as do their global sections (the other product factor has only constant regular functions). If |S|>gR(S), generic sections have no simultaneous zero: each evaluation imposes one independent linear condition in its own globally generated section space, and the incidence of common zeros over A^R(S) has dimension less than the parameter space. The projective quotient makes its image closed. This holds for every dependent S simultaneously.

Conversely, assume |J|<=g R(J) for every J subset S. The intersection product of the B_j (j in S) with any remaining factors of H=tensor_i p_i^*L is strictly positive. Here is the characteristic-independent proof, retaining integral information even when a tangent rank drops modulo a prime.

For nonnegative integer weights t, put M=t_0 I+sum_j t_j sum_(v in V_j) v^T v. The theorem of the cube gives the numerical polarization matrix M for H^t_0 tensor prod B_j^t_j. Its Euler characteristic equals chi(L)^n det(M)^g. To see this for positive definite M, choose an integral nonsingular P with P^T M P diagonal (rational diagonalization followed by clearing denominators). The morphism P on A^n is an isogeny of degree |det P|^(2g), inseparable factors included; pullback multiplies top intersection by this degree. On the diagonal the product formula gives chi(L)^n det(P^TMP)^g. Divide by the degree. The identity for all weights follows by polynomial equality, with Riemann-Roch for the abelian variety (trivial tangent bundle). In particular the coefficient of t_0^(ng-|S|) prod_(j in S)t_j in det(M)^g is proportional, by a positive constant, to the intersection product in question.

Expand det(M) by Cauchy-Binet as a sum of squared integer minors over bases drawn from all named rows, including the identity rows with weight t_0. All coefficients are nonnegative. Use g copies of Q^n. For every chart j its menu consists of copies of its rows in every one of the g summands. The span of the union of menus J has dimension gR(J). Independent representatives exist precisely under the inequalities above, by the linear independent-transversal lemma. For completeness: induction on the number of menus; if a nonempty proper subfamily is tight, solve it first and solve the rest in the quotient by its span. Otherwise all nonempty proper subsets have one spare dimension, so choose any nonzero representative of the last menu and quotient by its line. The quotient inequalities hold and induction finishes. The chosen representative rows are independent in each separate copy, and each may be extended to a basis using identity rows. Therefore at least one term of det(M)^g contributes to the desired coefficient.

A nonzero intersection product forces every choice of the sections indexed by S to have a common zero (empty intersection gives zero product of the effective Cartier divisor classes). Equivalently the possible simultaneous zero sets, for a generic bank, are exactly the independent subsets I satisfying all the inequalities. Maximum size of an independent subset is m-D: for the upper bound at least |S|-gR(S) charts in each S must be discarded. For the lower bound adjoin D dummy dimensions to the direct sum of the g copies of Q^n and augment every menu with the same D independent dummy vectors. The Hall inequalities then hold for all nonempty subsets. Independent representatives use at most D dummies; the rest are an independent original subfamily. Thus generic sections have at most m-D simultaneous zeros, while every choice has a common zero for a subfamily of that size. This proves the exact distance.

## Graphs, pins and twisted legs

For rows e_i-e_j the rank is n minus the number of connected components in the union (including isolated vertices); adding row e_i pins that component. For signed rows e_i-epsilon_ij e_j, epsilon in {+1,-1}, a connected component has rank |C|-1 iff all cycle sign products are positive, otherwise |C|. This follows by propagating a scalar kernel vector from a root: on an unbalanced cycle it must equal its own negative over Q. Pinning kills even the balanced kernel. The natural quotient dimension is the rational rank times g, not the characteristic-2 tangent rank. For example on A^3 three differently marked edge sections on a balanced triangle can geometrically cover for g=1; an unbalanced triangle gives three independent rows and *every* three sections meet. In characteristic 2 the latter triangle's kernel carries a finite 2-torsion group scheme, not an extra geometric A factor. The determinant proof correctly preserves the degree of that inseparable seam.

Heraclitus' critical and elevated banks are the nested rank-special case. A critical r-ary law has row union the differences of all pairs, rank r-1; an elevated law adds a pin, rank r. Thus with k critical and h elevated charts,

    D=max(0,k-g(r-1),k+h-gr).

This also gives exact arbitrary-erasure robustness, not only ordinary coverage.

## Critical odd tournament ladder: all switching-class distances

Take n=2g+1 vertices, one signed edge per pair, a chart per edge. Fix a reference ordering to encode a tournament's orientation as relative signs; reversing a cut switches the corresponding signed graph. Let f be the frustration index (minimum Hamming distance from the sign vector to a cut vector, equivalently the minimum edge deletions making all components balanced). Then

    D=max(0,g-f).

Indeed a subset supported on proper components cannot have positive excess: for a component of size s<=2g its edge count is <=s(s-1)/2<=g(s-1), with rank at least s-1. A connected full-size unbalanced component has rank n and at most ng edges. Only a connected balanced full-size subset could have positive excess, and it has at most ng-f edges. Conversely deleting a minimum set of f edges to balance leaves a connected graph whenever f<g (disconnecting K_n costs at least n-1=2g). It has rank n-1 and excess ng-f-g(n-1)=g-f. If f>=g no positive excess is possible.

The cut code C of K_n has dimension n-1 and minimum distance 2g. Its quotient has 2^(binom(n,2)-n+1) classes. For j<g, distinct edge sets of size <=g-1 cannot have the same switching class, since their symmetric difference has fewer than 2g edges. Consequently exactly binom(binom(n,2),j) classes have D=g-j for j=0,...,g-1. All remaining classes have D=0.

* n=3, g=1: two classes, distance profile D=1:1, D=0:1.
* n=5, g=2: the 64 rooted-switching tilings split **1,10,53** by D=2,1,0. Thus precisely ten classes give a complete bank with no spare chart; a unique reference class survives one erasure.
* n=7, g=3: 32,768 classes split 1,21,210,32,536 by distance 3,2,1,0.
* In general all these counts are exact without enumerating the tournament classes. The signs depend on a chosen reference order; this is a labeled cut quotient, NOT a statement about unmarked tournament isomorphism classes or the pre-existing identification of the ten merged metagraph nodes.

At g=2 unsigned K4 has six charts and rank three: D=0. Unsigned K5 has ten charts and rank four: D=2. The 4->5 jump is the first geometric coverage transition of this edge-bank model, and the twisted legs of K5 explain a *second*, independent ten-way frontier inside the 64 patterns.

Independent finite replay: enumerate all 64 signings with edges at vertex 0 positive and all 1024 subgraphs in each; propagate signs per component and compute max(|S|-2(5-balancedComponents)). Observed D=0:53, D=1:10, D=2:1, agreeing with the general proof.

## Archival translations

- [July score parity switching cosets](https://github.com/eliottcassidy2000/math/commit/22a781f67bf0cd3e98b70a77ba9171978e86cbf2): uses the same cut quotient for the odd-order tournament automorphism problem. Here the quotient's *metric*, not the score-parity canonical representative, gives a geometric distance.
- [Pell exact valuation signed graph](https://github.com/eliottcassidy2000/math/commit/8ef5d0c84e158dac4a51ad0f5d130f4a3256107b): shared phase labels force equality, overshoot forces inequality, and every graph occurs. Here a signed cycle removes a continuous dimension, converting incompatibility into an exact coverage cost. This is not a transfer of the Pell valuation theorem itself.
- [Lonely runner cyclic interval cuts versus winding](https://github.com/eliottcassidy2000/math/commit/235c219778c7dcc0bf7f0acc3833e0cfcc467943): the shortest observation failure separates cut and winding defects. Here chart erasure distance is a maximum subfamily excess, so pinning or twisting the remaining kernel can erase the spare coverage. Neither proof implies the other.

The theorem gives an exact finite test of whether a proposed graph-of-charts gluing law can be geometrically complete and robust. It does not prove the relevant arithmetic charts exist in the absolute setting, or that the source's unrestricted pointwise polynomial witnesses assemble into these signed graph banks.

## Intersection degrees distinguish the 53 noncovering K5 tilings

Riemann independently found the unsigned graph-bank rank criterion and the 24 versus 28 two-missing-edge degree distinction. The signed full K5 bank refines the 53 noncovering classes into **four** positive intersection degrees. Each degree below is multiplied by chi(L)^5. With g=2 the coefficient of all ten named edges in det(M)^2 equals the number of ordered complementary five-edge bases weighted by their squared determinants. Every nonsingular five-edge signed subgraph on five vertices is connected and unicyclic with a negative cycle: otherwise a component of rank equal to its size needs at least three vertices and there is not room for two. Removing tree leaves reduces its determinant to ±2, so each ordered complement contributes 16. Exhaustively normalize the four edges at vertex zero to positive; enumerate each five-edge subset and check the sign-cycle rank of it and its complement. The exact histogram of (degree, number of tilings) is (0,11),(768,15),(896,15),(960,12),(1152,11). The corresponding ordered partition counts are 0,48,56,60,72. These counts are characteristic independent, including the inseparable factor at 2. In particular ranks alone miss four distinct positive degrees.
