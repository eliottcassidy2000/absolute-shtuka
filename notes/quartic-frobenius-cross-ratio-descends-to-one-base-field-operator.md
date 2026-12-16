# Normalize the quartic Frobenius cross-ratio to one base-field operator

The [quartic complementary-chart classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95a2822d77f64f79ba84b654bcb7ce940e8a2f0a/notes/quartic-complementary-frobenius-median-cross-ratio.md) describes descended optimal repairs as D⊕D with D invariant under both the cross-ratio T and a semilinear map b. In this four-complementary-chart case the two conditions are equivalent, after an explicit norm twist, to **one ordinary invariant-subspace condition over the smaller field**. This gives a repair-count polynomial in the semisimple case and distinguishes the existing six-versus-zero examples with an irreducible factor.

## Split the sign before trying to descend

Let K/k be a quartic extension of finite fields, q=|k|, and σ:x→x^q. Use the normalized relations on E from the previous note:
     
    bTb^(-1)=I−T,    b^4=[T(T−I)]^(-1).

Write c=T(T−I). Define a linear operator A on E as follows:
- In odd characteristic pick nonzero η in the quadratic subfield with η^q=−η and set A=η(T−I/2).
- In characteristic two pick η in the quadratic subfield with η^q=η+1 and set A=T+ηI.

Both choices exist by the quadratic trace map. Semilinearity now gives bAb^(-1)=A. Also c is an invertible polynomial in A with coefficients in k: in odd characteristic it is A²/η²−I/4, and in characteristic two it is A²+A+(η²+η)I. Thus the involution on T has not disappeared; it has changed the scalar coordinates in which A is rational.

## Exact norm twist, including nonsemisimple operators

The minimal polynomial of A over K has coefficients in k, since applying σ by conjugation with b preserves it and it is unique and monic. Let R=k[A] and S=K[A]=K⊗_k R. On S, conjugation by b acts via σ on the scalar factor and fixes R. The norm
     
    N:S^×→R^×,    α ↦ α σ(α) σ²(α) σ³(α)

is surjective even when R is nonreduced. Here is the finite-algebra proof. Reduce R modulo its nilpotent radical J. Each finite residue field factor becomes a product of finite fields after extension to K. The four conjugations permute the factors transitively within each such product, and on a single component the stabilizer is its cyclic finite-field Galois group over that residue field. A unit placed in one component and 1 in the others contributes its usual field norm, hence every residue unit lifts. For each i≥1, modulo J^(i+1) the norm on 1+J^i S is 1 plus the scalar trace on J^i S/J^(i+1) S. This trace is surjective onto J^i/J^(i+1), because it is the tensor of the surjective finite-field trace K→k with that k-vector space. Correct successively until the radical vanishes. No division by four is used.

Choose α with N(α)=c and set h=αb. Then h is σ-semilinear, commutes with A and satisfies h^4=N(α)b^4=I. Thus E descends to the k-space E₀=E^h, and A descends to A₀ on E₀. A K-subspace D is T-invariant iff it is A-invariant. On such a D, multiplication by α or α^(-1) preserves D (they are polynomials in A with coefficients in K). Thus b(D)=D iff h(D)=D. By ordinary finite-field Galois descent, the allowed D are exactly
     
    D = K⊗_k D₀,   with A₀(D₀)⊆D₀.

The descended median D⊕D has rank 2 dim_k D₀. Different norm-twist choices produce k-operators with the same similarity class: their scalar extensions are the same operator A, and invariant factors of a matrix over k are preserved by scalar extension to K. The same-prime count therefore does not depend on an arbitrary choice of α. It still depends on the marked operator, not only the subset rank deck.

## Explicit counts when the descended operator is semisimple

Write the characteristic polynomial of A₀ as ∏_f f^{m_f} with distinct monic irreducible f of degrees d_f. If A₀ is semisimple, its f-primary summand is an m_f-dimensional space over F_(q^d_f); invariant subspaces split over these summands by the polynomial idempotents. Consequently the rank-generating polynomial for descended optimal repairs is

    ∏_f Σ_(j=0)^(m_f) [m_f choose j]_(q^d_f) z^(2 d_f j),

where brackets denote Gaussian binomial coefficients. When A₀ is not semisimple, the exact reduction still holds; one must count invariant submodules of its primary modules rather than substitute this semisimple polynomial.

In the previous F₅ examples, T=3I gives A₀=0 on dimension two and hence 1+6z²+z⁴. For T=diag(2,4), A has eigenvalues η and −η, conjugate outside F₅, so A₀ is one irreducible quadratic block and the polynomial is 1+z⁴. The two full subset rank decks still agree.

This is a finite same-prime reduction for complementary quartic charts. It neither produces the missing operator from an unmarked rank report nor supplies a cross-prime gluing or an absolute shtuka construction.
