# Named subgroup and quotient lifts need a joint extension mark

The [named height and coset-order tests](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d87bbd50180ad0019853ec7415ec4e450fa38695/research/riemann-witt-named-height-marks-classify-ambient-orbit.md), based on [Hill's extension theorem](https://publi.math.unideb.hu/paper/127/download/10_5486_PMD_1993_1286.pdf), solve the two separate ambient extension problems. They do not guarantee that a prescribed subgroup isomorphism and a prescribed quotient isomorphism lift **together**. Here is a complete finite compatibility test and the exact size of a compatible fiber.

Let H_i be subgroups of finite abelian p-groups G_i with quotients Q_i. Suppose α:H₁→H₂ and β:Q₁→Q₂ are specified isomorphisms. For q∈Q_i[p^e], choose any lift g∈G_i and define
```
δ_(i,e)(q) = p^e g mod p^e H_i   in H_i/p^e H_i.
```
This is an additive named read independent of the lift. Fix a cyclic decomposition of Q₁ and one generator q_j of order p^e_j per summand. There is an ambient isomorphism inducing both α and β iff
```
ᾱ(δ_(1,e_j)(q_j)) = δ_(2,e_j)(β(q_j))  for every j,
```
where ᾱ is induced on the corresponding subgroup quotient. When compatible, the number of ambient lifts respecting both named maps is
```
|Hom(Q₁,H₂)| = ∏_j |H₂[p^e_j]|.
```
Thus this joint count differs from a count of lifts fixing only the subgroup.

## Proof and smallest cyclic example

Necessity follows by applying a prospective lift to p^e_j times any representative. For sufficiency, choose representatives g_j∈G₁ and g'_j∈G₂. The marked equality lets us adjust g'_j by h_j∈H₂ so that p^e_j g'_j=α(p^e_j g_j) exactly. Present G₁ by H₁ and the commuting lifts g_j, with the relations p^e_j g_j equal to those specified elements of H₁. These relations are complete: any combination reduces uniquely to an element of H₁ plus coefficients in the cyclic representative ranges of Q₁. Sending H₁ by α and g_j to the adjusted g'_j gives a homomorphism inducing both maps. It is an isomorphism by exactness. For two such lifts their difference takes values in H₂ and vanishes on H₁; it descends to Hom(Q₁,H₂). Conversely adding any such homomorphism to one lift keeps both end maps, and exactness again gives an isomorphism. Equivalently each adjusted representative has |H₂[p^e_j]| independent choices.

Already G=C_(p²), H=pG, Q=G/H and p>2 give incompatible pairs: take α the identity and β a nonidentity scalar. Every nonzero element of H has height one and every nonzero coset of Q has minimum representative order p², so both marginal conditions pass and each map lifts separately. But δ_1 is the canonical isomorphism Q→H; the two scalar marks must agree. When they do, exactly p ambient units lift them. A check over p=2,3,5,7 gave respectively 1,2,4,6 compatible ordered scalar pairs and 2,6,20,42 total lifts. At p=2 one gets incompatible marks by taking G=(C₄)², H=2G and choosing identity on H but the basis swap on Q.

## What this adds to a local translation model

On each marked relative quotient H_i/p^e H_i, the group element δ is the residue of the e-th power of a named coset representative. One may equivalently evaluate the named translation by δ on the unit of the ordinary group ring of that quotient and compare the resulting basis elements through ᾱ. By contrast a test of minimum coset order is only δ=0 at the designated exponent, and named subgroup height marks do not specify which nonzero δ is attached to which coset. This is an elementary finite abelian extension calculation. It does not identify a released Lean definition, imply cross-prime compatibility, or construct a global shtuka.
