# Field counts resolved by the marked tame Frobenius coset

The [Eisenstein coefficient law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/329c8cedc347a2b71ebd43c9f879c06463b49bd6/research/wild-prime-degree-frobenius-coset-coefficient-law.md) can be turned into exact counts of F-isomorphism classes, not merely probabilities on polynomial presentations. Keep the base F, residue size q and odd residual characteristic p fixed. Let e₀=v_F(p) (∞ in equal characteristic).

For a nonterminal different exponent d=pv+j−1, 1≤v≤e₀ and 1≤j<p, write g=gcd(p−1,d), m=(p−1)/g. Each of the g marked Frobenius cosets ξ in F_p^×/μ_m has the same automorphism-weighted class count:
```
sum_{K having (d,ξ)} 1/|Aut_F K| = (q−1) q^(v−1)/g.
```
An ordinary, unweighted count is the right side, **except** that for m=1 and ξ=1 it is p times the right side. For an unramified degree f dividing g, aggregate the base expression over φ(f) cosets; apply the same exceptional multiplier only in the cyclic case.

At the mixed-characteristic terminal different exponent d=p e₀+p−1, the unique deterministic coset from the coefficient law has weighted class count q^e₀. Again the unweighted count is p q^e₀ if the closure is already cyclic of degree p, and q^e₀ otherwise. All other terminal cosets have count zero. This is a refinement of the classical mass calculation, not a global distribution statement.

## Jacobian converts a coefficient measure to a field mass

Normalize O_F^p to have volume one. The subset of Eisenstein coefficients has volume q^(−p)(1−1/q). For one field K, identify O_K with O_F^p in an integral basis, and send each uniformizer to the coefficient tuple of its characteristic polynomial. Every uniformizer generates K and its power basis is integral (total ramification); the map has precisely |Aut_F K| preimages in the uniformizers for each polynomial it produces.

The Jacobian from an integral basis to the ordered embeddings is the embedding determinant of absolute value q^(−d/2). From the ordered roots to elementary symmetric functions it is the Vandermonde determinant, also of absolute value q^(−d/2), since a uniformizer has the field discriminant. The determinant from the field coordinates to polynomial coordinates is therefore q^(−d) in absolute value, constant on the uniformizers. The uniformizer set has volume q^(−1)(1−1/q). Dividing by the covering multiplicity, and conditioning on Eisenstein, gives probability q^(p−1−d)/|Aut_F K| for that field. This is the standard Jacobian behind [Serre’s mass formula](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/where-are-the-zeroes-of-a-random-padic-polynomial/0244BCEFD452D02D70D4ED4CE66B46FB), applied after retaining the marked coset.

Now divide the cited coefficient probability of the specified (d,ξ) by q^(p−1−d). For the ordinary cells the surviving exponent is v and the factor (1−1/q) gives (q−1)q^(v−1). At the terminal cell it is q^e₀. The local degree-p closure theorem gives the affine group C_p⋊H, |H|=m·ord(ξ). For nontrivial H the point stabilizer is self-normalizing, because it fixes only its own point in the affine action. Hence Aut_F K is trivial; for H=1 the field is cyclic and has p automorphisms. This proves the conversion to unweighted counts. The field invariant, covering multiplicity and determinant must be kept together, as in [observation atlas A02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md).

## Checks

Over Q₇ at d=12 the six cosets have one weighted class each. The ordinary counts by unramified degree 1,2,3,6 are respectively 7,1,2,2, not 1,1,2,2. Over Q₅(√10) the terminal atom has nontrivial local complement by the coefficient theorem, so it gives 25 isomorphism classes rather than 125. The normalization distinguishes an actual random Eisenstein polynomial, the mass of field classes, and ordinary field counts.
