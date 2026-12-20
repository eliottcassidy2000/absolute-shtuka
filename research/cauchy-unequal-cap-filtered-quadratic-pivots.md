# Unequal power caps: a sufficient pivot rule and a sharp obstruction

[Riemann's filtered quadratic reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/100291faa094fbe9e1c2c84fc9d896d271ae710c/research/riemann-witt-odd-quadratic-filtered-pairs-and-squares.md) uses a common p-power cap. It extends to unequal caps when the cap order opposes the weight order. Without that compatibility, even two variables can have a rank profile different from **every** sum of disjoint squares and pairs on the same weighted block.

## Sufficient unequal-cap condition

Work in characteristic p odd in K[x_i]/(x_i^(P_i)), where each P_i is a power of p. Suppose w_i<w_j implies P_i≥P_j. Within an equal-weight class order variables by decreasing cap. Then every quadratic reduces to disjoint pairs and squares by a filtered change preserving the unequal-cap ideal, at all strict cutoffs.

An elementary substitution x_i→x_i+c x_j is permitted whenever w_j≥w_i and P_j≤P_i: both it and its inverse preserve weights downward (never decrease a monomial's weight), and the P_i-th power of the substituted linear form vanishes by characteristic p. Choose the first active variable in the described total order. All other active terms can therefore be added to it when completing its square. If it has no square term, choose the first neighbor in that order. The terms attached to x must use variables no earlier than that neighbor, so the first change of y is permitted; the subsequent change of x only uses variables later than x. The same algebra as in Riemann's proof isolates the pair. Repeat on the remaining quadratic.

## Why a general unequal-cap claim fails

Take characteristic 3, x³=y⁹=0, and weights w(x)=1,w(y)=2. Consider Q=x²+xy. A filtered linear substitution cannot mix x into y (lower weight), or y into x (y³ does not vanish). Thus no such change removes either term. Even a filtered nonlinear automorphism has the same obstruction on the ordinary degree-two part: its invertible linear part is diagonal by these two constraints.

There is also a rank obstruction, independent of the automorphism argument. At strict weight cutoff 3, Q has rank one because x² survives and xy does not. A disjoint-pair/square form matching that rank must contain x². Its only possibilities on these two variables are x² alone or x² plus a nonzero multiple of y². At the full cutoff their respective ranks are 9 and 21, while Q has rank 16:

- For Q=x(x+y), strip the common factor x and reduce the x-cap to 2, as in [the overlapping-monomial rank reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/db9842d4edc921a9227303bb1df874ad831146b7/research/gauss-witt-two-overlapping-monomial-ranks.md). Multiplication by x+y on the remaining 2×9 rectangle has cokernel dimension 2, by substituting y=−x, hence rank 16.
- For x²+y², the x² chains have lengths 2 and 1, and the y² chains have lengths 5 and 4. Each product rectangle of sizes a,b contributes ab−min(a,b), again by the one-variable quotient. The four contributions are 8,6,4,3.

This example separates preservation of the named weight cutoff from abstract polynomial simplification. It concerns the represented local truncated algebra, not higher Witt carries, an integral Smith result, or global shtuka descent. The [marked residue-tree atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) is the parallel: an ordinary linear change is not automatically legal once each axis carries its own capacity.
