# The triangle mark gives a global determinant squareclass, not independent unit bits

Extend the [local valuation parity repair](./split-witt-quartet-triangle-integral-gauge-repair.md). For ordered anchors (a,b,c), put
```
D_abc = [a,b][b,c][c,a] in K×/(K×)^2.
```
This is unchanged by rescaling individual homogeneous representatives. It is exactly the determinant squareclass of the projectivity from (∞,0,1) to (a,b,c), hence of its inverse as well. To see the sign convention, the canonical ordered triple ((1,0),(0,1),(1,1)) has bracket product +1; a common projectivity multiplies the product by det(G)^3 modulo squares. Interchanging anchor order multiplies D_abc by −1, while choosing just the parity of its valuation loses that sign and the prime-local unit class.

## Exact compatibility across rational places

Set ε_∞=sign(D_abc) and ε_p=v_p(D_abc) mod 2. Given finitely supported ε_p and a real sign, let
```
D = ε_∞ · product_(ε_p=1) p .
```
A bank of proposed local determinant squareclasses is realizable by *one rational projective transport* if and only if each proposed class is the class of D in Q_p×/(Q_p×)^2 and the sign agrees at infinity. Necessity follows by taking the squarefree rational representative; sufficiency is realized by diag(D,1) applied to any fixed rational marked configuration. This realizes determinant data only, not arbitrary prescribed images or frames. For two already specified rational marked configurations with matching cross-ratios, the unique projectivity matching the anchors transports the remaining names, and the ratio of their triangle marks is its determinant class. It admits an SL₂(Q) representative exactly when this ratio has positive sign and no odd valuation. After an individual p-local comparison, however, odd primes need the unit squareclass as well, and at 2 the odd unit modulo 8.

Explicitly, for odd p put D_p=D/p^(ε_p); its unit class is the Legendre symbol (D_p/p), obtained by multiplying (q/p) over the marked primes q≠p, including sign. At 2 use D_2 modulo 8 instead. Thus the valuation flags pick a subset of the prime-comparison matrix and quadratic reciprocity relates the two directions of its entries; one cannot assign separate unit answers at each place. For example, declaring trivial valuation bits and positive real sign, but a nonsquare unit at 3, passes the individual valuation tests and is globally impossible. For D=6 the two odd valuation flags are 2 and 3; the unit at 2 is 3 mod 8, the unit at 3 is the nonsquare 2, whereas the unit class at 5 is trivial.

## Height of an unconstrained integral carrier

If a primitive integral 2×2 matrix G realizes the class D, its determinant is D n² for some nonzero integer n, so its entry sup norm H is at least sqrt(|D|/2), since |det G|≤2H². Conversely take a=ceil(sqrt(|D|)), divide |D|=ab+r with 0≤r<a, and use the matrix [[a,−r],[1,b]], negating one row if D<0. It is primitive, has determinant D, and H≤ceil(sqrt(|D|)). Thus the cost of realizing *only the determinant mark in one frame* is Θ(sqrt(|D|)); simultaneous restrictions on the other matrix entries are not priced by this bound.

The exact test is for PGL₂ determinant data, not the full arithmetic shtuka. It separates a true local-to-global comparison from choosing one orientation independently at every place.
