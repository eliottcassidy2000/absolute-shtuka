# An exact wild factor for mixed Frobenius clocks

[Gauss's wild packing theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f04a49b2a808bc7c2ae62b9f722ff8a6b5652e01/research/gauss-project11-witt-wild-intermediate-norm-packing.md) extends to an exact reduction for **every** Frobenius clock at depth one, even with unequal lane weights and a partial target read. The wild part multiplies the optimal degree; only the tame problem on an intermediate field remains.

Let σ act on F_Q with order n=s t where s is a power of p and p does not divide t. Assume σ fixes the actual target F_(p^f) pointwise. Let R=Q^(1/s), so F_R is the fixed field of the wild subgroup ⟨σ^t⟩, and let τ be the restriction of σ to F_R, of order t. Choose positive integer weights on the coordinates, and read the full target register, i.e. all fiber indicators. Let D_Q and D_R be the least maximal weighted degree of the reduced pullbacks, over all invariant set retractions for the respective clocks. Then

    D_Q = ((Q−1)/(R−1)) D_R.

In strict-cutoff notation, N_Q−1 = ((Q−1)/(R−1))(N_R−1). The degree formula uses no additivity assumption.

## Restrict to the wild fixed field

Put L=(Q−1)/(R−1). For a σ-invariant retraction on F_Q^m, the reduced pullback of each target function is invariant under the wild subgroup. That subgroup permutes the monomials, preserving zeros and permuting positive exponents modulo Q−1; coefficients are constant on its orbits. On F_R^m all terms of an orbit have the same restriction. A nontrivial orbit has p-power size greater than one and its sum vanishes there. The fixed monomials have each exponent a multiple of L. Therefore after restriction, each pullback has weighted degree at most floor(D_Q/L) in z_i=x_i^L. On F_R, x↦x^L=x^s is a Frobenius automorphism, fixes the target only up to its own Frobenius in general, and commutes with τ.

Precompose the restricted retraction with the inverse of x↦x^s and postcompose with the target Frobenius x↦x^s. This gives a τ-invariant retraction in the z coordinates and permutes the target indicators, proving the lower bound.

## Lift a tame retraction by norm

For a tame retraction ρ, use x↦Frob_s^(-1)(ρ(x^L)) coordinatewise in the norm input. It is σ-invariant since the norm intertwines σ and τ, and is a retraction since the norm acts as Frob_s on the target. Substitution multiplies weighted degree by L with no reduction, and inverse target Frobenius merely permutes indicators.

## Partial reads

In a partial register where s does not act trivially on the target, the downstairs problem uses the explicitly twisted test functions h∘Frob_s^(-1), one for each original h. The restriction construction is then z↦Frob_s(ρ_Q(Frob_s^(-1)(z))) on F_R, whose twisted pullbacks are precisely those restricted above. The lift is x↦Frob_s^(-1)(ρ(x^L)), whose tested pullbacks have exactly L times the downstairs degrees; all substituted exponents fit inside the reduced F_Q box. In particular **all** partial registers without a twist are covered when the target is the prime field.

This is a finite point model. In mixed order it separates the degree cost of the wild obstruction from the genuinely remaining tame multi-lane optimization; it says nothing about integral shtuka descent.
