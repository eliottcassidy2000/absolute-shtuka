# The hidden character in determinant-one scalar phase gauges

Consider two exact projective tables of rank r, both determinant one, in a cyclic local chart L/K. Their scalar phases α,α′ satisfy the same marked Frobenius comparisons. Write β=α′/α, which is K-fixed by mixed compatibility and takes values in μ_r(K) by taking determinants. This extends the [abelianization-exponent scalar correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f17699ba9e7bb546d528c54589645e18c5ca338d/notes/scalar-phase-gauge-cost-abelianization-exponent.md) but asks for gauges which *themselves* preserve determinant one. This is separate from [determinant-one matrix conjugacy](https://github.com/eliottcassidy2000/absolute-shtuka/blob/587a33ade31736150e0a79901f485320cb6f115a/notes/heraclitus_polarized_projective_conjugacy_sharp_precision-20261215.md).

## Exact obstruction after an ordinary scalar gauge exists

Suppose there is a K-unit-valued cochain u with coboundary β, using δu(g,h)=u_g u_h/u_(gh). Because β^r=1, the rth powers χ(g)=u_g^r form a character H→(K×)^r. Any other ordinary scalar gauge differs by a character H→K×. Consequently the exact obstruction to a polarized scalar gauge is
\[
[\chi]\in
\operatorname{Hom}(H,(K^\times)^r)/
   \big(\operatorname{Hom}(H,K^\times)\big)^r .
\]
If this class vanishes, divide u by an rth-power-correcting character and all resulting scalars lie in μ_r(K). If not, no polarized scalar gauge exists. This is a character of the abelianization, but requiring a pointwise rth root is not the same as requiring a root which is itself a character.

The group above classifies *all* ordinarily trivial scalar phase differences modulo polarized scalar gauge. Surjectivity: for any character χ taking values in (K×)^r, choose normalized individual rth roots u_g∈K; each is torsion because χ has finite image. Then β=δu lies in μ_r(K). Two such differences are equivalent under μ_r(K)-valued gauges iff their characters agree in the displayed quotient, by the same division argument. Moreover every class has a determinant-one projective carrier with trivial Frobenius scalar marks: take the trivial table and the table of matrices
\[
B_g=u_g\,\operatorname{diag}(\chi(g)^{-1},1,\ldots,1).
\]
These K-matrices have determinant one and multiply with phase β. Thus the character formula is an attainable obstruction, not only a necessary condition on abstract cocycles.

For a numeric test write H_ab=⊕_i C_(m_i), and let w be the number of roots of unity in K. They form a cyclic group; any rth root in K of a root of unity itself belongs to that group. The obstruction factors by cyclic summands, with respective orders
\[
\frac{\gcd(m_i,w/\gcd(w,r))}
{\gcd(m_i,w)/\gcd(r,\gcd(m_i,w))}.
\]
In particular a perfect H has no additional obstruction in this ordinary-gauge sector. This does not assert that an ordinary scalar gauge always exists.

## A sharp deep alias

Let r=p, H=C_p and t=ζ_(p²)∈K. For the generator choose χ(1)=t^p, and use u_i=t^i for i=0,…,p−1. The ratio cocycle is the carry (t^p)^floor((i+j)/p). It is an ordinary scalar coboundary, but its polarized class is nontrivial: any character of C_p into K× takes values in μ_p, so its pth power is trivial. The displayed diagonal construction gives rank-p examples with exact determinant one (also for p=2).

There is a sharper finite precision observation when both tables are polarized and have the same Frobenius marks. At positive depth the quotient phase lies in the p-primary torsion of μ_r(K). If this torsion group is trivial, the residue already identifies the exact scalar phase. Otherwise a nontrivial p-power root of unity can be congruent to one only through v_L(p)/(p−1) digits, with equality exactly at primitive pth order. Indeed Φ_(p^a)(1)=p and the primitive conjugates have equal valuation, giving v_L(ζ_(p^a)−1)=v_L(p)/(p^{a−1}(p−1)); prime-to-p torsion is injective on residue. Hence phase agreement deeper than v_L(p)/(p−1) implies **equality of the two supplied exact phase tables**, with no group-order or abelianization loss whatsoever in this layer. The carry example realizes the boundary and remains polarized-gauge inequivalent there. It compares phase entries at that depth, not the underlying matrices at the same depth.

The [marked Frobenius normalizer](https://github.com/eliottcassidy2000/abstract-structures/blob/a4e654a8a76cf4d9141b17ab4683ec0deeb44c61/concepts/middle-seam-alignment/frobenius-frame-normalizer.md) separates scalar norms from the frame action. The related [ramified exact-order obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ad8962c2c5436e13c53168ce1d52ebc37d5ca82f/notes/ramified-exact-order-polarization-rank-doubling.md) shows that changing a scalar phase can buy determinant one only by moving a marked power. Here that tradeoff is exactly a character class. This local result assumes the phase tables and the determinant marks are given; it does not extract them from the released rank/paired-label reads.
