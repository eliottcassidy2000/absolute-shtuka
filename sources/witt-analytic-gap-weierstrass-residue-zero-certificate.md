# Every marked residue has a finite gap-zero certificate

Let G_w(λ) be the restricted analytic gap series of the [one-prime two-depth interpolation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9c0e27a3a61a4e5c495f93cf85f12e82a14f076/sources/witt-normalized-depth-tower-analytic-gap-parameter.md), with w indexed by F_p. For **every nonzero w**, G_w has exactly p−1 zeros on the closed unit disk over an algebraic closure, counted with multiplicity. The zero-free assertion on the physical disk pZ_p still holds. The reduction of the entire zero scheme is the explicit polynomial
```
P_w(λ) = Σ_(j=0)^(p−1) binom(λ+j−1,j) w^j  in F_p[λ].
```
In particular a simple root of this polynomial in any residue extension lifts uniquely to the corresponding unramified extension. At a multiple root its degree counts the cluster of zeros over that residue, with multiplicities; it does not certify a lift to the base field.

Indeed the level a=1 approximation is coefficientwise exact modulo p. The signed binomial (−1)^j binom(p−1,j) is one modulo p, and the remaining factors from the interpolation are λ(λ+1)…(λ+j−1)/j!. The leading coefficient w^(p−1)/(p−1)! is a unit for w≠0. All higher coefficients vanish modulo p. Weierstrass preparation gives a monic polynomial of degree p−1 times a restricted analytic unit. Upon reduction the unit is constant, since the units of F_p[λ] are constants. The monic factor therefore reduces to the monic normalization of P_w; its roots are integral. Hensel applied to a simple residue gives the unique unramified lift. More generally reduction of its monic factorization in an algebraic closure proves the assertion about cluster multiplicities. Since P_w(0)=1, none of the zeros has positive valuation. When w=0 the series is exactly 1 by the interpolation.

One useful exception to expecting all residue roots to be simple occurs already at p=3: P_2(λ)=(λ+1)². Thus the w=1 split-simple pattern does not extend even to these small marked residues. This certifies the number of zeros of a single arithmetic scalar, not integral transport of the operator family.
