# Relative conjugacy: exact mixed-cross precision trades the sum for the maximum

[Blockwise wild repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f56c8899c6d66fd9b93414992e2fb5f4c87de9bd/notes/hardy_blockwise_wild_projective_repair_20261215.md) keeps exact cross phases while correcting approximate laws. [Whole-table relative rigidity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97602bcf66e30d9647b32a0c493b80254639f446/notes/fermat-relative-wild-group-lift-sharp-digit-loss-20261215.md) instead aligns two already exact tables, and can lose the valuation of the full group order. The same two problems should not be conflated. In the relative problem, *mixed comparisons between the two tables* interpolate sharply between the maximum and the sum.

## Statement

Let R be a complete mixed-characteristic DVR, uniformizer π. Let A and B be exact representations of H=∏H_i on the same free R-module, carrying the same marked Frobenius scalar comparisons. Write A_i,B_i for their restrictions, a_i=v(|H_i|), a=Σa_i and a_*=max a_i. Suppose each corresponding arm agrees modulo π^n, and for i≠j every mixed comparison satisfies
`B_j(h) A_i(g) ≡ A_i(g) B_j(h) mod π^m`.
It suffices to require the displayed condition for the pairs in the chosen ordering that occur in the swaps below. The internal cross comparisons in A alone and B alone are exact by assumption. Here m≥n is the meaningful regime: m=n follows automatically.

If s=min(n−a_*,m−a)>0, there is one **exact** Frobenius-fixed intertwiner U from A to B with U≡I mod π^s. Exact mixed comparisons give m=∞ and retain n−a_* digits. In the sufficient regime this guarantee is sharp in general, including determinant-one examples. It does not assert that s>0 is necessary for the existence of some unmarked conjugator.

## One full average, two different factorizations

For each block put U_i=|H_i|^(-1)Σ_g B_i(g)A_i(g)^(-1). It is Frobenius-fixed and integral congruent to I mod π^(n−a_i). The full Reynolds average on H is
`U= (∏|H_i|)^(-1) Σ_(g_1,...,g_l) B_1(g_1)⋯B_l(g_l) A_l(g_l)^(-1)⋯A_1(g_1)^(-1).`
It is an exact intertwiner over the field by reindexing, and Frobenius-fixed by cancellation of matched scalar comparisons. Move each A_i inverse next to its B_i. Swapping two A factors is exact; crossing a B_j costs only an error in π^m. Inverses preserve the depth of an integral commutator because the matrices are invertible over R. The result before division differs from the ordered product of the block sums by an element of π^m End. Thus U differs from ∏U_i modulo π^(m−a); the product differs from I modulo π^(n−a_*). This proves integrality, invertibility and the bound. Nothing is being iteratively corrected.

The upper bound also works for two exact projective product tables with the same normalized factor system and exact matching scalar cross bicharacters within each table, provided the mixed comparisons match those bicharacters to m digits. Full averaging still intertwines since both product phases cancel under reindexing. Each cross swap of A_i past B_j has its phase canceled by the corresponding reordering of A_i and A_j. The lower examples below already apply with trivial phases.

## Both terms can be the true loss

**Maximum branch.** On a block with a_i=a_*, use the regular augmentation shear of the one-block result at depth n and make every other block act trivially. All mixed cross relations are exact. No intertwiner is congruent to I through n−a_*+1 digits.

**Sum branch.** Let at least two blocks be nontrivial. Apply the regular augmentation construction to the full product H at depth m, and record n≤m as the individual table precision. In its notation B_h−A_h is a lower first-column block π^(m−a)|H|(e_h−e_0), so all mixed comparisons pass to m. For nonidentity g,h from distinct blocks, the mixed commutator has first-column block
`π^(m−a)|H|(e_(gh)−e_g−e_h+e_0)`
up to overall sign. The four basis sites are distinct. Its valuation is exactly m, even at p=2. The unique rational fixed line has been moved by π^(m−a) times a primitive vector, so every intertwiner near the identity loses the next digit. To make determinants one, include the same inverse regular-permutation sign line in both tables if that character is nontrivial. Thus whenever m−a is the smaller term it is attained, and all displayed marks are genuine exact group actions separately.

For b elementary abelian p-blocks over Z_p, a=b and a_*=1. Aligning the table to n−1 digits needs mixed cross depth m≥n+b−1 by this universal bound; internal commutativity in each table alone guarantees only n−b in the sufficient regime. This supplies an actual precision target for a purported common frame, beyond the individual group law or determinant marks. It is not evidence that the released arithmetic gate provides these mixed comparisons.