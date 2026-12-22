# The Clifford cube lattices have exact minimum, kissing number and automorphism order

2026-12-22. Extends [Neményi's signed Clifford cube construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eca0465cf038db777e26da50806864c0adc9310b/research/nemenyi-project03-e8-unimodular-optimum-signed-clifford-cube.md), which deliberately left higher-lattice minima open. This is an integral lattice result; no theta generation or absolute-shtuka geometric comparison is asserted.

## Theorem

For every integer c≥3 let d=c²−1, n=2^d, and let A be the signed adjacency of the binary d-cube with negative sign product around every square (the standard Clifford generators). Put G=cI+A. Then:

- G defines a positive unimodular integral lattice, even for even c.
- Its minimum squared norm is exactly c. Its shortest vectors in G-coordinates are exactly ±e_i and ±G^(-1)e_i, for i=1,…,n.
- The kissing number is 4n. The antipodal shortest-vector pairs, joined for absolute inner product one, form the ordinary (d+1)-cube, with every square negatively signed in the natural representatives.
- The full lattice isometry group has order 2^(d+2)(d+1)!, and maps onto the full cube symmetry group with kernel {±I}. The shortest vectors span the lattice and form a tight frame.

At c=4 these give a rootless even unimodular lattice of rank 32768 and minimum 4, with exactly 131072 shortest vectors. The c=2 E8 case is deliberately excluded from the classification of shortest vectors (it has extra roots).

## Proof: an integral support budget

The Clifford signs give A²=dI and G^(-1)=cI−A. For integral x≠0 set y=Gx and q=x^T G x. The exact budget
```
||x||² + ||y||² = 2c q
```
follows from G²+I=2cG. Moreover y has the same q in the inverse Gram. Choose whichever representation has smaller Euclidean coefficient norm, say v, with Gram H=cI±A, so ||v||²≤cq. The argument works with either sign. A disconnected support splits q into positive integral component energies, so to exclude vectors of q<c it suffices to handle a connected component, still with coefficient norm²≤c q_original. In fact for each component its support budget below is bounded by the original 2c q_original, since component q is at most q_original and ||v_component||²≤||v||².

For a connected support S of s sites, let k be the number of coordinate directions used by its induced edges. A spanning tree must use all k directions: any direction not occurring in the tree is constant across S. Thus k≤s−1. In every unused direction i, the translate S+e_i is disjoint from S and from all other unused-direction translates; each site in it has exactly one neighbor in S. This gives
```
||v||²+||Hv||² ≥ (d−k+1)||v||² ≥ s(d−s+2).
```
For q<c, s≤cq≤c(c−1)<d. If s=1 the energy is at least c. If 2≤s≤d, the last lower bound is at least 2d by concavity on [2,d]. But 2d>2c(c−1), a contradiction. The coordinate vectors attain c.

## Equality case

If q=c, disconnected support is now impossible since each nonzero component costs at least c. Again choose the smaller representation; then s≤c²=d+1. If s=2, Q≥(c−1)||v||²≥2(c−1)>c. If 3≤s≤d−1, the support bound is ≥3(d−1)>2(d+1) for d≥8. For s=d or d+1, the exact budget and (d−k+1)s≤2(d+1) force k≥d−1. Also ||v||²≤d+1 means all nonzero coefficients have magnitude one.

We need only a tiny combinatorial equality audit. A spanning tree of S uses all k directions and s−1 edges. Thus it repeats at most one direction once. A non-tree edge has a tree path whose XOR of coordinate steps equals a single direction. If the tree has no repetitions, this is impossible for a path longer than one. If one direction a occurs twice, the only possible path of length >1 is a,b,a, with b a distinct direction. There can be at most one such path: its middle edge must be the unique intervening connector between the two a-edges of the tree. Hence the induced S has at most s edges. With coefficients ±1 its Gram energy is at least c s−2s=(c−2)s>c. Excluded.

The remaining smaller representation has s=1 and coefficient ±1, hence either x=±e_i or y=±e_i. These families are disjoint because inverse Gram columns each have d+1 nonzero entries. This proves the exact kissing count, not just the absence of roots.

## Full geometric symmetry of the shortest-vector frame

Write b_i=e_i and b'_i=G^(-1)e_i in lattice coordinates. Their actual inner products are G on the first block, G^(-1) on the second, and I across. The Gram of the 2n representatives is
```
[[cI+A,I],[I,cI−A]] = cI + B
```
where B is the signed (d+1)-cube and B²=c² I. All squares in the new coordinate have negative sign product too (A and −A on opposite shores). Consequently the Gram is positive semidefinite with spectrum 0,2c each n times: the representatives form a tight frame.

The unsigned pair graph is exactly Q_(d+1). Each automorphism of this graph preserves the face-sign products. Since square faces generate the cycle space (commute adjacent independent steps and cancel repeats in any cube walk), every graph automorphism lifts to exactly two sign choices making the full Gram match: fix the sign at one site and transport on paths, with path independence by face signs. Each lift defines an actual Euclidean isometry on the span (Gram equality preserves all linear relations). It preserves the lattice because the shortest representatives contain an integral basis and the inverse lift also sends them into the lattice. Conversely every lattice isometry permutes these antipodal pairs and gives a graph automorphism; its kernel is precisely global sign by connectedness of the pair graph. The cube group is the translation group of order 2^(d+1) extended by all (d+1)! coordinate permutations (a vertex and its neighbor permutation determine the whole cube). The claimed order follows. No claim that the resulting double cover splits.

## Three independent archive transfers

- [July honeycomb/contact isoperimetric comparison, HYP-9022](https://github.com/eliottcassidy2000/math/blob/dedd569fe02e8c8e449ee9183ecde8d1149fa660/05-knowledge/hypotheses/HYP-9022-metagraph-isoperimetric-dimension.md): the old bulk-minus-boundary perspective transfers to an exact *unique-neighbor* bound for unused hypercube coordinates; ordinary edge boundary alone would not prevent signed cancellation.
- [August six-state pointed quartic frame cube, THM-3173](https://github.com/eliottcassidy2000/math/blob/7a63963cb8eeb3cdb846b673cf33ba2c77e3ddb1/01-canon/theorems/THM-3173-six-state-free-factor-actions-and-pointed-frame-cube.md): the old frame distinguishes the ordinary cube action from its orientation register. Here an actual integral lattice isometry is the two-valued signed lift; the kernel follows from the negative face holonomy, not from equality of unlabeled graphs.
- [Ternary coordinate-line tree determinant filter](https://github.com/eliottcassidy2000/math/blob/da7a49847ef8fa794b02e9c118d1fb39cbad7eda/05-knowledge/results/heraclitus_lovasz_voltage_star_determinant_and_ternary_cube_20261210.md): its marked coordinate spanning trees retain directions before quotienting. The equality proof uses the binary version: a tree with at most one repeated direction can gain at most one induced edge. The ternary Hamilton-cycle count does not transfer itself.

Next question: does an arbitrary unimodular basis of these higher lattices attain the same spectral cap as the Clifford basis? The shortest-vector classification alone only controls bases composed of shortest vectors. This also does not establish geometric generation of the Project03 E8 form.
