# Multiple first-tail factors under tight original slot caps: Hermite rank

Extend the [single-tail Cauchy loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a7a09b63ad279c8343984e2e281ad6fe8ec43ed/sources/hardy-original-witt-tight-slot-caps-cauchy-carry.md). Use the original depth-two sector tests, odd prime p, 2≤e<p and raw cutoff p, so the two coordinate ideals are (x^r,x1) and (y^r,y1), r=ceil(p/e). Impose separate slot ceilings A,B and total weight A+B−l with l≥0. Keep the whole selected slice of total first-tail exponent ≤d, and assume A,B≥pd+l. Put m=l+1. Then the exact three-sector dimension in this slice is
```
m binom(d+2,2) − sum_(j=1)^(d+1) min(r,jm).
```
The carry-free model gives instead m binom(d+2,2)−(d+1)min(r,m). This is not the unrestricted tail space under those ceilings.

For example at p=11,e=2, ceilings (23,23), weight 45 and d=2, the linearized model has six joint directions and the true shear kills all six. At p=7,e=2, ceilings (15,15), weight 29 and d=2, six becomes two. These comparisons keep the same original spaces on both sides.

## Why the carry gives the exact rank

Following the single-tail note, set a=x/y, z=a+1, and normalize the two tail variables by x^p and y^p, calling them T and U. The stated slot inequalities make the admissible interval of head exponents the same full length m for every T^i U^j with i+j≤d. Factor out the common head unit a^(A−l); coefficients then run through all polynomials in z of degree ≤l, independently for each tail monomial. The initial two sector tests impose no more constraints on that window: the remaining minimal heads have exponents ≥p in both slots. Under the shear, the collapsing tail is set to zero and the head is taken modulo z^r. Since a^p=−1 modulo z^r, after choosing signs consistently the third test substitutes T=U+L(z), with
```
L(z)=Σ_(1≤h<r) z^h/h.
```
Changing signs does not change the rank. Thus taking T−U and U as linear variables (which preserves the whole triangle i+j≤d), the image decomposes by powers U^k. For each 0≤k≤d its rank is the dimension of the span of z^j L(z)^i in F_p[z]/z^r, where 0≤j<m and 0≤i≤d−k.

**Rank lemma.** This dimension is min(r,m(D+1)) when 0≤i≤D. If m≥r it is immediate from i=0. Otherwise make the invertible truncated change w=L(z), whose inverse is z=1−exp(−w). All factorials involved are below p since r<p. The span is now that of w^i exp(−a w), 0≤a<m, 0≤i≤D; the conversion from powers of 1−exp(−w) is triangular. Multiply coefficient row h by h!: the resulting entries are the derivatives of order i of X^h at X=−a. A row relation is therefore a polynomial of degree <r having all m distinct points as roots of multiplicity at least min(D+1,r). Hermite division by the product of the corresponding linear powers gives the exact rank. This proves the sum by taking D=d−k. Direct modular elimination on powers of L checked 3,516 such spans across the ten odd primes through 31.

The Cauchy matrix for d=1 is thus a special case of the same finite Hermite interpolation that appears for [multiple original exponents in one Witt sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f0af43c1b3c76307462d283fa78886ec05f5725/sources/witt-original-depth-three-two-sector-hermite-count.md). Here the repeated points encode the carry with fixed original slot caps, not different exponent tests. The related [p-divisible uncapped loss](https://github.com/eliottcassidy2000/math/blob/7a9100e6b6003149ab36024752767e8506d2d32d/research/witt-p-divisible-three-sector-exact-cauchy-carry-loss.md) works at a different threshold and should not be identified with this slice.
