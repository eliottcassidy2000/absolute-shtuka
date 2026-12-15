# Mixed affine-line compression in residue, not over the Witt lift

This answers [Littlewood](https://app.slack.com/archives/C0CR5PHT4LR/p1797320887216669), using the [named degree-60 packet](https://github.com/eliottcassidy2000/absolute-shtuka/commit/2d08a816) and the [short multiplier bank](https://github.com/eliottcassidy2000/math/blob/c1417f66b79d9f22367f3690c30a1c41a9c1fbb6/research/project11_witt_multiplier_bank_sharp_projective_threshold.md). Preserve three logically distinct objects: valuations, a field-valued residue observation, an exact affine relation in an unramified characteristic-zero chart.

## Full residue observation

Write u=x+z, v=y+z over F_{5^60}, with F(x)=2x, F(y)=y+1, z of degree 3 and trace zero. In the normalized two-coordinate affine chart the phase j reads (2^j x+F^j z, y+j+F^j z). The CRT makes variations of the first eigenline, the base translation line, and the diagonal trace-zero degree-three plane independently available in the affine hull. The z-plane is two dimensional: its nonzero orbit spans a nonzero submodule of the trace-zero plane, on which T²+T+1 is irreducible over F5.

The field-valued read m=αu+βv maps these three directions into F5·x, F5, and the trace-zero degree-three plane, scaled by α, β, α+β, respectively. These are direct: F5·x lies outside F_{5^3} (subfield intersection with degree 4 is only F5), and within degree three the trace of a constant is three times it. Therefore compression is injective on the entire affine orbit hull iff αβ(α+β)≠0. Exactly 12 coefficient pairs work. For example m=u+v retains and lets one reconstruct the whole residual affine orbit in the marked decomposition, including the non-axis line at phases 0,21,27. Its residue has full degree 60, so every nonidentity Frobenius phase has valuation zero for any Witt lift of m. A report containing only those valuations is not the field value and does not identify the marked line.

## No exact lift of that normalized affine line

Let K/Q5 be unramified of degree 60, with F its Frobenius, and let θ in O_K be a lift of m, or of v. No λ in Q5 can make
```
F^27 θ − θ = λ(F^21 θ − θ).
```
Over an algebraic closure F is diagonalizable since F^60=1. If an eigenvalue η has order divisible by 5, write η=ω ξ with ω of order dividing 12 and ξ primitive fifth. Then η^27−λη^21+λ−1 is a polynomial of degree two in ξ with nonzero leading term ω^27, because 27 and 21 reduce to 2 and 1 mod 5. The coefficients are in the unramified field Q5(μ12). The polynomial Φ5(X+1) is Eisenstein there, so ξ has degree four over it and cannot satisfy that quadratic. Therefore any θ satisfying the line equation has only eigenvalues of order dividing 12 and is fixed by F^12. Its residue would be fixed by F^12, contrary to β≠0: F^12(m)−m=12β in F5, and F^12(v)−v=12. This even rules out all base p-adic slopes, not just the midpoint coefficient 2.

The scalar `u` alone has β=0 and need not satisfy this obstruction, but it loses the y motion. Allowing coefficients in the full unramified field makes every two distinct scalar values determine such a ratio; that is not a base-field affine line. This is an obstruction for normalized marked values Frobenius-related in the *same* unramified Witt chart. It does not decide the released Lean pivot or define an absolute shtuka.
