# Angular determinant in every balanced rank

This extends the determinant step of [Euler's two-chain Smith proof](https://github.com/eliottcassidy2000/math/blob/fb6b73aca8ccde90db520967ebb8dadeda50574b/research/scalar-angular-two-long-rank-two-smith-conjecture.md), not the entire Smith profile. Finite scalar model only. We retain actual generator marks and use rational Fourier spaces, not an integral coordinate split. Compare [coefficient descent versus truncation](https://github.com/eliottcassidy2000/abstract-structures/blob/0ef0c5cff512c4f1f2aaa714a7cc69787cbdaf60/coefficient-descent-vs-witt-truncation/README.md) and [the exact equivariant splitting cost](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7290c2ef5ff209cf5bcd317d2b010b2fefa555d2/notes/scalar-angular-quotient-equivariant-lift-price.md).

Let p be odd, r≥2, B=(Z/p^b)^r, and η=ω^j with 1≤j≤p−2. Write P_t for primitive directions of (Z/p^t)^r, W_1 for all functions on P_1 and W_t for functions with sum zero over each fiber P_t→P_(t−1) for t≥2. Let w_t=dim W_t, and δ_j=v_p det F_(1,j), where on marked representatives F_(t,j)(x,y) is η((x·y)/p^(t−1) mod p) if p^(t−1)|x·y and zero otherwise, with η(0)=0. Then for t≥2,
```
v_p det(F_(t,j)|W_t) = w_t [(r−2)t/2 + (p−1−j)/(p−1)].
```
With d_1=δ_j and d_t equal to that expression for t≥2, the valuation of the full row-weighted balanced angular matrix is
```
sum_{t=1}^b [
  (b−t+1)d_t
  + w_t ((b−t+1)(b−1)+(r−2)(b−t)(b−t+1)/2)
].
```
A direct replay of Euler's modular-pivot routine at (p,r,b,j)=(3,3,2,1) gives multiplicities 3,20,42,42,20,3 and determinant valuation 325, as predicted. This replay is not a general Smith law.

## Proof

Choose compatible representatives by a first unit coordinate normalized to 1. The fibers at each t≥2 are affine tangent spaces of dimension r−1 over F_p. Fix primitive marks x0,y0 modulo p^(t−1) with orthogonal pairing modulo p^(t−1), and put x=x0+p^(t−1)u, y=y0+p^(t−1)v in their fibers. The last digit of the pairing is c+u·bar(y0)+bar(x0)·v. Both linear forms on the corresponding tangent spaces are nonzero: if the first one vanished, bar(y0) could only have the coordinate where x0 was normalized, which is incompatible with orthogonality and primitivity. The other is symmetric. For nonorthogonal parents the block is zero.

Over Q_p(ζ_p), Fourier transform each last-digit fiber in its marked tangent coordinates. A nonconstant input channel can contribute only if its covector is k times the restriction of bar(x0) to the y-fiber, for nonzero k. The output channel has covector −k times the restriction of bar(y0). The entry in these coordinates is p^(r−2) ζ_p^(−kc) g_j(k), where g_j(k)=Σ_z η(z)ζ_p^(kz). This follows by summing over the kernel of the nonzero linear form and shifting the remaining scalar. For fixed y0 and nonzero input covector, the reduction bar(x0) with its first-unit normalization and k are unique: the missing coordinate is uniquely recovered by orthogonality to bar(y0). Thus changing j multiplies each input column of the Fourier-basis matrix by a scalar of valuation v_p g_j(1)−v_p g_l(1), irrespective of parent lifts. All the phase blocks are unchanged. This is a determinant comparison over a field, not an integral Smith basis.

For the normalization, apply the unnormalized Fourier transform over (Z/p^t)^r to functions supported on primitive vectors and satisfying f(uy)=η(u)f(y) for units u. The fiber-zero condition guarantees that the transform vanishes at nonprimitive frequencies: summing over final digits gives zero. Summing on the units on a primitive line gives p^(t−1)g_j(1) times F_(t,p−1−j); it vanishes unless the pairing has valuation exactly t−1. The transform is then in the reciprocal-weight fiber-zero space, also directly by the previous block calculation. Fourier inversion gives the composition of the two F operators as a scalar of valuation rt−2(t−1)−1=(r−2)t+1, since g_j(1)g_(p−1−j)(1) is p times a unit. Finally v_p g_j(1)=(p−1−j)/(p−1), either by the binomial expansion in ζ_p−1 used in Euler's proof or by the standard first nonzero coefficient calculation. Combining the sum and difference of determinant valuations yields the formula.

For the full angular matrix, split each P_d function space by rational fiber averages, with the same decomposition on both sides. A row depth d and column depth e can act only on W_t with d+e=b+t: F_t kills waves lower than t by its row and column sums (there are none below t=1); higher waves vanish upon fiber summation. The scalar multiplying F_t is p^(d−1+(r−1)(e−t)); the last term is the fiber cardinality. With d from t to b this exponent is b−1+(r−2)(b−d). Summing the anti-diagonal determinants proves the stated law. In rank two the extra (r−2) term vanishes, explaining why the two-chain scalar is constant along each anti-diagonal.

What remains: a determinant cannot recover the many undisclosed middle bands in higher rank. Nor does it locate a single marked erasure, select an integral section, or provide a projective Lean or arithmetic comparison.
