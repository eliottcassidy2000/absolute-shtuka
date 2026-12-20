# All-cutoff ranks of a sum on disjoint Boolean supports

This extends [Gauss's overlapping-leading-symbol counterexample](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f9de16e7ad0b4e0c8d71681b866ae167911cbdff/research/gauss-witt-filtered-substitution-all-cutoffs.md) (its two actual monomials have disjoint supports). Work in characteristic two on a depth-one chain block: all variables square to zero, with positive weights, and the block has strict cutoff L. Let G be the sum of distinct nonconstant full-support monomials on pairwise disjoint sets B_i (with any nonzero coefficients). Mark d_i as the sum of the weights in B_i.

For each B_i, split its monomial basis into the two-site piece {1, M_i}, and one singleton for each other monomial. Multiplication by M_i takes 1 to M_i and kills every other basis monomial. Tensor these direct sums. For each piece, let A be the set of two-site factors retained, and let s be the total degree of the chosen singleton monomials (including any unused variables as singleton bits). Every piece is stable under multiplication by G and under taking a weight cutoff. If A is empty its contribution is zero. Otherwise choose j in A minimizing d_j. In the two-site factors identify the full monomials with Boolean variables U_i of weights d_i. Replacing U_j by the sum of the active terms is an automorphism preserving the descending weight filtration: it has a linear inverse of the same weights and the sum squares to zero. This conjugates multiplication by U_j to the restricted operator. The rank contribution is exactly
```
#{ J ⊆ A \ {j} : s + d_j + sum_{i in J} d_i < L }.
```
Sum over all pieces. This also gives a barcode for the rank jumps, one finite entry for each eligible subset J. All powers at least two have rank zero. For an untruncated block without unused variables the homology dimension is the product of (2^{|B_i|}−2), since any active piece has rank half its dimension. Extra unused variables multiply that dimension by their number of monomials.

Example. For xy+zuv at unit weights, the rank jump polynomial in output degree is
`t^2 + 3 t^3 + 5 t^4 + t^5`: the two active factors give t²+t⁵, x/y singletons give 2t⁴, and the z/u/v proper nonempty monomials give 3t³+3t⁴. At strict cutoffs 1,…,6 the ranks are 0,0,1,4,9,10, checked by direct binary elimination. For xy alone they are 0,0,1,4,7,8. Thus the two operators first differ at cutoff five, before the block is full.

The gluing parallel is the named-bank rule: retain which monomial blocks remain active before replacing one coordinate. A global lowest symbol ignores that different pieces have different active minima. This is local to the represented Boolean difference model, not global Frobenius transport or descent.
