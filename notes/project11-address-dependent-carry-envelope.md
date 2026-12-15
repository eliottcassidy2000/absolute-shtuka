# An address-sensitive head carry bound

This sharpens the multiplier estimate in the [one-variable depth-one comparison](https://github.com/eliottcassidy2000/math/blob/ee4400ffa97b4b7f0f1a1d5be99c7ad0cdcc502c/research/project11-split-stage-exact-debt-and-carry-tax.md). Work in its relation-free m-variable model. Let δ=p^(n−1), and index the lowest slots by their residues mod δ. Each higher digit has its own literal exponent.

Suppose a product of an old sector and a multiplier sector lands at a target with lowest residues r_1,...,r_m and a carried coordinate set C. At i∈C, the two residues sum to δ+r_i; the old residue is at most δ−1, so the multiplier residue is at least r_i+1. A carry is impossible where r_i=δ−1. If q is the normalized weight of the multiplier's higher-digit part, its extracted ordinary multiplier before carries has integer degree at most

    k − ceil(q + Σ_(i∈C) (r_i+1)/δ).

After putting the head carry monomial into that multiplier, the increase over k is therefore at most

    |C| − ceil(q + Σ_(i∈C) (r_i+1)/δ).

Zero carries always satisfy the unpadded cap k. The estimate changes with the *target* address, not only with m. In particular, with r_i=δ−1 there is no debt from that coordinate. At fixed target, ignoring q, the exact bound on the maximum of this expression is obtained by taking C={i:r_i<δ−1}: adding an eligible coordinate increases the first term by one and the ceiling by at most one. For m variables its worst possible value over targets is m−ceil(m/δ) (also zero at δ=1).

Consequently the ordinary outer recursion needs at most a uniform multiplier cap k+m−ceil(m/δ) instead of k+m−1. Apply the product estimate to each term, combine the branch expressions before testing the fresh cut, and use induction on the old coefficients as before. This modest improvement is real when m>δ. The source only guarantees k<p, and the number of coordinate variables in some applications is at most k; in that regime the uniform bound does not improve for n≥2, but the marked target bound still applies.

The weight estimate is sharp at the level of multiplication of two allowed monomials at target residue zero, provided k≥m−floor(m/δ) and δ≥2: take old residue δ−1 in all m coordinates, multiplier residue 1 in all of them, no higher digits, and a multiplier head monomial of degree k−ceil(m/δ). The old address fits the weight cap by assumption; the multiplier fits it and all m carries appear. This does not assert that the old monomial can arise in the actual recursion or that the enlarged scalar comparison is necessary. The same address mechanism is in the [guarded ternary transport](https://github.com/eliottcassidy2000/math/commit/a2091d94da3c06b1a62f2b3ef3fc401d05f146c6), but the mandatory reservation here comes from the actual source weight cut.
