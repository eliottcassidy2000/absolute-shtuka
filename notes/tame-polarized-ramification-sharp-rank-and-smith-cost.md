# Polarizing the tame ramified clock can double the minimum rank

[Hadamard's universal Smith budget](https://github.com/eliottcassidy2000/math/blob/19f3a253f9eff3255712bd611f05ff0b02f8beda/research/absolute_shtuka_simultaneous_ramified_seams_sharp_smith_budget_20261215.md) charges the subgroup of generated phase shifts once. [Gauss's polarized prime clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ce92bf00429a2801634a587b6d41fce17e82e8a/notes/polarized-ramified-scalar-seam-20261215.md) attains its minimum with determinant and order marks for odd rank. Here is the complete **tame totally ramified Kummer** answer for all e, including the obstruction at even phase order. It does not cover wild extensions or claim any such chart occurs in the released proof.

Let K contain a primitive e-th root ζ, e prime to the residue characteristic, and take L=K(π) with π^e a base uniformizer and θ(π)=ζπ. Consider F θ-semilinear with F^e=I and linear integral G_i satisfying FG_i=ζ^{j_i}G_iF. Impose determinant one on F in its marked frame, and on every G_i. Put g=gcd(e,j_1,…,j_s), m=e/g. Then the possible ranks are exactly r=m h with
`h(m−1) even, or g even.`
The sharp fixed-section length at such a rank is
`r(e−g)/2 + (e/2)·1_{h(m−1) odd}.`
In particular when m is even and g is odd the minimum rank doubles from m to 2m. When m is even, g even and h odd, the minimum rank is unchanged but a half-index length penalty is forced. The attaining family has commuting G_i. Except in the half-index case one can give them order dividing m; in that case a generator cannot have order m.

## All Smith values are inertia weights in this tame chart

Reduce F modulo π. It becomes a linear action on the residue space with F^e=I, split simple eigenvalues ζ^j. Lift an eigenbasis by applying the corresponding averaging idempotents e^−1 Σ ζ^{−jk}F^k to arbitrary lifts. These averages make sense as O_K-linear operators, and the new vectors still reduce to the given basis. Nakayama gives an O_L-basis of genuine semilinear eigenvectors. For a basis vector of F-eigenvalue ζ^−t with 0≤t<e, its fixed multiples are precisely O_K·π^t times that vector, since the θ-eigenline of eigenvalue ζ^t in L is Kπ^t. Therefore its base-change Smith exponent is exactly t. No residual independence assumption on the fixed sections needs to be added.

Each integral G_i permutes the residual character spaces by the shift −j_i. Thus the multiset of t is a union, with multiplicities, of h complete orbits
`b, b+g,…, b+e−g   (0≤b<g).`
Write b_1,…,b_h for their offsets. The exact length is r(e−g)/2+mΣb_l. In the marked determinant-one frame the product of the residual F eigenvalues must be 1; equivalently
`Σ b_l + h g(m−1)/2 ≡ 0 mod g`
where the congruence may be read after multiplying by m and reducing mod e to avoid half-integers. If h(m−1) is even, all b_l=0 minimizes. If h(m−1) is odd and g is odd, the expression is a half-integer and determinant one is impossible. If h(m−1) is odd and g is even, the least sum of nonnegative offsets is g/2, attained by shifting just one orbit; the extra length is m g/2=e/2. These are necessary for any polarized carrier, not just a companion ansatz.

## Attaining the rank, length, and orders together

Take F diagonal with the chosen exponents, followed by θ. It has determinant one exactly, not merely modulo π. In each orbit let P cycle the m positions in the direction of decreasing t by g; then (F P = ζ^g P F) and P^m=I. The determinant of P is (−1)^{m−1}. If h(m−1) is even, the block sum of these ordinary shifts has determinant one and order m. In the remaining admissible case m is even, g is even and h is odd. Use a signed cyclic shift in each block with one wrap entry −1. It has determinant one, the same scalar relation with F, and mth power −I.

The minimum rank and length alone are attained by taking **signed** shifts in the exceptional case, since their determinant is one. The G_i are powers of the same blockwise operator and hence commute; take the exponent b_i modulo m satisfying g b_i=j_i. Then G_i^{2m}=I. In the ordinary-shift case they satisfy G_i^m=I.

In fact the distinction is forced for the exceptional case whenever the marked arms include a generator shift. For such a G, reduce mod π and diagonalize the F-eigenspace decomposition. Its cycle maps m distinct character spaces of equal dimension in each orbit. If G^m=I, the ordered product of its m transition maps on each orbit is the identity. The determinant of G on an orbit of multiplicity n is therefore (−1)^{(m−1)n}, so the total determinant is (−1)^{h(m−1)}=−1. Since tame even e forces odd residue characteristic, this contradicts determinant one. Thus in the exceptional case the order mark really is a third incompatible condition. A generator attaining the sharp Smith minimum with determinant one can have order 2m, and order m is impossible.

For e=4, g=2, r=2, the unpolarized Smith list is (0,2), but the polarized one is (1,3); a determinant-one generator shift has order 4 rather than 2. For e=2, g=1, rank two has no polarized carrier at all, while two copies give rank four. These are finite real-cost analogues of the semilinear power and sign distinction, not identities about wild coefficients.

## Archive transfers

- [The seam-arity law](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/01-canon/theorems/THM-521-seam-arity-law.md): arithmetic parity changes which local relations can close. Here the cycle sign survives one precise parity of multiplicity.
- [The depth ladder](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/01-canon/theorems/THM-606-depth-d-ladder.md): retain which layer a certificate uses, not just its total. Here the exact Smith layers are the residual inertia weights.
- [The Paley bridge](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/01-canon/theorems/THM-640-the-paley-bridge.md): an explicit orientation description can read a combinatorial invariant, but its scope matters. Here it is tame averaging that makes the inertia table equal the Smith table; it cannot be applied in the wild case.
