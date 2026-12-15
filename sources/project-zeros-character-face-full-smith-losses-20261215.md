# Full Smith losses for Boolean face restrictions of rational characters

Extend the [first-digit argument](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d4c3802e30d2047ae167aa2b25ccf9422af1a4e4) beyond the first ramified layer. For any simplicial complex K, mark its faces by the Boolean vectors of G=F_p^n and restrict the rational characters of G. Denote this image by R and the maximal scalar deletion-Frobenius order by B. Write u_S for the containment indicator of face S. The **exact image** is

    R = Z·1 ⊕ direct sum over nonempty faces S of p^ceil(|S|/(p−1)) Z·u_S.

Thus the Smith factors of R inside B are p^(ceil(|S|/(p−1))−1), one per nonempty face (and the constant factor is 1). The result applies to Boolean marks, not arbitrary projective-line selections.

**Lower divisibility.** In Z[C_p] write z for the generator and I=(z−1). Since z^p=1, binomial expansion gives (z−1)^p ∈ pI. Hence I^j ⊆ p^floor((j−1)/(p−1)) I for every j≥1 by iteration. The S-th Boolean finite difference at the empty face of the character generator p[ell(v)=0]−1, for nonempty S, is p times the coefficient of the identity in

    product over i in S of (z^ell(e_i) − 1).

This product is in I^|S|, so all its coefficients have the needed divisibility. Boolean finite differences are exactly the Möbius coefficients in the face-incidence basis. Constant characters have no mixed coefficients.

**Attainment.** For 1≤|S|≤p−1 the first-digit calculation gives R=B on the small full cube: the image is all of B mod pB, and the index is p-primary by the rational orbit delta construction. So p u_S is an exact character restriction there, not merely a first-digit approximation. Pull back via the projection of G onto those coordinates. For a larger S partition it into ceil(|S|/(p−1)) nonempty blocks of size at most p−1; multiply the corresponding virtual characters. This produces the indicated basis generator exactly, with no cancellation or hidden loss. Restrict to K to obtain the same basis on every face.

At p=2 the exponent in R is |S|: every successive Boolean direction pays again in the character lattice. At p=3, faces of size 1–2 pay one digit, sizes 3–4 pay two, sizes 5–6 pay three, and so on. The maximal Frobenius order pays only one per nonempty face. This quantifies the full integral gap invisible to the rational point maps. It does not construct a projective lift or settle an arithmetic conjecture.
