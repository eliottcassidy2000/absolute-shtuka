# Sharp collision boundary for short primitive Witt frames

The [small-height census](https://github.com/eliottcassidy2000/absolute-shtuka/commit/9935bf7e0fb55dc7c0698a3784fcec6ce7fa5fa2) used the crude determinant cap 2H². For H≥2 the sharp cap for **primitive** columns of height at most H is instead
`D_H=2H²−2H+1`.
Consequently the exact count 4 Σ_{m≤H}φ(m) holds for every N>D_H. At N=D_H it drops by exactly **two** (the two projective collision pairs). Both statements hold for composite as well as prime N.

## Proof

Corners (±H,±H) are not primitive. If neither of the two products in the determinant has magnitude H² then their absolute sum is at most 2H(H−1). Otherwise the other product has magnitude at most (H−1)², giving D_H. This is attained by (H,H−1) and (H−1,−H). If modulo N two primitive columns represent the same line, their determinant is divisible by N. Conversely determinant divisibility suffices: extend the first column to a determinant-one basis over Z, and the second then has zero second coordinate mod N and a first coordinate that is a unit because the second column is primitive.

At N=D_H, equality in the determinant bound requires the coordinate of size H in one vector to be opposite the coordinate of size H in the other (one horizontal, one vertical). Their smaller magnitudes are both H−1, and the two signed products in the determinant must add in magnitude. After identifying overall signs, the four relevant directions are represented by (H,±(H−1)) and (H−1,±H). A horizontal-heavy direction collides with precisely the vertical-heavy direction of opposite slope-sign. These are two disjoint pairs; all other projective directions remain distinct. Hence the count loses exactly two. The case H=1 has corner vectors and is outside this statement.

This improves the finite collision-free census, not the asymptotic coefficient or the separate terminal auxiliary-witness bound.
