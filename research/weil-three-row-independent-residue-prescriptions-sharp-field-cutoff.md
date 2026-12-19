# Sharp field cutoff for three rows of independent residue prescriptions

The [independent row/column prescription criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0729a765f5d0bb3284a46efa71124b361c9ebf02/research/euler-masked-pullback-row-column-floor-single-depth-obstruction.md) reduces a full zero-floor board to finding a residue matrix whose every named square minor is nonzero. For **three rows** the exact maximum number of columns over F_q is
```
q−1 if q is even;
q−2 if q is odd.
```
With two rows the maximum is q−1 in both cases. This is for independent prescriptions on a full board, not the [single common depth ray](https://github.com/eliottcassidy2000/math/blob/f8344598bb70890c46fbf2731aa555acf53e466b/research/gauss-masked-pullback-binary-two-by-two-all-depth.md), which can avoid some required minors.

## Upper bounds

Every entry is nonzero, so scale columns to make the top row all 1. Write the next two rows as a_j and b_j. The named 2×2 minors require that a_j, b_j, and b_j/a_j each have distinct entries in F_q×. Thus n≤q−1. If equality holds, each of those three rows of scalars lists all nonzero elements. Multiplying the ratios gives 1 because the products of the numerator and denominator rows agree. But for odd q the product of all nonzero elements is −1: inverse pairs cancel, leaving just 1 and −1. This contradiction excludes n=q−1. The two-row bound is attained by giving the second row each nonzero value once.

## Constructions

In even characteristic use the q−1 columns (1,t,t²) for t∈F_q×. Squaring is injective, so the first and third row pair works; the ratio t²/t=t is distinct as well. Every 3×3 determinant is Vandermonde.

For odd q start with all q+1 projective conic columns (1,t,t²), t∈F_q, and (0,0,1). Any three of them are independent: three finite values give a Vandermonde minor, and the column at infinity leaves a nonzero two-by-two difference. Choose three of these columns as a basis and change rows to turn them into the identity I₃. The remaining q−2 columns form B. Each named s×s minor of B is a determinant of three columns of [I₃|B], up to sign, after adjoining the identity columns on complementary rows. Hence every such minor is nonzero, attaining the odd bound.

The cutoff depends on the exact independent submatrix observer, as in the [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) and [boundary catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md). It is finite-field geometry for ordinary residue boards, not a descent or arithmetic gluing theorem.
