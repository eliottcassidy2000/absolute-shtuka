# The high-degree marked curve failures are quadratic, not arbitrary

In the [marked curve model](project04-pluricanonical-pole-divisor-exact-model.md) the ratio test for a mark B at level m uses all sections of L=ω_X^m(−B). The [sharp uniform budget](fermat-project04-marked-curve-sharp-denominator-and-ratio-levels.md) is degree 2g+1. Below it, the missing fields have a short geometric dictionary. Work over an algebraically closed characteristic-zero field, on a smooth projective curve X of genus g≥3.

- **Degree 2g:** the only failures are hyperelliptic, with L=A^g for the double-cover pencil A.
- **Degree 2g−1:** the only failures are hyperelliptic, with L=K_X(P) for a point P. The extra point is a fixed base point, not a new ratio.
- **Degree 2g−2 on a nonhyperelliptic curve, g≥5:** failure occurs exactly when L is a noncanonical pullback of a degree-(g−1) line bundle from an elliptic curve via a degree-two map. Thus in this range a curve with no degree-two maps to rational or elliptic curves already has a full-field guarantee at 2g−2.

In every failure listed the missing field has index two.

## Proof

Remove the fixed divisor of the complete series. The resulting generated line bundle L' defines a map factoring through the normalization Y of its image. Put e=[k(X):k(Y)], and let M be the pullback of the image hyperplane line bundle to Y, of degree δ. Then L'=π* M, eδ=deg L'≤deg L, and h⁰(Y,M)≥h⁰(X,L) by descent of coordinate sections (indeed equality since pullback is injective). On any curve h⁰(M)≤δ+1, with equality for δ>0 only in genus zero. For the latter assertion, Riemann–Roch and [Clifford's inequality](https://www-users.cse.umn.edu/~reiner/REU/REU2019notes/2005_Book_TheGeometryOfSyzygies.pdf#page=188) give h⁰≤δ if the genus is positive and δ≥2; degree one cannot have two sections in positive genus, since their ratio would give a degree-one map to P¹.

When deg L is 2g or 2g−1, Riemann–Roch gives h⁰(X,L)=g+1 or g, respectively. If e≥2, the bounds force e=2 and δ=g or g−1 respectively, with h⁰(M)=δ+1 and Y rational. In degree 2g the fixed divisor has degree zero; in degree 2g−1 it is one point. Pulling back O(δ) from P¹ gives the stated pencils; for the odd degree use K_X=A^(g−1) on a hyperelliptic curve. Conversely A^g has exactly the g+1 sections pulled back from P¹ by Riemann–Roch, and K_X(P) has exactly the same sections as K_X after multiplication by the fixed point section.

Now let deg L=2g−2 on the nonhyperelliptic curve with g≥5. If L is canonical, h⁰=g and nonbirationality would force the same rational degree-two map. Otherwise h⁰=g−1. If e≥2, the inequalities g−2≤δ≤g−1 and g≥5 give e=2; the rational case is excluded. The remaining option is δ=g−1, with no fixed divisor and h⁰(M)≥g−1. Y cannot have genus ≥2: nonspecial M would have h⁰≤g−2 by Riemann–Roch, and special M would have h⁰≤(g+1)/2<g−1 by Clifford. Hence Y is elliptic. Conversely such a pullback L has exactly g−1 sections by Riemann–Roch (it is noncanonical), and all are pulled back since the degree-(g−1) bundle on the elliptic curve already has g−1 sections. Those sections give its function field, by very ampleness of degree ≥3. This gives the claimed index and exhaustion.

These obstructions occur for actual pole marks, not just abstract residual line bundles: whenever the desired complementary bundle ω_X^m⊗L⁻¹ has degree b≥2g, it is globally generated. Choose a nonzero denominator section cutting out B and a numerator section avoiding the finite support of B. Their ratio has exact pole divisor B and gives residual bundle L. This is a statement about the marked geometric test; it neither changes arithmetic heights nor constructs an absolute shtuka.
