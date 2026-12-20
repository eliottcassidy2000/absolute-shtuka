# Wild clocks admit nonlinear point retractions, with a sharp binary cutoff

The [intermediate-clock obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/3b7360a6dd3d960a310599487ab7752c231f70c5/abstract-concepts/witt-point-retractions-intermediate-frobenius-steps.md) forbids *additive* point retractions in the wild case. At one depth-one lane with target F_p, there is nonetheless an invariant nonlinear retraction. Its least possible reduced polynomial degree for the coordinate function is exactly

    ((p^g−1)/(p^(g/s)−1)) p^(g/s−1),

where d=gcd(e,g), s is the p-part of g/d, and the required clock is σ=Frob^e on F_(p^g). For p=2 this is also the minimum degree for pulling back the **entire** point register, because all binary target functions are affine in its coordinate. The strict cutoff is one plus this degree. For p>2 no assertion is made here about the exact full-register optimum.

## Remove the wild exponent orbits, not the field points

Let F:F_(p^g)→F_p be an invariant retraction, represented by its unique polynomial of degree ≤p^g−1. On positive exponents σ permutes the reduced indices by multiplication by p^e modulo p^g−1 (use positive representative for zero). Invariance forces the coefficients to be constant on each such orbit. If its length is divisible by p, it contributes zero on F_p: all its exponents agree mod p−1, with all monomials also vanishing at zero. Delete those whole orbits. The resulting polynomial F₀ still restricts to the identity on F_p. It is still F_p-valued on the whole field, since F_p-valuedness acts by coefficient Frobenius and multiplication of indices by p, which preserve the lengths of the σ-orbits. Its degree does not increase.

Every remaining positive exponent j is fixed after g/(ds) steps. Consequently (p^g−1) divides (p^(eg/(ds))−1)j, equivalently j is divisible by N=(p^g−1)/(p^(g/s)−1), using gcd(g,eg/(ds))=g/s. Thus F₀(X)=D(X^N), where the norm X↦X^N maps onto the field K₀=F_(p^(g/s)). The function D is F_p-valued there. For x∈F_p the norm is x↦x^s=x, so D is nonconstant.

Any nonconstant F_p-valued function on F_(p^r) has reduced degree at least p^(r−1). Indeed its positive exponent support is invariant under multiplication by p on the positive modular indices, and rotating the base-p digits of any nonzero index places a nonzero digit at the highest position. Therefore deg F≥deg F₀=N deg D≥N p^(g/s−1).

## Attainment

On K₀ the induced clock has order g/(ds), prime to p, with fixed field F_(p^d). Choose c in that fixed field so Tr_(K₀/F_p)(c)=1; such a c exists because the trace on the fixed field is multiplied by the nonzero relative order. Then

    F(X)=Tr_(K₀/F_p)(c X^N)

is an invariant retraction and has exactly the lower-bound degree. This uses the norm, not an additive transport; it does not make the wild additive obstruction disappear or establish integral Witt descent.

In particular F₄→F₂ under its full Frobenius has s=2, g/s=1, so X↦X³ is optimal, at strict cutoff 4. For F₁₆→F₂ under its square Frobenius, s=2 and K₀=F₄; the exact degree is 10 and cutoff 11. In the tame case s=1 the formula reduces to the ordinary marked trace degree.
