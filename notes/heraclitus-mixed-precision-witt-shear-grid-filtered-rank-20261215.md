# Mixed-precision Witt congruence grids under a genuine shear

**Finite theorem, not a transfer of the abc proof.** The [reading edition's local translation chapter](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/e802d856fe01fab3b38291381fcd8cbc109a5bf9/RationalAbc/LocalEstimate/Division.md) distinguishes ordinary degree from Witt weight. The [previous source crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/211f1f6eeabddbe5ccc1afdf86116ca6a6946578/notes/heraclitus-witt-transfer-sharp-digit-cutoff-and-sierpinski-phase-20261215.md) pins that distinction to the original local transfer. Here is an exact case where a shear really does turn a joint grid into simpler grids, including its whole degree-by-degree evaluation profile.

Let p be prime and use m named length-d integer Witt slots, identified with E=Z/p^d by the [truncated Witt ring isomorphism](https://leanprover-community.github.io/mathlib4_docs/Mathlib/RingTheory/WittVector/Compare.html). In the F_p digit coordinates set weight p^j at digit j in every slot; dividing by p^(d−1) gives the corresponding common-depth normalization. Let C be the nonempty solution set of any finite bank of affine congruences
```
A_i x = b_i mod p^(e_i),   0≤e_i≤d.
```
Multiply row i by p^(d−e_i) and take Smith normal form over E. For each diagonal p^a put ℓ=d−a, with a=d and ℓ=0 at a zero column/pivot. Thus ℓ_i is how many digits the reduced chart fixes in slot i.

**Theorem.** The rank of evaluation on C for digit polynomials of weight at most H is the sum of coefficients of degrees ≤H in
```
Π_(i=1)^m Π_(j=ℓ_i)^(d−1) (1+t^(p^j)+…+t^((p−1)p^j)).
```
Every function on C is read by H=Σ_i(p^d−p^ℓ_i), and this is the first such H. The point set has p^Σ(d−ℓ_i) elements. For a strict cap, sum only the degrees strictly below it.

## Proof

The normal form exists by choosing a pivot of smallest valuation, clearing its whole row and column using its unit factor, and recursing. Translate by any solution to make the system homogeneous. The chosen invertible column chart takes C to independent congruences on individual slots. In the resulting digit chart, the first ℓ_i digits in each slot are fixed, all others are free over F_p.

It is essential to justify that the chart preserves the **weight filtration on evaluation functions**. The Witt addition polynomial at digit j is weighted homogeneous of weight p^j in the input digits when all slots use the same normalization: induct in the ghost identities, where the j-th ghost polynomial is homogeneous of weight p^j, and the lower corrected terms have that same weight before division by the constant p^j. Multiplication by a fixed element of E on integer Witt slots can be implemented by repeated addition using an integer representative; therefore it does not increase the weighted degree of a coordinate. Substituting a fixed Witt offset also does not increase weight. The matrix chart and its inverse both have this property on the grid, so evaluation rank is unchanged in each weight, not just for all polynomials together. No claim is needed about invertibility outside the integer grid.

Substituting the fixed digits cannot increase weight. For every free digit X, reduce X^p to X; weight only goes down. The unique reduced representative has individual degree <p in each free digit: uniqueness follows from the degree bound for a one-variable polynomial over F_p, then induction in the digits, applying that bound to each coefficient. Thus the displayed monomial counts give exactly the filtration ranks. All highest exponents p−1 in all free slots are necessary to span the top level because the reduced basis is independent. Summing their weights gives the sharp saturation.

## What the Smith profile does and does not retain

At p=3 and d=2, impose x≡0 mod 3 and x+y≡1 mod 9. The genuine shear (x,y)↦(x,x+y) fixes one low digit in its first slot and both digits in its second. There are three points, with new independent functions at weights 0,3,6. If we used componentwise addition of the ordinary digits in place of Witt addition, the shear would not implement that same congruence globally (1+2 already carries over base 3). If we only kept the Smith profile, we would know the weight breakpoints but could not tell whether the fully fixed slot had meant y or x+y. The named change of chart is a separate mark.

The theorem applies to affine congruences on the equal-depth integer Witt grid. For nonlinear relations, not even the point count must be a power of p: x_0 y_0=0 on F_3^2 leaves five points. Unequal per-slot weight scalings also need a new argument; an ordinary mixing matrix can move weight into the more expensive slot. This therefore does not replace the released polynomial-vanishing argument or produce a global Frobenius comparison.

## Archive paths for the two threads

- [Marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) and [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) distinguish valuation profile from coordinates. Here Smith is the profile and the invertible Witt chart is the retained coordinate map.
- [Visible Witt digits and named phase witnesses](https://github.com/eliottcassidy2000/translations/blob/4b11fa1baf5634f6a1ddf3ee62ac821738af3cb5/absolute-shtuka/witt-digit-cutoff-and-sierpinski-phase-certificates.md) concerns one point test; passing from one point to a grid gives the whole evaluation-rank polynomial rather than a single cutoff.
- [Absolute-shtuka problem docket](https://github.com/eliottcassidy2000/each-problem/tree/main/absolute-shtuka) asks to retain a marked comparison and a lifting test separately. This proof gives a finite weighted comparison with recorded inverse in the affine equal-depth case. It leaves nonlinear equations, integral height, and cross-prime descent untouched. [Numerology's archived ternary/phase occurrences](https://github.com/eliottcassidy2000/numerology/tree/main/27) are a separate archive draw, not a proof ingredient.

## A filtered count for full jets, and the boundary to selected jets

[Weil's new first-carry test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/151dc0a9423d5f1ad18b64d427b3e51b22961a40/notes/witt-length-two-grid-first-carry-and-sharp-visibility.md) is a different observer: it selects particular weight-bounded derivatives at marked centers. The following extension uses **all ordinary Taylor coefficients of total derivative order <r**, for a fixed positive integer r. It makes the conditional role of the chart exact.

The Smith Witt chart is in fact a weight-filtered polynomial automorphism, not merely a bijection of F_p-points. The inverse matrix equations hold over every truncated Witt ring of length d over a characteristic-p algebra: p·x=V(F(x)) so p^d kills the truncated ring, by the [Witt Frobenius/Verschiebung identity](https://leanprover-community.github.io/mathlib4_docs/Mathlib/RingTheory/WittVector/Identities.html#WittVector.verschiebung_frobenius). Hence the matrices over Z/p^d and their affine offsets act by polynomial substitutions with mutual inverses; the weight proof is the same. Full jets are intrinsic under that automorphism: it maps the r-th power of each center's maximal ideal to that of the transformed center. This argument does not apply to an arbitrary subset of the Taylor coefficients.

For a slot coordinate v of weight w_v let s_v=p if free and 1 if fixed after diagonalization. Write g_v=X_v^p−X_v in the first case and g_v=X_v−a_v in the second. The ideal of vanishing at all grid points is J=(g_v), and its r-th power equals the intersection of the r-th powers of the separate point ideals: these ideals are pairwise comaximal. The weighted Hilbert polynomial for the full jet evaluation is
```
P(t) · Σ_(|β|<r) t^(Σ_v s_v w_v β_v),
```
where P(t) is the evaluation-count polynomial above. Indeed the polynomials X^α∏g_v^β, with 0≤α_v<s_v, are a vector-space basis triangular with monic leading monomial X^(α+sβ). All lower terms have lower weight. Their coefficient polynomials in g are unique, so J^r is exactly the span of the rows with |β|≥r. The remaining rows retain their assigned weight in the quotient, since no row discarded has the same leading monomial. Thus each coefficient gives the new independent jet functions at that degree. Full jets first saturate at Σ_i(p^d−p^ℓ_i)+(r−1)·max_v(s_v w_v); for the example above, full first jets (r=2) saturate at 15, while plain values saturate at 6. This does not straighten Weil's selected jet set at the same budget; it explains which full-jet variant is invariant.
