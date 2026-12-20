# Intermediate Frobenius restores part of the packing budget

[Shannon's marked packing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6f53c069b3618044dbf0411e760f0acac08c68d/research/shannon-project11-witt-packed-depth-one-point-cutoff.md) gives the optimal depth-one source cutoff without a symmetry constraint. In the prime-field target case there is an exact cost for **additive** retractions commuting with an intermediate Frobenius step.

Write Q=p^g, use m unit-weight depth-one lanes, and take target F_p^m with the full polynomial register. Let σ be the e-th power of p-Frobenius on F_Q, d=gcd(e,g), and n=g/d. If p divides n, no equivariant additive retraction exists. Otherwise, with m=ad+b and 0≤b<d, the sharp strict source cutoff is

    1 + p^(g−d) [ a(p^d−1) + p^d − p^(d−b) ].

Thus one can pack d lanes per block, not g. For full Frobenius d=1 the cost is exactly the coordinatewise trace cost 1+m(p−1)p^(g−1). For no symmetry d=g the formula recovers Shannon's cost. For p=2,g=6 and σ=Frob², the relative order is 3 and two target lanes have cutoff 49 instead of 65 for the coordinatewise trace. On this same F₆₄ source the unconstrained cutoff for two target lanes is also 49; the discrepancy appears once the target consumes more than the d=2 fixed-field slots, e.g. three lanes cost 81 rather than 57.

## Factorization through the fixed field

Because the target action is trivial, an additive σ-invariant map is an F_p-linear map killing (σ−1) in every coordinate. Let K=F_{p^d}. The trace F_Q→K has kernel exactly the image of σ−1: inclusion telescopes, and equality follows because both K-subspaces have dimension n−1 (the separable field trace is surjective). When p|n this image contains the embedded F_p, so a retraction is impossible. In the tame case the normalized trace T=n^(-1)Tr fixes K. Every equivariant additive retraction therefore factors uniquely through T coordinatewise, followed by an additive retraction K^m→F_p^m.

## Exact cost multiplication

Let a polynomial function on K^m be represented by its unique reduced polynomial with each exponent <p^d. Composition with T coordinatewise multiplies the total degree by exactly p^(g−d) for nonconstant polynomials. The trace polynomial has that degree and nonzero leading coefficient. Each reduced monomial x^u has a unique resulting leading exponent vector p^(g−d)u, of the multiplied degree. No reduction is needed on F_Q: every individual resulting degree is <Q. Among the highest-degree input monomials these vectors are all distinct, so no leading cancellation can occur.

Apply Shannon's lower bound to the fixed-field retraction, which is valid even for arbitrary set maps there. For attainment use Shannon's additive packing in K, then pull back via normalized trace. This proves the exact formula. It does not decide the optimal cutoff for nonlinear equivariant retractions, or for a non-prime target.

This joins the relative-order existence test with marked packing; the intermediate fixed field controls how much packing survives, and normalized trace supplies the exact degree penalty.
