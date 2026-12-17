# Directional Witt shift tolls distinguish charts that the full trace ideal merges

The [fixed-product trace ideal](https://github.com/eliottcassidy2000/absolute-shtuka/commit/88d99e6ad949f528147d9f6f12bb1a14e2e62bba) prices independent, equally deep translations in both coordinates of a fixed integral homogeneous product. It gives no way to choose which axis gets more depth when the overlap is asymmetric. Here is an exact directional extension, including arbitrary integral line directions. This still concerns a fixed-product sector, not the terminal nonvanishing witness.

For an integral form G(U,V), a prime p, and an integral vector d=(a,b), put
`c_d=min v_p(coefficients of aG_U+bG_V)`,
allowing infinite valuation for the zero derivative. For any positive e, the common coefficient valuation of the nonconstant-in-T terms of
`G(U+p^e aT,V+p^e bT)−G(U,V)`
is exactly e+c_d. In particular for independent parameters on any finite list of directions d_i at depths e_i≥1, the least scalar modulus toll at depth k is
`p^max(0, k−min_i(e_i+c_(d_i)))`.
Independence of the shift parameters is essential: without it cancellation may erase their linear readings.

## Proof
If d is not primitive over Z_p, take out its maximal common power of p and add this to e. Now extend d to a unimodular local basis. An invertible integral change of coordinates preserves the content ideal of a polynomial. In the new coordinates the shift is in the first variable only, and the coefficient of T is p^e times the directional derivative. For each monomial of degree n in that variable, the coefficient corresponding to T^r has valuation at least that of the term in the first derivative plus er−v_p(r)≥e. This follows from r·binom(n,r)=n·binom(n−1,r−1). The one-parameter assertion follows. For several parameters, necessity is obtained by setting all the other parameters to zero. Sufficiency follows by composing the one-parameter translations; substitution by an integral translation preserves divisibility by p^k. The construction uses the same product and coordinates at every prime and does not choose any root lifts.

## A sharp marked example
Take G=U^79(U−3V)(U+3V)=U^81−9U^79V². At p=3 the two derivative contents have valuations 2 and 2, so neither axis gains by asking the other axis to carry more depth. More generally take G=U^(D−r)(U−p^s V)^r with D divisible by p and r a p-unit. Then
`c_(1,0)=min(v_p(D),s)`, `c_(0,1)=s`.
Indeed the term of index one in G_U has coefficient −(D−1)r p^s, whereas its leading term is D; all subsequent terms have valuation at least s. In G_V the first coefficient is −r p^s and later terms cannot lower the valuation. Thus if s>v_p(D), the V leg is genuinely cheaper, even though the undirected trace ideal sees only v_p(D). For example G=U²(U−27V) at p=3 has contents 1 and 3. At k=5 and shift depth one the U leg costs scalar 27, the V leg costs only 3. This recovers the exact full toll by taking the larger cost, and also computes what happens if one named leg is absent or translated more deeply.

Related archive: [prime-power guarded Ferrers losses](https://github.com/eliottcassidy2000/absolute-shtuka/commit/dcf8ff0c85590cbc32da9cdf1e34434699a1c9dc) retain separate Newton axes; [shared versus current Mondrian grids](https://github.com/eliottcassidy2000/math/commit/5fc5992b00333a6faa16c781e986d5cda07c7119) distinguish a fixed frame from reassessing one coordinate; [selective torus winding](https://github.com/eliottcassidy2000/math/commit/e7bf7fc1f087a1b2fdd9624d354fb459d3f7699e) likewise prices the chosen direction rather than the whole observer.
