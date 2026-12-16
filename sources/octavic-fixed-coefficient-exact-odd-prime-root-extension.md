# The 5-pole example needs exactly a cubic number of root choices

This tests the fixed rational coefficient vector (1,1,−7,−7) in the marked octavic fourth-lift sector, now allowing a larger number field. The [global exponent cutoff](octavic-fixed-coefficient-global-exponent-and-support-budget.md) rules out odd prime exponents in the original field. Here the size of the necessary repair field is exact for a concrete rational address.

Let beta=536/25, the b=11/5 address in the [rational seven-support family](octavic-rational-seven-support-fixed-discriminant.md). Let F be its full named field. In the notation of the [local power test](heraclitus-octavic-wild-unramified-wieferich-gate-20261216.md), use three generators of the adjusted projective ratios:
```
A = X^4,    B = Y^4,    C = (2/(7W^2))(Y/X)^2,
W + 2/W = beta,   X+1/X = 2/W−2,   Y+1/Y = W−2.
```
A common-prime-exponent lift is equivalent to adjoining one root of each of A, B, C: take one projective coordinate as the reference and recover all the others by multiplying ratios. The directions and their signs are named; taking only the norm of the tuple would discard two directions.

**Claim.** For every odd prime l, the smallest extension of F carrying these roots has degree exactly l^3. This holds even at l=5 or l=7; it is a global degree, not a statement that every place has the same local ramification.

Choose a prime over 7, with normalized integer valuation. Since F has ramification index 4 there and beta is integral and the constant 2 is a unit, W and 2/W are units. The reciprocal quadratic equations make X and Y units as well. Thus the valuation row of (A,B,C) is (0,0,−4).

At 5 the field is unramified. The two conjugate W branches give valuations +2 and −2: their product is 2, and their sum has valuation −2. Both branches occur by transporting a prime through the automorphism on the full marked field. At the positive branch the coefficient 2/W−2 has valuation −2 while W−2 is integral. In a reciprocal quadratic x+1/x=t, negative valuation of t forces v(x)=±v(t), whereas integral t forces v(x)=0. Hence the valuation row of (A,B,C) at that branch is (±8,0,*). At the negative branch the same reasoning gives (0,±8,*). The determinant of the three valuation rows is therefore ±256, so these rows retain all three directions modulo every odd prime.

Now base-change to E=F(zeta_l). Each of the three valuations is multiplied by a relative ramification index dividing [E:F], which divides l−1 (the cyclotomic extension is Galois). Thus the matrix remains invertible modulo l. In particular A, B and C are independent in E*/E*^l: valuation of a putative l-th power combination gives an invertible homogeneous system. By Kummer theory the splitting field over E has degree l^3. If L/F contains any choice of the three roots, E·L contains that splitting field, so [L:F]≥[E·L:E]≥l^3. Adjoining the roots one at a time gives the matching upper bound.

In fact the same reasoning applies to any address with an unramified odd pole p≠7 of order a, for every odd l not dividing a. The two rows then read (±4a,0,*) and (0,±4a,*); the marked coefficient prime supplies the third row. This is a genuinely three-direction obstruction: no one-place field degree test that keeps only the cross norm accounts for it.

This is a field-reconstruction theorem in one named sector. It neither constructs the global absolute shtuka nor supplies a uniform auxiliary-polynomial height bound.
