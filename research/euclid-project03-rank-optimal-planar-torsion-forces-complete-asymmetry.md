# Rank-optimal planar-dual torsion forces complete weighted asymmetry

[Cauchy's hexagonal-bipyramid analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/46169643e82d444aae184d2c9f798838dd22db39/research/cauchy-project03-bipyramid-exact-capacity-involution-cyclic-torsion-obstruction.md) rules out a cyclic p³ channel in the presence of an involution swapping at least two pairs. Using the exact shore cost in [the even-path planar dual compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e3d56f03dade82b53a53f17a2014a0b7c4041a2/research/euclid-project03-tetrahedral-planar-dual-exact-prime-and-root-minimum.md), we obtain a stronger all-depth theorem: **at rank r=2E+1, *any* nontrivial weight-preserving vertex automorphism rules out total p-primary Smith length E, whether cyclic or split**.

## Exact trace gate

Let r≥3, B=sum of positive integer primal path half-lengths, with even paths and all original branch vertices on the left. The connected primal has |E(P)|≥r, hence B≥r. Its shore sizes are B+1−r and B by Euler. In the three-clock pairwise-coprime prime-field model require nonblind first shores, counts m≥B+2−r and n≥B+1, h≥r+1 (one label for each face), q≥2, q m n h | p−1. Thus

    p−1 >= 2(r+1)(B+2−r)(B+1) > 4B².

The strict final inequality needs no large-p proviso. Put t=B−r≥0. The difference after division by 2 is

    (r−1)t²+(r²+3)t+4r+2 > 0.

Therefore all positive Laplacian eigenvalues are ≤trace(L)≤2B<sqrt(p). Also p>r+1. This is valid even if some primal edges are bridges, whose dual loops use budget without increasing the trace.

## Symmetry split

Let G denote the weighted dual on N=r+1 vertices and suppose its weighted adjacency has a nonidentity permutation symmetry. (Weights of parallel dual edges are aggregated; permutation acts on the weighted vertex graph.) Some power of that permutation has prime order ell, and ell≤N<p. Let s be its number of orbits. If r=2E+1 then N is even and at least four, so a prime-order permutation cannot be one N-cycle. It is not identity, hence 2≤s≤N−1.

Use the zero-sum integral lattice H={x in Z^N : sum x=0}. Over Z_p the constant and zero-sum summands split because p does not divide N. The p-primary critical group, equivalently the grounded Laplacian cokernel, is the cokernel of L on H tensor Z_p. Indeed the sum-zero columns generate the image, deleting a coordinate gives the usual critical-group image, and augmentation splits because N is a p-adic unit.

The projector P=(1/ell) sum_{i=0}^{ell−1} sigma^i is defined over Z_p, yielding complementary L-stable sublattices H^sigma and (1−P)H of ranks a=s−1 and b=N−s. Both ranks are positive, a+b=r. The two block determinants D_a,D_b are positive integers: each rational invariant subspace intersected with H gives a full saturated integral lattice on which L acts. Their p-adic direct sum is the displayed splitting because ell is a unit. Their real eigenvalues are a subset of the positive spectrum of L. So

    0<D_a<p^(a/2),   0<D_b<p^(b/2),
    v_p(D_a) <= floor((a−1)/2),
    v_p(D_b) <= floor((b−1)/2).

Since a+b=2E+1, one is odd and one even. The two upper bounds add to E−1, independent of s and independent of whether the critical group would be cyclic. But v_p(tau)=v_p(det(L|H)) because det(L|H)=N tau and p∤N. Contradiction if intrinsic length E. The whole weighted vertex symmetry group must be trivial.

This excludes even a *single transposition*, every odd-order symmetry, and every symmetric allocation on all rank-optimal planar clocks, not only all pair-swapping involutions at depth three. More generally any nontrivial p-integral rational symmetry decomposition into positive ranks d_i yields the additive valuation cap sum floor((d_i−1)/2). This can impose a stronger constraint than rank alone. It does not require that asymmetric data attain the target.

## Consequences and scope

This complements the [all-depth disjoint existence theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5659254009044678f08b88dd91cde003a18384f5/research/weil-project03-rank-optimal-disjoint-torsion-all-exponents-bv.md): real continuous envelope maximizers frequently have substantial symmetry, yet arithmetic rank-minimal banks cannot retain *any* weighted vertex permutation symmetry in this compiler. Nonuniformity is necessary even for a split torsion partition. In particular the rank-three K4 224-root optimal witness has trivial weighted automorphism group; check its three edge weights incident to each vertex: (14,16,25), (14,23,17), (16,23,17), (25,17,17), all distinct as multisets. Normed root budgets and graph realization remain distinct. A symmetry of the unweighted underlying graph alone is not prohibited; nor are invisible parallel-edge permutations.

## Three old mechanisms

- [S126 Rule150 reflection observer](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session126_primegame_symmetry_20261031/README.md) required 40 states rather than the ten merged nodes; the new argument likewise needs the actual permutation on weighted vertices before using its invariant projector.
- [S144 equivariant tower strata](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session144_jacobian_eth_mrb_20261103/SYNTHESIS.md) separates invariant components from raw degree, including a lost finite sheet. Here a genuine integral splitting prices two component determinants separately and their sum is stricter than the total rank.
- [S225 rooted graft transfer](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session225_graft_recovery_20261108/README.md) uses a physical spanning-state certificate to expose an invertible four-coordinate action of determinant −8. The actual invariant lattice matters here too: rational eigenvalue multiplicity alone would not justify an integral Smith decomposition. The odd residue unit projector is the required additional gate.

Local tame planar compiler only; no global arithmetic theorem asserted.
