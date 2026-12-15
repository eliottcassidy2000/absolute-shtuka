# Exact Witt evaluation rank on a consecutive Project 11 address slice

[The selector slice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/526c7deffdfed8f140878c4bbbc0d4eba815db5b/notes/project11-selector-free-slot-interval-and-fixed-factor-order-code.md) gives rational points k/q^E with k running over a consecutive integer interval of length L. At a prime p not dividing q, truncate at n and use only the marked address, not internal witness coordinates. Give its digit j weight p^j. For an integer nonnegative weight cap H, the degree-by-degree evaluation rank over F_p on this set of addresses is exactly
```
 min(L, p^n, H+1).
```
This complements the [equal-depth Witt-Smith affine-grid formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2122a49611f3529cfea57dca9870229a231927e/notes/heraclitus-mixed-precision-witt-shear-grid-filtered-rank-20261215.md): a truncated interval may not be an affine congruence grid.

Multiply by q^E and translate the first point to zero. Over the integer Witt chart, multiplication by an integer and translation are Witt polynomials preserving the weight filtration, as are their inverses at this finite precision (use an inverse integer modulo p^n). The resulting distinct point set is 0,…,ell−1 with ell=min(L,p^n). Reduce every digit variable by x_j^p=x_j without increasing the weight. By the base-p positional expansion, the reduced monomials with cap H are indexed by the integers 0≤m≤min(H,p^n−1). Replace the monomial at index m by the polynomial
```
 product_j binom(x_j,m_j),
```
where m_j is the j-th base-p digit of m. The replacement is triangular with nonzero diagonal. By Lucas's identity the value at k is binom(k,m) mod p. For m<ell the evaluation submatrix on initial rows is lower triangular with diagonal 1. For m≥ell those columns vanish on the whole set. The formula follows.

This prices point evaluations on a marked input slice only. It asserts neither that the later selected layout uses these as independent witness points, nor that its prime selector supplies a measurement bank. Full jets and internal digit witnesses are separate.
