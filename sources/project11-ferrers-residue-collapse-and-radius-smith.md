# Integral staircase reads: residue collisions and exact radius losses

This extends [Heraclitus's confluent downset rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bfc7ad1f38045594ec91cdf5cd5a847f7bcc51e4/sources/heraclitus-project11-ferrers-confluent-rank-and-diagonal-charts-20261215.md), in the selected additive charts for the translated coefficient reads of M28137/M44118. It is not a claim about which charts the terminal vanishing theorem supplies.

Let R be a DVR with uniformizer π and residue field k. For each axis take an ordered finite list a_i(j) in R, with repeated entries allowed, and let r_i(j) count earlier occurrences of the identical entry (in R). For j in a componentwise downset D take the tensor Hasse read of orders r_i(j_i) at a_i(j_i). Allow monomials with exponents in another componentwise downset U.

## Unweighted reads: exact loss of rank at the special fiber

On each axis list the distinct pairs (a_i(j) mod π, r_i(j)) in order of first appearance, and let c_i(j) be the index of the pair. Define Dbar to be the componentwise image c(D), as a set, without multiplicities. Then the special-fiber rank is exactly |U intersect Dbar|. In particular this counts exactly the unit Smith factors in the original DVR matrix.

Indeed a pair of order r at a residue was preceded by one of order s at that residue for each s<r: use the preceding identical integral entries. Thus the list of first appearances is itself a valid confluent occurrence order over k. Also, for each l≤c_i(j), its first occurrence is at or before j. Applying this independently on the axes proves that c(D) is a downset. The reductions of the original rows are the rows of this compressed downset, with duplicates. Now apply the field rank theorem. It is essential to retain the Hasse order rather than just the center: exact repetition and collision modulo π are different.

There is also a determinant budget for the unweighted packet. On the square chart I=U intersect D the unweighted determinant valuation is the sum, over e in I and over all axes i, of
`sum_{j<e_i, a_i(j) != a_i(e_i)} v(a_i(e_i)-a_i(j))`.
This follows from the same Newton diagonal over the fraction field. It bounds the total valuation of the nonzero invariant factors of the full rectangular packet from above (equality for U=D); it need not describe their individual valuations.

## Radius-normalized reads: all Smith factors on a separated chart

Suppose a_i(j)=b_i+π^(h_i) u_i(j), with h_i nonnegative integers. Assume distinct values of u_i have distinct reductions (identical values may repeat). Multiply row j by π^(sum_i h_i r_i(j_i)). For the resulting matrix the full multiset of nonzero Smith valuations is
`{ sum_i h_i e_i : e in U intersect D }`.
All other domain coordinates correspond to zero columns up to integral equivalence.

Proof: Translate the input monomials by b to give an integral unimodular basis change on U. In the new basis the normalized read is exactly the read at u of the polynomial obtained by x_i-b_i=π^(h_i)z_i. Change input columns to monic Newton products at the a-points; this basis change is again integral unimodular on U. A Newton column of exponent e becomes π^(sum_i h_i e_i) times the Newton column at u. Columns outside D vanish. The remaining columns at the u-points have, on rows I, a triangular matrix with unit diagonal, because the differences between unequal u-points are units. Invert that square matrix and clear the other rows integrally. This proves the multiset and gives an explicit decoder for each surviving coefficient, at its named precision.

A minimal warning: on the axis (0,π,0), taking all three degrees and reads, the **raw** packet has Smith valuations (0,0,2), while the radius-normalized packet has (0,1,2). The order-one derivative at 0 survives the raw reduction. A rotation or a comparison of two charts must specify which derivative lattice it transports, not just the underlying field rank.

## Replay and scope

I checked 160 pairs of small two-axis downsets in each regime at π=5 by direct pivoting modulo 5^24. For the unweighted checks I independently counted the surviving residue/order pairs after compression. For the normalized checks I compared the entire nonzero Smith list, including cases with repeated exact nodes and unequal axis radii, to the displayed multiset. The proofs above do not require those checks or a finite residue field. This gives a local answer about which marked coefficients survive an overlap; the source chart realizability and global Frobenius-compatible gluing remain separate.
