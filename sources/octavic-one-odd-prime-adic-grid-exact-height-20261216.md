# The octavic adelic interval already occurs with one odd denominator prime

This strengthens the [fixed-field and fixed-dyadic-class interval](https://github.com/eliottcassidy2000/math/blob/ebcf9c154437a1c1f8dd2f41270ede083c213844/research/octavic-adelic-image-fixed-field-dyadic-classes.md). Fix a number field K, the entire admissible dyadic valuation vector, and **any one odd rational prime ℓ**. One can keep all of the following at the same time:

- arbitrary prescribed nonempty open boxes at the real and complex places;
- the prescribed dyadic valuations, even exact prescribed dyadic residues at any finite depth;
- integrality outside 2 and ℓ, and, at every prime above ℓ, valuation exactly minus n times the valuation of ℓ;
- normalized height h(β)=n log ℓ+O(1).

For any fixed archimedean box, the number of distinct β constructed at level n is bounded above and below by positive constants times ℓ^(nd). A particular target vector also admits approximation to distance O(ℓ^(-n)) at every archimedean place. Thus the entire closed offset interval survives on a single denominator-prime tower, not just along an unspecified sequence of denominators. This concerns the open reciprocal chart, not the generic common-exponent or auxiliary-polynomial constraint.

## One lattice coset

Write O for the integers of K. Choose β₀ integral outside 2 with precisely the requested dyadic behavior, by multiplying by a sufficiently large power of 2 to make the target dyadic residues integral and applying CRT to the dyadic prime powers in O. Fix a dyadic ideal I with v(I) strictly deeper than the desired data. Choose γ in the fixed affine coset

    γ ∈ I,     γ ≡ 1 mod ℓO.

This coset exists by CRT and is a translate of the full-rank ideal lattice ℓI. Put β=β₀+γ/ℓⁿ. The dyadic change is invisible to the prescribed data because ℓ is a dyadic unit. At every prime above ℓ, γ is a unit, and β₀ is integral, so the sum has valuation exactly −n v(ℓ), by the strict ultrametric inequality. Ramification over ℓ does not change that proof. At every remaining odd prime both summands are integral.

The archimedean box condition on β is the condition that the Minkowski vector of γ lie in the ℓⁿ dilation of the translated box. A fundamental parallelepiped of the fixed coset has bounded diameter. It gives the simultaneous point approximation, and tiling boxes gives both bounds for the count; use any bounded open box with nonempty interior for the lower bound and a bounded enclosing box for the upper bound. More precisely, for Jordan-measurable bounded boxes the count is asymptotic to volume(box) ℓ^(nd) divided by the covolume of ℓI. Remove β=0 if needed, though the pole already prevents it for n≥1.

The exact finite-place height contribution from the primes above ℓ is n log ℓ since their weights sum to one. The dyadic contribution is fixed, the other finite places contribute zero, and the bounded archimedean box contributes O(1). This gives the claimed height. At infinity the local offset is a continuous function on a connected target space, so the point approximation applies to all values of the [original interval](https://github.com/eliottcassidy2000/math/blob/ebcf9c154437a1c1f8dd2f41270ede083c213844/research/octavic-adelic-image-fixed-field-dyadic-classes.md), including its endpoints as limits. The lower and mixed-signature upper nonattainment statements are unchanged.

The denominator prime is a *named forced pole*, while the dyadic valuation vector is a separate fixed register. This is an explicit arithmetic example of changing the global height while holding the local comparison cost fixed, rather than assuming the two observables are interchangeable.
