# Every weighted pairwise repair profile is realized in rank two

The [unequal-budget gluing criterion](https://github.com/eliottcassidy2000/math/blob/721b858be1864d9038e35aaf1e125ae7185f5c9d/research/witt-clock-joint-precision-profile-pairwise.md) shows that for cyclic coefficient groups, a common frame is controlled by the single-clock and pair repair radii. It gives arbitrary failed-pair graphs with commuting clocks on separate permutation blocks. Here **every prescribed symmetric matrix of pair radii** w_ij in {0,1,2,...,∞} is realized by exact rank-two determinant-one clocks, with a common fixed marked first column, and **trivial coefficient overlap for every pair**. The total coefficient degree is a product of one prime per clock, not one per tested pair. The construction does not preserve exact commutation when a pair radius is finite.

Choose distinct primes l_i≠p, set m=∏l_i, and let R=W(F_(p^m)), with τ_i=σ^(m/l_i). This coefficient automorphism has order l_i and acts trivially on the degree-l_j subfield for j≠i. In degree l_i choose a_i whose residue is not fixed by τ_i. Thus (1−τ_i)a_i is a unit. Put
```
c_i = Σ_(j>i, w_ij finite) p^(w_ij) a_i a_j,
B_i = I+c_i E_12,
T_i = B_i τ_i B_i^−1 = (I+(1−τ_i)c_i E_12)τ_i.
```
Every T_i has the exact order l_i by conjugacy, determinant-one matrix, and fixes e_1 exactly. Because E_12²=0, the commutator is an additive shear whose entry is, up to the harmless sign convention,
```
(1−τ_i)(1−τ_j)(c_i−c_j).
```
For i<j only the marked a_i a_j term survives both operators; its entry is p^(w_ij)(a_i−τ_i a_i)(a_j−τ_j a_j). A term with infinite weight is absent and its pair commutes exactly. There are no cross terms because each other a_l is fixed by at least one of the two difference operators.

For a pair the coefficient intersection is trivial and each clock already has its exact separate order. Thus the reductions through k digits descend together exactly when the two reductions commute, which is exactly k≤w_ij. A family with individual budgets k_i therefore admits a simultaneous repaired frame iff min(k_i,k_j)≤w_ij for every pair. This common frame can retain e_1 and be determinant one: at each level the active actions all have determinant-one matrices, so a spare column can be rescaled by an invariant unit at that level; equivalently the determinant of any final gluing frame is invariant to the requested digit on each clock.

In particular low-dimensional comparison matrices do not force metric triangles, transitive compatibility, or a common convex tolerance; the weight matrix can be arbitrary. This is not a polynomial-time reduction on explicitly expanded coefficient fields (the degree grows as the product of distinct primes). Archive transfers: [matrix radix returns](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/matrix-product-spectrum-diagonal-radix-return.md), [Catalan physical loss](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/catalan-radial-physical-loss-and-two-bridge-involution.md), [Petersen and Pollock marked digits](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/petersen-pentagon-pollock-smooth-lifts-and-rule90.md). The physical semantic distinction is that the rank-two block is shared while the coefficient subfields, and hence the directional comparison reads, remain named. This does not add any such clock constraints to the Lean frame completion.
