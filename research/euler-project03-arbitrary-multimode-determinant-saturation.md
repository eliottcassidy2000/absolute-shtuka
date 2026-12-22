# An exact multimode determinant and a raw saturation test at arbitrary conductor

The [missing-multiples ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b9f0436a2647753619387f5589e225cdd4e5ee3f/research/gauss-project03-multi-mode-large-characteristic-smith-staircase.md) describes individual Smith factors for well-separated modes in large characteristic. Here is an exact determinant and a sufficient raw saturation bound even when nodes cluster or the residue characteristic is small.

Let the n distinct unit nodes be η_i, with common input degree bound D, d=D+1, T=nd. Assume at least T consecutive constant phase slots are available, starting at 0. Let g_ij=v(η_i−η_j) and e=v(p), with the valuation normalized at the ambient uniformizer. For the square bank of constants at phases 0 through T−1 the determinant valuation in monomial input coordinates is exactly

    d² Σ_(i<j) g_ij + n e Σ_(k=0)^D v_p(k!).

Set
    B = e v_p(D!) + max_i [ d Σ_(j≠i) g_ij + (d−1) max_(j≠i) g_ij ].

If v(L) ≥ B, then these T slots generate the entire raw row lattice, so the determinant gives the exact sum of its Smith exponents. The displayed B is a sufficient bound, not asserted to be the largest Smith exponent. For one node the maxima over other nodes are interpreted as zero.

## Pascal and Hermite proof

Switch provisionally to polynomials binom(Y,k) and take forward differences of consecutive constant rows. The row m and column (i,k) now contain binom(m,k) η_i^k (η_i−1)^(m−k), interpreted as zero for m<k. After stripping the unit η_i^k, its transpose is evaluation of the Hasse derivatives of orders 0 through d−1 at z_i=η_i−1, acting on polynomials of degree less than T. The determinant of this Hasse evaluation matrix is, up to sign, ∏_(i<j)(z_j−z_i)^(d²). For a direct proof use the monic test basis ∏_(j<i)(Y−z_j)^d·(Y−z_i)^k, ordered by i then k. Each earlier node sees zero. The i-th diagonal block is triangular and its diagonal is ∏_(j<i)(z_i−z_j)^d repeated d times. Returning to monomial input multiplies the determinant by (∏_(k=0)^D k!)^n via the unit triangular Stirling factors. This argument has no restriction on p or on residue collisions.

For an integral bound on the inverse of Hasse evaluation, let A_i(Y)=∏_(j≠i)(Y−z_j)^d. To interpolate arbitrary integral jets at z_i and zero jets elsewhere, multiply A_i by the degree-<d truncation of the prescribed jet divided by A_i(z_i+U), with U=Y−z_i. Expanding each (z_i−z_j+U)^(-d) shows that the coefficient of U^k in the reciprocal has denominator valuation at most dΣ_(j≠i)g_ij+k max_(j≠i)g_ij; the remaining binomial coefficients are integers. Each of the d jet coefficients therefore lies in the lattice with offset at most the stated bound before the factorial term. Summing the interpolants and restoring the monomial factorials supplies B as a bound on all inverse-matrix denominators. Transposition and the unit Pascal operations preserve the bound. Thus the raw constant row span contains the full coefficient row lattice multiplied by π^B. Every positive X-coefficient row is divisible by L and hence lies in that span when v(L)≥B. Every later constant row lies there by the monic shift recurrence ∏_i(shift−η_i)^d.

Example: order eight, modes {1,ζ,ζ^4}, D=2. The three pair gaps have valuations 1,4,1, so the nine-slot constant determinant has valuation 66. The saturation condition is v(L)≥27 (here e=4), so L=128 already suffices even though two mode exponents coincide mod 2. This concerns local raw reconstruction and gives no global descent or classification of the individual small-characteristic factors.
