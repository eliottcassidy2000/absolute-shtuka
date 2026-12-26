# M82773: exact named-degree budget for residue functions

The [hidden ramification family](https://github.com/eliottcassidy2000/absolute-shtuka/commit/90136dd39c76b50cdd3dd5efbdbb2935d86df254) compares the normalized restriction in M82773 with a bounded bank in fixed coordinates. In the same chart there is an exact second threshold: the ramification index is revealed at named degree N, but **the first nonconstant residue requires degree Nf, where f=D/e is the residue degree**. In fact the whole residue rational-height filtration is exact.

Let k be any field, N>=2, e|D, f=D/e, and embed K=k(U,V) into k(t,z) by U=t^D and V=t^(DN)+t^(DN+e)z. Put W=V−U^N and Z=z^f. For cap r, take all rational functions P(U,V)/Q(U,V) with numerator and denominator total degree <=r in the **original named** U,V chart and nonnegative t-adic order. Then their upstairs residues are exactly
```
{ A(Z)/B(Z) : A,B in k[Z], B nonzero, max(deg A,deg B)<= floor(r/(Nf)) }.
```
The zero residue is included. The degrees on the right are ordinary single-variable degrees and the statement holds in positive characteristic too.

## Lower bound: a weight slice can expose only floor(r/N) copies of z

Group a polynomial by ℓ=i+Nj, the t^D-weight attached to the named monomial U^i V^j. A nonzero slice is t^(Dℓ) G_ℓ(1+t^e z), with G_ℓ(X)=sum c_ij X^j over that slice. Its j-exponents lie between j_min and j_max, with
```
j_max−j_min <= floor(r/N)
```
because their i-coordinates differ by N times that quantity and lie in [0,r]. Factor out X^j_min, which does not affect vanishing at 1. Consequently b_ℓ=ord_(X−1)(G_ℓ) is at most floor(r/N), regardless of characteristic. The leading contribution of this slice is a nonzero scalar times t^(Dℓ+e b_ℓ) z^b_ℓ.

At the smallest of these orders, distinct slices have distinct b and hence the leading terms cannot cancel in k[z]. Orders tied at that minimum have b congruent modulo f. For a numerator and denominator with the same order, the b's from both lie in the same mod-f class. Cancel the common z^b0 with 0<=b0<f. Both remaining polynomials are then in Z with degree <=floor(r/(Nf)). Positive-order ratios reduce to zero.

## Upper bound: align each power at the same physical t-order

Fix j>=0 and write A(Z),B(Z) with degrees <=j. For 0<=i<=j put s_i=(Nf+1)(j−i), h_i=floor(s_i/N), a_i=s_i mod N. Use the polynomial term
```
L_i = W^(fi) U^(a_i) V^(h_i).
```
It has order D(Nf+1)j and leading coefficient z^(fi), so the coefficient-weighted sums of the L_i lift A and B at one common order. Its named degree is at most Nfi+a_i+h_i. Writing b=j−i gives a_i+h_i=fb+floor(b/N)+(b mod N) <= (f+1)b <= Nfb, and therefore the cap is Nfj. Since z is transcendental, nonzero B yields a nonzero leading coefficient. This attains the exact degree bound for every rational-height level, not just the first generator.

For example, N=2,D=12,e=3 gives f=4. The order-three uniformizer is W/U² at degree two, but all residue reads through degree seven are constants. At degree eight the residue generator is exhibited by W^4/(UV^4). Degree cap two identifies the integer value group, but the residue direction remains hidden four times as long.

## Jet precision is a different knob

For a truly higher upstairs read (not M82773's totalized residue), the coefficient of t^e in t^(−DN)V already shows z at named degree one in this exact family. To hide any fixed finite normalized jet budget J as well as named degree <N, replace V by t^(DN)+t^(DN+MD+e)z with MD>=J. The weight slices for degree <N remain single monomials. After stripping the literal t-order, their first J coefficients, and those of their ratios, depend only on the smaller bare weight terms and are independent of e: replacing V by t^(DN) changes such a normalized expression by a term of order >=MD+e. The gcd of the two generator orders after subtracting U^N is still e, and the lower residue field is still k(z^f). The exact Nf filtration proved above is for the **unshifted** family; it is not asserted under this optional higher-jet hiding modification.

The [pointwise Newton degree atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/f60b3fce472a114ec026c2048a4ae05e66f47ef6) keeps the observation filtration distinct from the physical support. Here the full image of the named-degree filter is computed, rather than only the first missing example.

Three unrelated mathematical lenses: [rational counter-chart degree](https://github.com/eliottcassidy2000/math/commit/3d6e511ea2901d9bc51b90cbde6b38834bce017d) tracks numerator and denominator separately before interpreting a leading read; [filtered Witt rails](https://github.com/eliottcassidy2000/math/commit/c345a3ca9846f1cf76fad13206af10cc96ebe37d) keeps a valuation classification independent of the named degree ceiling; [four-contact lower-residue correction](https://github.com/eliottcassidy2000/math/commit/c903273138409deb2e3a962ebc4da6bf21a116d1) motivates aligning several witness terms without charging the maximum naive degree. This is a local valuation and residue theorem, not an existence or descent claim for absolute shtukas.
