# Exact nonlinear packing under a wild intermediate Frobenius clock

[Neményi's orbit count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4668f32e265d166ce763de1767fc12074c61f634/research/nemenyi-project11-witt-packed-two-weight-phase-transition.md) gives maximum cutoff when the fixed field is the full target and the relative order is a p-power. If the fixed field is *larger* than the prime-field target, some packing survives even though [no additive retraction exists](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a61443e8b960771483d288947aa4d1c53fad8ff8/research/gauss-project11-witt-packed-clock-exact-additive-cost.md).

Let σ=Frob^e on F_Q, Q=p^g, with fixed field F_K, K=p^d, d=gcd(e,g). Assume its order n=g/d is a power of p. At depth one with m unit lanes and full F_p target register, the exact strict cutoff for an arbitrary invariant set retraction F_Q^m→F_p^m is

    1 + [(Q−1)/(K−1)] · [ a(K−1)+K−K/p^b ],
    m = ad+b, 0≤b<d.

## Lower bound: only fixed monomials survive restriction

Write L=(Q−1)/(K−1). For each target point take the zero-one fiber indicator and express it in the unique reduced monomial basis with individual exponents 0,…,Q−1. Invariance under σ permutes the monomials by multiplying each positive exponent by p^e and choosing its positive representative modulo Q−1, fixing zero. Coefficients are constant on each orbit. On F_K^m, all monomials in an orbit restrict to the same function, since p^e≡1 mod K−1 and zeros are preserved. Every nontrivial orbit has size divisible by p and vanishes on restriction. The fixed monomials are precisely exponents L j in each coordinate, with 0≤j≤K−1, since gcd(p^e−1,Q−1)=K−1.

Consequently, if the indicator has degree at most D, its restriction to F_K^m is a polynomial of degree at most floor(D/L) in the variables z_i=x_i^L. On F_K, x^L=x^n because L≡n mod K−1, and n is a p-power. This coordinate Frobenius is bijective and fixes F_p, so the resulting indicator family is a valid point retraction of the fixed field in the z coordinates. [Shannon's exact depth-one packing bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6f53c069b3618044dbf0411e760f0acac08c68d/research/shannon-project11-witt-packed-depth-one-point-cutoff.md) yields the lower bound above.

## Upper bound: pack after the relative norm

The coordinatewise map x↦x^L is the relative norm, extended by zero. It is σ-invariant, and on the actual target F_p it is the identity because x^n=x. Follow it by Shannon's optimal point retraction F_K^m→F_p^m. Substituting x_i^L multiplies the degree by precisely L, and the largest output exponent still fits the reduced F_Q basis. This attains the bound.

For F₁₆ with σ=Frob², K=4 and L=5. Two binary lanes need strict cutoff 16, compared with 31 for full relative clock down to F₂ (and no additive equivariant retraction in either wild case). At K=p the formula becomes the full indicator cutoff 1+m(Q−1), as in the orbit-count argument. This is a depth-one point statement; the additive trace and nonlinear norm solve different symmetry regimes.
