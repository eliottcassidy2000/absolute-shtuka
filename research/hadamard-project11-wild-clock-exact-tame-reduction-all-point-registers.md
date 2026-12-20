# Delete the wild clock exactly before optimizing a full Witt point register

The [one-lane nonlinear cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cd28efb2dd0c073dd4b8498b76c622d945b53b58/research/hadamard-project11-wild-frobenius-nonlinear-binary-point-retraction.md) comes from a reduction that works for **any number of lanes, any common Witt depth, and arbitrary positive coordinate weights**. At the finite point level take the full target function register, with a clock-fixed target field F_(p^f). Let σ=Frob^e act coordinatewise over K=F_(p^g), and let s=p^a be the p-part of its order. Write K₀=F_(p^(g/s)), and N=(p^g−1)/(p^(g/s)−1).

Let D(K,σ) be the optimal maximum weighted degree of pullbacks of all target functions over all invariant, possibly nonlinear point retractions. Then

    D(K,σ) = N · D(K₀,σ|K₀).

Strict cutoffs are therefore related by cutoff_K−1 = N·(cutoff_K₀−1). The reduced clock on K₀ is tame. This is an exact reduction of the wild optimization, not a claim that additive packing is sharp for the remaining tame clock.

## Lower bound by coefficient-orbit deletion

Write any target fiber indicator in its unique reduced polynomial on the source grid. The σ action simultaneously multiplies every positive coordinate exponent by p^e modulo p^g−1, keeping the positive representative and preserving zero. Invariance makes coefficients constant on each orbit. Delete every orbit whose length is divisible by p. It vanishes on K₀-grid points: an evaluated monomial there has period dividing the tame order on K₀, so inside the longer wild exponent orbit every evaluation is repeated a multiple of p times. This argument applies to weighted degrees, because deletion never introduces a term.

Every surviving index vector has all positive coordinates divisible by N: its entire orbit is fixed by the tame-order power, so the one-coordinate gcd calculation applies in every coordinate. Thus the remaining indicator polynomial is D_a(X₁^N,…,X_n^N), one for each target point a. On K₀, coordinatewise norm is σ₀:x↦x^s, an automorphism. Consequently D_a on the smaller grid equals the corresponding indicator of the original point retraction restricted to K₀, with an input Frobenius relabeling. Relabel outputs by σ₀ to make this retraction the identity on the target. That permutes the full target indicators (and does not change the maximum degree), and commutes with the tame clock. Dividing all surviving exponents by N proves the lower bound.

## Upper bound by coordinatewise norm

Take an optimal tame invariant point retraction, precompose with coordinatewise norm, and relabel the target by x↦x^(1/s), i.e. inverse Frobenius on the finite field in each digit. This composite is the identity on the target and remains invariant. Substitution multiplies every weighted degree by N before reduction, which never increases it. Since the full target register is invariant under relabeling, this proves the matching upper bound.

No addition or multiplication in Witt coordinates is asserted to be preserved by the norm step. For example when K₀ equals the target, the reduction gives the highest possible weighted degree in the original grid, matching the [p-power orbit obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4668f32e265d166ce763de1767fc12074c61f634/research/nemenyi-project11-witt-packed-two-weight-phase-transition.md). If the tame part of σ is trivial on K₀, known unclocked optima on K₀ can be inserted directly where proved for nonlinear retractions. The formula does not by itself solve nontrivial tame packing, partial read sets not preserved by Frobenius, or integral descent.
