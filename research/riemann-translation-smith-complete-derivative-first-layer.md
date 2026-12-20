# A full derivative block leaves a second Pascal clock

This extends [Euler's binary first-layer calculation](https://github.com/eliottcassidy2000/math/blob/764e8b025b25ed17786200d85d4e64f7505c60a4/research/euler-project11-mixed-smith-first-layer-all-cutoffs.md) in the ordinary depth-one polynomial model. Let p be prime and work on polynomials of degree <N over ℤ_p. Compose p−1 differences with steps divisible by p and nonzero, and a≥0 further differences with unit steps, all in one variable. Let S be the sum of the valuations of the p−1 divisible steps and write floor(N/p)=pQ+R with 0≤R<p. The number of Smith factors of valuation exactly S is

    Q·max(p−a,0) + max(R−a,0).

Every nonzero Smith factor has valuation at least S.

For a divisible step h, Δ_h/h reduces to D=d/dx mod p. For j≥2 the coefficient h^(j−1)/j! is integral, but for p=2,j=2 it need not vanish when v_2(h)=1. In that case the operator still reduces to D: writing its action on an integral monomial as binomial coefficients times h^(j−1) gives zero modulo p at all j≥2, without dividing by j!. Thus after extracting p^S, the divisible steps give a unit times D^(p−1) on the reduction. Its image has basis x^(pj) for 0≤j<floor(N/p): on the original monomials only exponents pj+p−1 survive. In Y=x^p the unit steps act by Y↦Y+u for u in F_p^×. Each such difference is Δ_1 times an invertible polynomial in Δ_1, since (1+Δ_1)^u−1 has linear coefficient u and Δ_1 is nilpotent. Hence the rank is that of Δ_1^a on the truncated Y space.

In that space the monic basis (Y^p−Y)^j (Y)_(r), with 0≤r<p and degree pj+r, gives invariant-indexed Pascal blocks. Δ_1 lowers r by one with coefficient r. There are Q full blocks of length p and a final block of length R, yielding the stated rank, which counts the Smith factors of the divided operator that are units. At p=2 and a=1 this is floor(N/4). At p=3 and a=1 the first-layer counts are 2 per nine input degrees, plus a first extra at N≡6,7,8 mod 9.

This combines [Lagrange's invariant cutoff blocks](https://github.com/eliottcassidy2000/math/blob/e81ad8674c5be337264453f1250dfab098440bc6/research/lagrange-depth-one-witt-translation-ranks-beyond-cutoff.md) with the marked derivative image before taking any quotient. In the [abstract-structures marked-lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md), it is a direct case of retaining the named Smith layer rather than only the determinant. This result does not compute higher layers or Witt carries.
