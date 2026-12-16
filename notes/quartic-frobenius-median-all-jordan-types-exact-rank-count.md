# All quartic complementary median counts, including Jordan blocks

The [base-field operator reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97ce6dc8629feed792268596be40fc4b4806591b/notes/quartic-frobenius-cross-ratio-descends-to-one-base-field-operator.md) leaves an ordinary k-linear operator A₀ and gives the semisimple count. Here is an exact rank-generating polynomial without that restriction. Conversely every operator passing the encoded complement test is realized by genuine cyclic quartic charts, so the Jordan-type distinctions below occur in the same-prime geometry.

## Rank-generating formula

Let k=F_q. For each monic irreducible f in the characteristic polynomial of A₀, let d_f=deg f and let λ_f be its Jordan partition over the primary module, so that the corresponding k[t]-module is a direct sum of blocks k[t]/(f^l) for lengths l in λ_f. Write λ'_i for the conjugate partition (number of blocks of length at least i). For each f put Q=q^d_f. For a candidate submodule type μ with μ'_i≤λ'_i, its exact multiplicity in that primary summand is

    N_λ(μ;Q)
     = ∏_(i≥1) Q^[ μ'_(i+1)(λ'_i−μ'_i) ]
                    [λ'_i−μ'_(i+1) choose μ'_i−μ'_(i+1)]_Q.

Brackets are Gaussian binomial coefficients. The polynomial for the number of descended optimal repairs by ambient rank is

    ∏_f Σ_(μ⊆λ_f) N_(λ_f)(μ;q^d_f) z^[2 d_f |μ|].

The factor of two is from D⊕D. For blocks all of size one, this reduces to the prior semisimple formula. The count distinguishes a Jordan block from several scalar copies with the same characteristic polynomial.

## Proof by counting injective maps

Write M_λ for one primary module and e_i=μ'_i−μ'_(i+1). An injective map M_μ→M_λ is determined by the images of the e_i ordered generators of exact block length i. A map injects exactly when its restriction to the f-socle injects: any nonzero kernel in this primary finite-length module contains a nonzero element killed by f.

For a length-i generator, its socle vector is the image under f^(i−1) of that generator image. It lies in V_i=f^(i−1)M_λ∩M_λ[f], a vector space of dimension λ'_i over F_Q. Choose all these vectors in decreasing i. The previously chosen μ'_(i+1) vectors already lie in V_i, and the number of ordered linearly independent extensions is

    ∏_(j=μ'_(i+1))^(μ'_i−1) (Q^λ'_i−Q^j).

Each chosen length-i socle vector has exactly Q^(Σ_(h<i) λ'_h) lifts in M_λ[f^i], by the kernel of f^(i−1). Multiply these factors and divide by the automorphism count of M_μ (the same calculation with λ=μ). The socle quotient simplifies to the stated Gaussian binomial; reindexing the lift quotient gives the displayed exponent μ'_(i+1)(λ'_i−μ'_i). Distinct primary parts split by the polynomial idempotents, so multiplication gives the global formula.

## Realizing the marked operator in actual Frobenius charts

Take any k-linear A₀ for which c is invertible, where c=A₀²/η²−I/4 in odd characteristic or c=A₀²+A₀+(η²+η)I in characteristic two, with η chosen as in the [base-field reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97ce6dc8629feed792268596be40fc4b4806591b/notes/quartic-frobenius-cross-ratio-descends-to-one-base-field-operator.md). Extend scalars to K, define T=I/2+η^(-1)A₀ in odd characteristic or T=A₀+ηI in characteristic two. Then T(T−I)=c and σ acts on T by T↦I−T. Choose β∈K[A₀]^× with norm c^(-1) by the finite-algebra norm argument. The map b=βσ has bTb^(-1)=I−T and b⁴=c^(-1), so the four-chart Frobenius in the [cross-ratio carrier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95a2822d77f64f79ba84b654bcb7ce940e8a2f0a/notes/quartic-complementary-frobenius-median-cross-ratio.md) has fourth power one. Its charts are pairwise complementary since both T and T−I are invertible. The reverse normalization with β^(-1) recovers A₀ exactly.

For example over F₅ take three nilpotent operators of Jordan types (1,1,1), (2,1), and (3). All pass the complement test, and all have the same characteristic polynomial t³ and the same complete subset rank deck of their four marked charts. Nevertheless their descended optimal repair polynomials are respectively

    1+31 z²+31 z⁴+z⁶,
    1+ 6 z²+ 6 z⁴+z⁶,
    1+   z²+   z⁴+z⁶.

The last two line counts are the numbers of lines in the kernel, and the plane counts agree by duality, which checks the small example directly. Even adding the characteristic polynomial to every subset rank does not recover the repair multiplicities. The full primary block sizes, or the named operator that computes them, are sufficient for this particular finite same-prime carrier. No claim is made about noncomplementary chart arrangements or cross-prime gluing.
