# Exact projective orbit counts inside a marked rank-two shift fiber

The [rank-two residue-tree theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10e8f34157cd8345aaec547a1e9065ccce01a6fb/sources/riemann-project-zeros-rank-two-cap-tree-fibers.md) counts all physical embeddings of a marked depth-B tree. Here we count the inequivalent embeddings **after quotienting by PGL₂(Z/p^B)**, without assuming three distinct root branches. All names stay marked.

Choose two named directions in distinct root branches and normalize them to 0 and ∞. For each other label let h_i be the longer of the two common-prefix lengths with the anchors (0 if neither shares a root branch, B if it coincides at the read depth). Let h=min_i h_i, or h=B if there are no other labels. If c_v is the number of occupied children at a node, the normalized embedding count E is the following product over nonleaf nodes:

* At the root: (p−1)_(c_v−2).
* At a deeper node on one of the two anchor paths: (p−1)_(c_v−1).
* At any other deeper node: (p)_(c_v).

Here (a)_b is a falling factorial. The exact number of ordered projective classes with the given shift response is

```
E / φ(p^(B−h)),   with φ(1)=1.
```

In particular the divisor is the ordinary φ(p^B) when there is a third root branch. When the response has just two occupied root branches, the action can have nontrivial isotropy; dividing by the full group size without that correction would give the wrong count.

## Proof and a canonical normalization

The two anchors have a unit determinant, so a projective coordinate change takes them to 0 and ∞. Its residual group consists exactly of the maps x↦ux for u a unit. The embedding count E follows by choosing physical children where the anchor paths have already used zero, one, or two of them.

A point in the 0 branch has affine coordinate with valuation h_i; a point in the ∞ branch has reciprocal affine coordinate with that valuation and transforms by u⁻¹. At a third branch the affine coordinate is a unit and h_i=0. In every case the unit fixes that point iff u≡1 modulo p^(B−h_i); coincident points impose no restriction. Thus the common pointwise stabilizer is the kernel of the reduction of units modulo p^(B−h), and **every** orbit inside this tree fiber has size φ(p^(B−h)), regardless of its physical placement.

More explicitly, choose the first named label attaining h<B. Normalize its affine coordinate (or reciprocal coordinate in the ∞ branch) to p^h. This is always possible because its remaining factor is a unit. Different choices of the scaling unit differ by the common stabilizer, so this normalization gives exactly one chart per orbit. If h=B there is nothing left to normalize. This distinguishes the projective chart from the shift tree: the canonical physical coordinates are meaningful within a fiber, but cannot be recovered from queries of that tree.

## Examples and check

For p=2 with 0,1,∞ marked and the fourth point at exact depth one from 1, there are 2^(B−2) inequivalent charts at depth B≥2. At B=3 the two remaining coordinates are 3 and 7.

For a two-branch example over Z/2^5, put one further label at exact depth two from 0 and one at exact depth three from ∞. There are 4·2=8 placements after the anchors are fixed. The residual scaling orbit size is φ(2³)=4, not φ(2⁵)=16. The two inequivalent normalized choices can be given by affine coordinate 4 at the first label and reciprocal coordinate 8 or 24 at the second.

Exhaustive checks with two fixed anchors and two free labeled directions cover 5,364 assignments at (p,B)=(2,3),(2,4),(2,5),(3,2),(3,3),(5,2). For each determinant-depth transcript, divide its count by the number of explicit unit orbits and compare with the displayed divisor. All six checks agree. This is an ordinary rank-two integral lattice calculation, not a construction of extra scaling actions in the Lean model.
