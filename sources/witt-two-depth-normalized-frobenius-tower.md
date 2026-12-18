# A normalized Frobenius tower for the two-depth Witt top scalar

The [two-depth next-digit calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/df280cb1a42d4944c3c18b7dfe0c4e64c9c1ef4a/sources/witt-two-depth-top-scalar-sharp-integral-correction.md) held its two depths fixed. There is also a coherent comparison between successive depth pairs at one fixed prime. It uses an explicit change of coordinate before applying Frobenius.

Fix prime p, depths 1≤a≤d, and a probe with unit nested minors D and Δ=AD−BC. Write m=p^a−1,n=p^d−1, and normalize its top scalar by D^(n−m) Δ^m. Put w=−BC/Δ. The normalized polynomial is
```
F_(a,d)(w) = Σ_(j=0)^m (−1)^j C(p^a−1,j) C(p^d−1+j,j) w^j.
```
It satisfies, as polynomials over Z_p,
```
F_(a+1,d+1)(w) ≡ F_(a,d)(w^p) mod p^(d+1).
```
The modulus is sharp as a polynomial, since the coefficient of w on the left has valuation exactly d+1 and the right has no such coefficient. For **every** w in Z_p, even without choosing a Teichmüller lift, there is the additional pointwise congruence
```
F_(a+1,d+1)(w) ≡ F_(a,d)(w) mod p^(d+1).
```
Thus at fixed depth gap d−a the normalized top coefficients form a Cauchy tower. This compares a specified local scalar; it does not assemble a common cross-prime lattice or a map of the actual Lean windows.

## The coordinate is forced by Vandermonde

With z=BC/Δ=−w, one has AD/Δ=1+z. In the old top formula the coefficient of z^j after expanding (1+z)^(m−k) is C(m,j) times Σ_k C(j,k)C(n,k), because C(m,k)C(m−k,j−k)=C(m,j)C(j,k). Vandermonde gives C(n+j,j). Individual terms now separate out the exact depth power:
```
C(p^d−1+j,j)=(p^d/j) Π_(1≤l<j)(1+p^d/l),  j≥1.
```
The valuation is exactly d−v_p(j), since j<p^a and every product factor is a p-adic unit. In the larger window any exponent j not divisible by p therefore has coefficient divisible by p^(d+1). For exponent pk, the plus product on the larger side reduces to the smaller plus product by deleting all factors with p∤l; the latter are ≡1 mod p^(d+1). Similarly
```
(−1)^(pk) C(p^(a+1)−1,pk)
= (−1)^k C(p^a−1,k) Π_(1≤l≤pk, p∤l) (1−p^(a+1)/l).
```
The deleted factors are ≡1 mod p^(a+1), and the plus coefficient has valuation at least d−a+1. Thus their effect on the full coefficient vanishes even mod p^(d+2). The displayed signed coordinates are necessary here: for p=2 they avoid a spurious sign at odd k.

For pointwise evaluation, if w is a unit, w^(p−1)≡1 mod p and powering gives v_p(w^(pk)−w^k)≥1+v_p(k), also at p=2 (only the lower bound is needed). If w is not a unit, the valuation is at least k≥1+v_p(k). The coefficient bound above supplies the complementary d−v_p(k). Therefore F_(a,d)(w^p)−F_(a,d)(w) is divisible by p^(d+1), proving the pointwise comparison.

## What the first common digit records

Put X=AD,Y=BC and Q_p(X,Y)=[X^p−Y^p−(X−Y)^p]/p, an integral polynomial. For the harmonic polynomial in the two-depth calculation,
```
(U−V) F_harmonic(U,V) = Q_p(U,V) mod p.
```
Multiply the harmonic sum by U−V and telescope H_l−H_(l−1)=1/l; the end term −H_(p−1)V^p vanishes for odd p and equals −V² at p=2, exactly as in the displayed quotient. The normalized first correction at precision δ=d−a+1 is therefore
```
p^(−δ)(F_(a,d)(−Y/Δ)−1) ≡ −Q_p(X,Y)/Δ^p mod p,
```
independent of the two depths. This quotient is the length-two Witt addition carry for Δ+Y=X, normalized by the marked unit Δ. The polynomial quotient obeys the ordinary carry cocycle by telescoping the three pth powers; this is coherence of this coefficient, not a construction of an absolute shtuka. At p=2, X=2,Y=1,D=1 and a=1,d=2, the scalar is 5 mod 16; at the next pair a=2,d=3 it is 13 mod 16. They agree mod 8 and can differ at the next bit, so the pointwise comparison is sometimes sharp too.

The [curried Euler–Zeckendorf carry](https://github.com/eliottcassidy2000/math/blob/b0de9200124847fb7f627648ba12faf4b6d833fc/05-knowledge/results/curried_euler_zeckendorf_seam_20261209.md) likewise depends on retaining the integer boundary response before changing scale. The [marked pentagon transport](https://github.com/eliottcassidy2000/math/blob/b0de9200124847fb7f627648ba12faf4b6d833fc/research/nemenyi-pressure-pentagon-realizes-marked-hurwitz-return.md) distinguishes scalar coherence from a nontrivial transport law. The [integral Smith rank split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/910f2aa29f35630f5202105d2040ecea42450445/sources/witt-socle-integral-saturation-smith-and-tensor.md) answers whether common regular copies exist at fixed truncation, whereas this result names a lift and its normalized coefficient across changing truncations at one prime.
