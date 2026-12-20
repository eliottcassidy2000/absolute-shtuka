# Local Witt difference ranks depend on the first surviving weighted symbol

Using the [filtered Artin–Schreier–Witt chains](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f690ace0702de4dbc5fe534c601300dbece7d03/research/heraclitus-witt-unit-translation-artin-schreier-basis.md), let Δ_i be translation by the Witt integer 1 minus identity in slot i of depth d_i, and put w_i=p^(1−d_i). For the source strict cutoff N≤p, let G be any polynomial in the commuting Δ_i over the residue field. Let v be the smallest weighted degree Σ_i w_i a_i of a nonzero monomial of G, after gathering equal monomials. Then

    rank G(Δ_1,…,Δ_k) on V(<N) = dim V(<N−v).

The zero polynomial and cutoff N−v≤0 both give zero. This includes **sums of differences**, where lower-weight terms can cancel before reading v, not only the earlier monomial result.

For each invariant monomial U^e of weight c, the chain labels form the monomial set of ordinary variables Z_i with weighted degree <N−c. The extra restrictions 0≤a_i<p^(d_i) are automatic under N≤p because the first forbidden index in any slot has weight p. Transpose the lowering action on this finite block in its monomial basis. Δ_i now acts as multiplication by Z_i, truncated modulo all monomials of weight ≥N−c. In a weighted polynomial ring over a field, the lowest homogeneous part of a product of nonzero polynomials is the product of their lowest homogeneous parts. It is nonzero. Thus the kernel of truncated multiplication by G is exactly the span of monomials of weight ≥N−c−v. The block's rank is the number below N−c−v; summing over invariant monomials proves the formula.

As a corollary the difference for a nonzero Witt-integer shift of valuation j<d_i has symbol Z_i^(p^j) times a unit: write the shift as p^j u, and use (1+Z_i)^(p^j u)−1=(1+Z_i^(p^j))^u−1 in characteristic p. A product of such differences, even with mixed step valuations within a slot, lowers the cutoff by the sum of p^j w_i. A shift zero modulo p^(d_i) gives the zero difference. Past cutoff p, the coordinate caps return and the single weighted-degree formula need not hold.

This result is a local rank calculation in the represented Witt translation model. It does not claim an integral Smith law, Lean compilation, or global Frobenius transport.
